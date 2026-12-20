// Il cerchio dei ritiri – DatiProva.gs – versione 3.0 (20/12/2026), va con Code.gs 3.0
// Storia: 2.1 tre ritiri, persone, piatti e passaggi di prova · 2.2 cellulari nel formato del nuovo campo ("+39 340 000 0101") · 3.0 colonna Email (alcuni hanno cellulare e email)
/**
 * DATI DI PROVA per "Il cerchio dei ritiri".
 * Si incolla in Apps Script come SECONDO file (+ accanto a "File" → Script → nome "DatiProva"),
 * senza toccare Code.gs. Poi in alto si sceglie la funzione e si preme Esegui:
 *   - riempiDatiProva : aggiunge 3 ritiri conclusi (marzo, giugno, settembre 2026), 26 persone
 *                       fittizie (alcune tornano, altre no), le partecipazioni, i menu con ingredienti
 *                       e i passaggi auto (ritrovi comuni, chi sale a metà strada, richieste rimaste senza
 *                       passaggio), anche 4 passaggi nel ritiro in corso, per vedere la scheda Passaggi.
 *   - svuotaDatiProva : toglie tutto quello che ha aggiunto riempiDatiProva (righe con "prova"
 *                       nell'ID del ritiro o nel codice persona). Il ritiro in corso e i dati veri restano.
 * Finita la prova si può cancellare questo file.
 */
