/* Il Tamtam su Cloudflare. L'app sta su GitHub Pages; qui c'è l'archivio: un solo oggetto nell'Unione Europea che tiene i dati e fa girare Code.gs così com'è.
   /api        le stesse richieste che prima andavano al foglio Google
   /archivio/  i dati da vedere come in un foglio e da scaricare (chi gestisce l'app)
   /trasloco/  per portare qui un archivio da un altro posto, solo finché questo è vuoto
   Con la variabile PROVA ci sono persone inventate e i percorsi /prova/*; nell'archivio vero non esistono. */
import { DurableObject } from 'cloudflare:workers';
import { creaServizi } from './google.js';
import { creaCodice } from './codice.js';
import { semina } from './finti.js';
import { ORIGINE, chiedi, valido, metti, mettiBrano, conta } from './trasloco.js';

const SITO = 'https://eliofenoglio.github.io', APP = SITO + '/pagine/cerchio/app/', APP_CHE_SEGUE = 78;   // la prima app che segue da sola il cambio di indirizzo
const TESTA = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }, PER_APP = { ...TESTA, 'access-control-allow-origin': SITO, vary: 'origin' };
const DIECI = 600000, UN_MINUTO = 60000, MAX_CORPO = 60e6;
const si = o => new Response(JSON.stringify(o), { headers: TESTA }), no = t => si({ ok: false, errore: t });

export default {
  fetch(req, env) {
    const p = new URL(req.url).pathname;
    if (!/^\/(api$|trasloco\/.|archivio\/leggi$|prova\/)/.test(p)) return p === '/' && !env.PROVA ? Response.redirect(APP, 302) : env.ASSETS.fetch(req);
    if (req.method === 'GET' && p.startsWith('/trasloco/')) return env.ASSETS.fetch(req);
    if (Number(req.headers.get('content-length')) > MAX_CORPO) return no('Il file è troppo grande.');
    const casa = env.LOCALE ? env.FOGLIO : env.FOGLIO.jurisdiction('eu');   // i dati restano nell'Unione Europea (sul computer di prova la scelta non esiste)
    return casa.get(casa.idFromName('tamtam')).fetch(req);
  }
};

