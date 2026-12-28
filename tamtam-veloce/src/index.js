/* Il Tamtam su Cloudflare – PROVA con dati finti. Pagina e file sono "assets"; /api arriva a un solo oggetto nell'Unione Europea,
   che tiene i dati e fa girare Code.gs così com'è. */
import { DurableObject } from 'cloudflare:workers';
import { creaServizi } from './google.js';
import { creaCodice } from './codice.js';
import { semina } from './finti.js';

const TESTA = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' };
const DIECI = 600000;

export default {
  fetch(req, env) {
    const casa = env.LOCALE ? env.FOGLIO : env.FOGLIO.jurisdiction('eu');   // i dati restano nell'Unione Europea (sul computer di prova la scelta non esiste)
    return casa.get(casa.idFromName('tamtam')).fetch(req);
  }
};

export class Foglio extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.apri(); }
  apri() {
    this.S = creaServizi(this.ctx.storage.sql, { proprietario: this.env.PROPRIETARIO || 'elio@prova.example' });
    this.G = creaCodice(this.S.servizi);
    if (!this.S.q("SELECT 1 FROM fogli LIMIT 1").length) this.ctx.storage.transactionSync(() => { this.G.prepara(); if (!this.env.SENZA_FINTI) semina(this.G, this.S); this.S.salva(); });
    this.ctx.blockConcurrencyWhile(async () => { if (this.S.orari().length && await this.ctx.storage.getAlarm() === null) await this.sveglia(); });
  }
  /** Una richiesta: gira tutta insieme, senza che un'altra si infili, e o si salva tutto o niente. */
  gira(f) {
    this.S.attesa.ms = 0;
    try { return this.ctx.storage.transactionSync(() => { const r = f(); this.S.salva(); return r; }); }
    catch (e) { console.error('annullato: ' + (e && e.stack)); this.S.daSpedire.length = 0; this.apri(); throw e; }   // la memoria torna uguale al database
  }
  async fetch(req) {
    const u = new URL(req.url), corpo = req.method === 'POST' ? await req.text() : '';
    try {
      if (u.pathname === '/api') {
        const r = this.gira(() => req.method === 'POST' ? this.G.doPost({ postData: { contents: corpo } }) : this.G.doGet({ parameter: Object.fromEntries(u.searchParams) })).testo;
        const ms = this.S.attesa.ms;
        if (ms) { await this.sveglia(); await new Promise(z => setTimeout(z, ms)); return new Response(r, { headers: TESTA }); }   // la pagina aspetta, ma l'avviso parte anche se intanto si chiude
        if (!this.S.daSpedire.length) return new Response(r, { headers: TESTA });
        const spedite = this.spedisci();
        if (!/"a":"provaNotifica"/.test(corpo)) { this.ctx.waitUntil(spedite); return new Response(r, { headers: TESTA }); }
        const c = await spedite, ok = c.some(x => x >= 200 && x < 300);   // "Mandami una prova" aspetta la risposta vera
        return new Response(ok ? r : JSON.stringify({ ok: false, errore: 'L\'avviso non è partito (risposta ' + c.join(', ') + '). Spegni e riaccendi le notifiche, poi riprova.' }), { headers: TESTA });
      }
      return this.prova(u, req.method, corpo);
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, errore: 'Qualcosa non ha funzionato, riprova.' }), { headers: TESTA });
    }
  }
  /** Solo per la prova: niente dati veri. */
  async prova(u, metodo, corpo) {
    const si = o => new Response(JSON.stringify(o), { headers: TESTA }), q = this.S.q;
    if (u.pathname === '/prova/posta') return si(q('SELECT quando, oggetto, testo FROM posta WHERE a = ? ORDER BY id DESC LIMIT 3', u.searchParams.get('email') || '-'));
    if (u.pathname === '/prova/stato') return si({ versione: this.G.VERSIONE, righe: q('SELECT foglio, count(*) n FROM righe GROUP BY foglio'), byte: this.ctx.storage.sql.databaseSize, conta: this.S.conta, rinviate: q('SELECT count(*) n FROM rinviate')[0].n });
    if (u.pathname === '/prova/vuota' && metodo === 'POST') return si({ ok: true });   // giro a vuoto: misura solo la rete
    if (u.pathname === '/prova/misure') {
      q('CREATE TABLE IF NOT EXISTS misure (id INTEGER PRIMARY KEY, quando INTEGER, dati TEXT)');
      if (metodo === 'POST') { if (corpo.length > 20000) return si({ ok: false }); JSON.parse(corpo); q('INSERT INTO misure (quando, dati) VALUES (?, ?)', Date.now(), corpo); q('DELETE FROM misure WHERE id <= (SELECT max(id) FROM misure) - 50'); return si({ ok: true }); }
      return si(q('SELECT quando, dati FROM misure ORDER BY id DESC').map(x => ({ quando: new Date(x.quando).toISOString(), ...JSON.parse(x.dati) })));
    }
    if (u.pathname === '/prova/giro' && metodo === 'POST') { this.gira(() => this.G.giroNotifiche()); await this.spedisci(); return si({ ok: true }); }
    if (u.pathname === '/prova/mattino' && metodo === 'POST') { this.gira(() => this.G.controlloGiornaliero()); return si({ ok: true }); }
    if (u.pathname === '/prova/ricomincia' && metodo === 'POST') {   // tutto come il primo giorno
      this.ctx.storage.transactionSync(() => ['fogli', 'righe', 'proprieta', 'cassa', 'posta', 'rinviate'].forEach(t => q('DELETE FROM ' + t))); this.apri(); return si({ ok: true });
    }
    return new Response('Non trovato', { status: 404 });
  }
  async spedisci() {
    const l = this.S.daSpedire.splice(0);
    if (!l.length) return [];
    const c = await Promise.all(l.map(r => fetch(r.url, { method: 'POST', headers: { ...r.headers, 'content-type': r.contentType }, body: Uint8Array.from(r.payload, b => b & 255) })
      .then(x => { x.body && x.body.cancel(); return x.status; }, () => 0)));
    const via = l.filter((_, i) => c[i] === 404 || c[i] === 410).map(r => r.url);
    if (via.length) this.gira(() => { const sh = this.S.servizi.SpreadsheetApp.getActive().getSheetByName('Telefoni'), m = {}; this.G.valori(sh).forEach(r => { if (via.includes(String(r[2]))) m[r[0]] = 1; }); this.G.segnaTelefoni(m, {}); });
    return c;
  }
  /** La prossima sveglia: il giro di ogni 10 minuti, o prima se c'è un avviso rinviato. */
  async sveglia() {
    const P = this.S.servizi.PropertiesService.getScriptProperties(), r = this.S.q('SELECT min(quando) q FROM rinviate')[0].q;
    let g = Number(P.getProperty('PROSSIMO_GIRO')) || 0;
    if (!g) P.setProperty('PROSSIMO_GIRO', g = Date.now() + DIECI);
    await this.ctx.storage.setAlarm(r ? Math.min(r, g) : g);
  }
  /** Al posto dei timer di Google: ogni 10 minuti gli avvisi, e una volta al giorno dopo le 7 il controllo del mattino. */
  async alarm() {
    const adesso = Date.now(), P = this.S.servizi.PropertiesService.getScriptProperties();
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
    await this.sveglia();
    await this.spedisci();
  }
}