const PROVA_RITIRI = [
  { id: 'R-2026-03-20-prova', titolo: 'Equinozio di primavera', argomento: 'Risvegliare il seme: cerchi, tamburo e lavoro con la terra.',
    dal: '2026-03-20', al: '2026-03-22', posto: 'Sacre Terre' },
  { id: 'R-2026-06-19-prova', titolo: 'Solstizio nel bosco', argomento: 'La notte più corta: fuoco, canto e meditazione tra gli alberi.',
    dal: '2026-06-19', al: '2026-06-21', posto: 'Pian della Castagna' },
  { id: 'R-2026-09-25-prova', titolo: "Equinozio d'autunno", argomento: 'Raccogliere e lasciare andare: viaggio sciamanico e cerchio di gratitudine.',
    dal: '2026-09-25', al: '2026-09-27', posto: 'Casa al Giogo' }
];
// nome, contatto, alimentazione, intolleranze, gravità, consenso a tenere i dati, a quali ritiri (0, 1, 2), persone ai pasti
const PROVA_PERSONE = [
  ['Elena Ferri', '+39 340 000 0101', 'vegetariano', 'lattosio', 'lieve', true, [0, 1, 2], 1],
  ['Marco Bellini', 'marco.bellini@esempio.it', 'tutto', '', '', false, [0, 1, 2], 2],
  ['Silvia Conti', '+39 340 000 0102', 'vegano', '', '', true, [0, 1, 2], 1],
  ['Roberto Vigna', '+39 340 000 0103', 'tutto', 'celiachia', 'tracce', true, [0, 2], 1],
  ['Tiziana Moro', 'tiziana.moro@esempio.it', 'carne_poco', '', '', false, [1, 2], 1],
  ['Jonah Ricci', '+39 340 000 0104', 'vegetariano', '', '', true, [0, 1], 1],
  ['Martina Galli', '+39 340 000 0105', 'vegano', 'frutta_guscio', 'lieve', true, [1, 2], 1],
  ['Hilary Sartori', 'hilary.s@esempio.it', 'tutto', '', '', false, [0], 1],
  ['Sonia De Luca', '+39 340 000 0106', 'vegetariano', 'glutine', 'lieve', true, [0, 1, 2], 1],
  ['Claudio Fontana', '+39 340 000 0107', 'tutto', '', '', false, [2], 2],
  ['Francesca Neri', '+39 340 000 0108', 'carne_poco', 'lattosio', 'lieve', true, [0, 1], 1],
  ['Franca Rinaldi', 'franca.r@esempio.it', 'tutto', '', '', false, [1], 1],
  ['Luca Marchetti', '+39 340 000 0109', 'vegano', '', '', true, [0, 2], 1],
  ['Giulia Testa', '+39 340 000 0110', 'vegetariano', '', '', false, [0], 1],
  ['Andrea Pellegrini', 'andrea.p@esempio.it', 'tutto', '', '', true, [1, 2], 1],
  ['Chiara Villa', '+39 340 000 0111', 'vegetariano', 'celiachia', 'tracce', true, [2], 1],
  ['Paolo Serra', '+39 340 000 0112', 'tutto', '', '', false, [0, 1], 3],
  ['Anna Lombardi', '+39 340 000 0113', 'vegano', 'altro', 'lieve', true, [0, 1, 2], 1],
  ['Davide Greco', 'davide.greco@esempio.it', 'carne_poco', '', '', false, [2], 1],
  ['Irene Barbieri', '+39 340 000 0114', 'vegetariano', '', '', true, [1], 1],
  ['Stefano Riva', '+39 340 000 0115', 'tutto', 'lattosio', 'lieve', false, [0], 1],
  ['Valentina Gatti', '+39 340 000 0116', 'vegetariano', '', '', true, [1, 2], 1],
  ['Matteo Longo', 'matteo.longo@esempio.it', 'tutto', '', '', false, [2], 1],
  ['Noemi Fabbri', '+39 340 000 0117', 'vegano', 'glutine', 'lieve', true, [0, 1], 1],
  ['Giorgio Caruso', '+39 340 000 0118', 'tutto', '', '', false, [1], 2],
  ['Laura Monti', '+39 340 000 0119', 'vegetariano', '', '', true, [0, 2], 1]
];
const PROVA_NOTE = { 'Anna Lombardi': 'niente sedano', 'Roberto Vigna': 'porta il suo pane' };
// pasto, portata, piatto, chi, ingredienti
const PROVA_MENU = [
  [ // Equinozio di primavera
    ['Venerdì sera', 'Primo', 'Zuppa di lenticchie e verdure', 'Elena Ferri', 'lenticchie, carote, sedano, cipolla, pomodoro, olio, sale, erbe aromatiche'],
    ['Venerdì sera', 'Secondo', 'Frittata di zucchine', 'Sonia De Luca', 'uova, zucchine, cipolla, parmigiano, olio, sale'],
    ['Sabato pranzo', 'Primo', 'Pasta al pesto', 'Marco Bellini', 'pasta, pesto, patate, fagiolini, olio'],
    ['Sabato pranzo', 'Secondo', 'Hummus con verdure crude', 'Silvia Conti', 'ceci, sesamo, limone, aglio, olio, carote, sedano'],
    ['Sabato sera', 'Primo', 'Risotto agli asparagi', 'Jonah Ricci', 'riso, asparagi, cipolla, brodo vegetale, burro, parmigiano, vino'],
    ['Sabato sera', 'Secondo', 'Polpette di ceci al forno', 'Luca Marchetti', 'ceci, pane, prezzemolo, aglio, cumino, olio, sale'],
    ['Sabato sera', 'Dolce', 'Torta di mele', 'Francesca Neri', 'farina, mele, uova, zucchero, burro, lievito per dolci, limone'],
    ['Domenica pranzo', 'Piatto unico', 'Cous cous di verdure e ceci', 'Anna Lombardi', 'cous cous, zucchine, peperoni, carote, ceci, curry, olio'],
    ['Domenica pranzo', 'Resti', 'Si finisce quello che avanza', 'Tutti', '']
  ],
  [ // Solstizio nel bosco
    ['Venerdì sera', 'Primo', 'Zuppa di lenticchie e verdure', 'Elena Ferri', 'lenticchie, carote, sedano, cipolla, pomodoro, olio, sale'],
    ['Venerdì sera', 'Secondo', 'Tofu alla piastra con salsa di soia', 'Martina Galli', 'tofu, salsa di soia, zenzero, sesamo, olio'],
    ['Sabato pranzo', 'Primo', 'Insalata di farro', 'Valentina Gatti', 'farro, pomodoro, cetrioli, olive, basilico, feta, olio'],
    ['Sabato pranzo', 'Secondo', 'Pollo al limone e rosmarino', 'Marco Bellini', 'pollo, limone, rosmarino, aglio, olio, sale'],
    ['Sabato sera', 'Primo', 'Pasta al pomodoro e basilico', 'Paolo Serra', 'pasta, pomodoro, basilico, aglio, olio, sale'],
    ['Sabato sera', 'Secondo', 'Verdure grigliate', 'Silvia Conti', 'melanzane, zucchine, peperoni, olio, sale, erbe aromatiche'],
    ['Sabato sera', 'Dolce', 'Macedonia di frutta', 'Irene Barbieri', 'frutta, limone, zucchero'],
    ['Domenica pranzo', 'Piatto unico', 'Riso con curry di verdure', 'Andrea Pellegrini', 'riso, latte di cocco, curry, zucchine, carote, piselli, cipolla'],
    ['Domenica pranzo', 'Resti', 'Si finisce quello che avanza', 'Tutti', '']
  ],
  [ // Equinozio d'autunno
    ['Venerdì sera', 'Primo', 'Vellutata di zucca', 'Laura Monti', 'zucca, patate, cipolla, brodo vegetale, olio, sale, noce moscata'],
    ['Venerdì sera', 'Secondo', 'Frittata di zucchine', 'Sonia De Luca', 'uova, zucchine, cipolla, parmigiano, olio, sale'],
    ['Sabato pranzo', 'Primo', 'Pasta al pesto', 'Marco Bellini', 'pasta, pesto, patate, fagiolini, olio'],
    ['Sabato pranzo', 'Secondo', 'Polpette di lenticchie', 'Luca Marchetti', 'lenticchie, pane, cipolla, prezzemolo, olio, sale'],
    ['Sabato sera', 'Primo', 'Risotto ai funghi', 'Claudio Fontana', 'riso, funghi, cipolla, brodo vegetale, burro, parmigiano, vino'],
    ['Sabato sera', 'Secondo', 'Spezzatino di manzo con patate', 'Roberto Vigna', 'manzo, patate, carote, cipolla, vino, olio, sale'],
    ['Sabato sera', 'Dolce', 'Torta di mele', 'Elena Ferri', 'farina, mele, uova, zucchero, burro, lievito per dolci, limone'],
    ['Domenica pranzo', 'Piatto unico', 'Cous cous di verdure e ceci', 'Anna Lombardi', 'cous cous, zucchine, peperoni, carote, ceci, curry, olio'],
    ['Domenica pranzo', 'Resti', 'Si finisce quello che avanza', 'Tutti', '']
  ]
];

