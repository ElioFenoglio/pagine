/* I servizi di Google che Code.gs usa, rifatti sul database SQLite di Cloudflare (Durable Object).
   Tutto è sincrono come su Google: una richiesta alla volta, quindi il lucchetto non serve.
   Una scheda del foglio = righe nella tabella "righe"; in memoria resta una copia, e alla fine si scrivono solo le righe cambiate. */
import crypto from 'node:crypto';

const inTesto = riga => JSON.stringify(riga.map(v => v instanceof Date ? { d: v.getTime() } : v));
const daTesto = s => JSON.parse(s).map(v => v && typeof v === 'object' ? new Date(v.d) : v);
const vuota = v => v === '' || v == null;

export function creaServizi(sql, cfg) {
  const conta = { lette: 0, scritte: 0 };
  const q = (testo, ...x) => { const c = sql.exec(testo, ...x), r = c.toArray(); conta.lette += c.rowsRead; conta.scritte += c.rowsWritten; return r; };
  q('CREATE TABLE IF NOT EXISTS fogli (libro TEXT, nome TEXT, ordine REAL, PRIMARY KEY (libro, nome)) WITHOUT ROWID');
  q('CREATE TABLE IF NOT EXISTS righe (foglio TEXT, id REAL, dati TEXT, PRIMARY KEY (foglio, id)) WITHOUT ROWID');
  q('CREATE TABLE IF NOT EXISTS proprieta (k TEXT PRIMARY KEY, v TEXT) WITHOUT ROWID');
  q('CREATE TABLE IF NOT EXISTS cassa (k TEXT PRIMARY KEY, v TEXT, fino INTEGER) WITHOUT ROWID');
  q('CREATE TABLE IF NOT EXISTS posta (id INTEGER PRIMARY KEY, quando INTEGER, a TEXT, oggetto TEXT, testo TEXT, risposta TEXT, tent INTEGER DEFAULT 0)');
  try { q('ALTER TABLE posta ADD COLUMN tent INTEGER DEFAULT 0'); } catch (e) { }   // archivi creati prima

  /* ---------- il foglio principale: in memoria, con le sole righe cambiate da scrivere ---------- */
  class Foglio {
    constructor(nome, nuovo) { this.nome = nome; this.r = null; this.via = []; if (nuovo) this.r = []; }
    get d() {
      if (!this.r) this.r = q('SELECT id, dati FROM righe WHERE foglio = ? ORDER BY id', this.nome).map(x => ({ id: x.id, v: daTesto(x.dati), s: x.dati }));
      return this.r;
    }
    pulisci() { const d = this.d; while (d.length && d[d.length - 1].v.every(vuota)) this.via.push(d.pop()); }
    larghezza() { let n = 1; for (const x of this.d) if (x.v.length > n) n = x.v.length; return n; }
    salva() {
      if (!this.r) return;
      for (const x of this.via) if (x.s !== undefined) q('DELETE FROM righe WHERE foglio = ? AND id = ?', this.nome, x.id);
      this.via = [];
      for (const x of this.r) if (x.c || x.s === undefined) {
        const s = inTesto(x.v); x.c = false;
        if (s !== x.s) { q('INSERT OR REPLACE INTO righe (foglio, id, dati) VALUES (?, ?, ?)', this.nome, x.id, s); x.s = s; }
      }
    }
    getName() { return this.nome; }
    getLastRow() { this.pulisci(); return this.d.length; }
    getLastColumn() { return this.larghezza(); }
    getMaxRows() { return this.d.length + 1000; }
    getMaxColumns() { return Math.max(26, this.larghezza()); }
    insertRowsAfter() { return this; }
    insertColumnsAfter() { return this; }
    setFrozenRows() { return this; }
    setConditionalFormatRules() { return this; }
    getDataRange() { this.pulisci(); return this.getRange(1, 1, Math.max(1, this.d.length), this.larghezza()); }
    getRange(r, c, nr, nc) {
      if (typeof r === 'string') return new Zona(this, 1, 1, 0, 0);   // colonne intere: servono solo per i formati
      if (!(r >= 1 && c >= 1) || nr !== undefined && !(nr >= 1) || nc !== undefined && !(nc >= 1)) throw new Error('Il numero di righe o colonne deve essere almeno 1');
      return new Zona(this, r, c, nr || 1, nc || 1);
    }
    fino(n) { const d = this.d; while (d.length < n) d.push({ id: d.length ? Math.floor(d[d.length - 1].id) + 1 : 1, v: [] }); }
    insertRowAfter(r) {
      this.fino(r); const d = this.d, a = d[r - 1].id, b = d[r] ? d[r].id : Math.floor(a) + 2, id = (a + b) / 2;
      if (!(id > a && id < b)) { d.forEach((x, i) => { this.via.push({ id: x.id, s: x.s }); x.id = i + 1; x.s = undefined; }); return this.insertRowAfter(r); }   // finito lo spazio fra due righe: si rinumera
      d.splice(r, 0, { id, v: [] }); return this;
    }
    deleteRows(da, n) { if (!(n >= 1)) throw new Error('righe'); this.via.push(...this.d.splice(da - 1, n)); }
    deleteRow(r) { this.deleteRows(r, 1); }
    leggi(r, c, nr, nc) {
      const d = this.d, out = [];
      for (let i = 0; i < nr; i++) { const v = (d[r - 1 + i] || {}).v || [], riga = []; for (let j = 0; j < nc; j++) { const x = v[c - 1 + j]; riga.push(x == null ? '' : x); } out.push(riga); }
      return out;
    }
    scrivi(r, c, v) {
      this.fino(r + v.length - 1);
      v.forEach((riga, i) => { const x = this.d[r - 1 + i]; x.c = true; while (x.v.length < c - 1) x.v.push(''); riga.forEach((y, j) => { x.v[c - 1 + j] = y; }); });
    }
  }
  /* ---------- i brani: tanti pezzi grandi, letti e scritti direttamente nel database ---------- */
  class FoglioGrande extends Foglio {
    constructor(libro, nome) { super(nome); this.libro = libro; this.f = libro + '/' + nome; }
    salva() { }
    getMaxRows() { return 1e6; }
    leggi(r, c, nr) {
      const m = new Map(q('SELECT id, dati FROM righe WHERE foglio = ? AND id >= ? AND id < ?', this.f, r, r + nr).map(x => [x.id, daTesto(x.dati)]));
      return Array.from({ length: nr }, (_, i) => [(m.get(r + i) || [''])[0]]);
    }
    scrivi(r, c, v) { v.forEach((riga, i) => q('INSERT OR REPLACE INTO righe (foglio, id, dati) VALUES (?, ?, ?)', this.f, r + i, inTesto(riga))); }
  }
  class Zona {
    constructor(f, r, c, nr, nc) { Object.assign(this, { f, r, c, nr, nc, fmt: null }); }
    getValues() { return this.f.leggi(this.r, this.c, this.nr, this.nc); }
    getValue() { return this.getValues()[0][0]; }
    setNumberFormats(m) { this.fmt = m; return this; }
    setNumberFormat() { return this; }
    setFontWeight() { return this; }
    setValues(v) {
      if (v.length !== this.nr || v.some(r => r.length !== this.nc)) throw new Error('I dati non hanno la misura dell\'intervallo');
      this.f.scrivi(this.r, this.c, v.map((riga, i) => riga.map((x, j) => {
        if (x == null) return '';
        if (typeof x === 'string' && x.length > 50000) throw new Error('Più di 50000 caratteri in una cella');
        return this.fmt && this.fmt[i][j] === '@' && typeof x !== 'string' ? String(x) : x; })));
      return this;
    }
    setValue(x) { return this.setValues([[x]]); }
    clearContent() { this.f.scrivi(this.r, this.c, Array.from({ length: this.nr }, () => Array(this.nc).fill(''))); return this; }
    getSheet() { return this.f; }
    getRow() { return this.r; }
    getColumn() { return this.c; }
    getLastColumn() { return this.c + this.nc - 1; }
  }
  const fogli = q("SELECT nome FROM fogli WHERE libro = '' ORDER BY ordine").map(x => new Foglio(x.nome));
  const attivo = {
    getSheetByName: n => fogli.find(f => f.nome === n) || null, getSheets: () => fogli.slice(),
    insertSheet: n => { const f = new Foglio(n, true); fogli.push(f); q("INSERT INTO fogli VALUES ('', ?, ?)", n, Date.now() + fogli.length / 1000); return f; },
    deleteSheet: f => { fogli.splice(fogli.indexOf(f), 1); q("DELETE FROM fogli WHERE libro = '' AND nome = ?", f.nome); q('DELETE FROM righe WHERE foglio = ?', f.nome); },
    toast() { }, getUrl: () => ''
  };
  const libro = id => ({
    getId: () => id, getSheets: () => q('SELECT nome FROM fogli WHERE libro = ? ORDER BY ordine', id).map(x => new FoglioGrande(id, x.nome)),
    insertSheet: n => { q('INSERT INTO fogli VALUES (?, ?, ?)', id, n, Date.now()); return new FoglioGrande(id, n); },
    deleteSheet: f => { q('DELETE FROM fogli WHERE libro = ? AND nome = ?', id, f.nome); q('DELETE FROM righe WHERE foglio = ?', f.f); }
  });
  const nonQui = () => { throw new Error('non disponibile su Cloudflare'); };

  /* ---------- la cassa (CacheService): qui un oggetto fermo da qualche secondo si spegne, quindi codici, tentativi e invii vanno anche nel database ---------- */
  const mem = new Map(), SOLO_MEMORIA = /^(info|accesso|versione)$/;
  const cassa = {
    get: k => {
      let x = mem.get(k);
      if (!x && !SOLO_MEMORIA.test(k)) { x = q('SELECT v, fino FROM cassa WHERE k = ?', k)[0]; if (x) mem.set(k, x); }
      return x && x.fino > Date.now() ? x.v : null;
    },
    put: (k, v, sec) => { const x = { v: String(v), fino: Date.now() + (sec || 600) * 1000 }; mem.set(k, x); if (!SOLO_MEMORIA.test(k)) q('INSERT OR REPLACE INTO cassa VALUES (?, ?, ?)', k, x.v, x.fino); },
    remove: k => { mem.delete(k); if (!SOLO_MEMORIA.test(k)) q('DELETE FROM cassa WHERE k = ?', k); },
    /* le schede "pronte" (f|…) servono solo a risparmiare le letture lente di Google: qui il foglio è già in memoria */
    getAll: l => { const o = {}; l.forEach(k => { const v = k.startsWith('f|') ? null : cassa.get(k); if (v !== null) o[k] = v; }); return o; },
    putAll: (o, sec) => Object.entries(o).forEach(([k, v]) => { if (!k.startsWith('f|')) cassa.put(k, v, sec); }),
    removeAll: l => l.forEach(k => { if (!k.startsWith('f|')) cassa.remove(k); })
  };
  const proprieta = {
    getProperty: k => { const x = q('SELECT v FROM proprieta WHERE k = ?', k)[0]; return x ? x.v : null; },
    setProperty: (k, v) => { q('INSERT OR REPLACE INTO proprieta VALUES (?, ?)', k, String(v)); },
    setProperties: o => Object.entries(o).forEach(([k, v]) => proprieta.setProperty(k, v)),
    deleteProperty: k => { q('DELETE FROM proprieta WHERE k = ?', k); }
  };

  const byte = a => Buffer.from(Array.from(a, b => b & 255)), segnati = b => Array.from(b, x => x > 127 ? x - 256 : x);
  const formati = {};
  const roma = (d, tz) => { const f = formati[tz] || (formati[tz] = new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })), p = {}; for (const x of f.formatToParts(new Date(d))) p[x.type] = x.value; return p; };
  const orari = () => JSON.parse(proprieta.getProperty('ORARI') || '[]');
  const daSpedire = [], attesa = { ms: 0 };
  q('CREATE TABLE IF NOT EXISTS rinviate (id INTEGER PRIMARY KEY, quando INTEGER, dati TEXT)');

  return {
    q, conta, orari, daSpedire, attesa, cassa,
    salva: () => fogli.forEach(f => f.salva()),
    pulisciCassa: () => { const ora = Date.now(); for (const [k, x] of mem) if (x.fino <= ora) mem.delete(k); q('DELETE FROM cassa WHERE fino <= ?', ora); },
    servizi: {
      SpreadsheetApp: { getActive: () => attivo, flush() { }, create: () => libro('brani'), openById: id => id === 'brani' ? libro(id) : nonQui(), getUi: nonQui,
        newConditionalFormatRule: () => { const r = new Proxy({}, { get: (_, k) => k === 'build' ? () => ({}) : () => r }); return r; } },
      Session: { getActiveUser: () => ({ getEmail: () => cfg.proprietario }) },
      ScriptApp: { getOAuthToken: nonQui, getScriptId: nonQui, deleteTrigger() { },
        getProjectTriggers: () => orari().map(n => ({ getHandlerFunction: () => n })),
        newTrigger: n => { const t = { create: () => { const l = orari(); if (!l.includes(n)) proprieta.setProperty('ORARI', JSON.stringify(l.concat(n))); } }; for (const k of ['timeBased', 'everyDays', 'everyMinutes', 'atHour', 'inTimezone']) t[k] = () => t; return t; } },
      PropertiesService: { getScriptProperties: () => proprieta },
      /* Le notifiche partono subito dopo aver risposto: qui si mettono in fila e si dà per buono il "partito";
         chi non risponde più viene tolto quando arriva la risposta vera (vedi index.js). */
      UrlFetchApp: { fetch: nonQui, fetchAll: l => l.map(r => { if (attesa.ms) q('INSERT INTO rinviate (quando, dati) VALUES (?, ?)', Date.now() + attesa.ms, JSON.stringify(r)); else daSpedire.push(r); return { getResponseCode: () => 201 }; }) },
      MailApp: { sendEmail(a, oggetto, testo) { let r = ''; if (a && typeof a === 'object') { oggetto = a.subject; testo = a.body; r = a.replyTo || ''; a = a.to; } q('INSERT INTO posta (quando, a, oggetto, testo, risposta) VALUES (?, ?, ?, ?, ?)', Date.now(), String(a), String(oggetto), String(testo), r); } },
      /* qui non ci si ferma ad aspettare: quello che si spedisce dopo una pausa parte da solo quando è ora (vedi alarm in index.js) */
      Utilities: { sleep(ms) { attesa.ms += Number(ms) || 0; }, getUuid: () => crypto.randomUUID(), DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
        computeDigest: (_, t) => segnati(crypto.createHash('sha256').update(typeof t === 'string' ? Buffer.from(t, 'utf8') : byte(t)).digest()),
        computeHmacSha256Signature: (v, k) => segnati(crypto.createHmac('sha256', byte(k)).update(byte(v)).digest()),
        formatDate: (d, tz, f) => { const p = roma(d, tz); return f.replace('yyyy', p.year).replace('MM', p.month).replace('dd', p.day).replace('HH', p.hour).replace('mm', p.minute).replace(/'T'/, 'T'); } },
      ContentService: { MimeType: { JSON: 'json' }, createTextOutput: t => ({ testo: t, setMimeType() { return this; } }) },
      LockService: { getScriptLock: () => ({ waitLock() { }, tryLock: () => true, releaseLock() { } }) },
      CacheService: { getScriptCache: () => cassa }
    }
  };
}
