/* Portare qui un archivio intero: dal foglio Google (Code.gs 4.5 o più nuovo), da un altro archivio come questo, o da una copia di sicurezza. */
export const ORIGINE = /^https:\/\/(script\.google\.com\/macros\/s\/[\w-]+\/exec|[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/api)$/;
export async function chiedi(da, dati) {
  let r;
  try { r = await fetch(da, { method: 'POST', body: JSON.stringify({ a: 'trasloco', ...dati }), signal: AbortSignal.timeout(170000) }); } catch (e) { throw new Error('L\'archivio di prima non risponde. Riprova.'); }
  let x; try { x = await r.json(); } catch (e) { throw new Error('L\'archivio di prima ha risposto con una pagina d\'errore. Riprova.'); }
  if (!x.ok) throw new Error(x.errore === 'Richiesta sconosciuta' || x.accesso === false ? 'L\'archivio di prima ha un codice vecchio: prima va aggiornato.' : x.errore || 'L\'archivio di prima non ha accettato la richiesta.');
  return x;
}
/** Controlla che ci sia tutto prima di toccare qualcosa. */
export function valido(x) {
  const n = f => (x.fogli.find(y => y.nome === f) || { righe: [] }).righe.length;
  if (!x || x.formato !== 1 || !Array.isArray(x.fogli) || !x.proprieta) throw new Error('Questa non è una copia del Tamtam.');
  if (x.fogli.some(f => typeof f.nome !== 'string' || !Array.isArray(f.righe) || f.righe.some(r => !Array.isArray(r)))) throw new Error('La copia è rovinata.');
  if (n('Raduno') < 2 || n('Account') < 2) throw new Error('Nella copia mancano il ritiro o gli account.');
}
export function metti(q, x) {
  let t = Date.now();
  for (const f of x.fogli) {
    q("INSERT INTO fogli VALUES ('', ?, ?)", f.nome, t++);
    let n = f.righe.length; while (n && f.righe[n - 1].every(v => v === '' || v == null)) n--;
    for (let i = 0; i < n; i++) q('INSERT INTO righe (foglio, id, dati) VALUES (?, ?, ?)', f.nome, i + 1, JSON.stringify(f.righe[i]));
  }
  for (const [k, v] of Object.entries(x.proprieta)) if (/^(PUSH_|POSTA_|PW_ADMIN)/.test(k)) q('INSERT OR REPLACE INTO proprieta VALUES (?, ?)', k, String(v));
}
export function mettiBrano(q, id, da, righe) {
  if (!/^B-[0-9a-f]{8}$/.test(id)) throw new Error('La copia è rovinata.');
  if (da === 1) q('INSERT OR REPLACE INTO fogli VALUES (?, ?, ?)', 'brani', id, Date.now());
  righe.forEach((v, i) => { if (v !== '') q('INSERT OR REPLACE INTO righe (foglio, id, dati) VALUES (?, ?, ?)', 'brani/' + id, da + i, JSON.stringify([v])); });
}
/** Quante righe per scheda: serve a confrontare prima e dopo. */
export const conta = fogli => Object.fromEntries(fogli.map(f => [f.nome, Math.max(0, f.righe.filter(r => r.some(v => v !== '' && v != null)).length - 1)]));