// per ritiro: offro/cerco, nome, da dove, tratta, andata, ritorno, posti, passeggeri, note
// Situazioni: auto piene con ritrovo comune, chi sale a metà strada, solo andata o solo ritorno,
// richieste soddisfatte e richieste rimaste senza passaggio, auto partite vuote.
// chi ha dato anche l'email oltre al cellulare
const PROVA_EMAIL = { 'Elena Ferri': 'elena.ferri@esempio.it', 'Sonia De Luca': 'sonia.deluca@esempio.it', 'Anna Lombardi': 'anna.l@esempio.it',
  'Luca Marchetti': 'luca.marchetti@esempio.it', 'Claudio Fontana': 'claudio.f@esempio.it', 'Laura Monti': 'laura.monti@esempio.it' };
const emailProva = (nome, contatto) => /@/.test(contatto || '') ? contatto : (PROVA_EMAIL[nome] || '');
const PROVA_PASSAGGI = [
  [ // Equinozio di primavera (Sacre Terre)
    ['offro', 'Marco Bellini', 'Torino, Porta Susa', 'andata e ritorno', 'venerdì alle 15', 'domenica dopo pranzo', 3, 'Elena Ferri, Sonia De Luca, Paolo Serra', 'Ritrovo per tutti davanti all\'ingresso di Porta Susa, lato corso Bolzano.'],
    ['offro', 'Luca Marchetti', 'Milano, Lambrate', 'andata e ritorno', 'venerdì alle 14', 'domenica alle 16', 4, 'Giulia Testa, Noemi Fabbri (andata)', 'Passo da Pavia: chi è lì può salire al casello.'],
    ['offro', 'Roberto Vigna', 'Genova, Brignole', 'andata', 'venerdì alle 16', '', 2, 'Anna Lombardi', 'Torno lunedì, quindi solo andata.'],
    ['offro', 'Stefano Riva', 'Alessandria', 'andata e ritorno', 'venerdì alle 17', 'domenica alle 15', 3, '', ''],
    ['cerco', 'Elena Ferri', 'Torino', 'andata e ritorno', '', '', 1, '', 'Vengo con lo zaino grande e il tamburo.'],
    ['cerco', 'Sonia De Luca', 'Torino, Lingotto', 'andata e ritorno', '', '', 1, '', 'Posso arrivare a Porta Susa.'],
    ['cerco', 'Paolo Serra', 'Torino', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Anna Lombardi', 'Genova', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Noemi Fabbri', 'Pavia', 'ritorno', '', '', 1, '', 'All\'andata mi accompagnano, mi serve il ritorno.'],
    ['cerco', 'Hilary Sartori', 'Savona', 'andata e ritorno', '', '', 1, '', 'Nessuno parte dalla mia zona: arrivo in treno ad Alessandria?'] ],
  [ // Solstizio nel bosco (Pian della Castagna)
    ['offro', 'Marco Bellini', 'Torino, Porta Susa', 'andata e ritorno', 'venerdì alle 15', 'domenica alle 17', 3, 'Elena Ferri, Silvia Conti (andata), Paolo Serra', 'Stesso ritrovo dell\'altra volta: Porta Susa, lato corso Bolzano.'],
    ['offro', 'Andrea Pellegrini', 'Milano, Famagosta', 'andata e ritorno', 'venerdì alle 13', 'domenica alle 15', 3, 'Martina Galli, Valentina Gatti, Irene Barbieri', 'Ci troviamo al parcheggio del metrò Famagosta.'],
    ['offro', 'Paolo Serra', 'Torino, Lingotto', 'ritorno', '', 'domenica dopo pranzo', 2, 'Silvia Conti (ritorno)', 'All\'andata vado con Marco, al ritorno ho la mia macchina.'],
    ['offro', 'Giorgio Caruso', 'Ovada', 'andata e ritorno', 'venerdì alle 18', 'domenica sera', 2, 'Franca Rinaldi', 'Passo da Novi Ligure verso le 17:30.'],
    ['cerco', 'Elena Ferri', 'Torino', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Silvia Conti', 'Torino', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Martina Galli', 'Milano', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Franca Rinaldi', 'Novi Ligure', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Jonah Ricci', 'Bologna', 'andata e ritorno', '', '', 1, '', 'Se nessuno passa, prendo il treno per Genova.'] ],
  [ // Equinozio d'autunno (Casa al Giogo)
    ['offro', 'Marco Bellini', 'Torino, Porta Susa', 'andata e ritorno', 'venerdì alle 15', 'domenica dopo pranzo', 3, 'Elena Ferri, Sonia De Luca', 'Porta Susa, come sempre.'],
    ['offro', 'Claudio Fontana', 'Genova, Principe', 'andata e ritorno', 'venerdì alle 17', 'domenica alle 18', 2, 'Chiara Villa, Roberto Vigna', 'Ritrovo in piazza Acquaverde.'],
    ['offro', 'Luca Marchetti', 'Milano, Lambrate', 'andata e ritorno', 'venerdì alle 14', 'domenica alle 16', 4, 'Laura Monti, Matteo Longo, Davide Greco (andata)', ''],
    ['offro', 'Andrea Pellegrini', 'Milano, Famagosta', 'andata e ritorno', 'venerdì alle 13', 'domenica alle 15', 3, 'Valentina Gatti, Martina Galli, Davide Greco (ritorno)', 'Ci troviamo al parcheggio del metrò Famagosta.'],
    ['cerco', 'Elena Ferri', 'Torino', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Chiara Villa', 'Genova', 'andata e ritorno', '', '', 1, '', ''],
    ['cerco', 'Roberto Vigna', 'Genova, Nervi', 'andata e ritorno', '', '', 1, '', 'Stavolta senza macchina.'],
    ['cerco', 'Tiziana Moro', 'Asti', 'andata e ritorno', '', '', 1, '', 'Asti è fuori strada per tutti: qualcuno passa di lì?'],
    ['cerco', 'Laura Monti', 'Milano', 'andata', '', '', 1, '', ''] ]
];
// passaggi del ritiro IN CORSO (scheda Passaggi della pagina): spariscono con svuotaDatiProva
const PROVA_PASSAGGI_ORA = [
  ['offro', 'Marco Bellini', 'Torino, Porta Susa', 'andata e ritorno', 'venerdì alle 15', 'domenica dopo pranzo', 3, 'Elena Ferri', 'Porta Susa, lato corso Bolzano.'],
  ['offro', 'Luca Marchetti', 'Milano, Lambrate', 'andata', 'venerdì alle 14', '', 3, '', 'Al ritorno resto un giorno in più.'],
  ['cerco', 'Silvia Conti', 'Torino', 'andata e ritorno', '', '', 1, '', ''],
  ['cerco', 'Tiziana Moro', 'Asti', 'andata e ritorno', '', '', 1, '', 'Anche solo fino ad Alessandria va bene.']
];

function riempiDatiProva() {
  svuotaDatiProva(true);
  const ss = SpreadsheetApp.getActive();
  const shR = ss.getSheetByName(F_RITIRI), shP = ss.getSheetByName(F_PERSONE), shA = ss.getSheetByName(F_PART), shM = ss.getSheetByName(F_MENU_ARCH);
  if (!shR || !shP || !shA || !shM) throw new Error('Prima: menu Cerchio → Prepara il foglio.');
  const tab = leggiIngredienti();
  const righeP = [], righeA = [];
  const iscr = PROVA_RITIRI.map(() => []);
  PROVA_PERSONE.forEach((p, k) => {
    const cod = 'P-prova' + ('0' + (k + 1)).slice(-2);
    const [nome, contatto, alim, intol, grav, tieni, rit, persone] = p;
    rit.forEach(i => iscr[i].push({ cod, nome, alim, intol, persone }));
    const prima = PROVA_RITIRI[rit[0]].dal, ultima = PROVA_RITIRI[rit[rit.length - 1]].dal;
    const giorno = (d, meno) => Utilities.formatDate(new Date(new Date(d + 'T12:00:00').getTime() - meno * 864e5), 'Europe/Rome', 'yyyy-MM-dd');
    righeP.push([cod, nome, contatto, giorno(prima, 10 + k % 7), giorno(ultima, 3 + k % 9), rit.length,
      tieni ? 'sì' : 'no', tieni ? alim : '', tieni ? intol : '', tieni ? grav : '', tieni ? (PROVA_NOTE[nome] || '') : '', emailProva(nome, contatto)]);
    rit.forEach(i => { const R = PROVA_RITIRI[i];
      righeA.push([R.id, R.titolo, R.dal, cod, nome, persone, 'Venerdì sera|Sabato pranzo|Sabato sera|Domenica pranzo', giorno(R.dal, 5 + k % 12), 'prova' + i + '-' + (k + 1)]); });
  });
  const righeR = PROVA_RITIRI.map((R, i) => {
    const l = iscr[i], n = x => x.persone;
    const somma = f => l.filter(f).reduce((s, x) => s + n(x), 0);
    return [R.id, R.titolo, R.argomento, R.dal, R.al, R.posto, 'concluso', l.length, somma(() => true),
      somma(x => x.alim === 'vegetariano' || x.alim === 'vegano'), somma(x => x.alim === 'vegano'),
      somma(x => /celiachia|glutine/.test(x.intol)), somma(x => /lattosio/.test(x.intol)), R.dal, R.al];
  });
  const righeM = [];
  PROVA_MENU.forEach((menu, i) => menu.forEach(m => {
    const c = m[4] ? classifica(m[4], tab) : null;
    righeM.push([PROVA_RITIRI[i].id, PROVA_RITIRI[i].titolo, m[0], m[1], m[2], m[3], c ? c.sig.join(' ') : '', m[4], testoProposta(c), 'approvato']);
  }));
  const metti = (sh, righe) => { if (righe.length) sh.getRange(sh.getLastRow() + 1, 1, righe.length, righe[0].length).setValues(righe); };
  const righePa = [], contatto = {};
  PROVA_PERSONE.forEach(p => contatto[p[0]] = p[1]);
  PROVA_PASSAGGI.forEach((l, i) => l.forEach((x, k) => { const R = PROVA_RITIRI[i];
    righePa.push([R.id, R.titolo, 'prova' + i + '-' + (k + 1), x[0], x[1], contatto[x[1]] || '', x[2], x[3], x[4], x[5], x[6], x[8] || '', x[7], R.dal, '', emailProva(x[1], contatto[x[1]])]); }));
  const pa = foglioPassaggi(), oggi = Utilities.formatDate(new Date(), 'Europe/Rome', 'dd/MM HH:mm');
  const righeOra = PROVA_PASSAGGI_ORA.map((x, k) => ['prova-' + (k + 1), x[0], x[1], contatto[x[1]] || '', x[2], x[3], x[4], x[5], x[6], x[8] || '', x[7], 'prova', oggi, '', emailProva(x[1], contatto[x[1]])]);
  metti(shR, righeR); metti(shP, righeP); metti(shA, righeA); metti(shM, righeM); metti(foglioPassaggiArchivio(), righePa); metti(pa, righeOra);
  svuotaCache();
  try { SpreadsheetApp.getUi().alert('Fatto: 3 ritiri di prova, ' + righeP.length + ' persone, ' + righeA.length + ' partecipazioni, ' + righeM.length + ' piatti, ' + righePa.length + ' passaggi nei ritiri conclusi e ' + righeOra.length + ' nel ritiro in corso. Guarda la scheda Statistiche della pagina. Per toglierli: svuotaDatiProva.'); } catch (e) { }
}

function svuotaDatiProva(zitto) {
  const ss = SpreadsheetApp.getActive();
  [[F_RITIRI, 0], [F_PERSONE, 0], [F_PART, 0], [F_MENU_ARCH, 0], [F_PASS_ARCH, 0], [F_PASS, 0]].forEach(([nome, col]) => {
    const sh = ss.getSheetByName(nome);
    if (!sh || sh.getLastRow() < 2) return;
    const v = sh.getDataRange().getValues();
    for (let i = v.length - 1; i >= 1; i--) if (/prova/i.test(String(v[i][col]))) sh.deleteRow(i + 1);
  });
  svuotaCache();
  if (zitto !== true) try { SpreadsheetApp.getUi().alert('Fatto: i dati di prova sono stati tolti.'); } catch (e) { }
}
