/* Persone inventate per la prova: 24 già iscritte al ritiro, più Nora che deve ancora chiedere di venire. Password uguale per tutti: "tamtam-prova". */
export const PASSWORD = 'tamtam-prova';
const NOMI = ['Ada', 'Bruno', 'Carla', 'Dino', 'Emma', 'Fabio', 'Gaia', 'Hugo', 'Irene', 'Jacopo', 'Katia', 'Luca', 'Marta', 'Nino', 'Olga', 'Piero', 'Rita', 'Sergio', 'Teresa', 'Ugo', 'Vera', 'Walter', 'Zoe', 'Ivo'];
export function semina(G, S) {
  const oggi = new Date(), g = n => new Date(oggi.getTime() + n * 864e5).toISOString().slice(0, 10), sh = S.servizi.SpreadsheetApp.getActive();
  G.creaNuovoRitiro({ titolo: 'Ritiro di prova', dal: g(30), al: g(32) });
  const pw = G.pwSalvata(PASSWORD), acc = G.foglioAccount();
  const entra = (nome, email, ruolo) => { const cod = G.registraPersona(nome, '', '', false, '', '', '', '', email); G.aggiungi(acc, [email, cod, nome, pw, ruolo, oggi, oggi, 'sì, ' + g(0), '', 'confermato il ' + g(0)]); return cod; };
  entra('Elio di prova', 'elio@prova.example', '');
  entra('Roberto di prova', 'roberto@prova.example', 'sciamano');
  entra('Nora di prova', 'nora@prova.example', '');
  const isc = sh.getSheetByName('Iscrizioni');
  NOMI.forEach((n, i) => { const nome = n + ' di prova', email = n.toLowerCase() + '@prova.example', cod = entra(nome, email, ''); G.aggiungi(isc, [oggi, 'finta-' + (i + 10), nome, email, 1, 'tutto', '', '', '', '', 'no', cod, 'no', email]); });
  const rad = sh.getSheetByName('Raduno');
  G.scriviVoce(rad, G.VOCE_FZ, G.FZ_TUTTE.join(', '));
  G.scriviVoce(rad, 'Iscrizioni aperte', 'sì');
  G.svuotaCache();
}