export class Foglio extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.apri(); }
  apri() {
    this.S = creaServizi(this.ctx.storage.sql, { proprietario: this.env.PROPRIETARIO || 'elio@prova.example' });
    this.G = creaCodice(this.S.servizi); this.P = this.S.servizi.PropertiesService.getScriptProperties();
    if (this.env.PROVA && !this.S.q('SELECT 1 FROM fogli LIMIT 1').length) this.ctx.storage.transactionSync(() => { this.G.prepara(); if (!this.env.SENZA_FINTI) semina(this.G, this.S); this.S.salva(); });
    this.vuoto = !this.S.q("SELECT 1 FROM fogli WHERE libro = '' LIMIT 1").length;
    if (!this.vuoto) this.ctx.blockConcurrencyWhile(async () => { if (await this.ctx.storage.getAlarm() === null) await this.sveglia(); });
  }
  /** Una richiesta: gira tutta insieme, senza che un'altra si infili, e o si salva tutto o niente. */
  gira(f) {
    this.S.attesa.ms = 0;
    try { return this.ctx.storage.transactionSync(() => { const r = f(); this.S.salva(); return r; }); }
    catch (e) { console.error('annullato: ' + (e && e.stack)); this.apri(); throw e; }   // la memoria torna uguale al database
  }

  async fetch(req) {
    const u = new URL(req.url), p = u.pathname, post = req.method === 'POST', corpo = post ? await req.text() : '';
    try {
      if (p === '/api') return await this.api(u, post, corpo);
      if (p === '/archivio/leggi' && post) return this.leggi(JSON.parse(corpo));
      if (p.startsWith('/trasloco/') && post) return await this.trasloca(p.slice(10), corpo, u);
      if (p.startsWith('/prova/') && this.env.PROVA) return await this.prova(u, post, corpo);
      return new Response('Non trovato', { status: 404 });
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, errore: 'Qualcosa non ha funzionato, riprova.' }), { headers: p === '/api' ? PER_APP : TESTA });
    }
  }
  async api(u, post, corpo) {
    const dai = r => new Response(typeof r === 'string' ? r : JSON.stringify(r), { headers: PER_APP });
    if (this.vuoto) return dai({ ok: false, vuoto: true, errore: 'Questo archivio è ancora vuoto.' });
    if (post && /"a":"aggiornamento"/.test(corpo)) return dai({ ok: false, errore: 'Qui non serve: il codice dell\'archivio si aggiorna insieme all\'app.' });
    const r = this.gira(() => post ? this.G.doPost({ postData: { contents: corpo } }) : this.G.doGet({ parameter: Object.fromEntries(u.searchParams) })).testo;
    this.manda();
    const ms = this.S.attesa.ms;
    if (ms) { await this.sveglia(); await new Promise(z => setTimeout(z, ms)); return dai(r); }   // la pagina aspetta, ma l'avviso parte anche se intanto si chiude
    if (!this.S.daSpedire.length) return dai(r);
    const spedite = this.spedisci();
    if (!/"a":"provaNotifica"/.test(corpo)) { this.ctx.waitUntil(spedite); return dai(r); }
    const c = await spedite;   // "Mandami una prova" aspetta la risposta vera
    return dai(c.some(x => x >= 200 && x < 300) ? r : { ok: false, errore: 'L\'avviso non è partito (risposta ' + c.join(', ') + '). Spegni e riaccendi le notifiche, poi riprova.' });
  }

  /* ---------- i dati come in un foglio ---------- */
  leggi(d) {
    if (this.vuoto) return no('Questo archivio è ancora vuoto.');
    const sp = this.P.getProperty('SPOSTATO');   // i dati si guardano anche se l'app è tornata all'archivio di prima
    const r = this.gira(() => { if (sp) this.P.deleteProperty('SPOSTATO'); const t = this.G.doPost({ postData: { contents: JSON.stringify({ a: 'accedi', email: d.email, password: d.password }) } }); if (sp) this.P.setProperty('SPOSTATO', sp); return JSON.parse(t.testo); });
    if (!r.chiave) return no(r.errore);
    const mio = this.gira(() => { const si = this.G.accountDi(r.chiave).proprietario; this.G.togliChiave(r.chiave); return si; });
    if (!mio) return no('Questa pagina è di chi gestisce l\'app.');
    const f = this.S.servizi.Utilities.formatDate, fogli = [];
    for (const sh of this.S.servizi.SpreadsheetApp.getActive().getSheets()) {
      const n = sh.getName(); if (/^(Accessi|Telefoni|Foto dei ritiri)$/.test(n)) continue;   // chiavi, indirizzi tecnici e immagini: solo nella copia completa
      const v = sh.getDataRange().getValues(), t = v[0].map(String), via = t.map(h => /impronta|chiave/i.test(h));
      fogli.push({ nome: n, righe: v.filter(x => !(n === 'Raduno' && /password|codice (org|cambusa)|parola d|impronta/i.test(String(x[0])))).map(x => x.filter((_, i) => !via[i])
        .map(y => y instanceof Date ? f(y, 'Europe/Rome', 'yyyy-MM-dd HH:mm').replace(' 00:00', '') : y)) });
    }
    return si({ ok: true, fogli });
  }

  /* ---------- il trasloco ---------- */
  async trasloca(passo, corpo, u) {
    const chiuso = !this.vuoto && !!this.G.spostato(), libero = this.vuoto || chiuso;   // chiuso: si era tornati all'archivio di prima, e da lì si può rifare il trasloco
    if (passo === 'stato') return si({ ok: true, vuoto: libero, chiuso, origine: this.P.getProperty('ORIGINE') || '', versione: this.G.VERSIONE });
    const x = JSON.parse(corpo), q = this.S.q, da = String(x.da || '').trim(), io = this.env.INDIRIZZO || 'https://' + u.host + '/api', chi = { email: x.email, password: x.password, codiceEmail: x.codiceEmail };
    if (passo !== 'file' && !(ORIGINE.test(da) || this.env.LOCALE && /^http:\/\/localhost/.test(da)) || da === io) return no('L\'indirizzo dell\'archivio di prima non va bene.');
    try {
      if (passo === 'codice') { await chiedi(da, { passo, ...chi }); return si({ ok: true }); }
      if (passo === 'riapri') {
        await chiedi(da, { passo, ...chi });
        if (!this.vuoto && da === this.P.getProperty('ORIGINE')) this.gira(() => this.P.setProperty('SPOSTATO', JSON.stringify({ u: da, app: APP_CHE_SEGUE })));   // e l'app torna là da sola
        return si({ ok: true });
      }
      if (passo !== 'importa' && passo !== 'file') return no('Richiesta sconosciuta');
      if (!libero || chiuso && (passo === 'file' || da !== this.P.getProperty('ORIGINE'))) return no('Questo archivio ha già i suoi dati: qui non si può importare sopra.');
      if (this.importo) return no('Un trasloco è già in corso.');
      this.importo = true;
      let t = passo === 'file' ? x : await chiedi(da, { passo: 'tutto', ...chi, chiudi: x.chiudi === true, indirizzo: io, app: APP_CHE_SEGUE });
      try {
        valido(t);
        this.ctx.storage.transactionSync(() => ['righe', 'fogli', 'proprieta', 'posta', 'rinviate'].forEach(k => q('DELETE FROM ' + k)));   // resti di un tentativo interrotto
        const brani = t.brani || [];
        for (const b of brani) {
          if (passo === 'file') { mettiBrano(q, b.id, 1, b.righe); continue; }
          for (let k = 1, tot = 1; k <= tot;) { const r = await chiedi(da, { passo: 'brano', gettone: t.gettone, id: b, da: k }); if (!r.righe.length) throw new Error('Un brano non è arrivato tutto: riprova.'); mettiBrano(q, b, k, r.righe); k += r.righe.length; tot = r.tot; }
        }
        this.ctx.storage.transactionSync(() => {
          metti(q, t);
          if (brani.length) q("INSERT OR REPLACE INTO proprieta VALUES ('BRANI_ID', 'brani')");
          if (passo !== 'file') q("INSERT OR REPLACE INTO proprieta VALUES ('ORIGINE', ?)", da);
          if (/script\.google|^http:/.test(da) && !t.proprieta.POSTA_URL) q("INSERT OR REPLACE INTO proprieta VALUES ('POSTA_URL', ?)", da);   // le email le spedisce ancora quel foglio
        });
        this.apri(); this.gira(() => this.G.prepara()); await this.sveglia();   // timer e voci che mancano
      } catch (e) {
        this.ctx.storage.transactionSync(() => ['righe', 'fogli', 'proprieta'].forEach(k => q('DELETE FROM ' + k))); this.apri();
        if (passo !== 'file' && x.chiudi === true) await chiedi(da, { passo: 'riapri', gettone: t.gettone }).catch(() => { });   // l'archivio di prima torna a funzionare
        throw e;
      } finally { this.importo = false; }
      const ora = this.S.servizi.SpreadsheetApp.getActive().getSheets().map(f => ({ nome: f.getName(), righe: f.getDataRange().getValues() })), prima = conta(t.fogli), dopo = conta(ora);
      return si({ ok: true, chiuso: passo !== 'file' && x.chiudi === true, righe: Object.keys(prima).map(k => [k, prima[k], dopo[k]]), brani: (t.brani || []).length, avvisi: !!t.proprieta.PUSH_PRIVATA, email: !!this.P.getProperty('POSTA_URL') });
    } catch (e) { this.importo = false; return no(e.message); }
  }

  /* ---------- email: le spedisce lo script Google di chi gestisce l'app ---------- */
  manda() { if (!this.env.PROVA && this.S.q('SELECT 1 FROM posta LIMIT 1').length) this.ctx.waitUntil(this.posta()); }
  async posta() {
    const url = this.P.getProperty('POSTA_URL'), chiave = this.P.getProperty('POSTA_CHIAVE'), q = this.S.q;
    if (this.postando || !url) return; this.postando = true;
    try {
      for (let m; (m = q('SELECT * FROM posta WHERE tent < 5 ORDER BY tent, id LIMIT 1')[0]);) {
        q('UPDATE posta SET tent = tent + 1 WHERE id = ?', m.id);
        let r = {}; try { r = await (await fetch(url, { method: 'POST', body: JSON.stringify({ a: 'posta', chiave, per: m.a, oggetto: m.oggetto, testo: m.testo, rispondi: m.risposta }), signal: AbortSignal.timeout(60000) })).json(); } catch (e) { }
        if (r.ok) q('DELETE FROM posta WHERE id = ?', m.id); else { console.error('email non partita: ' + (r.errore || 'nessuna risposta')); break; }
      }
      q('DELETE FROM posta WHERE tent >= 5 OR quando < ?', Date.now() - 3600000);   // un codice vecchio non serve più a nessuno
    } finally { this.postando = false; }
    if (q('SELECT 1 FROM posta LIMIT 1').length) await this.sveglia();
  }

  /* ---------- notifiche e orari ---------- */
  async spedisci() {
    const l = this.S.daSpedire.splice(0);
    if (!l.length) return [];
    const c = await Promise.all(l.map(r => fetch(r.url, { method: 'POST', headers: { ...r.headers, 'content-type': r.contentType }, body: Uint8Array.from(r.payload, b => b & 255) })
      .then(x => { x.body && x.body.cancel(); return x.status; }, () => 0)));
    const via = l.filter((_, i) => c[i] === 404 || c[i] === 410).map(r => r.url);
    if (via.length) this.gira(() => { const sh = this.S.servizi.SpreadsheetApp.getActive().getSheetByName('Telefoni'), m = {}; this.G.valori(sh).forEach(r => { if (via.includes(String(r[2]))) m[r[0]] = 1; }); this.G.segnaTelefoni(m, {}); });
    return c;
  }
  /** La prossima sveglia: il giro di ogni 10 minuti, o prima se c'è un avviso rinviato o un'email da riprovare. */
  async sveglia() {
    const r = this.S.q('SELECT min(quando) q FROM rinviate')[0].q, e = !this.env.PROVA && this.S.q('SELECT 1 FROM posta LIMIT 1').length;
    let g = Number(this.P.getProperty('PROSSIMO_GIRO')) || 0;
    if (!g) this.P.setProperty('PROSSIMO_GIRO', g = Date.now() + DIECI);
    await this.ctx.storage.setAlarm(Math.min(g, r || g, e ? Date.now() + UN_MINUTO : g));
  }
  /** Al posto dei timer di Google: ogni 10 minuti gli avvisi, e una volta al giorno dopo le 7 il controllo del mattino. */
  async alarm() {
    if (this.vuoto) return;
    const adesso = Date.now(), P = this.P;
    this.S.q('DELETE FROM rinviate WHERE quando <= ? RETURNING dati', adesso).forEach(x => this.S.daSpedire.push(JSON.parse(x.dati)));
    if ((Number(P.getProperty('PROSSIMO_GIRO')) || 0) <= adesso) {
      P.setProperty('PROSSIMO_GIRO', adesso + DIECI);
      const o = this.S.orari(), ora = this.S.servizi.Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd HH');
      if (o.includes('giroNotifiche')) try { this.gira(() => this.G.giroNotifiche()); } catch (e) { }
      if (o.includes('controlloGiornaliero') && ora.slice(11) >= '07' && P.getProperty('MATTINO') !== ora.slice(0, 10)) {
        P.setProperty('MATTINO', ora.slice(0, 10)); try { this.gira(() => this.G.controlloGiornaliero()); } catch (e) { }
        this.S.pulisciCassa();
      }
    }
    if (!this.env.PROVA) await this.posta();
    await this.sveglia();
    await this.spedisci();
  }

  /* ---------- solo per la prova: niente dati veri ---------- */
  async prova(u, post, corpo) {
    const q = this.S.q, p = u.pathname.slice(7);
    if (p === 'posta') return si(q('SELECT quando, oggetto, testo FROM posta WHERE a = ? ORDER BY id DESC LIMIT 3', u.searchParams.get('email') || '-'));
    if (p === 'stato') return si({ versione: this.G.VERSIONE, righe: q('SELECT foglio, count(*) n FROM righe GROUP BY foglio'), byte: this.ctx.storage.sql.databaseSize, conta: this.S.conta, rinviate: q('SELECT count(*) n FROM rinviate')[0].n });
    if (p === 'vuota' && post) return si({ ok: true });   // giro a vuoto: misura solo la rete
    if (p === 'misure') {
      q('CREATE TABLE IF NOT EXISTS misure (id INTEGER PRIMARY KEY, quando INTEGER, dati TEXT)');
      if (post) { if (corpo.length > 20000) return si({ ok: false }); JSON.parse(corpo); q('INSERT INTO misure (quando, dati) VALUES (?, ?)', Date.now(), corpo); q('DELETE FROM misure WHERE id <= (SELECT max(id) FROM misure) - 50'); return si({ ok: true }); }
      return si(q('SELECT quando, dati FROM misure ORDER BY id DESC').map(x => ({ quando: new Date(x.quando).toISOString(), ...JSON.parse(x.dati) })));
    }
    if (p === 'giro' && post) { this.gira(() => this.G.giroNotifiche()); await this.spedisci(); return si({ ok: true }); }
    if (p === 'mattino' && post) { this.gira(() => this.G.controlloGiornaliero()); return si({ ok: true }); }
    if (p === 'ricomincia' && post) {   // tutto come il primo giorno
      this.ctx.storage.transactionSync(() => ['fogli', 'righe', 'proprieta', 'cassa', 'posta', 'rinviate'].forEach(t => q('DELETE FROM ' + t))); this.apri(); return si({ ok: true });
    }
    return new Response('Non trovato', { status: 404 });
  }
}
