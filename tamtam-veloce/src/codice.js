// GENERATO da costruisci.py: è Code.gs senza modifiche, dentro una funzione che riceve i servizi al posto di Google.
export function creaCodice({ SpreadsheetApp, Session, ScriptApp, PropertiesService, UrlFetchApp, MailApp, Utilities, ContentService, LockService, CacheService }) {
// L'app dei ritiri – Code.gs – versione 4.5 (28/12/2026)
// Storia: 1.0 nata dal Code.gs 3.0 del "Cerchio dei ritiri", per un foglio Google NUOVO e tutto suo:
//         accesso personale (email + codice di 6 cifre, foglio "Accessi"), "Il mio cammino",
//         contenuti del cerchio (messaggi, meditazioni a distanza, ricordi dei ritiri con cartolina e musiche,
//         gruppi WhatsApp: foglio "Contenuti"), password di Roberto (sciamano), contributi (foglio "Contributi":
//         acconto online, tutto online o tutto al ritiro).
//         1.1 contributo con tre scelte: verso ora l'acconto, verso ora tutto, verso tutto al ritiro;
//         l'organizzatore può segnare "acconto ricevuto, resto al ritiro".
//         2.0 account personali: ognuno entra con email e password (nel foglio "Account" solo l'impronta
//         SHA-256 con sale), password dimenticata col codice via email, profilo (contatti, come mangia,
//         intolleranze, salute) da cui si conferma la presenza scegliendo cosa condividere; ruoli
//         (sciamano, organizzatore) nell'account, dati da chi organizza; niente più parola del ritiro
//         né password di ruolo nel foglio.
//         2.1 i dati su alimentazione e salute restano nel profilo solo con il consenso (con la data);
//         si può confermare la presenza senza condividere niente sulla salute (colonna Consenso: "sì, data" o "no").
//         2.2 privacy: conti su intolleranze e note solo a chi organizza; contatti dei passaggi solo a chi ha confermato;
//         dati del ritiro (alimentazione, salute, contatti dei passaggi) cancellati 30 giorni dopo la fine e account
//         fermi cancellati dopo 24 mesi (tempi nel foglio Raduno); pulsanti per cancellare i dati sulla salute e l'account.
//         Dei passaggi restano solo i dati senza persona; i contributi già ricevuti non si cancellano con l'account.
//         2.3 "Il mio cammino" solo con la spunta alla conferma della presenza; per creare l'account serve la spunta
//         "Ho letto l'informativa e ho almeno 18 anni" (colonna "Informativa e 18 anni" nel foglio Account).
//         Chi ha confermato si riconosce dal foglio Iscrizioni, non più da Partecipazioni.
//         2.4 Ritiri con storico e didattica: nel foglio Contenuti i tipi "tema" (temi trattati in un ritiro) e "incontro"
//         (incontri su Meet di Roberto), più la colonna "Materiali".
//         2.5 a ogni apertura dell'app si rientra con la password (o impronta/volto): rientrando dallo stesso telefono
//         la chiave vecchia viene tolta dal foglio Accessi, così non si accumulano righe.
//         2.6 contenuti di Roberto (tipi "audio", "video", "scritto" nel foglio Contenuti), anche senza ritiro.
//         2.7 contenuti programmati (colonna Quando): prima dell'uscita i partecipanti ricevono solo titolo e data, non il link.
//         2.8 Roberto può mettere nel calendario le date dei ritiri (tipo "ritiro" nel foglio Contenuti: Quando = primo giorno,
//         Durata = giorni x 1440 minuti, Testo = luogo), senza accedere a iscrizioni e dati dei partecipanti.
//         3.0 Organizzazione e delega: anche Roberto vede l'Organizzazione e può affidarla a uno studente (POST a=delega, con
//         conferma), e togliergliela con effetto immediato. Il delegato vede il ritiro in corso, ma non dà ruoli, non pubblica
//         al posto di Roberto, non cambia cifre e link dei contributi e non vede alimentazione e salute dei profili in archivio.
//         "Email di chi organizza" (il proprietario) la cambia solo il proprietario. Nuova colonna "Delega" nel foglio Account.
//         3.1 l'app si chiama "Il Tamtam dei ritiri": menu del foglio ed email con il nome nuovo.
//         3.2 Passaggi: ogni passaggio è legato all'account di chi l'ha scritto (nuova colonna "Persona"), così lo cambia da
//         qualunque telefono; chi sale può prendere più posti ("Anna x2"); offre, cerca e sale solo chi ha confermato la
//         presenza, con il nome della sua iscrizione. I passaggi già scritti restano come sono.
//         3.3 notifiche sul telefono (Web Push, senza Firebase): la prima volta che entra lo sciamano l'app crea le chiavi
//         e accende un controllo ogni 10 minuti. Nuovo foglio "Telefoni" (chi ha attivato gli avvisi e quali vuole).
//         Google, quando si autorizza il codice, chiede anche il permesso di collegarsi a servizi esterni: serve a spedirli.
//         3.4 app riordinata in quattro famiglie (Ritiri, Didattica, Meditazioni, Messaggi): l'avviso di una cartolina nuova apre
//         i ritiri passati. Nessun cambio nei fogli.
//         3.5 risposte nel Tamtam: "Ci sarò" a una meditazione e "Ti ho sentito" a un messaggio (nuovo foglio "Risposte", si crea
//         da solo). Alle meditazioni Roberto vede sempre i nomi; che cosa vedono gli studenti lo sceglie lui (voce del Raduno
//         "Chi c'è alle meditazioni": nomi, numero o niente; all'inizio il numero). Mezz'ora
//         prima l'avviso dice a Roberto in quanti meditano con lui. Le risposte alle meditazioni si cancellano dopo 30 giorni.
//         3.6 iscrizioni approvate da Roberto: chi crea l'account resta in attesa (colonna "Stato" del foglio Account) e non
//         entra finché Roberto non lo conferma; solo allora gli arriva l'email. Chi aveva già l'account entra come prima.
//         Una richiesta senza risposta si cancella dopo 30 giorni.
//         3.7 app e foglio si controllano a vicenda: ogni risposta dice qual è l'app più vecchia ancora accettata (APP_MINIMA) e un
//         telefono con un'app ancora più vecchia non può salvare finché non si aggiorna (lo fa da solo). Nessun cambio nei fogli.
//         3.8 aggiornamenti a distanza: chi gestisce il foglio lo aggiorna da Organizza, con copia di sicurezza e ritorno alla
//         versione di prima se qualcosa non va. Si installano solo versioni firmate con la sua chiave. Va preparato una volta dal menu.
//         3.9 foto dei ritiri scelta da Roberto o da chi organizza (foglio "Foto dei ritiri"); ore di silenzio per gli avvisi, telefono per
//         telefono (colonna "Silenzio" del foglio Telefoni); "Segnala un problema" dall'app, per email a chi gestisce il foglio.
//         3.10 il cantiere dell'app (fogli "Cantiere" e "Voti del cantiere"): idee e problemi delle persone, che Roberto approva, non
//         approva o mette ai voti per 1, 2 o 3 giorni; chi ha scritto riceve sempre una risposta. Le segnalazioni passano da lì.
//         3.11 nel cantiere scrive anche chi guida: per una cosa scritta da sé la risposta non è obbligatoria.
//         3.12 l'app si chiama «Il Tamtam»: cambiano solo i testi di email e avvisi.
//         3.13 sciamano >> organizzatore >> studente: delega, immagine, nuovo ritiro, titolo, date, luogo e cifre dei contributi sono solo dello
//         sciamano. Chi gestisce il foglio non li cambia, a meno che nessuno sia ancora sciamano, e non pubblica più al posto suo. Indica lui chi lo è.
//         3.14 il ruolo novizio, per chi vuole provare: Roberto fa entrare come novizio o come studente, e da novizio si passa a studente con un
//         tocco. Un novizio legge solo le meditazioni aperte anche a lui, i titoli della didattica e le date dei ritiri: nessun nome, nessun contatto.
//         3.15 niente più email di avviso: notifica sul telefono, e l'avviso resta nell'app finché serve. Per email restano solo il codice di accesso e
//         l'iscrizione confermata (chi la riceve non è ancora nell'app). Il piatto da approvare va a chi ha la delega a organizzare, senza delegati allo sciamano.
//         Piatti e cose da portare solo da chi ha confermato la presenza; ognuno toglie solo il proprio nome. L'email del proprietario non esce più con i dati.
//         3.16 Lab: funzioni sperimentali accese per tutti da chi guida o organizza; la prima è un brano nelle meditazioni, che i telefoni scaricano prima
//         e fanno partire insieme (file a parte «Il Tamtam – brani», nessun permesso in più). Meditazione cambiata o tolta: lo sa chi aveva detto «Ci sarò».
//         3.17 a chi organizza arrivano tre avvisi nuovi: presenza confermata, contributo versato online, richiesta di entrare (che conferma Roberto).
//         Gli stessi eventi contano nei numeri sulla barra e nella Dashboard.
//         3.18 se cambiano date, posto o ritrovo del ritiro in corso lo sa chi ha confermato la presenza.
//         3.19 il Quadro dello sciamano si chiama Lavagna: cambia solo il testo di un avviso.
//         3.20 "Non posso più venire": chi ha confermato può togliere da solo la sua presenza. Il suo nome esce dai piatti, dalle cose
//         da portare e dai passaggi (chi era in auto con lui viene avvisato); un contributo già versato resta registrato. Chi organizza
//         riceve un avviso e lo trova nella Dashboard. Nuovo foglio "Rinunce", si crea da solo.
//         3.21 due persone con lo stesso telefono (per esempio una coppia) restano due presenze e due profili: prima la seconda
//         conferma sostituiva la prima.
//         3.22 Roberto dice di sì a chi si iscrive al ritiro. Finché non risponde la richiesta sta nel foglio nuovo "Richieste" (si crea da
//         solo) e non conta da nessuna parte: né pasti, né passaggi, né contributo. Con il sì passa in Iscrizioni e la persona riceve un avviso;
//         con il no le informazioni su cibo e salute si cancellano. Chi organizza vede i nomi. Chi guida, chi organizza e chi è iscritto a mano non aspetta.
//              Le iscrizioni a un ritiro partono chiuse e le apre Roberto (voce "Iscrizioni aperte": vuota, sì, no): quando le apre
//              arriva un avviso agli studenti e a chi organizza. Per l'account si parla di "accesso", "iscrizione" è solo quella al ritiro.
//         3.23 «Ci sarò» anche agli incontri su Meet: Roberto vede chi viene, e chi ha risposto è avvisato se l'incontro cambia o si toglie.
//         3.24 le funzioni dell'app si accendono e si spengono per tutti (voce "Funzioni dell'app" del foglio Raduno, le cambia solo Roberto).
//         All'inizio: base, organizzazione del ritiro e notifiche. Una funzione spenta non si può usare e non manda avvisi, ma i dati restano.
//         3.25 le funzioni dell'app le cambia solo chi gestisce il foglio (l'account con l'email della voce "Email di chi organizza"), non lo sciamano.
//         3.26 le funzioni dell'app le cambiano chi gestisce il foglio e lo sciamano; chi organizza con la delega no.
//         3.27 correzioni: il menu salvato da chi organizza non cancella più quello che altri hanno aggiunto intanto; chi cancella l'account, o è tolto
//         dagli iscritti, esce anche da passaggi, menu e cose da portare; nei passaggi chi è a bordo si riconosce dal codice (colonna "Codici a bordo"),
//         non dal nome; la coda degli avvisi non si ferma a 12; un'iscrizione si rilegge solo se è la propria.
//         3.28 con l'account cancellato resta anche un contributo versato e non ancora controllato, e chi organizza lo legge nell'avviso;
//         chi è tolto dagli iscritti riceve un avviso.
//         3.29 dispensa e menu modificati in due: chi modifica sa chi altro sta modificando o ha appena salvato; anche la dispensa si salva
//         unendo le modifiche di tutti e due; nel menu la correzione di un piatto non può finire su un altro; un invio ripetuto perché la
//         risposta si era persa (campo inv) non si rifà.
//         3.30 una pagina rimasta aperta da prima non cancella più quello che è cambiato altrove: profilo, presenza, dati del ritiro, contenuti e
//         passaggi scrivono solo i campi cambiati (campo base); un salvataggio pensato per il ritiro di prima si rifiuta (campo rit); un contenuto
//         tolto non ricompare; il contributo si segna solo se è come lo si vedeva; chi è a bordo è avvisato se il passaggio cambia.
//         3.31 anche le cifre e i link del contributo e le sezioni nascoste si rifiutano se intanto è stato aperto un altro ritiro.
//         4.0 pronto per il foglio Google vero: ogni scrittura dice a Google che tipo di dato è (un telefono con il +, una data o un testo che
//         comincia con = restano come sono stati scritti), il foglio non finisce mai le righe, si parte senza dati d'esempio e
//         "Prepara il foglio" chiede l'email di chi gestisce l'app.
//         4.1 "Prepara il foglio" si può eseguire anche dall'editor (funzione prepara): niente finestre da chiudere, l'esito si legge anche nel registro.
//         4.2 più veloce sul foglio vero: ogni scheda si legge una volta sola per richiesta, le voci rimaste uguali non si riscrivono e i dati
//         per la pagina si preparano dopo aver lasciato il posto a chi è in coda. Con la coda troppo lunga si risponde "occupato" e l'app riprova da sola.
//         4.3 salvataggi più veloci: la copia in memoria segue quello che si scrive (niente riletture), le schede che servono solo a mostrare la
//         pagina restano pronte per 10 minuti, Dispensa e menu si riscrivono sul posto. Gli avvisi partono tutti con urgenza alta: a schermo
//         spento Android può rimandare gli altri.
//         4.4 la prova delle notifiche può partire dopo un minuto, per provarla ad app chiusa.
//         4.5 trasloco: tutto l'archivio si può portare in un altro posto (Cloudflare, o l'account di un'altra persona). Lo fa solo chi gestisce il
//         foglio, con password e codice via email. Dopo, qui non si salva più: si risponde con l'indirizzo nuovo e si spediscono le email per lui.
/**
 * IL TAMTAM – l'app per TUTTI i ritiri: un solo foglio Google che tiene l'archivio
 * di tutti i ritiri, di tutte le persone e di chi ha partecipato a cosa. Progetto separato dal
 * "Tam tam del ritiro" (che resta com'è): stessa pagina e stessi sistemi, più l'archivio e la
 * funzione "Nuovo ritiro" (dal menu del foglio o dalla pagina, scheda Gestione ritiro).
 * Si incolla in: Foglio Google > Estensioni > Apps Script.
 * Poi: menu "Tamtam" > "Prepara il foglio", e Pubblica come App web.
 *
 * Archivio (non si svuota mai):
 *  - Ritiri          : un ritiro per riga (ID, titolo, date, posto, stato, e i soli NUMERI degli iscritti:
 *                      quanti, vegetariani, vegani, senza glutine, senza lattosio). Nessun nome, nessun dato sanitario.
 *  - Persone         : una riga per persona, anche se torna a più ritiri (riconosciuta dal contatto).
 *                      Come mangia e le intolleranze restano qui SOLO se la persona ha dato il consenso
 *                      esplicito a tenerle per i prossimi ritiri (spunta nel modulo); senza, solo nome e contatto.
 *  - Partecipazioni  : chi ha partecipato a quale ritiro (ID ritiro, persona, pasti), senza dati sanitari.
 *  - Menu dei ritiri : il menu di ogni ritiro concluso, con l'ID del ritiro.
 *  - Passaggi dei ritiri : i passaggi auto di ogni ritiro concluso (offerte, richieste, chi è salito).
 * Il ritiro in corso usa i fogli di sempre (Raduno, Iscrizioni, Menu, Passaggi…): "Nuovo ritiro"
 * chiude quello in corso nell'archivio, svuota i fogli del ritiro e apre il nuovo con titolo e data.
 *
 * Automatico (una volta al giorno, verso le 7):
 *  - cancella i fogli "Archivio …" (dati sulla salute) più vecchi di 30 giorni.
 * La pagina chiede la "Parola d'accesso" del foglio Raduno: senza, non mostra né salva nulla.
 * Chi organizza entra con la "Password organizzatore" (all'inizio: admin), valida sempre, anche
 * quando la parola d'accesso cambia da un raduno all'altro: con quella vede la scheda "Raduno"
 * della pagina, dove cambia i dati del raduno, la parola d'accesso e la sua stessa password.
 *
 * Fogli usati:
 *  - Raduno      : impostazioni (titolo, date, posto, ritrovo, accessibilità, pasti, iscrizioni,
 *                  parola d'accesso, password organizzatore). Si cambia anche dalla scheda Raduno della pagina.
 *  - Iscrizioni  : una riga per persona (dati riservati, NON escono mai dalla pagina)
 *  - Richieste   : chi vuole venire al ritiro e aspetta il sì di Roberto. Con il sì la riga passa in Iscrizioni.
 *  - Menu        : pasto, portata, piatto, chi, adatto a, ingredienti, proposta automatica, stato.
 *                  I partecipanti propongono i piatti dalla pagina (stato "da approvare"),
 *                  chi organizza li approva dalla pagina con il "Codice organizzatori".
 *  - Ingredienti : la tabella che classifica i piatti (vegano, vegetariano, pesce, carne;
 *                  glutine e lattosio: sì, no o controlla). Si arricchisce col tempo.
 *  - Da portare  : lo compila chi organizza: cosa, chi
 *  - Dispensa    : cosa è rimasto in casa; NON si svuota tra un raduno e l'altro.
 *                  Si aggiorna dalla pagina (scheda Dispensa) con il "Codice organizzatori".
 *  - Telefoni    : i telefoni con le notifiche attive (indirizzo dato dal browser e cosa vuole ricevere la persona). Non si compila.
 *  - Passaggi    : chi offre posti in macchina e chi cerca un passaggio (scheda Passaggi della pagina).
 *                  Serve la chiave di chi ha confermato la presenza (o di chi organizza); ognuno cambia solo i suoi. Si svuota con "Nuovo raduno".
 */

const F_RITIRI = 'Ritiri', F_PERSONE = 'Persone', F_PART = 'Partecipazioni', F_MENU_ARCH = 'Menu dei ritiri', F_PASS_ARCH = 'Passaggi dei ritiri';
const INTEST_RITIRI = ['ID ritiro', 'Titolo', 'Argomento', 'Dal', 'Al', 'Posto', 'Stato', 'Iscrizioni', 'Persone ai pasti',
  'Vegetariani', 'Vegani', 'Senza glutine', 'Senza lattosio', 'Creato il', 'Concluso il'];
const INTEST_PERSONE = ['Codice persona', 'Nome', 'Contatto', 'Prima iscrizione', 'Ultima iscrizione', 'Ritiri',
  'Consenso a tenere i dati alimentari', 'Alimentazione', 'Intolleranze', 'Gravità', 'Note', 'Email'];
const INTEST_PART = ['ID ritiro', 'Ritiro', 'Dal', 'Codice persona', 'Nome', 'Persone', 'Pasti', 'Iscritto il', 'Codice iscrizione'];
const F_RADUNO = 'Raduno', F_ISCR = 'Iscrizioni', F_MENU = 'Menu', F_PORTARE = 'Da portare', F_DISP = 'Dispensa', F_ING = 'Ingredienti', F_PASS = 'Passaggi';
const INTEST_PASS = ['Codice', 'Offro o cerco', 'Nome', 'Contatto', 'Da dove', 'Tratta', 'Andata', 'Ritorno', 'Posti', 'Note', 'Passeggeri', 'Chiave', 'Scritto il', 'Mappa', 'Email', 'Persona', 'Codici a bordo'];
const TRATTE = ['andata e ritorno', 'andata', 'ritorno'];
const INTEST_MENU = ['Pasto', 'Portata', 'Piatto', 'Chi', 'Adatto a (VG V GF SL C P)', 'Ingredienti', 'Proposta automatica', 'Stato'];
const SIGLE = ['VG', 'V', 'GF', 'SL', 'C', 'P'];
const PASSWORD_ORG_INIZIALE = 'admin', SPESA_INIZIALE = '20–25 €', TITOLO_INIZIALE = 'Il prossimo ritiro';
// Versione del backend. La pagina sa qual è la versione minima che le serve: se questo numero è
// più basso, mostra all'amministratore l'avviso "incolla il nuovo Code.gs". Grazie alle funzioni
// generiche qui sotto (Raduno a chiave/valore, lettura e cancellazione righe generiche) la maggior
// parte delle modifiche future alla pagina NON richiede di reincollare questo codice: quando capita
// lo si alza di 1 e lo si allinea nella pagina (COD_VERSIONE_SERVE).
const VERSIONE = 45;   // 2: archivio dei passaggi (foglio "Passaggi dei ritiri") · 3: colonna Email · 4: accesso personale (email + codice) e Il mio cammino · 5: contenuti, sciamano, contributi · 6: account personali, profilo e ruoli · 7: temi dei ritiri e didattica · 8: contenuti audio, video, scritti · 9: date dei ritiri messe da Roberto · 10: Organizzazione e delega · 11: passaggi legati all'account · 13: risposte nel Tamtam · 14: iscrizioni approvate da Roberto · 15: controllo della versione dell'app · 16: aggiornamenti a distanza · 17: foto dei ritiri, ore di silenzio, segnalazioni · 18: cantiere dell'app · 19: nel cantiere scrive anche chi guida · 20: nome «Il Tamtam» · 21: solo dello sciamano
// L'app più vecchia che può ancora salvare in questo foglio (APP_VERSIONE nella pagina, uguale al numero in sw.js). Si alza SOLO
// quando un'app più vecchia scriverebbe dati sbagliati: per le novità compatibili basta l'avviso "C'è una versione nuova".
const APP_MINIMA = 71;
// Voci del foglio Raduno che non escono MAI così come sono (password e parole d'accesso):
const RADUNO_SEGRETE = /^(Password organizzatore|Password sciamano|Codice (organizzatori|cambusa)|Parola d'accesso|Impronta di servizio)$/;
// voci del Raduno che la pagina non può scrivere con impostaVoce (hanno la loro azione, con i suoi controlli)
const RADUNO_FISSE = /^(ID ritiro|Iscrizioni aperte|Funzioni dell'app)$/;
// voci che contano per la sicurezza: le prime le cambia solo il proprietario, le altre anche Roberto, mai un organizzatore delegato
const VOCI_PROPRIETARIO = /^(Email di chi organizza|Nuovo indirizzo App web)$/;
const VOCI_SCIAMANO = /^(Titolo|Dal|Al|Posto|Link mappa|Quando e dove|Contributo|Acconto|Link contributo online|Link acconto online|Presentazione di chi guida)$/;   // solo lo sciamano
const VOCI_ROBERTO = /^(Giorni dopo il ritiro per cancellare i dati|Mesi senza accessi per cancellare un account|Chi c'è alle meditazioni)$/;
function vocePermessa(k, chi) { return VOCI_PROPRIETARIO.test(k) ? proprietario(chi) : VOCI_SCIAMANO.test(k) ? soloSciamano(chi) : VOCI_ROBERTO.test(k) ? puoDelegare(chi) : true; }
const INTEST_ISCR = ['Data', 'Codice', 'Nome', 'Contatto', 'Persone', 'Alimentazione',
  'Intolleranze', 'Gravità', 'Note', 'Pasti', 'Consenso', 'Persona', 'Tenere i dati alimentari', 'Email'];
/** Se un foglio già esistente non ha ancora l'ultima colonna (es. "Email", aggiunta nella 3.0), la aggiunge. */
function colonnaIn(sh, intest) {
  if (!sh) return sh;
  const n = intest.length;
  if (String(letti(sh)[0][n - 1] || '').trim() === intest[n - 1]) return sh;
  if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
  scrivi(sh.getRange(1, n), [[intest[n - 1]]]).setFontWeight('bold');
  return sh;
}
/* Scrivere nel foglio. Google, se la casella non ha un formato, interpreta i testi: "+39 347…" diventa un errore, "2027-01-22" una data,
   "1/2" il primo febbraio, "007" il numero 7. Per questo si scrive SEMPRE da qui, mai con setValue, setValues o appendRow. */
function scrivi(r, valori) {
  const v = valori.map(riga => riga.map(x => x == null ? '' : typeof x === 'string' && /^[='']/.test(x) ? ' ' + x : x));
  const sh = r.getSheet(), nome = sh.getName(), l = LETTI[nome];
  if (l) copiaAggiornata(l, r.getRow() - 1, r.getColumn() - 1, v);   // la copia in memoria segue il foglio: non serve rileggerlo
  toccata(nome);
  return r.setNumberFormats(v.map(riga => riga.map(x => x instanceof Date ? 'dd/mm/yyyy hh:mm' : typeof x === 'number' ? 'General' : '@'))).setValues(v);
}
/** Porta nella copia in memoria (righe tutte larghe uguali, come le dà Google) quello che si sta scrivendo nel foglio. */
function copiaAggiornata(l, riga, col, v) {
  const largo = Math.max(l[0].length, col + v[0].length);
  while (l.length < riga + v.length) l.push([]);
  l.forEach(x => { while (x.length < largo) x.push(''); });
  v.forEach((x, i) => x.forEach((y, j) => { l[riga + i][col + j] = typeof y === 'boolean' ? String(y) : y; }));
  while (l.length > 1 && l[l.length - 1].every(x => x === '')) l.pop();   // le righe vuote in fondo per Google non ci sono
}
/** Aggiunge righe in fondo, e righe vuote al foglio se stanno per finire. */
function aggiungiTutte(sh, righe) {
  if (!righe.length) return;
  const l = letti(sh), u = l.length === 1 && l[0].every(x => x === '') ? 0 : l.length, n = righe[0].length;
  righeLibere(sh, u + righe.length);
  if (l[0].length < n && sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
  scrivi(sh.getRange(u + 1, 1, righe.length, n), righe);
}
function aggiungi(sh, riga) { aggiungiTutte(sh, [riga]); }
/** Quante righe ha la scheda, vuote comprese: si chiede a Google una volta sola per richiesta. */
function massime(sh) { const n = sh.getName(); return MASSIME[n] || (MASSIME[n] = sh.getMaxRows()); }
function piuRighe(sh, quante) { const m = massime(sh); sh.insertRowsAfter(m, quante); MASSIME[sh.getName()] = m + quante; }
function righeLibere(sh, servono) { const m = massime(sh); if (m < servono + 20) piuRighe(sh, servono + 200 - m); }
/** Toglie righe: Google non lascia togliere tutte quelle sotto l'intestazione. */
function togliRighe(sh, da, quante) {
  const n = quante || 1, nome = sh.getName(), l = LETTI[nome];
  if (massime(sh) - n < 20) piuRighe(sh, 200);
  sh.deleteRows(da, n); MASSIME[nome] -= n;
  if (l) { l.splice(da - 1, n); if (!l.length) delete LETTI[nome]; }
  toccata(nome);
}
/** Mette queste righe al posto di tutte quelle sotto l'intestazione. Prima scrive e poi toglie quelle in più: chi legge intanto non trova la scheda vuota. */
function sostituisciRighe(sh, righe) {
  const ora = letti(sh).length - 1, n = Math.min(ora, righe.length);
  if (n > 0) scrivi(sh.getRange(2, 1, n, righe[0].length), righe.slice(0, n));
  if (righe.length > n) aggiungiTutte(sh, righe.slice(n));
  else if (ora > n) togliRighe(sh, n + 2, ora - n);
}
/** Email pulita (o vuota se non sembra un'email). */
/** Serve il cellulare o l'email, e quello che c'è deve essere scritto giusto (anche quando iscrive l'amministratore).
 *  Torna '' se va bene, altrimenti il motivo. */
function erroreContatto(contatto, email) {
  const c = String(contatto || '').trim(), e = String(email || '').trim();
  if (!c && !e) return 'Serve un cellulare o un\'email.';
  if (e && !emailPulita(e)) return 'L\'email non sembra giusta.';
  if (c && /@/.test(c)) return emailPulita(c) ? '' : 'L\'email non sembra giusta.';
  const cifre = c.replace(/\D/g, '');
  if (c && (/[^\d\s+().\/-]/.test(c) || cifre.length < 6 || cifre.length > 15)) return 'Il numero di cellulare non sembra giusto.';
  return '';
}
const emailPulita = s => { s = String(s || '').trim().slice(0, 120); return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : ''; };

function onOpen() {
  try { creaMenu(); } catch (e) { console.log('Menu non creato: ' + e.message); }   // aperto fuori dal foglio
}
function creaMenu() {
  SpreadsheetApp.getUi().createMenu('Tamtam')
    .addItem('Prepara il foglio', 'prepara')
    .addItem('Nuovo ritiro (con titolo e data)', 'nuovoRaduno')
    .addItem('Ricalcola le classificazioni dei piatti', 'ricalcolaMenu')
    .addItem('Prepara gli aggiornamenti a distanza', 'preparaAggiornamenti')
    .addToUi();
}

function prepara() {
  const ss = SpreadsheetApp.getActive();
  const crea = (nome, righe) => {
    let sh = ss.getSheetByName(nome);
    if (!sh) {
      sh = ss.insertSheet(nome);
      scrivi(sh.getRange(1, 1, righe.length, righe[0].length), righe);
      sh.getRange(1, 1, 1, righe[0].length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    return sh;
  };
  crea(F_RADUNO, [
    ['Voce', 'Valore'],
    ['Titolo', TITOLO_INIZIALE],
    ['Quando e dove', 'Date da decidere'],
    ['Dal', ''],
    ['Al', ''],
    ['Ritrovo', ''],
    ['Posto', ''],
    ['Link mappa', ''],
    ['Indirizzo e come arrivare', ''],
    ['Accessibilità', ''],
    ['Note per chi partecipa', ''],
    ['Pasti', 'Venerdì sera, Sabato pranzo, Sabato sera, Domenica pranzo'],
    ['Spesa a testa', SPESA_INIZIALE],
    ["Parola d'accesso", ''],
    ['Email di chi organizza', Session.getActiveUser().getEmail() || ''],
    ['Dispensa aggiornata il', '']
  ]);
  // fogli preparati con una versione precedente: aggiunge le voci che mancano
  const rad = ss.getSheetByName(F_RADUNO), chiavi = rad.getRange(1, 1, rad.getLastRow(), 1).getValues().map(r => r[0]);
  // la password organizzatore (fissa) prende il posto del vecchio "Codice organizzatori", che resta valido finché c'è
  if (!chiavi.includes('Spesa a testa')) aggiungi(rad, ['Spesa a testa', SPESA_INIZIALE]);
  ['Schede disattivate', 'Argomento del seminario', 'Dal', 'Al', 'Ritrovo', 'Posto', 'Link mappa', 'Indirizzo e come arrivare', 'Accessibilità', 'Note per chi partecipa', 'Cosa portare']
    .forEach(k => { if (!chiavi.includes(k)) aggiungi(rad, [k, '']); });
  if (!chiavi.includes('Iscrizioni aperte')) aggiungi(rad, ['Iscrizioni aperte', '']);   // vuota: Roberto non le ha ancora aperte
  if (!chiavi.includes('WhatsApp')) aggiungi(rad, ['WhatsApp', 'sì']);
  if (!chiavi.includes('Sezioni nascoste')) aggiungi(rad, ['Sezioni nascoste', '']);
  if (!chiavi.includes('Dispensa aggiornata il')) aggiungi(rad, ['Dispensa aggiornata il', '']);
  if (!chiavi.includes("Parola d'accesso")) aggiungi(rad, ["Parola d'accesso", '']);
  // tempi di conservazione (si cambiano scrivendo un altro numero nel foglio Raduno)
  if (!chiavi.includes(VOCE_GIORNI)) aggiungi(rad, [VOCE_GIORNI, GIORNI_DATI_RITIRO]);
  if (!chiavi.includes(VOCE_MESI)) aggiungi(rad, [VOCE_MESI, MESI_ACCOUNT_FERMI]);
  if (!chiavi.includes('Email di chi organizza')) aggiungi(rad, ['Email di chi organizza', Session.getActiveUser().getEmail() || '']);
  if (!chiavi.includes('ID ritiro')) aggiungi(rad, ['ID ritiro', '']);
  installaTimer();
  accendiGiro();   // promemoria e avvisi sul telefono (non fa niente finché lo sciamano non è entrato la prima volta)
  crea(F_RITIRI, [INTEST_RITIRI]).getRange('A:A').setNumberFormat('@');
  crea(F_PERSONE, [INTEST_PERSONE]).getRange('A:C').setNumberFormat('@');
  crea(F_PART, [INTEST_PART]).getRange('A:A').setNumberFormat('@');
  crea(F_MENU_ARCH, [['ID ritiro', 'Ritiro'].concat(INTEST_MENU)]);
  foglioPassaggiArchivio();
  crea(F_DISP, [
    ['Cosa', 'Quantità', 'Scade il', 'Note']
  ]).getRange('C:C').setNumberFormat('@');
  const isc = crea(F_ISCR, [INTEST_ISCR]);
  isc.getRange('B:D').setNumberFormat('@');
  scrivi(isc.getRange(1, 1, 1, INTEST_ISCR.length), [INTEST_ISCR]).setFontWeight('bold');
  const menu = crea(F_MENU, [INTEST_MENU].concat(scheletroMenu(leggiRaduno().pasti)));
  // menu preparato con una versione precedente: aggiunge le colonne nuove
  scrivi(menu.getRange(1, 1, 1, INTEST_MENU.length), [INTEST_MENU]).setFontWeight('bold');
  // tolte le vecchie colonne Approva/Reset (l'approvazione si fa solo dalla pagina)
  if (menu.getLastColumn() > INTEST_MENU.length && /Approva|Reset/.test(String(menu.getRange(1, 9).getValue())))
    menu.getRange(1, 9, menu.getLastRow(), 2).clearContent(); dimentica();
  formattaMenu(menu);
  crea(F_ING, INGREDIENTI_BASE);
  foglioPassaggi();
  crea(F_PORTARE, [
    ['Cosa', 'Chi'],
    ['Caffè', ''], ['Latte vaccino', ''], ['Latte vegetale', ''], ['Yogurt bianco', ''],
    ['Torta dolce', ''], ['Frutta di stagione', ''], ['Verdura da mangiare cruda', ''],
    ['20 uova', ''], ['Pane fresco', ''], ['Sale fino', ''], ['Vino', '']
  ]);
  const s1 = ss.getSheetByName('Foglio1') || ss.getSheetByName('Sheet1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  svuotaCache();
  idRitiro();   // il ritiro in corso entra subito nell'archivio dei ritiri
  const chi = String(voceRaduno('Email di chi organizza') || '').trim();
  onOpen();   // il menu Tamtam compare subito, senza ricaricare
  const fatto = 'Il foglio è pronto. ' + (chi ? "Gestisce l'app: " + chi + '. Per cambiarlo: foglio Raduno, voce "Email di chi organizza".' : 'Scrivi nel Raduno, alla voce "Email di chi organizza", l\'email di chi gestisce l\'app.');
  console.log(fatto);
  try { ss.toast(fatto, 'Tamtam', 20); } catch (e) { }   // un avviso che non blocca: chi esegue dall'editor non resta ad aspettare
}

/** Menu Tamtam → Nuovo ritiro: chiede titolo e date, chiude il ritiro in corso nell'archivio e apre il nuovo. */
function nuovoRaduno() {
  const ui = SpreadsheetApp.getUi();
  const chiedi = (t, m) => { const r = ui.prompt ? ui.prompt(t, m, ui.ButtonSet.OK_CANCEL) : null;
    if (r && r.getSelectedButton() !== ui.Button.OK) return null; return r ? String(r.getResponseText() || '').trim() : ''; };
  const titolo = chiedi('Nuovo ritiro', 'Titolo del nuovo ritiro:');
  if (titolo === null) return;
  const dal = chiedi('Nuovo ritiro', 'Primo giorno (gg/mm/aaaa):');
  if (dal === null) return;
  const al = chiedi('Nuovo ritiro', 'Ultimo giorno (gg/mm/aaaa, vuoto = stesso giorno):');
  if (al === null) return;
  const r = creaNuovoRitiro({ titolo: titolo, dal: dataIso(dal), al: dataIso(al) });
  ui.alert(r.ok ? 'Fatto. Il ritiro precedente è nell\'archivio (fogli Ritiri, Partecipazioni, Menu dei ritiri); ora è in corso "' + r.titolo + '" (' + r.id + '). Completa i dati dalla scheda Gestione ritiro della pagina.' : r.errore);
}

/* ------------------------- archivio dei ritiri ------------------------- */

const oggiIso = () => Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd');
const normContatto = s => String(s || '').toLowerCase().replace(/[\s.+()-]/g, '').replace(/^0039|^39(?=3\d{8,9}$)/, '');

/** L'ID del ritiro in corso (voce "ID ritiro" del Raduno). Se manca, lo crea e mette il ritiro nell'archivio. */
function idRitiro() {
  let id = String(voceRaduno('ID ritiro') || '').trim();
  if (id) return id;
  const R = leggiRaduno();
  id = nuovoIdRitiro(R.dal);
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), 'ID ritiro', id);
  aggiornaRitiro('in corso');
  return id;
}
/** ID leggibile e unico: R-2027-03-12 (dalla data di inizio), con -2, -3… se ce n'è già uno. */
function nuovoIdRitiro(dal) {
  const base = 'R-' + (dataIso(dal) || oggiIso());
  const sh = SpreadsheetApp.getActive().getSheetByName(F_RITIRI);
  const ids = sh ? valori(sh).slice(1).map(r => String(r[0])) : [];
  let id = base, n = 2;
  while (ids.includes(id)) id = base + '-' + (n++);
  return id;
}
/** Scrive (o aggiorna) la riga del ritiro in corso nel foglio Ritiri: dati dal Raduno, numeri dalle Iscrizioni. */
function aggiornaRitiro(stato) {
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(F_RITIRI);
  if (!sh) return;
  const id = String(voceRaduno('ID ritiro') || '').trim();
  if (!id) return;
  const R = leggiRaduno(), I = contaIscritti(R), T = I.totali;
  const v = valori(sh);
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === id);
  const vecchia = i > 0 ? v[i] : null;
  const riga = [id, R.titolo, R.argomento, R.dal, R.al, R.posto, stato || (vecchia ? String(vecchia[6] || 'in corso') : 'in corso'),
    I.iscritti, T.persone, T.vegetariani, T.vegani, T.senzaGlutine, T.senzaLattosio,
    vecchia ? vecchia[13] : oggiIso(), stato === 'concluso' ? oggiIso() : (vecchia ? vecchia[14] : '')];
  if (i > 0) scrivi(sh.getRange(i + 1, 1, 1, riga.length), [riga]); else aggiungi(sh, riga);
}
function togliRitiro(id) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_RITIRI), i = sh ? valori(sh).findIndex((r, k) => k > 0 && String(r[0]) === id) : -1;
  if (i > 0) togliRighe(sh, i + 1);
}
/** I codici delle persone che hanno un account. */
function codiciConAccount() { const o = {}; righeDi(F_ACCOUNT).forEach(r => { if (r[1]) o[String(r[1])] = 1; }); return o; }
/** "Sara" e "Sara Verdi" sono la stessa persona; "Sara Verdi" e "Dario Verdi" no. */
function stessoNome(a, b) {
  const p = x => normNome(x).split(' ').filter(Boolean), x = p(a), y = p(b), dentro = (q, z) => q.length > 0 && q.every(w => z.indexOf(w) >= 0);
  return dentro(x, y) || dentro(y, x);
}
/** Una persona nell'archivio Persone: la ritrova dal contatto (o dal codice persona), altrimenti la aggiunge.
 *  I dati alimentari e le intolleranze restano SOLO con il consenso esplicito (tieni = true). */
function registraPersona(nome, contatto, codPersona, tieni, alim, intol, grav, note, email) {
  const sh = colonnaIn(SpreadsheetApp.getActive().getSheetByName(F_PERSONE), INTEST_PERSONE);
  if (!sh) return '';
  const v = valori(sh), oggi = oggiIso(), c = normContatto(contatto);
  let i = codPersona ? v.findIndex((r, k) => k > 0 && String(r[0]) === String(codPersona)) : -1;
  if (i < 0 && c) i = v.findIndex((r, k) => k > 0 && normContatto(r[2]) === c);
  if (i < 0 && email) i = v.findIndex((r, k) => k > 0 && (normContatto(r[2]) === normContatto(email) || normContatto(r[11]) === normContatto(email)));
  // chi ha un account il profilo se lo scrive da sé: con lo stesso nome si collega e basta, con un altro nome è un'altra persona
  if (i > 0 && String(v[i][0]) !== String(codPersona || '') && codiciConAccount()[String(v[i][0])]) {
    if (stessoNome(v[i][1], nome)) return segnaIscrizionePersona(String(v[i][0]));
    i = -1;
  }
  const salute = tieni ? ['sì', alim, intol, grav, note] : ['no', '', '', '', ''];
  if (i > 0) {
    const r = v[i];
    scrivi(sh.getRange(i + 1, 2, 1, 2), [[nome, contatto || String(r[2] || '')]]);
    scrivi(sh.getRange(i + 1, 5), [[oggi]]);
    scrivi(sh.getRange(i + 1, 7, 1, 5), [salute]);
    if (email) scrivi(sh.getRange(i + 1, 12), [[email]]);
    return String(r[0]);
  }
  const cod = 'P-' + Utilities.getUuid().slice(0, 8);
  aggiungi(sh, [cod, nome, contatto, oggi, oggi, 0].concat(salute, [email || '']));
  return cod;
}
/** Conta in quanti ritiri è stata ogni persona (colonna "Ritiri" del foglio Persone). */
function contaRitiriPersona(cod) {
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(F_PERSONE), pa = ss.getSheetByName(F_PART);
  if (!sh || !pa || !cod) return;
  const ritiri = {};
  valori(pa).slice(1).filter(r => String(r[3]) === String(cod)).forEach(r => ritiri[String(r[0])] = 1);
  const v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[0]) === String(cod));
  if (i > 0) scrivi(sh.getRange(i + 1, 6), [[Object.keys(ritiri).length]]);
}
/** La partecipazione di una persona al ritiro in corso (una riga per iscrizione), senza dati sanitari. */
function registraPartecipazione(codIscr, codPersona, nome, persone, pasti) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_PART);
  if (!sh) return;
  const id = idRitiro(), R = leggiRaduno();
  const v = valori(sh);
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === id && String(r[8]) === String(codIscr));
  const riga = [id, R.titolo, R.dal, codPersona, nome, persone, pasti, i > 0 ? v[i][7] : oggiIso(), codIscr];
  if (i > 0) scrivi(sh.getRange(i + 1, 1, 1, riga.length), [riga]); else aggiungi(sh, riga);
  contaRitiriPersona(codPersona);
}
function togliPartecipazione(codIscr) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_PART);
  if (!sh) return;
  const id = String(voceRaduno('ID ritiro') || '').trim(), v = valori(sh);
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === id && String(r[8]) === String(codIscr));
  if (i > 0) { const cod = v[i][3]; togliRighe(sh, i + 1); contaRitiriPersona(cod); }
}

/** Chiude il ritiro in corso nell'archivio e ne apre uno nuovo con titolo e date.
 *  Archivio: riga del foglio Ritiri (stato concluso, solo numeri), Menu dei ritiri; Persone e
 *  Partecipazioni sono già aggiornate a ogni iscrizione. Poi svuota Iscrizioni (dati sanitari del
 *  ritiro: via), Menu, Da portare e Passaggi come prima. La Dispensa e gli altri dati del Raduno restano. */
function creaNuovoRitiro(x) {
  const t = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  const titolo = t(x.titolo, 200), dal = t(x.dal, 10), al = t(x.al, 10) || dal;
  if (!titolo) return { ok: false, errore: 'Scrivi il titolo del nuovo ritiro.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dal)) return { ok: false, errore: 'Serve la data di inizio del nuovo ritiro.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(al) || al < dal) return { ok: false, errore: 'La data di fine non è valida.' };
  const ss = SpreadsheetApp.getActive();
  // 1. il ritiro in corso va nell'archivio
  const vecchio = idRitiro(), Rv = leggiRaduno();
  if (Rv.titolo === TITOLO_INIZIALE && !Rv.dal && !righeDi(F_ISCR).length) togliRitiro(vecchio);   // il segnaposto di partenza: nell'archivio non serve
  else aggiornaRitiro('concluso');
  const m = ss.getSheetByName(F_MENU), ma = ss.getSheetByName(F_MENU_ARCH);
  if (ma && letti(m).length > 1) {
    const righe = valori(m).slice(1).map(r => INTEST_MENU.map((x, k) => r[k] === undefined ? '' : r[k])).filter(r => String(r[2]).trim());
    if (righe.length) aggiungiTutte(ma, righe.map(r => [vecchio, Rv.titolo].concat(r)));
  }
  // anche i passaggi (senza la chiave del telefono di chi li ha scritti)
  const pa0 = ss.getSheetByName(F_PASS), paA = foglioPassaggiArchivio();
  if (pa0 && letti(pa0).length > 1) {
    const v = valori(pa0).slice(1).map(r => INTEST_PASS.map((x, k) => r[k] === undefined ? '' : r[k])).filter(r => String(r[2]).trim());
    const iCh = INTEST_PASS.indexOf('Chiave');
    if (v.length) aggiungiTutte(paA, v.map(r => [vecchio, Rv.titolo].concat(r.filter((x, k) => k !== iCh))));
  }
  // 2. si svuotano i fogli del ritiro
  const sh = ss.getSheetByName(F_ISCR);
  if (letti(sh).length > 1) togliRighe(sh, 2, letti(sh).length - 1);
  togliRichieste(() => true);
  if (letti(m).length > 1) togliRighe(m, 2, letti(m).length - 1);
  const p = ss.getSheetByName(F_PORTARE);
  if (letti(p).length > 1) scrivi(p.getRange(2, 2, letti(p).length - 1, 1), letti(p).slice(1).map(() => ['']));
  const pa = ss.getSheetByName(F_PASS);
  if (pa && letti(pa).length > 1) togliRighe(pa, 2, letti(pa).length - 1);
  // 3. il nuovo ritiro
  const rad = ss.getSheetByName(F_RADUNO), id = nuovoIdRitiro(dal);
  scriviVoce(rad, 'Titolo', titolo);
  scriviVoce(rad, 'Argomento del seminario', t(x.argomento, 1000));
  scriviVoce(rad, 'Dal', dal);
  scriviVoce(rad, 'Al', al);
  if (x.posto != null && t(x.posto, 200)) scriviVoce(rad, 'Posto', t(x.posto, 200));
  const q = quandoEDove({ 'Dal': dal, 'Al': al, 'Posto': voceRaduno('Posto') });
  if (q) scriviVoce(rad, 'Quando e dove', q);
  scriviVoce(rad, 'ID ritiro', id);
  scriviVoce(rad, 'Iscrizioni aperte', '');   // ogni ritiro parte chiuso: le apre Roberto
  const sch = scheletroMenu(leggiRaduno().pasti);
  aggiungiTutte(m, sch);
  formattaMenu(m);
  aggiornaRitiro('in corso');
  nonPronte();
  return { ok: true, id: id, titolo: titolo, precedente: vecchio };
}
/** Il foglio d'archivio dei passaggi (lo crea se manca: così basta reincollare il codice). */
function foglioPassaggiArchivio() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_PASS_ARCH);
  if (!sh) {
    const int = ['ID ritiro', 'Ritiro'].concat(INTEST_PASS.filter(h => h !== 'Chiave'));
    sh = ss.insertSheet(F_PASS_ARCH);
    scrivi(sh.getRange(1, 1, 1, int.length), [int]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return colonnaIn(sh, ['ID ritiro', 'Ritiro'].concat(INTEST_PASS.filter(h => h !== 'Chiave')));
}
/** Dalla pagina (scheda Gestione ritiro): solo con la password organizzatore. */
function nuovoRitiroDallaPagina(d) {
  if (!passwordOrgGiusta(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  if (!soloSciamano(d.codice)) return { ok: false, errore: 'Il nuovo ritiro lo apre solo lo sciamano.' };
  const r = creaNuovoRitiro(d.dati || {});
  if (!r.ok) return r;
  r.info = DOPO; r.dati = datiRaduno(d.codice).dati;
  return r;
}
/** L'archivio dei ritiri per la pagina (solo amministratore): un ritiro per riga, con i numeri. */
function elencoRitiri(codice) {
  if (!passwordOrgGiusta(codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(F_RITIRI);
  if (!sh) return { ok: true, ritiri: [], persone: 0 };
  const ps = ss.getSheetByName(F_PERSONE);
  const ritiri = valori(sh).slice(1).filter(r => String(r[0]).trim()).map(r => ({
    id: String(r[0]), titolo: String(r[1] || ''), dal: dataIso(r[3]), al: dataIso(r[4]), posto: String(r[5] || ''),
    stato: String(r[6] || ''), iscrizioni: Number(r[7]) || 0, persone: Number(r[8]) || 0 }));
  return { ok: true, ritiri: ritiri.reverse(), persone: ps ? Math.max(0, ps.getLastRow() - 1) : 0, inCorso: String(voceRaduno('ID ritiro') || '') };
}

/* ------------------------- servizio web ------------------------- */

function doGet(e) {
  const a = (e && e.parameter && e.parameter.a) || 'info';
  if (a === 'salute') return out(salute());   // dopo un aggiornamento: la versione nuova funziona?
  const sp = spostato(); if (sp) return out(sp);
  MEMO_RUOLI = {}; INVIO = ''; dimentica();
  CHI = chiChiede(e && e.parameter && e.parameter.parola);
  if (!parolaGiusta(e.parameter.parola)) return out({ ok: false, accesso: false, errore: "Parola d'accesso sbagliata." });
  if (CHI.novizio && !NOVIZIO_LEGGE.includes(a)) return out({ ok: false, errore: SOLO_STUDENTI });
  if (a === 'foto') return out(fotoRitiro(e.parameter.id));                            // la foto di un ritiro, scelta da chi lo guida
  if (a === 'brano' && accesa('meditazioni')) return out(pezzoBrano(e.parameter.id, e.parameter.b, e.parameter.n));   // un pezzo del brano di una meditazione
  if (a === 'modifica') return out(staModificando(e.parameter));   // chi altro sta modificando la dispensa o il menu
  if (a === 'cantiere') return out(cantiere(e.parameter.parola));
  if (a === 'cammino') return out(ilMioCammino(e.parameter.parola));
  if (a === 'account') return out(elencoAccount(e.parameter.codice));   // chi organizza: persone e ruoli
  if (a === 'contenuti') return out(leggiContenuti(puoScrivere(e.parameter.parola)));
  if (a === 'mioContributo') return out(mioContributo(e.parameter.codice));
  if (a === 'raduno') return out(datiRaduno(e.parameter.codice));
  if (a === 'mia') return out(laMia(e.parameter.codice));
  if (a === 'iscritti') return out(elencoIscritti(e.parameter.codice));
  if (a === 'iscrittiAdmin') return out(elencoIscrittiAdmin(e.parameter.codice));
  if (a === 'foglio') return out(adminFoglio(e.parameter.codice, e.parameter.nome));   // lettura generica (solo admin)
  if (a === 'ritiri') return out(elencoRitiri(e.parameter.codice));                      // archivio dei ritiri (solo admin)
  const i = JSON.parse(JSON.stringify(infoVeloce())), ru = ruoliDi(e.parameter.parola);
  if (CHI.novizio) return out(infoNovizio(i, e.parameter.parola));
  i.ruoli = ru;
  i.lab = leggiLab();
  i.fz = leggiFunzioni();
  if (passwordOrgGiusta(e.parameter.parola)) i.org = true;              // vede l'Organizzazione
  if (puoDelegare(e.parameter.parola)) i.delega = true;                 // conferma le iscrizioni (Roberto, proprietario)
  if (soloSciamano(e.parameter.parola)) i.guida = true;                 // delega, immagine, nuovo ritiro, titolo, date e luogo
  if (proprietario(e.parameter.parola)) i.proprietario = true;
  if (i.delega) { i.attese = richiesteInAttesa(); i.novizi = elencoNovizi(); }   // chi aspetta di entrare, chi sta provando
  if (CHI.cod && i.org && chiApprovaPiatti().indexOf(CHI.cod) >= 0) i.approva = true;   // i piatti in attesa toccano a lui
  if (i.org) i.daControllare = contributiDaControllare();               // chi ha versato online e aspetta la conferma
  if (i.org) i.conferme = confermeRecenti();                            // le presenze confermate da poco
  if (i.org) i.rinunce = rinunceRecenti();                              // chi aveva confermato e non può più venire
  if (i.org && !i.delega) i.richieste = richiesteInAttesa().map(r => ({ nome: r.nome || 'Senza nome', dal: r.dal }));   // chi ha la delega vede i nomi, decide Roberto
  if (i.org) i.vogliono = chiVuoleVenire(!!i.guida);                    // chi aspetta il sì di Roberto per il ritiro
  if (CHI.cod) i.presenza = miaPresenza(CHI.cod);                       // io: confermata, in attesa, non confermata
  if (CHI.cod) i.cantiere = cantiereInBreve(e.parameter.parola);
  const pp = chiavePubblicaPush();
  i.push = { pub: CHI.cod ? pp : '', pronte: !!pp };                   // notifiche: la chiave pubblica serve al telefono per attivarle
  if (ru.indexOf('sciamano') >= 0) i.sciamano = true;                   // è Roberto (o un altro sciamano)
  return out(i);
}

/* Chi salva passa uno alla volta (lucchetto). Dentro si fa solo il necessario: i dati freschi per la pagina ("info: DOPO") si preparano
   dopo averlo lasciato, così chi è in coda non aspetta. Se la coda è troppo lunga si risponde "occupato": non è stato fatto niente, e l'app riprova da sola. */
const DOPO = { dopo: true }, ATTESA_POSTO = 25000, OCCUPATO = 'In questo momento stanno salvando in tanti: non ho salvato niente, riprova tra un minuto.';
function doPost(e) {
  INVIO = ''; CHI = null; MEMO_RUOLI = {}; dimentica();
  let d, r, preso = false;
  try { d = JSON.parse(e.postData.contents || '{}') || {}; } catch (err) { return out({ ok: false, errore: 'Qualcosa non ha funzionato, riprova.' }); }
  if (d.app !== undefined && !(Number(d.app) >= APP_MINIMA)) return out({ ok: false, appVecchia: true, errore: "Su questo telefono c'è una versione vecchia dell'app: aggiornala e riprova." });
  if (d.a === 'posta') return out(postaPerAltri(d));   // l'archivio traslocato spedisce le email da qui
  if (d.a === 'mandaAvvisi' && !avvisiInCoda() && parolaGiusta(d.parola)) return out({ ok: true, partiti: 0 });   // niente da spedire: non si occupa il posto
  const lock = LockService.getScriptLock();
  try { preso = lock.tryLock(ATTESA_POSTO); } catch (err) { }
  if (!preso) return out({ ok: false, occupato: true, errore: OCCUPATO });
  dimentica(); TOCCATE = {};
  let mia = '';
  try {
    r = esegui(d, lock);
    SpreadsheetApp.flush();   // tutto scritto davvero prima di far passare il prossimo
    ricordaInvio(r);
  } catch (err) {
    console.log('Errore in ' + d.a + ': ' + (err && err.message));
    r = { ok: false, errore: 'Qualcosa non ha funzionato, riprova.' };
    try { SpreadsheetApp.flush(); } catch (err2) { }
  } finally {
    if (!SENZA_CAMBI.includes(d.a) || r && r.info === DOPO || PRONTE.concat(F_FOTO).some(n => TOCCATE[n])) mia = nonPronte(Object.keys(TOCCATE));
    lock.releaseLock();
  }
  if (r && r.info === DOPO) try { r.info = infoVeloce(true, mia); } catch (err) { delete r.info; }   // salvato è salvato: la pagina rilegge da sé
  return out(r);
}
function esegui(d, lock) {
  if (d.a === 'trasloco') return trasloco(d);
  const sp = spostato(); if (sp) return sp;
  CHI = chiChiede(d.parola, d.codiceOrg || d.codice);
  // accesso personale: si chiede e si usa il codice via email SENZA la parola del ritiro
  if (d.a === 'chiediCodice') return chiediCodice(d);
  if (d.a === 'entraCodice') return entraConCodice(d);
  if (d.a === 'accedi') return accedi(d);                 // email + password personale
  if (d.a === 'impostaPassword') return impostaPassword(d); // nuovo account o password dimenticata (col codice via email)
  if (!parolaGiusta(d.parola)) return { ok: false, accesso: false, errore: "Parola d'accesso sbagliata." };
  if (CHI.novizio && !NOVIZIO_SCRIVE.includes(d.a)) return { ok: false, errore: SOLO_STUDENTI };
  const fatto = giaFatto(d);   // lo stesso invio, ripetuto perché la risposta si era persa: si risponde come la prima volta
  if (fatto) return fatto;
  if (d.rit && AZIONI_RITIRO.includes(d.a) && !(d.a === 'imposta' && /^presentazione/i.test(String(d.chiave || '').trim())) && String(d.rit) !== String(voceRaduno('ID ritiro') || '').trim())
    return { ok: false, ritiroCambiato: true, errore: 'Intanto è stato aperto un altro ritiro, quindi non ho salvato niente. Chiudi questa pagina: tra poco vedi quello nuovo.' };
  // schede spente dall'amministratore: chi non è amministratore non può usarle
  const sch = { iscrivi: 'i', passaggio: 'p', togliPassaggio: 'p', sali: 'p', proponi: 'c', porto: 'c' }[d.a];
  if (sch && schedeSpente().includes(sch) && !codiceGiusto(d.codiceOrg || d.codice))
    return { ok: false, errore: 'Questa parte della pagina per ora è chiusa da chi organizza.', info: DOPO };
  if (azioneSpenta(d)) return { ok: false, errore: 'Questa parte dell\'app per ora è spenta.' };
  if (d.a === 'mandaAvvisi') return spedisciCoda(lock);     // fa partire subito gli avvisi in coda
  if (d.a === 'predisponiNotifiche') return predisponiNotifiche(d);   // la prima volta che entra lo sciamano
  if (d.a === 'aggiornamento') return aggiornamento(d, lock);   // il codice si aggiorna da solo, con la firma di chi lo gestisce
  if (d.a === 'telefono') return salvaTelefono(d);
  if (d.a === 'togliTelefono') return togliTelefono(d);
  if (d.a === 'cantiereManda') return cantiereManda(d);    // il cantiere dell'app: idee, voti, risposte
  if (d.a === 'cantiereVotazione') return cantiereVotazione(d);
  if (d.a === 'cantiereVota') return cantiereVota(d);
  if (d.a === 'cantiereDecidi') return cantiereDecidi(d);
  if (d.a === 'provaNotifica') return provaNotifica(d, lock);
  if (d.a === 'iscrivi') return iscrivi(d);
  if (d.a === 'rinuncia') return rinuncia(d);          // chi aveva confermato non può più venire, o ritira la richiesta
  if (d.a === 'iscrizioni') return apriIscrizioni(d);  // Roberto: apre o chiude le iscrizioni al ritiro
  if (d.a === 'presenza') return decidiPresenza(d);    // Roberto: sì o no a chi vuole venire al ritiro
  if (d.a === 'dispensa') return salvaDispensa(d);
  if (d.a === 'menu') return salvaMenu(d);
  if (d.a === 'proponi') return proponi(d);
  if (d.a === 'porto') return porto(d);
  if (d.a === 'passaggio') return salvaPassaggio(d);
  if (d.a === 'togliPassaggio') return togliPassaggio(d);
  if (d.a === 'sali') return sali(d);
  if (d.a === 'codice') return { ok: d.soloAdmin ? passwordOrgGiusta(d.codice) : codiceGiusto(d.codice) };
  if (d.a === 'raduno') return salvaRaduno(d);
  if (d.a === 'nuovoRitiro') return nuovoRitiroDallaPagina(d);
  if (d.a === 'passwordOrg') return cambiaPasswordOrg(d);
  if (d.a === 'sezioni') return salvaSezioni(d);
  if (d.a === 'cancellaIscritto') return cancellaIscritto(d);
  if (d.a === 'cancellaRiga') return cancellaRiga(d);     // cancellazione generica di una riga (solo admin)
  if (d.a === 'imposta') return impostaVoce(d);
  if (d.a === 'immagine') return salvaImmagine(d);                 // l'immagine di un ritiro: solo lo sciamano
  if (d.a === 'contenuto') return salvaContenuto(d);               // Roberto o chi organizza
  if (d.a === 'lab') return salvaLab(d);                           // funzioni sperimentali: accese o spente per tutti
  if (d.a === 'funzioni') return salvaFunzioni(d);                 // Roberto e chi gestisce il foglio: le funzioni dell'app, accese o spente per tutti
  if (d.a === 'brano') return caricaBrano(d);                      // Roberto: il brano di una meditazione, a pezzi
  if (d.a === 'cambioLetto') return cambioLetto(d);                // ho letto che la meditazione è cambiata
  if (d.a === 'chiCe') return scegliChiCe(d);                      // Roberto: nomi, numero o niente
  if (d.a === 'rispondi') return rispondi(d);                      // "Ci sarò", "Ti ho sentito"
  if (d.a === 'togliContenuto') return togliContenuto(d);
  if (d.a === 'passwordSciamano') return cambiaPasswordSciamano(d);
  if (d.a === 'contributo') return scegliContributo(d);            // chi partecipa: online o al ritiro
  if (d.a === 'contributoStato') return statoContributo(d);
  if (d.a === 'profilo') return salvaProfilo(d);                    // il proprio profilo
  if (d.a === 'cambiaPassword') return cambiaPasswordPersonale(d);
  if (d.a === 'ruoli') return cambiaRuoli(d);                      // il proprietario: chi è lo sciamano
  if (d.a === 'approva') return approvaIscrizione(d);              // Roberto: fa entrare chi si è registrato, o no
  if (d.a === 'novizio') return cambiaNovizio(d);                  // Roberto: da novizio a studente, o il contrario
  if (d.a === 'vorrei') return vorreiPartecipare(d);               // un novizio vorrebbe venire al ritiro
  if (d.a === 'delega') return cambiaDelega(d);                    // Roberto: chi organizza al suo posto
  if (d.a === 'cancellaSalute') return cancellaSalute(d);          // la persona toglie i suoi dati sulla salute
  if (d.a === 'cancellaAccount') return cancellaAccount(d);        // la persona cancella il suo account                       // chi organizza: dà o toglie i ruoli        // chi organizza: ricevuto           // scrive una voce del Raduno (solo admin, non le segrete)
  return { ok: false, errore: 'Richiesta sconosciuta' };
}

/* ---------- velocità: il foglio Raduno si legge una volta sola per richiesta,
   e i dati della pagina restano pronti in CacheService finché qualcuno non cambia qualcosa ---------- */
/* Ogni lettura del foglio costa un decimo di secondo o più, e una lettura dopo una scrittura ancora di più: dentro una richiesta ogni scheda
   si legge una volta sola (valori), e si rilegge solo se la si è cambiata. Chi scrive passa da scrivi, aggiungi, togliRighe, oppure chiama dimentica. */
let LETTI = {}, MASSIME = {}, IMMAGINI = null;
let TOCCATE = {};   // le schede cambiate da questa richiesta
function toccata(nome) { TOCCATE[nome] = 1; if (nome === F_ACCESSI) DI_CHI = {}; if (nome === F_FOTO) IMMAGINI = null; }
/* Le schede che servono solo a mostrare la pagina restano pronte in memoria per 10 minuti, finché nessuno le cambia: ognuna letta dal foglio
   costa 0,2 secondi, tutte insieme dalla memoria 0,04. Si usano SOLO per preparare i dati della pagina, mai per decidere che cosa scrivere.
   Raduno, Account e Iscrizioni non ci sono: password, ruoli e salute si leggono sempre dal foglio. */
const PRONTE = [F_MENU, F_ING, F_PORTARE, F_DISP, F_PASS];
/** Da chiamare quando il foglio è cambiato: toglie dalla memoria le schede indicate (o tutte) e i dati della pagina. */
function nonPronte(nomi) {
  const v = Date.now() + '|' + Math.random();
  try {
    const c = CacheService.getScriptCache();
    c.put('versione', v, 21600);   // prima questa: chi stava leggendo i dati vecchi se ne accorge e non li lascia in memoria
    c.removeAll(['info', 'accesso'].concat((nomi || PRONTE.concat(F_FOTO)).map(n => 'f|' + n)));
  } catch (err) { }
  return v;
}
/** Prende dalla memoria le schede non ancora lette. Dà quelle trovate e la "versione" di quel momento. */
function prendiPronte() {
  const trovate = {}, o = {};
  try { Object.assign(o, CacheService.getScriptCache().getAll(['versione'].concat(PRONTE.concat(F_FOTO).filter(n => !LETTI[n]).map(n => 'f|' + n)))); } catch (err) { }
  PRONTE.forEach(n => { if (o['f|' + n]) try { LETTI[n] = JSON.parse(o['f|' + n], (k, x) => x && typeof x === 'object' && x.data ? new Date(x.data) : x); trovate[n] = 1; } catch (err) { } });
  if (o['f|' + F_FOTO] && !IMMAGINI) try { IMMAGINI = JSON.parse(o['f|' + F_FOTO]); trovate[F_FOTO] = 1; } catch (err) { }
  return { trovate: trovate, versione: o.versione };
}
function mettiPronte(trovate, i) {
  const o = {}, date = r => r.map(x => x instanceof Date ? { data: x.getTime() } : x);
  PRONTE.forEach(n => { if (LETTI[n] && !trovate[n]) o['f|' + n] = JSON.stringify(LETTI[n].map(date)); });
  if (!trovate[F_FOTO]) o['f|' + F_FOTO] = JSON.stringify(i.immagini);
  Object.keys(o).forEach(k => { if (o[k].length > 90000) delete o[k]; });   // oltre 100 KB non si tiene: pazienza
  CacheService.getScriptCache().putAll(o, 600);
  return Object.keys(o);
}
let DI_CHI = {};   // chiave personale → persona, nella stessa richiesta
function dimentica(sh) { const n = sh && sh.getName(); if (n) delete LETTI[n]; else { LETTI = {}; MASSIME = {}; IMMAGINI = null; TOCCATE[F_FOTO] = 1; PRONTE.forEach(x => TOCCATE[x] = 1); } if (n) TOCCATE[n] = 1; if (!n || n === F_ACCESSI) DI_CHI = {}; }
function letti(sh) { const n = sh.getName(); return LETTI[n] || (LETTI[n] = sh.getDataRange().getValues()); }
function valori(sh) { return letti(sh).map(r => r.slice()); }   // una copia: chi la riceve la può cambiare
function valoriRaduno() { return LETTI[F_RADUNO] || letti(SpreadsheetApp.getActive().getSheetByName(F_RADUNO)); }
/** Da chiamare dopo ogni modifica: la prossima lettura riprende i dati dal foglio. */
function svuotaCache() {
  dimentica();
  nonPronte();
}
/** Parola del raduno e password organizzatore, tenute pronte per 5 minuti. */
function accesso() {
  const c = CacheService.getScriptCache(), s = c.get('accesso');
  if (s) return JSON.parse(s);
  const v0 = c.get('versione');
  const v = valoriRaduno(), voce = k => { const r = v.find(x => String(x[0]).trim() === k); return r ? String(r[1]).trim() : null; };
  const org = voce('Password organizzatore');
  const a = { parola: String(voce("Parola d'accesso") || '').toLowerCase(), org: org === null ? PASSWORD_ORG_INIZIALE : org };
  if (c.get('versione') === v0) c.put('accesso', JSON.stringify(a), 300);
  return a;
}
/** I dati della pagina (info), tenuti pronti per 2 minuti o finché qualcuno non scrive. mia = la "versione" segnata da chi ha appena salvato. */
function infoVeloce(nuova, mia) {
  const c = CacheService.getScriptCache(), s = nuova ? null : c.get('info');
  if (s) return JSON.parse(s);
  const p = prendiPronte(), v0 = mia || p.versione || null;
  const i = info();
  try { if (c.get('versione') === v0) {
    const messe = mettiPronte(p.trovate, i); c.put('info', JSON.stringify(i), 120);
    if (c.get('versione') !== v0) c.removeAll(['info'].concat(messe));   // qualcuno ha salvato proprio adesso
  } } catch (err) { }   // oltre 100 KB non si tiene: pazienza
  return i;
}


/* Ogni invio della pagina ha un codice (inv), che resta lo stesso finché la risposta non arriva. Se l'invio è già stato fatto
   si ridà la stessa risposta, senza scrivere di nuovo e senza altri avvisi. Il ricordo dura 6 ore. */
let INVIO = '';
const SENZA_RICORDO = ['brano', 'codice', 'cambiaPassword', 'mandaAvvisi', 'predisponiNotifiche', 'aggiornamento', 'provaNotifica'];
function giaFatto(d) {
  const inv = String(d.inv || '');
  if (!/^[a-z0-9]{8,40}$/.test(inv) || SENZA_RICORDO.includes(d.a)) return null;
  const k = 'inv|' + (CHI.cod || impronta(String(d.parola || ''))) + '|' + d.a + '|' + inv;
  let r = null; try { r = JSON.parse(CacheService.getScriptCache().get(k) || 'null'); } catch (err) { }
  if (!r) { INVIO = k; return null; }
  if (r.conInfo) r.info = DOPO;
  delete r.conInfo;
  return r;
}
// valgono solo per il ritiro che la persona ha davanti
const AZIONI_RITIRO = ['iscrivi', 'rinuncia', 'iscrizioni', 'menu', 'proponi', 'porto', 'passaggio', 'sali', 'raduno', 'nuovoRitiro', 'cancellaIscritto', 'contributo', 'contributoStato', 'imposta', 'sezioni'];   // la presentazione di chi guida (imposta) vale per tutti i ritiri

/* La pagina manda anche i valori di quando ha aperto il modulo (base). Un campo rimasto uguale alla base la persona non l'ha toccato:
   resta quello che c'è adesso nel foglio, anche se un altro dispositivo l'ha cambiato nel frattempo. */
const testoDi = x => Array.isArray(x) ? x.map(String).sort().join('|') : String(x == null ? '' : x).replace(/\r/g, '').trim();
const uguale = (a, b) => testoDi(a) === testoDi(b);
const scelto = (base, ora, mio) => uguale(mio, base) ? ora : mio;
/** Un elenco: resta quello che c'è adesso, più quello che la persona ha aggiunto, meno quello che ha tolto. */
function elencoUnito(base, ora, mio) {
  const b = base || [], o = ora || [], m = mio || [];
  return o.filter(x => m.includes(x) || !b.includes(x)).concat(m.filter(x => !b.includes(x) && !o.includes(x)));
}
/** Un testo sulla salute cambiato da due parti: si tengono tutti e due, meglio una riga in più che un'allergia persa. */
function testoUnito(base, ora, mio) {
  const o = testoDi(ora), m = testoDi(mio);
  if (uguale(m, base)) return o;
  if (uguale(o, base)) return m;
  return !m || o.includes(m) ? o : !o || m.includes(o) ? m : o + ' · ' + m;
}
/** Alimentazione e salute: base, ora e mio hanno consenso, alimentazione, intolleranze, gravita e i testi elencati. Senza consenso non resta niente. */
function saluteUnita(base, ora, mio, testi) {
  const r = { consenso: !!mio.consenso === !!base.consenso ? !!ora.consenso : !!mio.consenso };
  // consenso tolto altrove, ma qui (con la spunta ancora messa) si è scritto qualcosa di nuovo: vale, e si conserva solo quello
  if (mio.consenso && !r.consenso) r.consenso = !uguale(mio.alimentazione || 'tutto', base.alimentazione || 'tutto') || ['intolleranze', 'gravita'].concat(testi).some(k => !uguale(mio[k], base[k]));
  if (!r.consenso) return r;
  r.alimentazione = scelto(base.alimentazione || 'tutto', ora.alimentazione, mio.alimentazione || 'tutto');
  r.intolleranze = elencoUnito(base.intolleranze, ora.intolleranze, mio.intolleranze);
  r.gravita = scelto(base.gravita, ora.gravita, mio.gravita);
  if (!uguale(mio.gravita, base.gravita) && !uguale(ora.gravita, base.gravita) && [mio.gravita, ora.gravita].includes('tracce')) r.gravita = 'tracce';   // tra le due, la più prudente
  testi.forEach(k => r[k] = testoUnito(base[k], ora[k], mio[k]));
  return r;
}
const listaDa = x => String(x || '').split(',').map(s => s.trim()).filter(Boolean);
function ricordaInvio(o) {
  if (!INVIO || !o || !o.ok) return;   // un invio non riuscito si può rifare
  const r = Object.assign({}, o); if (r.info) { delete r.info; r.conInfo = true; }   // i dati si rileggono al momento
  try { CacheService.getScriptCache().put(INVIO, JSON.stringify(r), 21600); } catch (err) { }
  INVIO = '';
}
let CHI = null;   // { org, iscritto } di chi fa la richiesta, deciso all'inizio di doGet/doPost
function out(o) {
  ricordaInvio(o);
  // "mio" = l'ha scritto chi fa la richiesta; il codice della persona non esce mai
  [o, o && o.info].forEach(i => { if (i && Array.isArray(i.passaggi)) i.passaggi = i.passaggi.map(p => {
    const q = Object.assign({}, p); delete q.persona; if (p.persona) q.mio = p.persona === (CHI && CHI.cod);
    q.passeggeri = (p.passeggeri || []).map(b => { const z = Object.assign({}, b); delete z.cod; if (b.cod) z.mio = b.cod === (CHI && CHI.cod); return z; }); return q; }); });
  if (CHI && !CHI.org) { if (o && o.totali) riservato(o); if (o && o.info && o.info.totali) riservato(o.info); }
  return ContentService.createTextOutput(JSON.stringify(Object.assign({ appMin: APP_MINIMA }, o))).setMimeType(ContentService.MimeType.JSON);
}

function leggiRaduno() {
  const v = valoriRaduno().filter(x => !RADUNO_SEGRETE.test(String(x[0]).trim()));
  const r = {};
  v.slice(1).forEach(x => r[String(x[0]).trim()] = x[1] instanceof Date
    ? Utilities.formatDate(x[1], 'Europe/Rome', 'yyyy-MM-dd') : String(x[1]).trim());
  delete r['Email di chi organizza'];   // i dati li ricevono tutti: l'email del proprietario resta qui
  return {
    // tutte le voci del foglio Raduno (tranne le segrete), così la pagina può leggere
    // una voce nuova senza che questo codice debba conoscerla:
    tutto: r,
    dispensaAggiornata: r['Dispensa aggiornata il'] || '',
    titolo: r['Titolo'] || '', argomento: r['Argomento del seminario'] || '',
    quando: quandoEDove(r) || r['Quando e dove'] || '',
    dal: dataIso(r['Dal']), al: dataIso(r['Al']),
    ritrovo: r['Ritrovo'] || '', posto: r['Posto'] || '', mappa: /^https:\/\//.test(r['Link mappa'] || '') ? r['Link mappa'] : '', indirizzo: r['Indirizzo e come arrivare'] || '',
    accessibilita: r['Accessibilità'] || '', note: r['Note per chi partecipa'] || '', cosaPortare: r['Cosa portare'] || '',
    pasti: (r['Pasti'] || '').split(',').map(s => s.trim()).filter(Boolean),
    quota: 'Spesa a testa' in r ? r['Spesa a testa'] : SPESA_INIZIALE,
    whatsapp: !/^no/i.test(r['WhatsApp'] || 'sì'),
    nascoste: leggiSezioni(r['Sezioni nascoste']),
    spente: leggiSpente(r['Schede disattivate']),
    iscr: statoIscrizioni(r['Iscrizioni aperte'])
  };
}

/** Delle iscrizioni escono solo i conteggi: nessun nome e nessun dato sulla salute.
 *  Escono invece i nomi di "Da portare" e i passaggi (nome e contatto li ha scritti chi si propone, per farsi trovare). */
function contaIscritti(R) {
  const righe = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).slice(1).filter(x => x[2]);
  const vuoto = () => ({ persone: 0, vegetariani: 0, vegani: 0, senzaGlutine: 0, celiaci: 0,
    senzaLattosio: 0, fruttaGuscio: 0, carne: 0, conNote: 0 });
  const conti = {}, totali = vuoto();
  R.pasti.forEach(p => conti[p] = vuoto());
  righe.forEach(x => {
    const n = Math.max(1, Number(x[4]) || 1);
    const alim = String(x[5]), intol = String(x[6]).split(',').map(s => s.trim());
    const pasti = String(x[9]).split('|').map(s => s.trim());
    pasti.concat(['__tot']).forEach(p => {
      const c = p === '__tot' ? totali : conti[p]; if (!c) return;
      c.persone += n;
      if (alim === 'vegano') { c.vegani += n; c.vegetariani += n; }
      else if (alim === 'vegetariano') c.vegetariani += n;
      else c.carne += n;
      if (intol.includes('celiachia')) { c.senzaGlutine += n; c.celiaci += n; }
      else if (intol.includes('glutine')) c.senzaGlutine += n;
      if (intol.includes('lattosio')) c.senzaLattosio += n;
      if (intol.includes('frutta_guscio')) c.fruttaGuscio += n;
      if (intol.includes('altro') || String(x[8]).trim()) c.conNote += 1;
    });
  });
  return { iscritti: righe.length, totali: totali, conti: conti };
}
function info() {
  const R = leggiRaduno(), C = contaIscritti(R), tab = leggiIngredienti();
  return { ok: true, v: VERSIONE, ritiro: String(voceRaduno('ID ritiro') || ''), raduno: R, iscritti: C.iscritti, totali: C.totali, conti: C.conti, menu: leggiMenu(tab), portare: leggiPortare(),
    dispensa: leggiDispensa(), ingredienti: tab, passaggi: leggiPassaggi(), immagini: IMMAGINI || immaginiRitiri() };
}
function leggiMenu(tab) {
  return valori(SpreadsheetApp.getActive().getSheetByName(F_MENU)).slice(1)
    .filter(x => x[0]).map(x => {
      const ingr = String(x[5] || '').trim();
      let adatto = String(x[4]).toUpperCase().split(/[\s,]+/).filter(s => SIGLE.includes(s));
      // ingredienti scritti a mano nel foglio senza sigle: vale la proposta automatica
      if (!adatto.length && ingr) { const c = classifica(ingr, tab); if (c) adatto = c.sig; }
      return { pasto: String(x[0]).trim(), portata: String(x[1]), piatto: String(x[2]), chi: String(x[3]), adatto: adatto,
        ingredienti: ingr, stato: /^da/i.test(String(x[7] || '').trim()) ? 'da approvare' : 'approvato' };
    });
}
function leggiPortare() {
  return valori(SpreadsheetApp.getActive().getSheetByName(F_PORTARE)).slice(1)
    .filter(x => x[0]).map(x => ({ cosa: String(x[0]), chi: String(x[1]) }));
}

/** Elenco completo degli iscritti con tutti i dati: solo per l'amministratore. */
function elencoIscrittiAdmin(codice) {
  if (!codiceGiusto(codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const v = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR));
  const iscritti = v.slice(1).filter(r => String(r[2]).trim()).map(r => ({
    codice: String(r[1]), data: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Europe/Rome', 'dd/MM/yyyy') : String(r[0] || ''),
    nome: String(r[2]).trim(), contatto: String(r[3] || '').trim(), persone: r[4] || 1, alimentazione: String(r[5] || '').trim(),
    intolleranze: String(r[6] || '').split(',').map(s => s.trim()).filter(Boolean), gravita: String(r[7] || '').trim(),
    note: String(r[8] || '').trim(), pasti: String(r[9] || '').split('|').filter(Boolean), email: String(r[13] || '').trim()
  }));
  return { ok: true, iscritti: iscritti };
}

/** Cancella un iscritto (una riga del foglio Iscrizioni) dal suo codice: solo per l'amministratore. */
function cancellaIscritto(d) {
  if (!passwordOrgGiusta(d.codiceOrg)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const cod = String(d.cod || '').trim();
  if (!cod) return { ok: false, errore: 'Manca il codice della persona.' };
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ISCR);
  const v = valori(sh);
  const i = v.findIndex((r, k) => k > 0 && String(r[1]) === cod);
  if (i < 1) return { ok: false, errore: 'Questa iscrizione non c\'è più.' };
  togliImpegni(v, i, 'non viene più al ritiro');
  const suo = String(v[i][11] || ''), al = dataGiorno(voceRaduno('Al')) || dataGiorno(voceRaduno('Dal'));
  if (suo && !(al && oggiIso() > al)) mettiInCoda({ cosa: '*', a: [suo], non: CHI ? CHI.cod : '', t: 'La tua iscrizione al ritiro è stata tolta', b: 'L\'ha tolta chi organizza. Se non te lo aspettavi, chiedi a chi organizza.', u: 'oggi', ttl: 172800 });
  togliRighe(sh, i + 1);
  togliPartecipazione(cod);
  aggiornaRitiro();
  return { ok: true, info: DOPO };
}

/* ---- strumenti generici per l'amministratore: leggere un foglio, cancellare una riga, scrivere
   una voce del Raduno. Servono a far evolvere la pagina senza dover reincollare questo codice. ---- */

const FOGLI_RISERVATI = ['Account', 'Accessi', 'Raduno', 'Telefoni', 'Risposte'];   // impronte delle password e delle chiavi, voci segrete: mai dalla pagina
const FOGLI_DELEGATO = ['Ritiri', 'Persone', 'Partecipazioni', 'Menu dei ritiri', 'Menu', 'Passaggi dei ritiri', 'Passaggi', 'Contributi'];
/** Legge un foglio qualsiasi e lo restituisce come intestazioni + righe (solo amministratore). */
function adminFoglio(codice, nome) {
  if (!passwordOrgGiusta(codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  nome = String(nome || '');
  if (FOGLI_RISERVATI.indexOf(nome) >= 0) return { ok: false, errore: 'Questo foglio non si legge da qui.' };
  const delegato = !puoDelegare(codice);
  if (delegato && FOGLI_DELEGATO.indexOf(nome) < 0) return { ok: false, errore: 'Questo foglio non si legge da qui.' };
  const sh = SpreadsheetApp.getActive().getSheetByName(nome);
  if (!sh) return { ok: false, errore: 'Foglio non trovato.' };
  const v = valori(sh);
  // un delegato non vede come mangiano e la salute dei profili in archivio: solo quello che è stato condiviso per il ritiro in corso
  if (delegato && nome === F_PERSONE) { const no = (v[0] || []).map((h, i) => /^(Alimentazione|Intolleranze|Gravità|Note|Salute)$/.test(String(h).trim()) ? i : -1).filter(i => i >= 0);
    v.forEach((r, k) => { if (k) no.forEach(i => r[i] = ''); }); }
  const iso = x => x instanceof Date ? Utilities.formatDate(x, 'Europe/Rome', 'yyyy-MM-dd') : String(x == null ? '' : x);
  return { ok: true, intestazioni: (v[0] || []).map(String), righe: v.slice(1).map(r => r.map(iso)) };
}

/** Cancella la riga di un foglio in cui la colonna <colonna> vale <valore> (solo amministratore).
 *  <colonna> è il nome dell'intestazione, oppure un numero (0 = prima colonna). */
function cancellaRiga(d) {
  if (!puoDelegare(d.codiceOrg)) return { ok: false, errore: 'Solo Roberto può farlo.' };
  if (FOGLI_RISERVATI.indexOf(String(d.nome || '')) >= 0) return { ok: false, errore: 'Questo foglio non si cambia da qui.' };
  const sh = SpreadsheetApp.getActive().getSheetByName(String(d.nome || ''));
  if (!sh) return { ok: false, errore: 'Foglio non trovato.' };
  const v = valori(sh);
  let col = d.colonna;
  if (typeof col !== 'number') col = (v[0] || []).findIndex(h => String(h).trim() === String(col).trim());
  if (col < 0) return { ok: false, errore: 'Colonna non trovata.' };
  const val = String(d.valore == null ? '' : d.valore).trim();
  const i = v.findIndex((r, k) => k > 0 && String(r[col]).trim() === val);
  if (i < 0) return { ok: false, errore: 'Riga non trovata.' };
  togliRighe(sh, i + 1);
  return { ok: true, info: DOPO };
}

/** Scrive una voce (chiave/valore) nel foglio Raduno (solo amministratore). Non tocca le voci segrete:
 *  password e parola d'accesso passano dalle loro funzioni dedicate (con i controlli del caso). */
function impostaVoce(d) {
  if (!passwordOrgGiusta(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const chiave = String(d.chiave || '').trim();
  if (!chiave || RADUNO_SEGRETE.test(chiave) || RADUNO_FISSE.test(chiave)) return { ok: false, errore: 'Questa voce non si può cambiare da qui.' };
  if (!vocePermessa(chiave, d.codice)) return { ok: false, errore: 'Questa voce la cambia solo ' + (VOCI_PROPRIETARIO.test(chiave) ? 'il proprietario del foglio.' : VOCI_SCIAMANO.test(chiave) ? 'lo sciamano.' : 'Roberto.') };
  const prima = dateERitrovo();
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), chiave, String(d.valore == null ? '' : d.valore).slice(0, 2000));
  const avviso = avvisaRitiroCambiato(prima);
  return { ok: true, info: DOPO, avviso: avviso };
}

function laMia(codice) {
  if (!codice) return { ok: false };
  const v = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR));
  const q = v.find((r, i) => i > 0 && String(r[1]) === String(codice)), x = q || richiesteRitiro().find(r => String(r[1]) === String(codice));
  if (!x || !sua(x)) return { ok: false };   // la rilegge solo chi l'ha fatta, o chi organizza
  return { ok: true, stato: q ? 'si' : statoRichiesta(x), iscrizione: { codice: x[1], nome: x[2], contatto: x[3], persone: x[4], alimentazione: x[5],
    intolleranze: String(x[6]).split(',').map(s => s.trim()).filter(Boolean), gravita: x[7], note: x[8],
    pasti: String(x[9]).split('|').filter(Boolean), tieni: /^s/i.test(String(x[12] || '')), email: String(x[13] || '') } };
}

/** L'iscrizione è di chi chiede, di chi organizza, o scritta a mano senza un account. */
const sua = r => !String(r[11] || '') || !!CHI && (CHI.org || CHI.cod === String(r[11]));

/** Le iscrizioni al ritiro in corso: 'mai' (Roberto non le ha ancora aperte), 'aperte', 'chiuse' (le ha richiuse). */
function statoIscrizioni(x) { x = String(x == null ? '' : x).trim(); return !x ? 'mai' : /^(s|true)/i.test(x) ? 'aperte' : 'chiuse'; }
function iscrizioniChiuse() {
  const s = statoIscrizioni(voceRaduno('Iscrizioni aperte'));
  return s === 'aperte' ? null : { ok: false, chiuse: true, errore: s === 'mai' ? 'Le iscrizioni a questo ritiro non sono ancora aperte: le apre Roberto.' : 'Le iscrizioni a questo ritiro sono chiuse.' };
}
/** { apri }: Roberto apre o chiude le iscrizioni. Ogni apertura manda l'avviso agli studenti e a chi organizza. Chi ha già chiesto resta in attesa. */
function apriIscrizioni(d) {
  if (!soloSciamano(d.parola)) return { ok: false, errore: 'Le iscrizioni le apre Roberto.' };
  if (d.apri !== true && d.apri !== false) return { ok: false, errore: 'Scegli se aprire o chiudere le iscrizioni.' };
  const prima = statoIscrizioni(voceRaduno('Iscrizioni aperte'));
  if (!d.apri && prima === 'mai') return { ok: true, info: DOPO };
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), 'Iscrizioni aperte', d.apri ? 'sì' : 'no');
  const apre = d.apri && prima !== 'aperte';
  if (apre) {   // a tutti gli studenti e a chi organizza (voluto da Elio, 26/12); non a chi ha già una presenza o una richiesta
    const gia = righeDi(F_ISCR).concat(richiesteRitiro()).map(r => String(r[11] || '')).filter(Boolean);
    mettiInCoda({ cosa: '*', non: gia.concat(CHI && CHI.cod || []), t: prima === 'mai' ? 'Si aprono le iscrizioni al ritiro' : 'Le iscrizioni al ritiro sono di nuovo aperte', b: '«' + String(voceRaduno('Titolo') || 'Il ritiro') + '»' + (voceRaduno('Quando e dove') ? ', ' + voceRaduno('Quando e dove') : '') + '. Se vuoi esserci, chiedi di partecipare.', u: 'oggi', ttl: 259200 });
  }
  return { ok: true, avvisati: apre, info: DOPO };
}

function iscrivi(d) {
  const R = leggiRaduno();
  const oggi = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd');
  // le iscrizioni le apre Roberto, ritiro per ritiro (voluto da Elio, 26/12): finché sono chiuse si aggiunge solo lui
  // l'amministratore iscrive quante persone vuole: sempre una riga nuova (il contatto serve anche a lui)
  const admin = !!d.nuova && passwordOrgGiusta(d.codiceOrg);
  const t = (s, n) => String(s || '').trim().slice(0, n);
  const nome = t(d.nome, 80), email = emailPulita(d.email), contatto = t(d.contatto, 80) || email;
  if (!nome) return { ok: false, errore: 'Serve il nome.' };
  const errC = erroreContatto(d.contatto, d.email);
  if (errC) return { ok: false, errore: errC };
  // il consenso serve solo se si condivide qualcosa sull'alimentazione o sulla salute
  const condivide = (d.alimentazione && d.alimentazione !== 'tutto') || (d.intolleranze || []).length || String(d.note || '').trim();
  if (!d.consenso && condivide) return { ok: false, errore: 'Serve il consenso per usare questi dati.' };
  const ALIM = ['tutto', 'carne_poco', 'vegetariano', 'vegano'];
  const INT = ['celiachia', 'glutine', 'lattosio', 'frutta_guscio', 'altro'];
  const riga = [
    new Date(), '', nome, contatto,
    Math.min(10, Math.max(1, parseInt(d.persone, 10) || 1)),
    ALIM.includes(d.alimentazione) ? d.alimentazione : 'tutto',
    (d.intolleranze || []).filter(x => INT.includes(x)).join(', '),
    d.gravita === 'tracce' ? 'tracce' : (d.gravita === 'lieve' ? 'lieve' : ''),
    t(d.note, 500),
    (d.pasti || []).filter(p => R.pasti.includes(p)).join('|'),
    d.consenso ? 'sì, ' + oggi : 'no', '', d.tieni ? 'sì' : 'no', email
  ];
  const sh = colonnaIn(SpreadsheetApp.getActive().getSheetByName(F_ISCR), INTEST_ISCR);
  const v = valori(sh);
  const norm = s => String(s).toLowerCase().replace(/[\s.+-]/g, '');
  let idx = -1;
  const mioCod = admin ? '' : personaDaChiave(d.parola) || '', conAccount = codiciConAccount();
  // la riga di un'altra persona con l'account non si tocca mai, nemmeno con lo stesso telefono (una coppia, una famiglia)
  const libera = r => String(r[11]) === mioCod || !conAccount[String(r[11])];
  if (!admin) {
    if (mioCod) idx = v.findIndex((r, i) => i > 0 && String(r[11]) === mioCod);
    if (idx < 0 && d.codice) idx = v.findIndex((r, i) => i > 0 && String(r[1]) === String(d.codice) && libera(r));
    if (idx < 0) idx = v.findIndex((r, i) => i > 0 && norm(r[3]) === norm(contatto) && libera(r) && stessoNome(r[2], nome));   // iscritta a mano da chi organizza
  }
  idRitiro();   // il ritiro in corso è nell'archivio
  if (!admin && idx > 0) unisciIscrizione(riga, v[idx], d.base);
  const chiuse = idx < 0 && !soloSciamano(d.parola) && iscrizioniChiuse();
  if (chiuse && (admin || CHI && (CHI.org || CHI.sciamano))) return chiuse;
  if (!admin && idx < 0 && !(CHI && (CHI.org || CHI.sciamano))) return chiediPresenza(d, riga, mioCod, r => norm(r[3]) === norm(contatto) && libera(r) && stessoNome(r[2], nome));
  // archivio Persone: la stessa persona resta una sola riga anche se torna a più ritiri
  const codAcc = mioCod;
  riga[11] = codAcc ? segnaIscrizionePersona(codAcc)   // ha l'account: il profilo non si tocca, condivide solo per questo ritiro
    : registraPersona(nome, contatto, (idx > 0 ? String(v[idx][11] || '') : ''), !!d.tieni, riga[5], riga[6], riga[7], riga[8], email);
  if (idx > 0) {
    riga[1] = v[idx][1];
    scrivi(sh.getRange(idx + 1, 1, 1, riga.length), [riga]);
  } else {
    riga[1] = Utilities.getUuid().slice(0, 8);
    aggiungi(sh, riga);
  }
  // "Il mio cammino": la partecipazione si ricorda solo se la persona lo sceglie (2.3)
  if (d.cammino && riga[11]) registraPartecipazione(riga[1], riga[11], nome, riga[4], riga[9]); else togliPartecipazione(riga[1]);
  aggiornaRitiro();
  if (riga[11]) togliRichieste(r => String(r[11]) === String(riga[11]));   // aggiunto a mano da chi organizza mentre aspettava
  if (idx < 0 && riga[11]) ripresa(riga[11], riga[1]);   // era tra le rinunce: ci ha ripensato
  if (idx < 0) mettiInCoda({ cosa: '*', a: chiApprovaPiatti(), non: CHI && CHI.cod, t: nome + ' ha confermato la presenza', b: 'Al ritiro «' + String(voceRaduno('Titolo') || '') + '»' + (riga[4] > 1 ? ', ai pasti in ' + riga[4] : '') + '.', u: 'iscritti', ttl: 172800 });
  return { ok: true, codice: riga[1], aggiornata: idx > 0, dati: d.base ? iscrizioneDa(riga) : undefined, info: DOPO };
}
const iscrizioneDa = r => ({ nome: r[2], contatto: r[3], persone: Number(r[4]) || 1, alimentazione: String(r[5] || ''), intolleranze: listaDa(r[6]), gravita: String(r[7] || ''), note: String(r[8] || ''),
  pasti: String(r[9] || '').split('|').filter(Boolean), consenso: /^s/i.test(String(r[10] || '')), email: String(r[13] || '') });
/** La propria presenza (o la richiesta) cambiata da una pagina aperta da prima: si scrivono solo i campi che la persona ha cambiato. */
function unisciIscrizione(riga, vecchia, base) {
  if (!base) return;
  const ora = iscrizioneDa(vecchia), mio = iscrizioneDa(riga), con = x => x.consenso !== undefined ? !!x.consenso : !!((x.intolleranze || []).length || x.note || x.alimentazione && x.alimentazione !== 'tutto');
  const s = saluteUnita(Object.assign({}, base, { consenso: con(base) }), ora, mio, ['note']);
  riga[2] = scelto(base.nome, ora.nome, mio.nome); riga[3] = scelto(base.contatto, ora.contatto, mio.contatto); riga[13] = scelto(base.email, ora.email, mio.email);
  riga[4] = scelto(Number(base.persone) || 1, ora.persone, mio.persone);
  riga[5] = s.consenso ? s.alimentazione || 'tutto' : 'tutto'; riga[6] = (s.intolleranze || []).join(', '); riga[7] = s.gravita || ''; riga[8] = s.note || '';
  riga[9] = scelto(base.pasti || [], ora.pasti, mio.pasti).join('|');
  if (!s.consenso) riga[10] = 'no'; else if (!/^s/i.test(String(riga[10]))) riga[10] = vecchia[10];
}

/* ------------------------- il sì di Roberto a chi si iscrive (3.22) -------------------------
   Le richieste stanno in un foglio a parte, con le stesse colonne di Iscrizioni: così chi aspetta non entra in nessun conto e non apre niente. */
const F_RICH = 'Richieste';
const INTEST_RICH = INTEST_ISCR.concat(['ID ritiro', 'Stato', 'Il mio cammino']);
const RICH_ATTESA = 'in attesa', RICH_NO = 'non confermata';
const NON_CONFERMATO = 'Per questo ritiro Roberto non ha potuto confermarti. Per saperne di più scrivi a lui.';
const statoRichiesta = r => String(r[15]) === RICH_NO ? 'no' : 'attesa';
function richiesteRitiro() { const id = String(voceRaduno('ID ritiro') || ''); return righeDi(F_RICH).filter(r => r[1] && String(r[14]) === id); }
function togliRichieste(scegli) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_RICH);
  if (!sh) return;
  const v = valori(sh);
  for (let k = v.length - 1; k > 0; k--) if (scegli(v[k])) togliRighe(sh, k + 1);
}
/** La presenza di una persona al ritiro in corso: si, attesa, no, o vuoto se non ha chiesto niente. */
function miaPresenza(cod) {
  const i = righeDi(F_ISCR).find(r => String(r[11]) === cod);
  if (i) return { stato: 'si', codice: String(i[1]) };
  const q = richiesteRitiro().find(r => String(r[11]) === cod);
  return q ? { stato: statoRichiesta(q), codice: String(q[1]) } : { stato: '', codice: '' };
}
/** Una richiesta nuova, o la stessa cambiata prima della risposta. */
function chiediPresenza(d, riga, cod, stessa) {
  const sh = foglioCon(F_RICH, INTEST_RICH), id = idRitiro(), v = valori(sh), qui = r => String(r[14]) === id;
  let k = cod ? v.findIndex((r, i) => i > 0 && qui(r) && String(r[11]) === cod) : -1;
  if (k < 0 && !cod) k = v.findIndex((r, i) => i > 0 && qui(r) && !String(r[11]) && (d.codice && String(r[1]) === String(d.codice) || stessa(r)));
  if (k > 0 && statoRichiesta(v[k]) === 'no') return { ok: false, presenza: { stato: 'no', codice: String(v[k][1]) }, errore: NON_CONFERMATO };
  if (k < 0) { const chiuse = iscrizioniChiuse(); if (chiuse) return chiuse; }   // chi ha già chiesto può ancora cambiare la sua richiesta
  riga[1] = k > 0 ? String(v[k][1]) : Utilities.getUuid().slice(0, 8);
  if (k > 0) { riga[0] = v[k][0]; unisciIscrizione(riga, v[k], d.base); }   // la data resta quella della prima richiesta
  riga[11] = cod;
  const tutta = riga.concat([id, RICH_ATTESA, d.cammino ? 'sì' : 'no']);
  if (k > 0) scrivi(sh.getRange(k + 1, 1, 1, tutta.length), [tutta]); else aggiungi(sh, tutta);
  if (k < 0) {
    const a = codiciSciamani().length ? codiciSciamani() : codiciProprietario(), tit = 'Al ritiro «' + String(voceRaduno('Titolo') || '') + '»';
    if (a.length) mettiInCoda({ cosa: '*', a: a, non: cod, t: riga[2] + ' vuole venire al ritiro', b: tit + '. Aspetta la tua risposta.', u: codiciSciamani().length ? 'quadro' : 'dashboard', ttl: 172800 });
  }
  return { ok: true, attesa: true, codice: riga[1], presenza: { stato: 'attesa', codice: riga[1] }, aggiornata: k > 0, dati: d.base ? iscrizioneDa(riga) : undefined, info: DOPO };
}
/** Chi aspetta e chi ha avuto un no. Chi organizza vede solo i nomi di chi aspetta: decide Roberto. */
function chiVuoleVenire(tutto) {
  const giorno = x => x instanceof Date ? Utilities.formatDate(x, 'Europe/Rome', 'yyyy-MM-dd') : '';
  const L = richiesteRitiro().filter(r => tutto || statoRichiesta(r) === 'attesa');
  if (!tutto) return L.map(r => ({ nome: String(r[2]), dal: giorno(r[0]), stato: 'attesa' }));
  const id = idRitiro(), fatti = {};
  righeDi(F_PART).forEach(r => { if (String(r[0]) !== id) (fatti[String(r[3])] = fatti[String(r[3])] || {})[String(r[0])] = 1; });
  return L.map(r => ({ id: String(r[1]), nome: String(r[2]), dal: giorno(r[0]), persone: Number(r[4]) || 1, ritiri: Object.keys(fatti[String(r[11])] || {}).length, stato: statoRichiesta(r) }));
}
/** { richiesta, si }: la risposta di chi guida. Un no si può cambiare in sì anche dopo. */
function decidiPresenza(d) {
  if (!soloSciamano(d.parola)) return { ok: false, errore: 'Le presenze le conferma Roberto.' };
  if (d.si !== true && d.si !== false) return { ok: false, errore: 'Scegli se confermare questa persona.' };
  const sr = foglioCon(F_RICH, INTEST_RICH), v = valori(sr), id = idRitiro();
  const k = v.findIndex((r, i) => i > 0 && String(r[14]) === id && String(r[1]) === String(d.richiesta || ''));
  if (k < 1) return { ok: false, errore: 'Questa richiesta non c\'è più.', vogliono: chiVuoleVenire(true) };
  const r = v[k], cod = String(r[11] || ''), nome = String(r[2]), titolo = '«' + String(voceRaduno('Titolo') || 'Il ritiro') + '»';
  if (d.si) {
    if (!cod || !iscrittoOra(cod)) {
      const riga = r.slice(0, INTEST_ISCR.length);
      riga[0] = new Date();   // la presenza vale da oggi
      riga[11] = cod ? segnaIscrizionePersona(cod) : registraPersona(nome, String(r[3]), '', String(r[12]) === 'sì', r[5], r[6], r[7], r[8], String(r[13] || ''));
      aggiungi(colonnaIn(SpreadsheetApp.getActive().getSheetByName(F_ISCR), INTEST_ISCR), riga);
      if (String(r[16]) === 'sì' && riga[11]) registraPartecipazione(riga[1], riga[11], nome, riga[4], riga[9]);
      aggiornaRitiro();
      if (riga[11]) ripresa(riga[11], riga[1]);
      mettiInCoda({ cosa: '*', a: chiApprovaPiatti(), non: CHI && CHI.cod, t: nome + ' ha confermato la presenza', b: 'Al ritiro ' + titolo + (riga[4] > 1 ? ', ai pasti in ' + riga[4] : '') + '.', u: 'iscritti', ttl: 172800 });
    }
    togliRighe(sr, k + 1);
    if (cod) mettiInCoda({ cosa: '*', a: [cod], t: 'Ci sarai: Roberto ha confermato', b: titolo + ' ti aspetta. Ora puoi guardare i passaggi e scegliere che cosa portare.', u: 'oggi', ttl: 259200 });
  } else if (statoRichiesta(r) !== 'no') {
    scrivi(sr.getRange(k + 1, 6, 1, 4), [['tutto', '', '', '']]);   // cibo e salute non servono più
    scrivi(sr.getRange(k + 1, 16), [[RICH_NO]]);
    if (cod) mettiInCoda({ cosa: '*', a: [cod], t: 'La risposta di Roberto per il ritiro', b: NON_CONFERMATO, u: 'oggi', ttl: 259200 });
  }
  return { ok: true, nome: nome, codice: String(r[1]), vogliono: chiVuoleVenire(true), info: DOPO };
}

/* ------------------------- "Non posso più venire" (3.20) ------------------------- */
const F_RINUNCE = 'Rinunce';
const INTEST_RINUNCE = ['ID ritiro', 'Codice iscrizione', 'Codice persona', 'Nome', 'Quando', 'Che cosa ha lasciato', 'Contributo'];
/** Una persona esce dal ritiro (rinuncia, tolta da chi organizza, account cancellato): via da piatti, cose da portare e passaggi, con gli avvisi a chi
 *  viaggiava insieme. v, i = il foglio Iscrizioni e la sua riga, prima di cancellarla. Torna quello che resta scoperto. */
function togliImpegni(v, i, perche) {
  const ss = SpreadsheetApp.getActive(), cod = String(v[i][11] || ''), nome = String(v[i][2]).trim(), n = x => normNome(String(x || '').replace(/[,()+]/g, ' ')), io = n(nome);
  const solo = !v.some((r, k) => k > 0 && k !== i && n(r[2]) === io);   // con un omonimo tra gli iscritti non si toccano le cose segnate solo col nome
  const lasciato = [];   // quello che resta scoperto: ciò che faceva insieme ad altri resta a loro
  if (solo) {
    const parti = x => String(x || '').split(/\s*(?:,|\+)\s*/).map(q => q.trim()).filter(Boolean), senza = x => parti(x).filter(q => n(q) !== io);
    // i piatti: una proposta solo sua, ancora da approvare, si toglie; un piatto già nel menu resta, senza il suo nome
    const sm = ss.getSheetByName(F_MENU), m = valori(sm);
    for (let k = 1; k < m.length; k++) {
      const chi = parti(m[k][3]), altri = senza(m[k][3]);
      if (!String(m[k][2]).trim() || altri.length === chi.length) continue;
      if (!altri.length && /^da/i.test(String(m[k][7] || ''))) { scrivi(sm.getRange(k + 1, 3, 1, INTEST_MENU.length - 2), [['', '', '', '', '', '']]); continue; }
      scrivi(sm.getRange(k + 1, 4), [[altri.join(', ')]]);
      if (!altri.length) lasciato.push('«' + String(m[k][2]).trim() + '» (' + String(m[k][0]).trim() + ')');
    }
    const sp = ss.getSheetByName(F_PORTARE), q = valori(sp);
    for (let k = 1; k < q.length; k++) {
      const altri = senza(q[k][1]);
      if (altri.length === parti(q[k][1]).length) continue;
      scrivi(sp.getRange(k + 1, 2), [[altri.join(', ')]]); if (!altri.length) lasciato.push(String(q[k][0]).trim());
    }
  }
  // i passaggi: via i suoi, e il suo posto nelle auto degli altri
  const pa = foglioPassaggi(), w = valori(pa);
  for (let k = w.length - 1; k > 0; k--) {
    const offre = !/^cerc/i.test(testoCella(w[k][1])), bordo = leggiBordo(w[k]), suo = p => p.cod && cod ? p.cod === cod : solo && !p.cod && n(p.nome) === io;
    if (testoCella(w[k][15]) ? testoCella(w[k][15]) === cod : solo && n(testoCella(w[k][2])) === io) {
      const aBordo = offre ? personeABordo(bordo) : [];
      if (aBordo.length) mettiInCoda({ cosa: 'passaggi', a: aBordo, non: cod, t: 'Il tuo passaggio non c\'è più', b: nome + ' ' + perche + '. Guarda se ci sono altri posti.', u: 'passaggi', ttl: 86400, urgente: true });
      if (offre) lasciato.push(bordo.length ? 'un\'auto con ' + (bordo.length === 1 ? 'una persona' : bordo.length + ' persone') + ' a bordo' : 'un\'auto');
      togliRighe(pa, k + 1);
    } else if (offre && bordo.some(suo)) {
      scriviBordo(pa, k + 1, bordo.filter(p => !suo(p)));
      const autista = testoCella(w[k][15]);
      if (autista) mettiInCoda({ cosa: 'passaggi', a: [autista], non: cod, t: nome + ' ha lasciato il posto', b: perche[0].toUpperCase() + perche.slice(1) + ': nella tua auto si è liberato un posto.', u: 'passaggi', ttl: 86400 });
    }
  }
  return lasciato;
}
/** Chi ha confermato toglie la sua presenza, finché il ritiro non è cominciato. Ognuno può farlo solo per sé: vale l'account, non il codice. */
function rinuncia(d) {
  if (!CHI || !CHI.cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  const ss = SpreadsheetApp.getActive(), si = ss.getSheetByName(F_ISCR), v = valori(si);
  const i = v.findIndex((r, k) => k > 0 && String(r[11]) === CHI.cod);
  // iscritto a mano da chi organizza, senza account collegato: non si può sapere se la riga è davvero sua
  if (i < 1 && d.codice && v.some((r, k) => k > 0 && String(r[1]) === String(d.codice))) return { ok: false, errore: 'Questa presenza l\'ha scritta chi organizza: chiedi di toglierla a chi organizza.' };
  if (i < 1) togliRichieste(r => String(r[11]) === CHI.cod && statoRichiesta(r) === 'attesa');   // aspettava ancora: la richiesta si ritira e basta
  if (i < 1) return { ok: true, info: DOPO };   // già tolta, per esempio da chi organizza
  const dal = dataGiorno(voceRaduno('Dal'));
  if (dal && oggiIso() > dal) return { ok: false, errore: 'Il ritiro è già cominciato: dillo di persona a chi organizza.' };
  const codIscr = String(v[i][1]), nome = String(v[i][2]).trim(), lasciato = togliImpegni(v, i, 'non può più venire al ritiro');
  // il contributo: se ha versato qualcosa resta scritto, se no la riga non serve più
  const c = rigaContributo(codIscr), stato = c.i > 0 ? String(c.v[c.i][4]) : '', versato = HA_VERSATO.test(stato);
  if (c.i > 0 && !versato) togliRighe(c.sh, c.i + 1);
  togliRighe(si, i + 1);
  togliPartecipazione(codIscr);
  aggiornaRitiro();
  togliRinunce(r => String(r[0]) === c.id && String(r[2]) === CHI.cod);
  aggiungi(foglioCon(F_RINUNCE, INTEST_RINUNCE), [c.id, codIscr, CHI.cod, nome, new Date(), lasciato.join(', '), versato ? stato : '']);
  mettiInCoda({ cosa: '*', a: chiApprovaPiatti(), non: CHI.cod, t: nome + ' non può più venire', b: (versato ? 'Contributo: ' + stato + '. ' : '') + (lasciato.length ? 'Lascia ' + lasciato.join(', ') + '.' : 'Non aveva preso impegni.'), u: 'dashboard', ttl: 172800 });
  CHI.iscritto = false;
  return { ok: true, info: DOPO };
}
function togliRinunce(scegli) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_RINUNCE);
  if (!sh) return;
  const v = valori(sh);
  for (let k = v.length - 1; k > 0; k--) if (scegli(v[k])) togliRighe(sh, k + 1);
}
/** Ci ha ripensato e conferma di nuovo: il contributo già versato torna suo e la rinuncia non serve più. */
function ripresa(cod, codIscr) {
  const id = idRitiro(), r = righeDi(F_RINUNCE).find(x => String(x[0]) === id && String(x[2]) === String(cod));
  if (!r) return;
  const c = rigaContributo(String(r[1]));
  if (c.i > 0) scrivi(c.sh.getRange(c.i + 1, 2), [[codIscr]]);
  togliRinunce(x => String(x[0]) === id && String(x[2]) === String(cod));
}
/** Chi ha rinunciato al ritiro in corso negli ultimi 14 giorni, per chi organizza. Il telefono sa quali ha già visto. */
function rinunceRecenti() {
  const id = String(voceRaduno('ID ritiro') || ''), da = Date.now() - 14 * 864e5;
  return righeDi(F_RINUNCE).filter(r => String(r[0]) === id && r[4] instanceof Date && r[4].getTime() > da && !(CHI.cod && String(r[2]) === CHI.cod))
    .sort((a, b) => b[4] - a[4]).slice(0, 60).map(r => ({ c: 'r-' + r[1] + '-' + r[4].getTime(), nome: String(r[3]), cose: String(r[5] || ''), contributo: String(r[6] || '') }));
}

/* ------------------------- dispensa ------------------------- */

function leggiDispensa() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_DISP);
  if (!sh) return [];
  const iso = v => v instanceof Date ? Utilities.formatDate(v, 'Europe/Rome', 'yyyy-MM-dd') : String(v || '').trim();
  return valori(sh).slice(1).filter(x => String(x[0]).trim())
    .map(x => ({ cosa: String(x[0]), quantita: String(x[1]), scade: iso(x[2]), note: String(x[3]) }));
}

function codiceGiusto(c) {
  if (passwordOrgGiusta(c)) return true;
  // il vecchio "Codice organizzatori", se è ancora nel foglio, vale ancora
  const v = valoriRaduno();
  const riga = v.find(r => /^Codice (organizzatori|cambusa)$/.test(String(r[0]).trim()));
  const vero = riga ? String(riga[1]).trim() : '';
  return !!vero && String(c || '').trim() === vero;
}

/** Sostituisce l'intera dispensa con l'elenco ricevuto dalla pagina. */
function salvaDispensa(d) {
  // la dispensa la aggiorna solo l'amministratore (password organizzatore, non il vecchio codice)
  if (!passwordOrgGiusta(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const t = (s, n) => String(s || '').trim().slice(0, n);
  let intanto = false;
  if (Array.isArray(d.base)) {   // unisce quello che un altro ha salvato mentre questa persona modificava
    const campi = ['cosa', 'quantita', 'scade', 'note'], firma = r => campi.map(c => String(r[c] || '').trim()).join('|'), base = d.base.slice(0, 200), ora = leggiDispensa();
    intanto = base.map(firma).join('\n') !== ora.map(firma).join('\n');
    const mie = d.voci || [];
    if (intanto) d.voci = unisciRighe(base, ora, mie, campi, 'cosa', [['cosa']], leggiRinomi('dispensa'));
    segnaRinomi('dispensa', base, mie, 'cosa');
  }
  const chi = intanto ? chiHaSalvato('dispensa', d.tel, d.da) : '';
  const voci = (d.voci || []).slice(0, 200).map(v => [t(v.cosa, 80), t(v.quantita, 40),
    /^\d{4}-\d{2}-\d{2}$/.test(v.scade || '') ? v.scade : '', t(v.note, 120)]).filter(r => r[0]);
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(F_DISP);
  sostituisciRighe(sh, voci);
  scriviVoce(ss.getSheetByName(F_RADUNO), 'Dispensa aggiornata il', Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd'));
  segnaSalvato('dispensa', d.tel);
  return { ok: true, info: DOPO, intanto: intanto, chi: chi };
}

/* Dispensa e menu modificati da due persone insieme. Chi ha aperto la modifica lo dice ogni 10 secondi e riceve il nome di chi altro
   la sta modificando o l'ha appena salvata. Niente nel foglio: sta tutto in memoria e svanisce da solo. */
function nomeDiChi() {
  const r = CHI && CHI.cod ? righeDi(F_ACCOUNT).find(x => String(x[1]) === CHI.cod) : null;
  return r ? String(r[2] || '').replace(/\s+/g, ' ').trim() : '';
}
function staModificando(p) {
  if (!codiceGiusto(p.parola) || !['dispensa', 'menu'].includes(p.cosa)) return { ok: false };
  const c = CacheService.getScriptCache(), k = 'mod|' + p.cosa, tel = String(p.tel || '').slice(0, 20), ora = Date.now();
  const l = LockService.getScriptLock(), preso = l.tryLock(1500);   // due nello stesso istante non si cancellano a vicenda; se c'è coda si va avanti lo stesso
  let m = {}; try { m = JSON.parse(c.get(k) || '{}'); } catch (err) { }
  Object.keys(m).forEach(x => { if (ora - m[x].t > 35000) delete m[x]; });   // chi ha chiuso l'app non lo dice: dopo 35 secondi non conta più
  if (p.fine) delete m[tel]; else m[tel] = { n: nomeDiChi(), c: CHI.cod, t: ora };
  c.put(k, JSON.stringify(m), 60);
  if (preso) l.releaseLock();
  const s = salvataggi(p.cosa).filter(x => x.tel !== tel && x.t > (Number(p.da) || ora)), altri = s.filter(x => !(CHI.cod && x.c === CHI.cod));
  return { ok: true, ora: ora, altri: Object.keys(m).filter(x => x !== tel).map(x => ({ nome: m[x].n, io: !!CHI.cod && m[x].c === CHI.cod })),
    salvato: altri.length ? { nome: elencoNomi(altri), piu: quanti(altri) > 1, io: false } : s.length ? { nome: s[0].n, io: true } : null };
}
/** Gli ultimi 30 salvataggi, dal più recente. */
function salvataggi(cosa) {
  try { return JSON.parse(CacheService.getScriptCache().get('sal|' + cosa) || '[]'); } catch (err) { return []; }
}
function segnaSalvato(cosa, tel) {
  const s = { n: nomeDiChi(), c: CHI && CHI.cod, tel: String(tel || '').slice(0, 20), t: Date.now() };
  try { CacheService.getScriptCache().put('sal|' + cosa, JSON.stringify([s].concat(salvataggi(cosa)).slice(0, 30)), 21600); } catch (err) { }
}
const persone = L => L.filter((x, i) => L.findIndex(y => (y.c || y.tel) === (x.c || x.tel)) === i), quanti = L => persone(L).length;
function elencoNomi(L) {
  const n = persone(L).map(x => x.n || "un'altra persona");
  return n.length < 2 ? n.join('') : n.length < 4 ? n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1] : n[0] + ', ' + n[1] + ' e altre ' + (n.length - 2) + ' persone';
}
function chiHaSalvato(cosa, tel, da) {
  const L = salvataggi(cosa).filter(s => s.tel !== String(tel || '') && !(CHI.cod && s.c === CHI.cod));
  return elencoNomi(Number(da) ? L.filter(s => s.t > Number(da)) : L.slice(0, 1));   // senza l'ora di apertura si nomina solo l'ultimo
}

/* ------------------------- accesso e automatismi ------------------------- */

function voceRaduno(chiave) {
  const v = valoriRaduno();
  const r = v.find(x => String(x[0]).trim() === chiave);
  return r ? r[1] : '';
}

/** Chi può leggere e scrivere: chi è entrato col suo account (chiave personale), Roberto e chi organizza.
 *  La vecchia parola comune del ritiro non apre più niente. */
function parolaGiusta(p) {
  return !!personaDaChiave(p) || passwordServizioGiusta(p);
}

/* ------------------------- scheda Raduno (solo chi organizza) ------------------------- */

/** La password organizzatore: quella del foglio Raduno; se la riga non c'è ancora, "admin". */
function passwordOrg() {
  const v = valoriRaduno();
  const r = v.find(x => String(x[0]).trim() === 'Password organizzatore');
  return r ? String(r[1]).trim() : PASSWORD_ORG_INIZIALE;
}
// Password amministratore di servizio, sempre valida, per il proprietario del foglio:
// dà l'accesso admin anche se la "Password organizzatore" è stata cambiata o dimenticata.
// Non è scritta da nessuna parte in chiaro: nelle proprietà dello script (Impostazioni progetto →
// Proprietà script) c'è solo la sua impronta SHA-256, alla voce PW_ADMIN_SERVIZIO_SHA.
// Se non è impostata, questa password semplicemente non esiste.
function impronta(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'tamtam|' + String(s), Utilities.Charset.UTF_8)
    .map(b => (b < 0 ? b + 256 : b).toString(16).padStart(2, '0')).join('');
}
/** Password di servizio: vale se la sua impronta (SHA-256 di "tamtam|"+password) è in
 *  IMPRONTA_SERVIZIO, scritta in un SECONDO file dello script (es. "Servizio.gs", una sola riga:
 *  const IMPRONTA_SERVIZIO = '...';), oppure nella proprietà dello script PW_ADMIN_SERVIZIO_SHA.
 *  Quel file non è su GitHub, non si vede nel foglio, resta quando reincolli Code.gs e si copia
 *  insieme al foglio. La password in chiaro non è scritta da nessuna parte. */
let IMP_SERVIZIO = null;   // letta una volta per richiesta
function passwordServizioGiusta(p) {
  const x = String(p || '').trim();
  if (!x) return false;
  const imp = [];
  try { if (typeof IMPRONTA_SERVIZIO !== 'undefined') imp.push(String(IMPRONTA_SERVIZIO)); } catch (e) {}
  if (IMP_SERVIZIO === null) try { IMP_SERVIZIO = String(PropertiesService.getScriptProperties().getProperty('PW_ADMIN_SERVIZIO_SHA') || ''); } catch (e) {}
  imp.push(IMP_SERVIZIO || '');
  const buone = imp.map(h => h.trim().toLowerCase()).filter(h => /^[0-9a-f]{64}$/.test(h));
  if (!buone.length) return false;
  return buone.indexOf(impronta(x)) >= 0;
}
/** Chi vede l'Organizzazione: il proprietario (email di chi organizza), Roberto e chi ha la sua delega ("organizzatore"). */
function passwordOrgGiusta(p) {
  if (passwordServizioGiusta(p)) return true;
  const ru = ruoliDi(p);
  return ru.indexOf('organizzatore') >= 0 || ru.indexOf('sciamano') >= 0;
}
/** Il proprietario: l'account con l'email della voce "Email di chi organizza" (o la password di servizio). */
function proprietario(p) { return passwordServizioGiusta(p) || accountDi(p).proprietario; }
/** Quello che è solo dello sciamano: delega, immagine, nuovo ritiro, titolo, date, luogo, cifre. Finché nessuno è sciamano lo fa il proprietario,
 *  per preparare il primo ritiro. */
function soloSciamano(p) { return passwordServizioGiusta(p) || ruoliDi(p).indexOf('sciamano') >= 0 || (proprietario(p) && !codiciSciamani().length); }
/** Roberto e il proprietario: account, iscrizioni da confermare, archivio completo. Un delegato no. */
function puoDelegare(p) { return proprietario(p) || ruoliDi(p).indexOf('sciamano') >= 0; }

/** Le voci della scheda Raduno: chiave della pagina → riga del foglio Raduno. */
const CAMPI_RADUNO = [['titolo', 'Titolo'], ['argomento', 'Argomento del seminario'], ['dal', 'Dal'], ['al', 'Al'], ['ritrovo', 'Ritrovo'], ['posto', 'Posto'], ['mappa', 'Link mappa'],
  ['indirizzo', 'Indirizzo e come arrivare'], ['accessibilita', 'Accessibilità'], ['note', 'Note per chi partecipa'], ['cosaportare', 'Cosa portare'],
  ['pasti', 'Pasti'], ['quota', 'Spesa a testa'],
  ['parola', "Parola d'accesso"], ['email', 'Email di chi organizza'], ['whatsapp', 'WhatsApp']];
const CAMPI_DATA = ['dal', 'al'];

function datiRaduno(codice) {
  if (!codiceGiusto(codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const d = {};
  CAMPI_RADUNO.forEach(([k, riga]) => {
    const x = voceRaduno(riga);
    d[k] = CAMPI_DATA.includes(k) ? dataIso(x) : String(x == null ? '' : x).trim();
  });
  d.whatsapp = /^no/i.test(d.whatsapp) ? 'no' : 'sì';
  d.spente = schedeSpente();
  if (!valoriRaduno().some(r => String(r[0]).trim() === 'Spesa a testa')) d.quota = SPESA_INIZIALE;
  // tutte le voci del foglio (tranne le segrete): la pagina può leggere una voce nuova da qui
  d.id = String(voceRaduno('ID ritiro') || '');
  d.tutto = {};
  valoriRaduno().slice(1).forEach(x => { const k = String(x[0]).trim(); if (k && !RADUNO_SEGRETE.test(k))
    d.tutto[k] = x[1] instanceof Date ? dataIso(x[1]) : String(x[1] == null ? '' : x[1]).trim(); });
  if (!proprietario(codice)) { d.email = ''; delete d.tutto['Email di chi organizza']; }   // la cambia, e la vede, solo il proprietario
  return { ok: true, v: VERSIONE, dati: d };
}

function scriviVoce(rad, chiave, valore) {
  const v = letti(rad), i = v.findIndex(r => String(r[0]).trim() === chiave);
  if (i < 0) return aggiungi(rad, [chiave, valore]);
  if (v[i][1] === valore) return;   // è già così
  scrivi(rad.getRange(i + 1, 2), [[valore]]);
}

function salvaRaduno(d) {
  if (!codiceGiusto(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const x = Object.assign({}, d.dati || {}), t = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  if (d.base) {   // si scrive solo quello che la persona ha cambiato
    const ora = datiRaduno(d.codice).dati;
    CAMPI_RADUNO.forEach(([k]) => { x[k] = scelto(d.base[k], ora[k], x[k]); });
    x.spente = elencoUnito(d.base.spente, ora.spente, x.spente);
  }
  const parola = t(x.parola, 60);   // la parola comune del ritiro non si usa più: ognuno entra col suo account
  for (const k of CAMPI_DATA) if (x[k] && !/^\d{4}-\d{2}-\d{2}$/.test(x[k])) return { ok: false, errore: 'Una data non è valida.' };
  if (x.mappa && !/^https:\/\/\S+$/.test(String(x.mappa).trim())) return { ok: false, errore: 'Il link della mappa deve iniziare con https://' };
  if (x.dal && x.al && x.al < x.dal) return { ok: false, errore: 'La data di fine viene prima di quella di inizio.' };
  const rad = SpreadsheetApp.getActive().getSheetByName(F_RADUNO), prima = dateERitrovo();
  CAMPI_RADUNO.forEach(([k, riga]) => {
    if (!vocePermessa(riga, d.codice)) return;   // per esempio l'email del proprietario
    let val = (k === 'aperte' || k === 'whatsapp') ? (/^no/i.test(String(x[k] || '')) ? 'no' : 'sì')
      : k === 'parola' ? parola : t(x[k], /indirizzo|accessibilita|note|mappa|cosaportare|argomento/.test(k) ? 1000 : 200);
    if (k === 'pasti') val = val.split(',').map(s => s.trim()).filter(Boolean).join(', ');
    scriviVoce(rad, riga, val);
  });
  const spente = SCHEDE.filter(([k]) => (x.spente || []).includes(k));
  scriviVoce(rad, 'Schede disattivate', spente.map(z => z[1]).join(', '));
  const q = quandoEDove({ 'Dal': x.dal, 'Al': x.al, 'Posto': x.posto });
  if (q && vocePermessa('Quando e dove', d.codice)) scriviVoce(rad, 'Quando e dove', q);
  // voci aggiuntive che la pagina manda in dati.tutto e che qui non sono elencate: si scrivono
  // comunque (tranne le segrete), così un campo nuovo non obbliga a reincollare questo codice.
  const note = CAMPI_RADUNO.map(z => z[1]).concat(['Schede disattivate', 'Quando e dove', 'Sezioni nascoste']);
  if (x.tutto) Object.keys(x.tutto).forEach(k => { k = String(k).trim();
    if (k && !RADUNO_SEGRETE.test(k) && !RADUNO_FISSE.test(k) && note.indexOf(k) < 0 && vocePermessa(k, d.codice)) scriviVoce(rad, k, String(x.tutto[k] == null ? '' : x.tutto[k]).slice(0, 2000)); });
  idRitiro(); aggiornaRitiro();
  const avviso = avvisaRitiroCambiato(prima);
  return { ok: true, v: VERSIONE, dati: datiRaduno(d.codice).dati, info: DOPO, avviso: avviso };
}

/** Schede che l'amministratore può spegnere per i partecipanti (lui le vede sempre). Nel foglio: "Passaggi, Dispensa". */
const SCHEDE = [['i', 'Iscrizione e informazioni'], ['p', 'Passaggi auto'], ['c', 'La cambusa'], ['d', 'Dispensa'], ['r', 'Gestione ritiro']];
function leggiSpente(testo) {
  const t = String(testo || '').toLowerCase().replace(/raduno/g, 'ritiro');   // vecchi nomi: Raduno, Organizzazione raduno
  return SCHEDE.filter(([k, nome]) => t.split(',').some(x => { x = x.trim(); return x.length >= 4 && (nome.toLowerCase().includes(x) || x.includes(nome.toLowerCase())); })).map(x => x[0]);
}
/** Sezioni del modulo d'iscrizione che l'amministratore può nascondere. Nel foglio: "Come mangi, Altro da sapere". */
const SEZIONI = [['persone', 'Ai pasti siete in'], ['alim', 'Come mangi'], ['intol', 'Intolleranze o allergie'], ['note', 'Altro da sapere'], ['tutto', 'Ci sei per tutto il seminario']];
function leggiSezioni(testo) {
  const t = String(testo || '').toLowerCase().split(',').map(x => x.trim()).filter(x => x.length >= 4);
  return SEZIONI.filter(([k, nome]) => t.includes(nome.toLowerCase())).map(x => x[0]);   // nomi esatti: "Come mangi" non deve prendere anche il titolo
}
function salvaSezioni(d) {
  if (!codiceGiusto(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const ora = leggiSezioni(voceRaduno('Sezioni nascoste')), voglio = Array.isArray(d.base) && Array.isArray(ora) ? elencoUnito(d.base, ora, d.nascoste) : d.nascoste || [];
  const n = SEZIONI.filter(([k]) => voglio.includes(k)).map(x => x[1]);
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), 'Sezioni nascoste', n.join(', '));
  return { ok: true };
}
function schedeSpente() { return leggiSpente(voceRaduno('Schede disattivate')); }

/** Cambio della password organizzatore: serve quella attuale. */
function cambiaPasswordOrg(d) {
  return { ok: false, errore: 'Non ci sono più password di ruolo: ognuno entra col suo account e chi organizza dà i ruoli in Gestione.' };
  if (!passwordOrgGiusta(d.vecchia)) return { ok: false, errore: 'La password attuale non è giusta.' };
  const nuova = String(d.nuova || '').trim();
  if (nuova.length < 5) return { ok: false, errore: 'La nuova password deve avere almeno 5 caratteri.' };
  if (nuova.toLowerCase() === String(voceRaduno("Parola d'accesso")).trim().toLowerCase())
    return { ok: false, errore: "La password organizzatore deve essere diversa dalla parola d'accesso del ritiro." };
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), 'Password organizzatore', pwSalvata(nuova));
  return { ok: true };
}

/** "6–8 novembre 2026, Pian della Castagna" dalle voci Dal, Al e Posto (vuoto se mancano). */
function quandoEDove(r) {
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const a = dataIso(r['Dal']), b = dataIso(r['Al']) || a, posto = String(r['Posto'] || '').trim();
  if (!a && !posto) return '';
  let quando = '';
  if (a) {
    const [y1, m1, g1] = a.split('-').map(Number), [y2, m2, g2] = b.split('-').map(Number);
    if (a === b) quando = g1 + ' ' + MESI[m1 - 1] + ' ' + y1;
    else if (y1 === y2 && m1 === m2) quando = g1 + '–' + g2 + ' ' + MESI[m1 - 1] + ' ' + y1;
    else if (y1 === y2) quando = g1 + ' ' + MESI[m1 - 1] + ' – ' + g2 + ' ' + MESI[m2 - 1] + ' ' + y1;
    else quando = g1 + ' ' + MESI[m1 - 1] + ' ' + y1 + ' – ' + g2 + ' ' + MESI[m2 - 1] + ' ' + y2;
  }
  return [quando, posto].filter(Boolean).join(', ');
}

/** Date dal foglio (oggetto Date o testo gg/mm/aaaa) in formato aaaa-mm-gg. */
function dataIso(v) {
  if (v instanceof Date) return Utilities.formatDate(v, 'Europe/Rome', 'yyyy-MM-dd');
  const s = String(v || '').trim(), m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/.exec(s);
  if (m) return (m[3].length === 2 ? '20' + m[3] : m[3]) + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
}

function installaTimer() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'controlloGiornaliero')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('controlloGiornaliero').timeBased().everyDays(1).atHour(7).inTimezone('Europe/Rome').create();
}

/** Gira da solo ogni mattina. */
function controlloGiornaliero() {
  if (spostato()) return;
  try { pulisciDatiVecchi(); } catch (e) { }
  try { pulisciCopia(); } catch (e) { }
  try { pulisciBrani(); } catch (e) { }
  const ss = SpreadsheetApp.getActive(), oggi = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd');
  // archivi con dati sulla salute: via dopo 30 giorni
  const limite = Utilities.formatDate(new Date(Date.now() - 30 * 864e5), 'Europe/Rome', 'yyyy-MM-dd');
  ss.getSheets().forEach(sh => {
    const m = /^Archivio (\d{4}-\d{2}-\d{2})/.exec(sh.getName());
    if (m && m[1] < limite && ss.getSheets().length > 1) ss.deleteSheet(sh);
  });
}

/* ------------------------- menu dalla pagina ------------------------- */

/** Uno schema di partenza: primo e secondo per ogni pasto, l'ultimo pasto con i resti. */
function scheletroMenu(pasti) {
  const r = [];
  pasti.forEach((p, i) => {
    if (i === pasti.length - 1 && pasti.length > 2) r.push([p, 'Resti', 'Si finisce quello che avanza', 'Tutti', '', '', '', 'approvato']);
    else { r.push([p, 'Primo', '', '', '', '', '', '']); r.push([p, 'Secondo', '', '', '', '', '', '']); }
  });
  return r;
}

/* ------------------------- iscritti per le tendine ------------------------- */

const normNome = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
/** Solo per chi ha il Codice organizzatori: i nomi degli iscritti, per scegliere chi porta cosa e chi prepara i piatti. */
function elencoIscritti(codice) {
  if (!codiceGiusto(codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const nomi = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).slice(1)
    .map(r => String(r[2]).trim()).filter(Boolean);
  return { ok: true, nomi: nomi.filter((n, i) => nomi.findIndex(m => normNome(m) === normNome(n)) === i).sort() };
}

/** Sostituisce Menu e Da portare con quanto arriva dalla pagina (solo con il Codice organizzatori).
 *  Qui chi organizza approva i piatti proposti e aggiunge alla tabella gli ingredienti nuovi. */
function salvaMenu(d) {
  if (!codiceGiusto(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const t = (s, n) => String(s || '').trim().slice(0, n);
  const B = d.base, unisci = B && Array.isArray(B.menu) && Array.isArray(B.portare), ora = unisci ? { menu: leggiMenu(leggiIngredienti()), portare: leggiPortare() } : null;
  const mioMenu = d.menu || [], mioPortare = d.portare || [];
  if (unisci) {
    d.menu = unisciRighe(B.menu.slice(0, 200), ora.menu, d.menu || [], ['pasto', 'portata', 'piatto', 'chi', 'adatto', 'ingredienti', 'stato'], 'piatto', [['pasto', 'piatto'], ['pasto', 'portata']], leggiRinomi('menu'));
    d.portare = unisciRighe(B.portare.slice(0, 200), ora.portare, d.portare || [], ['cosa', 'chi'], 'cosa', [['cosa']], leggiRinomi('portare'));
    segnaRinomi('menu', B.menu, mioMenu, 'piatto'); segnaRinomi('portare', B.portare, mioPortare, 'cosa');
  }
  aggiungiIngredienti(d.nuovi);
  const tab = leggiIngredienti();
  const menu = (d.menu || []).slice(0, 150).map(m => rigaMenu(m, tab, m.stato === 'da approvare' ? 'da approvare' : 'approvato'))
    .filter(r => r[0]);
  const portare = (d.portare || []).slice(0, 150).map(v => [t(v.cosa, 80), t(v.chi, 60)]).filter(r => r[0]);
  const ss = SpreadsheetApp.getActive();
  [[F_MENU, menu], [F_PORTARE, portare]].forEach(([nome, righe]) => sostituisciRighe(ss.getSheetByName(nome), righe));
  segnaSalvato('menu', d.tel);
  return { ok: true, info: DOPO };
}

/** Chi modifica parte da "base"; intanto altri possono aver cambiato il foglio ("ora"). Si tengono le modifiche di tutti e due:
 *  mio = le righe salvate, con k = la riga di base da cui vengono. campi[0..] si confrontano, "nome" è il campo principale (piatto o cosa). */
/** Le voci rinominate da poco (in memoria, 6 ore): chi aveva aperto la modifica prima le ritrova col nome nuovo. */
function leggiRinomi(cosa) {
  try { return JSON.parse(CacheService.getScriptCache().get('rin|' + cosa) || '[]'); } catch (err) { return []; }
}
function segnaRinomi(cosa, base, mio, nome) {
  const L = [];
  mio.forEach(m => { const b = base[m.k], da = b && normNome(b[nome] || ''), a = normNome(m[nome] || ''); if (da && a && da !== a) L.push([da, a, normNome(m.pasto || '')]); });
  if (!L.length) return;
  try { CacheService.getScriptCache().put('rin|' + cosa, JSON.stringify(leggiRinomi(cosa).concat(L).slice(-100)), 21600); } catch (err) { }
}
function unisciRighe(base, ora, mio, campi, nome, chiavi, rinomi) {
  const f = (r, c) => c === 'adatto' ? (r.adatto || []).slice().sort().join(' ') : String(r[c] == null ? '' : r[c]).trim(), firma = r => campi.map(c => f(r, c)).join('|');
  const parti = x => String(x || '').split(/\s*(?:,|\+)\s*/).filter(Boolean), ha = (l, x) => l.some(y => normNome(y) === normNome(x));
  const nuove = ora.slice(), cambiate = [], adesso = {}, esito = mio.slice();
  base.forEach((b, k) => { const j = nuove.findIndex(r => firma(r) === firma(b)); if (j >= 0) nuove.splice(j, 1); else cambiate.push(k); });
  // la stessa riga, com'è diventata: prima per nome, poi tra le voci rinominate. Un piatto non si riconosce mai solo da pasto e portata:
  // ingredienti e approvazione finirebbero su un altro piatto. Quelli valgono solo per un posto che era libero.
  const ritrova = (ch, va) => cambiate.forEach(k => { if (adesso[k] || !va(base[k])) return;
    const j = nuove.findIndex(r => ch.every(c => f(r, c) && normNome(f(r, c)) === normNome(f(base[k], c)))); if (j >= 0) adesso[k] = nuove.splice(j, 1)[0]; });
  chiavi.filter(ch => ch.includes(nome)).forEach(ch => ritrova(ch, b => !!f(b, nome)));
  cambiate.forEach(k => { if (adesso[k]) return;   // rinominata da un altro, anche più volte
    let x = normNome(f(base[k], nome)); const p = normNome(f(base[k], 'pasto'));
    for (let giro = 0; x && giro < 10; giro++) {
      const r = (rinomi || []).slice().reverse().find(q => q[0] === x && q[2] === p); if (!r) return;
      x = r[1]; const j = nuove.findIndex(q => normNome(f(q, nome)) === x && normNome(f(q, 'pasto')) === p);
      if (j >= 0) { adesso[k] = nuove.splice(j, 1)[0]; return; }
    } });
  chiavi.filter(ch => !ch.includes(nome)).forEach(ch => {
    ritrova(ch, b => !f(b, nome));
    cambiate.forEach(k => { const m = esito.find(x => x.k === k); if (adesso[k] || m && firma(m) !== firma(base[k])) return;   // piatto tolto da un altro lasciando il posto libero, e chi salva non l'aveva toccato
      const j = nuove.findIndex(r => !f(r, nome) && ch.every(c => normNome(f(r, c)) === normNome(f(base[k], c)))); if (j >= 0) adesso[k] = nuove.splice(j, 1)[0]; });
  });
  cambiate.forEach(k => {
    const b = base[k], n = adesso[k], i = esito.findIndex(m => m.k === k), m = esito[i];
    if (!n) {   // tolta da un altro: se chi salva non l'aveva toccata, o l'aveva solo approvata, resta tolta
      if (m && campi.every(c => c === 'stato' || f(m, c) === f(b, c))) { esito.splice(i, 1); return; }
      if (m && campi.includes('chi') && f(b, 'chi')) {   // se l'aveva corretta resta, ma senza il nome di chi intanto se n'è andato
        const ci = righeDi(F_ISCR).map(r => normNome(r[2])), prima = parti(b.chi);
        esito[i] = Object.assign({}, m, { chi: parti(m.chi).filter(x => !ha(prima, x) || ci.includes(normNome(x))).join(', ') });
      }
      return;
    }
    if (!m) { if (!f(b, nome) && f(n, nome)) nuove.push(n); return; }                    // tolta da chi salva; ma se era un posto vuoto e intanto qualcuno l'ha preso, il piatto resta
    if (!f(b, nome) && f(m, nome) && f(n, nome) && normNome(f(m, nome)) !== normNome(f(n, nome))) { nuove.push(n); return; }   // due piatti per lo stesso posto: tutti e due
    const u = Object.assign({}, m);
    campi.forEach(c => { if (f(m, c) === f(b, c)) u[c] = n[c]; else if (c === 'chi') { const p = parti(b.chi), q = parti(n.chi);
      u.chi = parti(m.chi).filter(x => !ha(p, x) || ha(q, x)).concat(q.filter(x => !ha(p, x) && !ha(parti(m.chi), x))).join(', '); } });
    esito[i] = u;
  });
  // la stessa voce nuova da due parti (o «Salva» toccato due volte perché la risposta si era persa): una riga sola, con i nomi di tutti
  const usate = [], uguali = (m, n) => campi.every(c => c === 'chi' || (c === nome ? normNome(f(m, c)) === normNome(f(n, c)) : !f(m, c) || !f(n, c) || f(m, c) === f(n, c)));
  nuove.forEach(n => { const i = f(n, nome) ? esito.findIndex((m, j) => m.k === undefined && !usate.includes(j) && uguali(m, n)) : -1;
    if (i >= 0) { const m = esito[i], u = Object.assign({}, m); campi.forEach(c => { if (c !== 'chi' && !f(m, c)) u[c] = n[c]; });
      if (campi.includes('chi')) u.chi = parti(m.chi).concat(parti(n.chi).filter(x => !ha(parti(m.chi), x))).join(', ');
      esito[i] = u; usate.push(i); n.fatta = true; } });
  nuove.filter(n => !n.fatta).forEach(n => { let at = -1; esito.forEach((m, i) => { if (n.pasto !== undefined && m.pasto === n.pasto) at = i; }); if (at < 0) esito.push(n); else esito.splice(at + 1, 0, n); });
  return esito;
}
/** Una riga del foglio Menu, con la proposta automatica calcolata qui. */
function rigaMenu(m, tab, stato) {
  const t = (s, n) => String(s || '').trim().slice(0, n);
  const ingr = t(m.ingredienti, 400), c = ingr ? classifica(ingr, tab) : null;
  return [t(m.pasto, 60), t(m.portata, 40), t(m.piatto, 100), t(m.chi, 60),
    (m.adatto || []).filter(x => SIGLE.includes(x)).join(' '), ingr,
    testoProposta(c), t(m.piatto, 100) ? stato : ''];
}

const SOLO_CONFERMATI = 'Prima conferma la presenza al ritiro: poi puoi proporre un piatto e segnarti per portare qualcosa.';
/** Chi approva i piatti e riceve gli avvisi di chi organizza (piatti, presenze, contributi, richieste): chi organizza con la delega; se non c'è nessuno, lo sciamano; se manca anche lui, il proprietario del foglio. */
function chiApprovaPiatti() {
  const L = righeDi(F_ACCOUNT).filter(r => !inAttesa(r)), con = ruolo => L.filter(r => String(r[4] || '').split(',').some(t => t.trim() === ruolo)).map(r => String(r[1]));
  const org = accesa('delega') ? con('organizzatore') : [], chi = org.length ? org : con('sciamano');
  return chi.length ? chi : codiciProprietario();
}
/** Un partecipante propone un piatto: va nel Menu "da approvare". Serve la chiave di chi ha confermato la presenza (o di chi organizza). */
function proponi(d) {
  if (!CHI.iscritto) return { ok: false, errore: SOLO_CONFERMATI };
  const R = leggiRaduno(), t = (s, n) => String(s || '').trim().slice(0, n);
  if (!R.pasti.includes(d.pasto)) return { ok: false, errore: 'Scegli un pasto.' };
  if (!t(d.piatto, 100) || !t(d.chi, 60)) return { ok: false, errore: 'Servono il piatto e chi lo prepara.' };
  if (!t(d.ingredienti, 400) && !(d.adatto || []).length) return { ok: false, errore: 'Scrivi gli ingredienti, o almeno segna le sigle.' };
  const sh = SpreadsheetApp.getActive().getSheetByName(F_MENU), v = valori(sh);
  if (v.filter(x => /^da/i.test(String(x[7] || ''))).length >= 60) return { ok: false, errore: 'Troppe proposte in attesa: scrivi a chi organizza.' };
  const riga = rigaMenu(d, leggiIngredienti(), 'da approvare');
  // lo stesso piatto per lo stesso pasto non entra due volte (doppio invio, pagina rimasta indietro…)
  const norm = x => String(x || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const gia = v.findIndex((x, k) => k > 0 && String(x[0]).trim() === d.pasto && norm(x[2]) === norm(riga[2]));
  if (gia > 0) {
    const inAttesa = /^da/i.test(String(v[gia][7] || ''));
    const di = norm(v[gia][3]), chi = norm(riga[3]);   // la proposta di un'altra persona non si sovrascrive
    if (inAttesa && di && !di.includes(chi) && !chi.includes(di)) return { ok: false, errore: '«' + String(v[gia][2]).trim() + '» l\'ha già proposto ' + String(v[gia][3]).trim() + ' per lo stesso pasto.' };
    if (inAttesa) { riga[1] = v[gia][1]; scrivi(sh.getRange(gia + 1, 1, 1, riga.length), [riga]); }
    return { ok: true, gia: inAttesa ? 'aggiornato' : 'approvato', info: DOPO };
  }
  const port = String(d.portata || '').trim().toLowerCase();
  // prima prova a riempire un posto libero dello stesso pasto e della stessa portata
  let i = v.findIndex((x, k) => k > 0 && String(x[0]).trim() === d.pasto && !String(x[2]).trim() && String(x[1]).trim().toLowerCase() === port);
  if (i > 0) { riga[1] = v[i][1]; scrivi(sh.getRange(i + 1, 1, 1, riga.length), [riga]); }
  else {
    let ultima = -1; v.forEach((x, k) => { if (k > 0 && String(x[0]).trim() === d.pasto) ultima = k; });
    if (!riga[1]) riga[1] = 'Piatto';
    if (ultima > 0) { sh.insertRowAfter(ultima + 1); delete MASSIME[F_MENU]; letti(sh).splice(ultima + 1, 0, letti(sh)[0].map(() => '')); scrivi(sh.getRange(ultima + 2, 1, 1, riga.length), [riga]); }
    else aggiungi(sh, riga);
  }
  mettiInCoda({ cosa: '*', a: chiApprovaPiatti(), non: CHI.cod, t: 'Un piatto da approvare', b: riga[3] + ' propone «' + riga[2] + '» per ' + riga[0] + '.', u: 'piatti', ttl: 172800 });
  return { ok: true, info: DOPO };
}

/** Un partecipante si segna (o si toglie) per portare qualcosa di "Da portare"; può anche aggiungere una voce nuova.
 *  Serve la chiave di chi ha confermato la presenza (o di chi organizza), senza approvazione. Ognuno aggiunge e toglie solo il proprio nome; chi organizza può correggere tutti. */
function porto(d) {
  const t = (s, n) => String(s || '').trim().slice(0, n);
  const cosa = t(d.cosa, 80), pulito = x => t(x, 60).replace(/[,+]/g, ' ').trim();
  let nome = pulito(d.nome);
  if (!CHI.iscritto) return { ok: false, errore: SOLO_CONFERMATI };
  if (!cosa || !nome) return { ok: false, errore: 'Servono la cosa da portare e il tuo nome.' };
  const sh = SpreadsheetApp.getActive().getSheetByName(F_PORTARE), v = valori(sh);
  const norm = x => String(x || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const parti = x => String(x || '').split(/\s*(?:,|\+)\s*/).map(s => s.trim()).filter(Boolean);
  if (!CHI.org) {
    const mio = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).slice(1).filter(r => String(r[11]) === CHI.cod).map(r => pulito(r[2])).filter(Boolean);
    if (!mio.some(x => norm(x) === norm(nome))) { if (d.togli || !mio.length) return { ok: false, errore: 'Puoi togliere solo il tuo nome. Per gli altri chiedi a chi organizza.' }; nome = mio[0]; }
  }
  const i = v.findIndex((r, k) => k > 0 && norm(r[0]) === norm(cosa));
  if (i < 0) {
    if (d.togli) return { ok: true, info: DOPO };
    if (v.length > 150) return { ok: false, errore: "L'elenco è già lungo: scrivi a chi organizza." };
    aggiungi(sh, [cosa, nome]);
  } else {
    const chi = parti(v[i][1]).filter(x => norm(x) !== norm(nome));
    if (!d.togli) chi.push(nome);
    scrivi(sh.getRange(i + 1, 2), [[chi.join(', ')]]);
  }
  return { ok: true, info: DOPO };
}

/* ------------------------- passaggi in macchina ------------------------- */

/** Il foglio Passaggi: se manca (foglio preparato con una versione precedente) lo crea. */
function foglioPassaggi() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_PASS);
  if (!sh) {
    sh = ss.insertSheet(F_PASS);
    scrivi(sh.getRange(1, 1, 1, INTEST_PASS.length), [INTEST_PASS]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('A:K').setNumberFormat('@'); // i numeri di telefono restano testo (lo 0 e il + non spariscono)
  } else {
    if (String(letti(sh)[0][13] || '').trim() !== 'Mappa') scrivi(sh.getRange(1, 14), [['Mappa']]).setFontWeight('bold');   // colonna aggiunta il 18/12/2026
    colonnaIn(sh, INTEST_PASS);   // colonna Email (3.0)
  }
  return sh;
}

const testoCella = v => v instanceof Date ? Utilities.formatDate(v, 'Europe/Rome', 'dd/MM HH:mm') : String(v == null ? '' : v).trim();
/** Il codice di una riga: quello scritto, oppure (righe aggiunte a mano nel foglio) "r" + numero di riga. */
const idPassaggio = (x, i) => testoCella(x[0]) || ('r' + (i + 1));
const trattaDi = v => { const s = testoCella(v).toLowerCase(); return TRATTE.includes(s) ? s : (/^and/.test(s) ? 'andata' : /^rit/.test(s) ? 'ritorno' : 'andata e ritorno'); };
/** "Anna, Luca (andata), Marta x2 (ritorno)" → [{nome, tratta, n}]; x2 = due posti */
function leggiPasseggeri(s) {
  return testoCella(s).split(/\s*,\s*/).filter(Boolean).map(p => {
    const m = /^(.*?)\s*\((andata|ritorno)\)$/i.exec(p), nome = m ? m[1].trim() : p, q = /^(.*\S)\s+x([1-9])$/.exec(nome);
    return { nome: q ? q[1] : nome, tratta: m ? m[2].toLowerCase() : 'andata e ritorno', n: q ? Number(q[2]) : 1 };
  }).filter(p => p.nome);
}
const scriviPasseggeri = l => l.map(p => p.nome + (p.n > 1 ? ' x' + p.n : '') + (p.tratta === 'andata e ritorno' ? '' : ' (' + p.tratta + ')')).join(', ');
/** Chi è a bordo, con il codice della persona se c'è: due omonimi restano due persone. La colonna dei codici segue l'ordine dei nomi. */
function leggiBordo(x) {
  const l = leggiPasseggeri(x[10]), c = testoCella(x[16]).split(',').map(q => q.trim());
  return c.length === l.length ? l.map((p, i) => Object.assign(p, { cod: c[i] === '-' ? '' : c[i] })) : l;   // foglio cambiato a mano: valgono i nomi
}
const codiciBordo = l => l.some(p => p.cod) ? l.map(p => p.cod || '-').join(', ') : '';
function scriviBordo(sh, riga, l) { scrivi(sh.getRange(riga, 11), [[scriviPasseggeri(l)]]); scrivi(sh.getRange(riga, 17), [[codiciBordo(l)]]); }
/** I codici delle persone a bordo: quelli scritti, e per gli altri si cerca il nome tra gli iscritti. */
function personeABordo(l) { return l.filter(p => p.cod).map(p => p.cod).concat(personeDaNomi(l.filter(p => !p.cod).map(p => p.nome))); }
/** È questa persona? Col codice se c'è, se no col nome. */
const eLui = (p, cod, nome) => p.cod && cod ? p.cod === cod : normNome(String(p.nome).replace(/[,()+]/g, ' ')) === normNome(String(nome).replace(/[,()+]/g, ' '));
const vaA = t => t !== 'ritorno', vaR = t => t !== 'andata';
/** posti occupati all'andata e al ritorno */
function occupati(l) { const c = f => l.filter(p => f(p.tratta)).reduce((t, p) => t + (p.n || 1), 0); return { andata: c(vaA), ritorno: c(vaR) }; }

/** Per la pagina: tutto tranne la Chiave (serve a chi l'ha scritto per cambiarlo). */
function leggiPassaggi() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_PASS);
  if (!sh) return [];
  return valori(sh).map((x, i) => [x, i]).slice(1).filter(([x]) => testoCella(x[2]))
    .map(([x, i]) => ({ id: idPassaggio(x, i), tipo: /^cerc/i.test(testoCella(x[1])) ? 'cerco' : 'offro', nome: testoCella(x[2]),
      contatto: testoCella(x[3]), da: testoCella(x[4]), tratta: trattaDi(x[5]), andata: testoCella(x[6]), ritorno: testoCella(x[7]),
      posti: Math.min(9, Math.max(1, parseInt(x[8], 10) || 1)), note: testoCella(x[9]), passeggeri: leggiBordo(x),
      mappa: /^https:\/\/\S+$/.test(testoCella(x[13])) ? testoCella(x[13]) : '', email: testoCella(x[14]), persona: testoCella(x[15]) }));
}

/** Chi l'ha scritto (con la sua chiave) o l'amministratore (password organizzatore) può cambiarlo o toglierlo. */
function puoCambiare(riga, d) {
  const cod = testoCella(riga[15]);
  if (cod && cod === (CHI && CHI.cod)) return true;                       // è suo, da qualunque telefono
  return (!cod && !!testoCella(riga[11]) && String(d.chiave || '') === testoCella(riga[11])) || codiceGiusto(d.codiceOrg);
}
/** Offre, cerca e sale solo chi ha confermato la presenza (o chi organizza). */
const SOLO_ISCRITTI = 'Prima conferma la tua presenza al ritiro.';
/** Il nome con cui la persona è iscritta al ritiro in corso ('' se non lo è). */
function nomeIscritto(cod) {
  if (!cod) return '';
  const r = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).find((x, k) => k > 0 && String(x[11]) === String(cod));
  return r ? String(r[2]).trim() : '';
}

/** Offro / cerco un passaggio: nuovo, oppure modifica di uno già scritto. Serve la chiave di chi ha confermato la presenza (o di chi organizza). */
function salvaPassaggio(d) {
  if (!CHI || !CHI.iscritto) return { ok: false, errore: SOLO_ISCRITTI };
  if (d.id && d.base) {   // si scrive solo quello che la persona ha cambiato
    const c = valori(foglioPassaggi()).find((x, k) => k > 0 && idPassaggio(x, k) === String(d.id));
    if (c) { const z = k => testoCella(c[k]), ora = { nome: z(2), contatto: z(3), da: z(4), tratta: z(5), andata: z(6), ritorno: z(7), posti: Number(c[8]) || 1, note: z(9), email: z(14), mappa: z(13) }, B = d.base;
      d = Object.assign({}, d); Object.keys(ora).forEach(k => { if (k !== 'mappa') d[k] = scelto(k === 'posti' ? Number(B[k]) || 1 : B[k], ora[k], d[k]); });
      if (uguale(d.da, ora.da)) d.mappa = ora.mappa || d.mappa; }
  }
  const t = (s, n) => String(s || '').trim().slice(0, n);
  const tipo = d.tipo === 'cerco' ? 'cerco' : 'offro';
  const nome = t(d.nome, 60).replace(/[,()]/g, ' ').replace(/\s+/g, ' ').trim(), email = emailPulita(d.email), contatto = t(d.contatto, 80) || email, da = t(d.da, 80);
  if (!nome || !da) return { ok: false, errore: 'Servono il nome e da dove parti.' };
  const errC = erroreContatto(d.contatto, d.email);
  if (errC) return { ok: false, errore: errC };
  const tratta = TRATTE.includes(d.tratta) ? d.tratta : 'andata e ritorno';
  const posti = Math.min(9, Math.max(1, parseInt(d.posti, 10) || 1));
  const sh = foglioPassaggi(), v = valori(sh);
  let i = d.id ? v.findIndex((x, k) => k > 0 && idPassaggio(x, k) === String(d.id)) : -1;
  if (d.id && i < 1) return { ok: false, errore: 'Questo passaggio non c\'è più: forse è stato tolto.', info: DOPO };
  let id, chiave, pass = [], persona = d.perAltri === true && CHI.org ? '' : CHI.cod;
  if (i > 0) {
    if (!puoCambiare(v[i], d)) return { ok: false, errore: 'Puoi cambiare solo i passaggi scritti da te.' };
    id = idPassaggio(v[i], i); chiave = testoCella(v[i][11]) || Utilities.getUuid().slice(0, 12); persona = testoCella(v[i][15]);
    pass = tipo === 'offro' ? leggiBordo(v[i]).filter(p => (tratta === 'andata e ritorno') || p.tratta === 'andata e ritorno' || p.tratta === tratta)
      .map(p => tratta === 'andata e ritorno' ? p : Object.assign({}, p, { tratta: tratta })) : [];
    const o = occupati(pass);
    if (tipo === 'offro' && Math.max(o.andata, o.ritorno) > posti)
      return { ok: false, errore: 'Hai già ' + Math.max(o.andata, o.ritorno) + ' persone a bordo: metti almeno ' + Math.max(o.andata, o.ritorno) + ' posti.' };
  } else {
    if (v.length > 150) return { ok: false, errore: "L'elenco dei passaggi è già lungo: scrivi a chi organizza." };
    id = Utilities.getUuid().slice(0, 8); chiave = Utilities.getUuid().slice(0, 12);
  }
  const riga = [id, tipo, nome, contatto, da, tratta, vaA(tratta) ? t(d.andata, 80) : '', vaR(tratta) ? t(d.ritorno, 80) : '',
    posti, t(d.note, 300), scriviPasseggeri(pass), chiave, new Date(),
    /^https:\/\/\S+$/.test(String(d.mappa || '').trim()) ? t(d.mappa, 300) : '', email, persona, codiciBordo(pass)];
  if (i > 0 && tipo === 'offro') {   // chi è a bordo sa se cambiano partenza, orari o tratta
    const com = r => [r[4], r[5], r[6], r[7]].map(testoCella).join('|'), a = personeABordo(leggiBordo(v[i]));
    if (a.length && com(v[i]) !== com(riga)) mettiInCoda({ cosa: 'passaggi', a: a, non: CHI.cod, t: 'È cambiato il tuo passaggio', u: 'passaggi', ttl: 86400, urgente: true,
      b: nome + ': da ' + da + ', ' + [tratta === 'andata e ritorno' ? '' : 'solo ' + tratta, riga[6] && 'andata ' + riga[6], riga[7] && 'ritorno ' + riga[7]].filter(Boolean).join(', ').replace(/^$/, tratta) + '. Guarda se ti va ancora bene.' });
  }
  if (i > 0) scrivi(sh.getRange(i + 1, 1, 1, riga.length), [riga]);
  else aggiungi(sh, riga);
  return { ok: true, id: id, chiave: chiave, nuovo: i < 1, info: DOPO };
}

function togliPassaggio(d) {
  const sh = foglioPassaggi(), v = valori(sh);
  const i = v.findIndex((x, k) => k > 0 && idPassaggio(x, k) === String(d.id || ''));
  if (i < 1) return { ok: true, info: DOPO };
  if (!puoCambiare(v[i], d)) return { ok: false, errore: 'Puoi togliere solo i passaggi scritti da te.' };
  const aBordo = /^cerc/i.test(testoCella(v[i][1])) ? [] : personeABordo(leggiBordo(v[i]));
  if (aBordo.length) mettiInCoda({ cosa: 'passaggi', a: aBordo, non: CHI && CHI.cod, t: 'Il tuo passaggio non c\'è più', b: testoCella(v[i][2]) + ' ha tolto la sua auto da ' + testoCella(v[i][4]) + '. Guarda se ci sono altri posti.', u: 'passaggi', ttl: 86400, urgente: true });
  togliRighe(sh, i + 1);
  return { ok: true, info: DOPO };
}

/** Salgo (o scendo) su un passaggio offerto. Come "Lo porto io": basta il nome. */
function sali(d) {
  const sh = foglioPassaggi(), v = valori(sh);
  const i = v.findIndex((x, k) => k > 0 && idPassaggio(x, k) === String(d.id || ''));
  if (i < 1) return { ok: false, errore: 'Questo passaggio non c\'è più: forse è stato tolto.', info: DOPO };
  if (/^cerc/i.test(testoCella(v[i][1]))) return { ok: false, errore: 'Questa è una richiesta, non un passaggio offerto.' };
  if (!CHI || !CHI.iscritto) return { ok: false, errore: SOLO_ISCRITTI };
  const nome = String(nomeIscritto(CHI.cod) || (CHI.org ? d.nome : '') || '').trim().slice(0, 60).replace(/[,()]/g, ' ').replace(/\s+/g, ' ').trim();   // ognuno sale solo per sé
  if (!nome) return { ok: false, errore: SOLO_ISCRITTI };
  const io = nomeIscritto(CHI.cod) ? CHI.cod : '', prima = leggiBordo(v[i]), pass = prima.filter(p => !eLui(p, io, nome));
  if (!d.togli) {
    const offerta = trattaDi(v[i][5]);
    const tratta = offerta !== 'andata e ritorno' ? offerta : (TRATTE.includes(d.tratta) ? d.tratta : 'andata e ritorno');
    const posti = Math.max(1, parseInt(v[i][8], 10) || 1), o = occupati(pass), n = Math.min(9, Math.max(1, parseInt(d.persone, 10) || 1));
    const no = (q, l) => ({ ok: false, errore: (l ? 'Al ritorno ' : 'All\'andata ') + (q > 0 ? (q === 1 ? 'c\'è un posto solo.' : 'ci sono solo ' + q + ' posti.') : 'non ci sono più posti liberi.'), info: DOPO });
    if (vaA(tratta) && o.andata + n > posti) return no(posti - o.andata, 0);
    if (vaR(tratta) && o.ritorno + n > posti) return no(posti - o.ritorno, 1);
    if (prima.some(p => eLui(p, io, nome) && p.tratta === tratta && p.n === n)) return { ok: true, info: DOPO };   // c'era già, uguale: niente di nuovo da dire a chi guida
    pass.push({ nome: nome, tratta: tratta, n: n, cod: io });
  }
  scriviBordo(sh, i + 1, pass);
  const autista = testoCella(v[i][15]), salito = !d.togli && pass[pass.length - 1];
  if (autista && (salito || prima.length > pass.length)) mettiInCoda({ cosa: 'passaggi', a: [autista], non: CHI.cod, u: 'passaggi', ttl: 86400,
    t: salito ? nome + ' viene con te' : nome + ' ha lasciato il posto',
    b: salito ? (salito.n > 1 ? salito.n + ' posti' : 'Un posto') + ', ' + (salito.tratta === 'andata e ritorno' ? salito.tratta : 'solo ' + salito.tratta) + '.' : 'Nella tua auto si è liberato un posto.' });
  return { ok: true, info: DOPO };
}

/* ------------------------- ingredienti ------------------------- */

function testoProposta(c) {
  if (!c) return '';
  return (c.sig.join(' ') || 'nessuna sigla') + (c.ignoti.length ? ' · non riconosciuti: ' + c.ignoti.join(', ') : '') +
    (c.dubbi.length ? ' · da controllare: ' + c.dubbi.join(', ') : '');
}

function leggiIngredienti() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ING);
  if (!sh) return [];
  return valori(sh).slice(1).filter(x => String(x[0]).trim())
    .map(x => ({ nome: String(x[0]).trim(), altri: String(x[1]), tipo: String(x[2]).trim().toLowerCase(),
      glutine: ingSiNo(x[3]), lattosio: ingSiNo(x[4]) }));
}

/** Ingredienti nuovi classificati da chi organizza (dalla pagina): finiscono in fondo alla tabella. */
function aggiungiIngredienti(nuovi) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ING);
  if (!sh || !nuovi || !nuovi.length) return;
  const gia = leggiIngredienti().map(x => ingTok(x.nome).join(' '));
  const TIPI = ['vegano', 'vegetariano', 'caglio animale', 'pesce', 'carne'];
  nuovi.slice(0, 50).forEach(n => {
    const nome = String(n.nome || '').trim().slice(0, 60), k = ingTok(nome).join(' ');
    if (!k || gia.includes(k) || !TIPI.includes(n.tipo)) return;
    aggiungi(sh, [nome, '', n.tipo, ingSiNo(n.glutine), ingSiNo(n.lattosio), 'aggiunto dalla pagina']);
    gia.push(k);
  });
}

/** Su Google: Stato colorato (verde approvato, giallo da approvare). */
function formattaMenu(sh) {
  try {
    const n = Math.max(sh.getMaxRows() - 1, 1);
    const r = sh.getRange(2, 8, n, 1);
    sh.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('approvato').setBackground('#d9ead3').setFontColor('#1a2d23').setRanges([r]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('da approvare').setBackground('#fff2cc').setFontColor('#6b4a00').setRanges([r]).build()
    ]);
  } catch (e) { /* nel foglio locale queste cose non ci sono */ }
}

/** Ricalcola la colonna "Proposta automatica" (anche da sola, quando cambi ingredienti o tabella). */
function ricalcolaMenu() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_MENU);
  if (!sh || sh.getLastRow() < 2) return;
  const tab = leggiIngredienti(), v = sh.getRange(2, 6, sh.getLastRow() - 1, 1).getValues();
  scrivi(sh.getRange(2, 7, v.length, 1), v.map(x => {
    const c = String(x[0]).trim() ? classifica(x[0], tab) : null;
    return [testoProposta(c)];
  }));
}

function onEdit(e) {
  svuotaCache();   // modifica a mano nel foglio: la pagina deve vederla subito
  const n = e && e.range && e.range.getSheet().getName();
  if (n === F_ING || (n === F_MENU && e.range.getColumn() <= 6 && e.range.getLastColumn() >= 6)) ricalcolaMenu();
}

/* ---------- classificazione dei piatti dagli ingredienti ---------- */
const ING_STOP = ['di','del','dello','della','dei','degli','delle','d','al','allo','alla','ai','agli','alle','a','in','da','e','con','il','lo','la','l','i','gli','le','un','una','uno','per','q','b','qb','g','gr','kg','ml','cl','l'];
function ingTok(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/)
    .filter(w => w && ING_STOP.indexOf(w) < 0 && !/^\d+$/.test(w)).map(w => w.length > 3 ? w.replace(/[aeiou]$/, '') : w);
}
function ingSiNo(v) {
  const s = String(v || '').trim().toLowerCase();
  if (/^(s|x|y)/.test(s)) return 'sì';
  if (/^(c|\?|forse|dip)/.test(s)) return 'controlla';
  return 'no';
}
/** Dal testo degli ingredienti e dalla tabella Ingredienti: sigle proposte, cosa le esclude, ingredienti sconosciuti. */
function classifica(testo, tabella) {
  const RANGO = { vegano: 0, vegetariano: 1, 'caglio animale': 1, pesce: 2, carne: 3 };
  const voci = [];
  (tabella || []).forEach(t => {
    if (!(String(t.tipo).trim().toLowerCase() in RANGO)) return;
    [t.nome].concat(String(t.altri || '').split(',')).forEach(n => { const k = ingTok(n); if (k.length) voci.push({ k: k, t: t }); });
  });
  voci.sort((a, b) => b.k.length - a.k.length);
  const pezzi = String(testo || '').split(/[,;\n+\/]|\s+e\s+|\s+con\s+/i).map(s => s.trim()).filter(Boolean);
  const trovati = [], ignoti = [];
  pezzi.forEach(p => {
    const tk = ingTok(p); if (!tk.length) return;
    const usato = tk.map(() => false); let ok = false;
    voci.forEach(v => {
      for (let i = 0; i + v.k.length <= tk.length; i++) {
        if (v.k.every((w, j) => tk[i + j] === w && !usato[i + j])) { v.k.forEach((_, j) => usato[i + j] = true); trovati.push({ t: v.t, p: p }); ok = true; }
      }
    });
    if (!ok) ignoti.push(p);
  });
  if (!trovati.length && !ignoti.length) return null;
  const via = { VG: [], V: [], GF: [], SL: [] }, forse = { GF: [], SL: [] }, dubbi = [];
  let carne = false, pesce = false;
  const metti = (k, n) => { if (via[k].indexOf(n) < 0) via[k].push(n); };
  trovati.forEach(x => {
    const t = x.t, n = x.p, r = RANGO[String(t.tipo).trim().toLowerCase()];
    if (r >= 1) metti('VG', n);
    if (String(t.tipo).trim().toLowerCase() === 'caglio animale' && dubbi.indexOf(n + ' (caglio animale)') < 0) dubbi.push(n + ' (caglio animale)');
    if (r >= 2) metti('V', n);
    if (r === 2) pesce = true;
    if (r === 3) carne = true;
    const g = ingSiNo(t.glutine), l = ingSiNo(t.lattosio);
    if (g !== 'no') { metti('GF', n); if (g === 'controlla' && forse.GF.indexOf(n) < 0) forse.GF.push(n);
      if (g === 'controlla' && dubbi.indexOf(n + ' (glutine)') < 0) dubbi.push(n + ' (glutine)'); }
    if (l !== 'no') { metti('SL', n); if (l === 'controlla' && forse.SL.indexOf(n) < 0) forse.SL.push(n);
      if (l === 'controlla' && dubbi.indexOf(n + ' (lattosio)') < 0) dubbi.push(n + ' (lattosio)'); }
  });
  const sig = [];
  ['VG', 'V', 'GF', 'SL'].forEach(k => { if (!ignoti.length && !via[k].length) sig.push(k); });
  if (carne) sig.push('C');
  if (pesce) sig.push('P');
  // "certi": esclusi da un ingrediente sicuro, non da uno da controllare sull'etichetta
  const certi = {};
  Object.keys(via).forEach(k => certi[k] = via[k].filter(n => !(forse[k] || []).includes(n) ||
    trovati.some(x => x.p === n && ingSiNo(k === 'GF' ? x.t.glutine : x.t.lattosio) === 'sì')));
  return { sig: sig, via: via, certi: certi, ignoti: ignoti, dubbi: dubbi };
}
/* Tabella di partenza. Fonti: AIC e ASL (alimenti permessi / a rischio / vietati per celiaci), Reg. UE 1169/2011 all. II,
   disciplinari DOP per il caglio. "controlla" = dipende dal prodotto: leggere l'etichetta (per il glutine: "senza glutine" o Spiga Barrata). */
const INGREDIENTI_BASE = [
  ['Ingrediente', 'Altri nomi', 'Tipo', 'Glutine', 'Lattosio', 'Note'],
  // cereali e farine
  ['Riso', 'riso integrale, riso basmati, riso arborio, riso carnaroli, riso venere', 'vegano', 'no', 'no', ''],
  ['Pasta', 'spaghetti, penne, fusilli, rigatoni, tagliatelle, lasagne, orecchiette, maccheroni, pasta integrale', 'vegano', 'sì', 'no', 'quella all\'uovo è vegetariana: scrivi "pasta all\'uovo"'],
  ['Pasta all\'uovo', 'tagliatelle all\'uovo, pappardelle, tortellini, ravioli', 'vegetariano', 'sì', 'controlla', 'la pasta ripiena ha spesso formaggio o carne: scrivi anche il ripieno'],
  ['Pasta senza glutine', 'pasta di riso, pasta di mais, pasta di legumi, pasta di grano saraceno, pasta di quinoa', 'vegano', 'controlla', 'no', 'idonea solo con la scritta "senza glutine" (AIC)'],
  ['Farina', 'farina 00, farina 0, farina integrale, farina di grano, farina di frumento, semola, semola rimacinata, farina di farro', 'vegano', 'sì', 'no', ''],
  ['Farina di riso', 'farina di mais, farina di ceci, farina di grano saraceno, farina di castagne, maizena, amido di mais', 'vegano', 'no', 'no', 'farine di cereali senza glutine (AIC); attenzione alle contaminazioni nei mulini'],
  ['Fecola', 'fecola di patate, amido, tapioca', 'vegano', 'controlla', 'no', 'a rischio per AIC'],
  ['Pane', 'pane integrale, pangrattato, crostini, grissini, crackers, piadina, focaccia, fette biscottate, pizza, impasto per pizza', 'vegano', 'sì', 'no', 'alcuni pani hanno latte o strutto'],
  ['Pane senza glutine', 'crackers senza glutine, grissini senza glutine', 'vegano', 'no', 'controlla', ''],
  ['Gallette', 'gallette di riso, gallette di mais, fiocchi di mais, cornflakes, popcorn', 'vegano', 'controlla', 'no', 'a rischio per AIC'],
  ['Cous cous', 'couscous, bulgur, frik', 'vegano', 'sì', 'no', ''],
  ['Farro', 'orzo, segale, kamut, spelta, triticale, frumento, grano duro, grano tenero', 'vegano', 'sì', 'no', ''],
  ['Malto', 'malto d\'orzo, estratto di malto, orzo solubile', 'vegano', 'sì', 'no', ''],
  ['Avena', 'fiocchi d\'avena, crusca d\'avena', 'vegano', 'controlla', 'no', 'per AIC va bene solo se in etichetta c\'è "senza glutine"'],
  ['Seitan', '', 'vegano', 'sì', 'no', 'è glutine di frumento'],
  ['Grano saraceno', 'quinoa, miglio, amaranto, teff, sorgo', 'vegano', 'no', 'no', 'permessi per AIC'],
  ['Mais', 'polenta, farina di polenta', 'vegano', 'no', 'no', 'la polenta pronta è a rischio'],
  ['Patate', 'patata, patate dolci, manioca', 'vegano', 'no', 'no', 'surgelate, prefritte o purè istantaneo sono a rischio'],
  ['Patatine', 'patatine fritte, chips, purè istantaneo, purè in fiocchi', 'vegano', 'controlla', 'controlla', ''],
  ['Gnocchi', 'gnocchi di patate', 'vegetariano', 'sì', 'no', 'spesso con uovo'],
  // verdure, legumi, frutta
  ['Verdure', 'verdura, ortaggi, insalata, verdure di stagione, minestrone', 'vegano', 'no', 'no', 'minestrone surgelato o pronto: controlla'],
  ['Zucca', 'zucchine, zucchina, melanzane, peperoni, carote, sedano, finocchi, broccoli, cavolfiore, cavolo, verza, cavolo nero, spinaci, bietole, porri, carciofi, rape, radicchio, pomodorini, cetrioli, asparagi, fagiolini, rucola, lattuga', 'vegano', 'no', 'no', 'il sedano è un allergene (Reg. UE 1169/2011)'],
  ['Cipolla', 'cipolle, scalogno, aglio, cipollotto', 'vegano', 'no', 'no', ''],
  ['Pomodoro', 'pomodori, passata, passata di pomodoro, pelati, polpa di pomodoro, concentrato di pomodoro, sugo di pomodoro', 'vegano', 'no', 'no', ''],
  ['Funghi', 'fungo, champignon, porcini, funghi secchi', 'vegano', 'no', 'no', ''],
  ['Olive', 'capperi, olive nere, olive verdi', 'vegano', 'no', 'no', ''],
  ['Legumi', 'fagioli, ceci, lenticchie, piselli, pisellini, fave, cicerchie, edamame, fagioli borlotti, fagioli cannellini, fagioli neri', 'vegano', 'no', 'no', 'permessi tal quali; zuppe pronte a rischio'],
  ['Lupini', 'farina di lupini', 'vegano', 'no', 'no', 'allergene (Reg. UE 1169/2011)'],
  ['Tofu', 'tempeh', 'vegano', 'controlla', 'no', 'a rischio per AIC, soprattutto se aromatizzato'],
  ['Salsa di soia', 'shoyu', 'vegano', 'sì', 'no', 'la salsa di soia classica contiene frumento'],
  ['Tamari', 'salsa tamari, miso', 'vegano', 'controlla', 'no', 'spesso senza glutine, ma va letta l\'etichetta'],
  ['Frutta', 'mele, pere, arance, mandarini, banane, kiwi, frutti di bosco, uva, uvetta, datteri, fichi secchi, castagne, limoni', 'vegano', 'no', 'no', ''],
  ['Marmellata', 'confettura, composta di frutta', 'vegano', 'controlla', 'no', 'a rischio per AIC'],
  ['Frutta secca', 'noci, mandorle, nocciole, pinoli, anacardi, pistacchi, noci pecan, noci brasiliane, noci di macadamia', 'vegano', 'no', 'no', 'frutta a guscio: allergene'],
  ['Arachidi', 'noccioline, burro di arachidi', 'vegano', 'no', 'no', 'allergene (Reg. UE 1169/2011)'],
  ['Semi', 'semi di girasole, semi di zucca, semi di lino, semi di chia, semi di papavero', 'vegano', 'no', 'no', ''],
  ['Sesamo', 'tahina, semi di sesamo, gomasio', 'vegano', 'no', 'no', 'allergene (Reg. UE 1169/2011)'],
  ['Hummus', '', 'vegano', 'controlla', 'no', 'quello comprato va letto in etichetta'],
  // sostituti vegetali
  ['Latte vegetale', 'latte di soia, latte di riso, latte di mandorla, bevanda vegetale, bevanda di soia, bevanda di riso', 'vegano', 'controlla', 'no', 'a rischio per AIC'],
  ['Latte di avena', 'bevanda di avena', 'vegano', 'controlla', 'no', ''],
  ['Latte di cocco', 'cocco, panna di cocco, cocco rapé', 'vegano', 'no', 'no', ''],
  ['Panna vegetale', 'panna di soia, crema vegetale', 'vegano', 'controlla', 'no', 'a rischio per AIC'],
  ['Formaggio vegano', 'formaggio vegetale', 'vegano', 'controlla', 'no', ''],
  ['Margarina', '', 'vegetariano', 'controlla', 'controlla', 'a rischio per AIC; alcune contengono siero di latte'],
  // condimenti
  ['Olio', 'olio d\'oliva, olio extravergine, olio evo, olio di semi, olio di girasole', 'vegano', 'no', 'no', ''],
  ['Sale', 'pepe, cannella, curcuma, paprika, cumino, zenzero, peperoncino, noce moscata, chiodi di garofano, zafferano, vaniglia', 'vegano', 'no', 'no', 'spezie singole permesse (AIC)'],
  ['Curry', 'miscela di spezie, garam masala, insaporitore, preparato per arrosti', 'vegano', 'controlla', 'no', 'le miscele di spezie sono a rischio (AIC)'],
  ['Erbe aromatiche', 'prezzemolo, basilico, rosmarino, salvia, timo, origano, menta, alloro, erba cipollina, maggiorana, aneto', 'vegano', 'no', 'no', ''],
  ['Aceto', 'aceto di vino, succo di limone', 'vegano', 'no', 'no', 'aceto di vino permesso (AIC)'],
  ['Aceto balsamico', 'aceto di mele, aceto di riso, aceto di malto', 'vegano', 'controlla', 'no', 'aceti di frutta e cereali sono a rischio (AIC)'],
  ['Senape', 'mostarda', 'vegano', 'controlla', 'no', 'allergene (Reg. UE 1169/2011); a rischio per AIC'],
  ['Ketchup', 'salsa barbecue', 'vegano', 'controlla', 'no', ''],
  ['Maionese', '', 'vegetariano', 'controlla', 'no', 'quella fatta in casa con ingredienti permessi va bene'],
  ['Brodo vegetale', 'dado vegetale, dado, estratto vegetale, granulare', 'vegano', 'controlla', 'controlla', 'a rischio per AIC; alcuni dadi hanno latte o carne'],
  ['Lievito di birra', 'lievito fresco, lievito secco', 'vegano', 'no', 'no', ''],
  ['Lievito madre', 'pasta madre, li.co.li', 'vegano', 'sì', 'no', 'è fatto con farina di frumento'],
  ['Lievito per dolci', 'lievito chimico, bicarbonato, cremor tartaro', 'vegano', 'controlla', 'no', 'a rischio per AIC'],
  // dolci e bevande
  ['Zucchero', 'zucchero di canna, zucchero bianco, sciroppo d\'acero, malto di riso, sciroppo d\'agave', 'vegano', 'no', 'no', 'zucchero permesso (AIC)'],
  ['Miele', '', 'vegetariano', 'no', 'no', 'non è vegano'],
  ['Cioccolato', 'cacao, cacao amaro, cioccolato fondente, gocce di cioccolato', 'vegano', 'controlla', 'controlla', 'a rischio per AIC; il fondente spesso è vegano: leggi l\'etichetta'],
  ['Cioccolato al latte', 'cioccolato bianco, crema spalmabile, crema alla nocciola, nutella', 'vegetariano', 'controlla', 'sì', ''],
  ['Biscotti', 'torta, crostata, brioche, merendine, savoiardi, pan di spagna, frolla, pasta sfoglia', 'vegetariano', 'sì', 'controlla', ''],
  ['Gelato', 'sorbetto', 'vegetariano', 'controlla', 'controlla', 'a rischio per AIC'],
  ['Caffè', 'tè, tisana, orzo in tazza', 'vegano', 'no', 'no', 'l\'orzo contiene glutine: scrivilo come "orzo"'],
  ['Birra', '', 'vegano', 'sì', 'no', 'le birre di malto d\'orzo o frumento sono vietate (AIC)'],
  ['Vino', 'vino bianco, vino rosso, spumante, marsala, grappa, rum', 'vegano', 'no', 'no', 'alcuni vini sono chiarificati con albume, caseina o colla di pesce: per i vegani stretti serve un vino certificato vegano'],
  // derivati animali
  ['Uova', 'uovo, tuorlo, albume', 'vegetariano', 'no', 'no', 'allergene (Reg. UE 1169/2011)'],
  ['Latte', 'latte intero, latte parzialmente scremato, latte vaccino, latte di capra', 'vegetariano', 'no', 'sì', 'latte aromatizzato o in polvere: a rischio glutine'],
  ['Latte senza lattosio', 'latte delattosato, yogurt senza lattosio', 'vegetariano', 'no', 'no', ''],
  ['Burro', 'burro chiarificato, ghee', 'vegetariano', 'no', 'sì', ''],
  ['Panna', 'panna da cucina, panna fresca, panna da montare', 'vegetariano', 'controlla', 'sì', 'panna fresca permessa; panna da cucina condita a rischio (AIC)'],
  ['Yogurt', 'yogurt bianco, yogurt greco, kefir', 'vegetariano', 'no', 'sì', 'yogurt alla frutta o ai cereali: a rischio glutine'],
  ['Ricotta', 'mascarpone, robiola, stracchino, crescenza, fiocchi di latte', 'vegetariano', 'no', 'sì', ''],
  ['Formaggio', 'mozzarella, fontina, scamorza, provola, feta, burrata, caprino, asiago, taleggio, emmental, brie, fonduta', 'vegetariano', 'no', 'sì', 'molti formaggi usano caglio animale: chi è vegetariano stretto va sentito'],
  ['Formaggio spalmabile', 'formaggio fuso, sottilette, formaggio a fette, philadelphia', 'vegetariano', 'controlla', 'sì', 'a rischio per AIC'],
  ['Parmigiano', 'parmigiano reggiano, grana, grana padano, pecorino, pecorino romano, gorgonzola', 'caglio animale', 'no', 'no', 'il disciplinare DOP impone caglio di vitello; stagionato, è naturalmente senza lattosio'],
  ['Besciamella', '', 'vegetariano', 'sì', 'sì', ''],
  ['Pesto', 'pesto alla genovese', 'caglio animale', 'no', 'controlla', 'contiene parmigiano e pecorino'],
  // pesce e carne
  ['Pesce', 'tonno, salmone, merluzzo, baccalà, acciughe, alici, sgombro, orata, branzino, trota, sardine, colla di pesce', 'pesce', 'no', 'no', 'allergene (Reg. UE 1169/2011)'],
  ['Pesce impanato', 'bastoncini di pesce, surimi, pesce in scatola condito', 'pesce', 'controlla', 'controlla', 'impanato vietato, surimi a rischio (AIC)'],
  ['Frutti di mare', 'gamberi, gamberetti, scampi, cozze, vongole, calamari, seppie, polpo', 'pesce', 'no', 'no', 'crostacei e molluschi: allergeni'],
  ['Carne', 'macinato, carne macinata, spezzatino, bistecca, arrosto', 'carne', 'no', 'no', 'carne tal quale permessa (AIC)'],
  ['Pollo', 'tacchino, petto di pollo, cosce di pollo, coniglio, anatra', 'carne', 'no', 'no', ''],
  ['Manzo', 'vitello, maiale, agnello, capretto', 'carne', 'no', 'no', ''],
  ['Polpette', 'salsiccia, hamburger, cotoletta, carne impanata', 'carne', 'controlla', 'controlla', 'spesso con pane o latte; impanati vietati (AIC)'],
  ['Prosciutto crudo', 'crudo', 'carne', 'no', 'no', 'permesso (AIC)'],
  ['Salumi', 'prosciutto, prosciutto cotto, salame, pancetta, speck, guanciale, bresaola, mortadella, wurstel, lardo, cotechino', 'carne', 'controlla', 'controlla', 'a rischio per AIC'],
  ['Ragù', 'ragù di carne, bolognese', 'carne', 'controlla', 'no', 'quello pronto va letto in etichetta'],
  ['Brodo di carne', 'dado di carne, estratto di carne, strutto, gelatina', 'carne', 'controlla', 'no', '']
];

/* ======================= Accesso personale (fase 1 dell'app) =======================
   Chi è già nell'archivio Persone scrive la sua email, riceve un codice di 6 cifre e entra senza la parola
   del ritiro, anche da un altro telefono. Il telefono tiene una "chiave" personale; nel foglio "Accessi"
   c'è solo la sua impronta (per togliere un accesso basta cancellarne la riga). */
const SENZA_CAMBI = ['brano', 'cambioLetto', 'cantiereManda', 'cantiereVotazione', 'cantiereVota', 'cantiereDecidi', 'aggiornamento', 'rispondi', 'mandaAvvisi', 'predisponiNotifiche', 'telefono', 'togliTelefono', 'provaNotifica', 'codice', 'chiediCodice', 'entraCodice', 'accedi', 'impostaPassword', 'cambiaPassword', 'ruoli', 'delega', 'novizio', 'vorrei', 'contenuto', 'togliContenuto', 'contributo', 'contributoStato'];
const F_ACCESSI = 'Accessi';
const INTEST_ACCESSI = ['Impronta della chiave', 'Codice persona', 'Nome', 'Email', 'Creata il', 'Ultimo uso'];
function foglioAccessi() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_ACCESSI);
  if (!sh) { sh = ss.insertSheet(F_ACCESSI); scrivi(sh.getRange(1, 1, 1, INTEST_ACCESSI.length), [INTEST_ACCESSI]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function personaDaEmail(email) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_PERSONE);
  const e = normContatto(email);
  if (!sh || !e) return null;
  const r = valori(sh).find((x, k) => k > 0 && x[0] && (normContatto(x[11]) === e || normContatto(x[2]) === e));
  return r ? { cod: String(r[0]), nome: String(r[1]) } : null;
}
function chiediCodice(d) {
  const email = emailPulita(d.email);
  if (!email) return { ok: false, errore: "Scrivi un'email valida." };
  const p = personaDaEmail(email) || { cod: '', nome: '' };   // email nuova: il codice serve a creare l'account
  const c = CacheService.getScriptCache(), k = 'acc|' + normContatto(email), prima = c.get(k);
  if (prima && JSON.parse(prima).t > Date.now() - 60000) return { ok: false, errore: 'Ti ho appena mandato un codice: controlla la posta (anche nello spam) o riprova tra un minuto.' };
  const cod = String(Math.floor(100000 + Math.random() * 900000));
  c.put(k, JSON.stringify({ h: impronta('acc|' + cod), p: p.cod, n: 0, t: Date.now() }), 900);
  MailApp.sendEmail(email, 'Il Tamtam – il tuo codice: ' + cod,
    'Ciao' + (p.nome ? ' ' + p.nome : '') + ',\n\nil codice per il Tamtam è:\n\n    ' + cod +
    '\n\nVale 15 minuti. Se non l\'hai chiesto tu, puoi ignorare questa email.\n');
  return { ok: true };
}
function entraConCodice(d) {
  const email = emailPulita(d.email), cod = String(d.codiceEmail || '').replace(/\D/g, '');
  const c = CacheService.getScriptCache(), k = 'acc|' + normContatto(email), s = email ? c.get(k) : null;
  if (!s) return { ok: false, errore: 'Il codice è scaduto: chiedine uno nuovo.' };
  const x = JSON.parse(s);
  if (impronta('acc|' + cod) !== x.h) {
    x.n++;
    if (x.n >= 5) { c.remove(k); return { ok: false, errore: 'Troppi tentativi: chiedi un codice nuovo.' }; }
    c.put(k, JSON.stringify(x), 900);
    return { ok: false, errore: "Il codice non è giusto: controlla l'ultima email ricevuta." };
  }
  c.remove(k);
  const ac = rigaAccount(email);   // il codice via email da solo non basta: serve un account già confermato
  if (ac.i < 1 || inAttesa(ac.v[ac.i])) return { ok: false, errore: ac.i < 1 ? 'Non trovo un account con questa email: crealo con «Crea il tuo account».' : 'Roberto non ha ancora confermato il tuo accesso.' };
  const chiave = 'k-' + Utilities.getUuid().replace(/-/g, '').toLowerCase(), p = personaDaEmail(email), ora = new Date();
  aggiungi(foglioAccessi(), [impronta('chiave|' + chiave), x.p, p ? p.nome : '', email, ora, ora]);
  return { ok: true, chiave: chiave, nome: p ? p.nome : '' };
}
/** Il codice persona di una chiave personale valida (o null). Tenuto pronto un'ora. */
function personaDaChiave(chiave) {
  chiave = String(chiave || '').trim();
  if (!/^k-[0-9a-f]{32}$/.test(chiave)) return null;
  if (DI_CHI[chiave] !== undefined) return DI_CHI[chiave];
  const h = impronta('chiave|' + chiave), c = CacheService.getScriptCache(), s = c.get('ch|' + h);
  if (s) return DI_CHI[chiave] = s === '-' ? null : s;
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ACCESSI);
  const v = sh ? valori(sh) : [], i = v.findIndex((r, k) => k > 0 && String(r[0]) === h);
  const cod = i > 0 ? String(v[i][1]) : '';
  if (i > 0) try { scrivi(sh.getRange(i + 1, 6), [[new Date()]]); } catch (err) { }
  c.put('ch|' + h, cod || '-', 3600);
  return DI_CHI[chiave] = cod || null;
}
/** "Il mio cammino": i dati della persona (quelli alimentari solo col suo consenso) e i ritiri a cui ha partecipato. */
function ilMioCammino(chiave) {
  const cod = personaDaChiave(chiave);
  if (!cod) return { ok: false, errore: 'Entra con la tua email per vedere il tuo cammino.' };
  const ss = SpreadsheetApp.getActive(), sp = ss.getSheetByName(F_PERSONE);
  const r = sp ? valori(sp).find((x, k) => k > 0 && String(x[0]) === cod) : null;
  if (!r) return { ok: false, errore: "Non ti trovo più nell'archivio: chiedi a chi organizza." };
  const ritiri = {}, rs = ss.getSheetByName(F_RITIRI), pa = ss.getSheetByName(F_PART), visti = {}, lista = [];
  if (rs) valori(rs).slice(1).forEach(x => ritiri[String(x[0])] =
    { titolo: String(x[1] || ''), argomento: String(x[2] || ''), dal: dataIso(x[3]), al: dataIso(x[4]), posto: String(x[5] || ''), stato: String(x[6] || '') });
  const ora = String(voceRaduno('ID ritiro') || '').trim();
  let iscrizioneOra = '';   // se è già iscritta al ritiro in corso (magari da un altro telefono), il codice dell'iscrizione
  const isc = ss.getSheetByName(F_ISCR), ri = isc ? valori(isc).find((x, k) => k > 0 && String(x[11]) === cod) : null;
  if (ri) iscrizioneOra = String(ri[1]);
  (pa ? valori(pa).slice(1) : []).filter(x => String(x[3]) === cod).forEach(x => {
    const id = String(x[0]);
    if (!id || visti[id]) return;
    visti[id] = 1;
    const R = ritiri[id] || {};
    lista.push({ id: id, titolo: R.titolo || String(x[1] || ''), argomento: R.argomento || '', dal: R.dal || dataIso(x[2]), al: R.al || '', posto: R.posto || '', stato: R.stato || '' });
  });
  lista.sort((a, b) => String(b.dal).localeCompare(String(a.dal)));
  const tieni = /^s/i.test(String(r[6] || ''));
  return { ok: true, persona: { codice: cod, nome: String(r[1] || ''), contatto: String(r[2] || ''), email: String(r[11] || ''), tieni: tieni,
    alimentazione: tieni ? String(r[7] || '') : '', intolleranze: tieni ? String(r[8] || '').split(',').map(t => t.trim()).filter(Boolean) : [],
    gravita: tieni ? String(r[9] || '') : '', note: tieni ? String(r[10] || '') : '', salute: tieni ? String(r[12] || '') : '' },
    ritiri: lista, iscrizioneOra: iscrizioneOra, ruoli: ruoliDi(chiave) };
}

/* ======================= Roberto (sciamano) =======================
   Ha una sua password (voce segreta "Password sciamano" del foglio Raduno, la mette chi organizza):
   entra come chi partecipa e in più scrive messaggi, meditazioni e ricordi dei ritiri. */
function passwordSciamanoGiusta(p) {
  return ruoliDi(p).indexOf('sciamano') >= 0;
}
const puoScrivere = c => soloSciamano(c);   // chi organizza, delegato o proprietario, non pubblica al posto di Roberto
function cambiaPasswordSciamano(d) {
  return { ok: false, errore: 'Non ci sono più password di ruolo: Roberto entra col suo account e chi organizza gli dà il ruolo in Gestione.' };
  if (!passwordOrgGiusta(d.codice)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const nuova = String(d.nuova || '').trim();
  if (nuova && nuova.length < 5) return { ok: false, errore: 'La password di Roberto deve avere almeno 5 caratteri.' };
  if (nuova && (pwGiusta(passwordOrg(), nuova) || nuova.toLowerCase() === String(voceRaduno("Parola d'accesso") || '').trim().toLowerCase()))
    return { ok: false, errore: "Deve essere diversa dalla password organizzatore e dalla parola d'accesso." };
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), 'Password sciamano', nuova ? pwSalvata(nuova) : '');
  return { ok: true };
}

/* ======================= Contenuti del cerchio =======================
   Un solo foglio "Contenuti", una riga per cosa: messaggio di Roberto, meditazione a distanza,
   ricordo di un ritiro (frase della cartolina, riassunto, foto), brano delle musiche del ritiro, gruppo WhatsApp. */
const F_CONT = 'Contenuti';
const INTEST_CONT = ['ID', 'Tipo', 'ID ritiro', 'Titolo', 'Testo', 'Link', 'Quando', 'Ripeti', 'Durata (minuti)', 'Scritto il', 'Materiali', 'Aperta ai novizi', 'Versione', 'Brano'];
const TIPI_CONT = ['messaggio', 'meditazione', 'ricordo', 'brano', 'gruppo', 'tema', 'incontro', 'audio', 'video', 'scritto', 'ritiro'];   // ritiro = date di un ritiro messe da Roberto; tema = tema trattato in un ritiro; incontro = didattica su Meet; audio/video/scritto = contenuti (Ascolta)
function foglioContenuti() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_CONT);
  if (!sh) { sh = ss.insertSheet(F_CONT); scrivi(sh.getRange(1, 1, 1, INTEST_CONT.length), [INTEST_CONT]).setFontWeight('bold'); sh.setFrozenRows(1); }
  else if (letti(sh)[0].length < INTEST_CONT.length) scrivi(sh.getRange(1, 1, 1, INTEST_CONT.length), [INTEST_CONT]).setFontWeight('bold');
  return sh;
}
/** scrive = Roberto o chi organizza: vede anche testo e link dei contenuti programmati prima che escano. */
function leggiContenuti(scrive) {
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(F_CONT), titoli = {}, lab = leggiLab(), fz = leggiFunzioni(), tipoAcceso = t => !FZ_TIPO[t] || fz[FZ_TIPO[t]];
  const rs = ss.getSheetByName(F_RITIRI);
  if (rs) valori(rs).slice(1).forEach(x => titoli[String(x[0])] = { titolo: String(x[1] || ''), dal: dataIso(x[3]), al: dataIso(x[4]), posto: String(x[5] || '') });
  const iso = x => x instanceof Date ? Utilities.formatDate(x, 'Europe/Rome', 'yyyy-MM-dd HH:mm').replace(' ', 'T') : String(x == null ? '' : x);
  const lista = sh ? valori(sh).slice(1).filter(r => r[0] && TIPI_CONT.includes(String(r[1])) && tipoAcceso(String(r[1]))).map(r => ({
    id: String(r[0]), tipo: String(r[1]), ritiro: String(r[2] || ''), titolo: String(r[3] || ''), testo: String(r[4] || ''), link: String(r[5] || ''),
    quando: iso(r[6]), ripeti: String(r[7] || ''), durata: Number(r[8]) || 0, scritto: iso(r[9]), materiali: String(r[10] || ''), novizi: String(r[1]) === 'meditazione' && /^s/i.test(String(r[11] || '')), versione: String(r[12] || ''), brano: String(r[1]) === 'meditazione' && lab.musica ? leggiBrano(r[13]) : null })) : [];
  // contenuti programmati (audio, video, scritti con giorno e ora): prima dell'uscita gli altri vedono solo titolo e data
  const adesso = Utilities.formatDate(new Date(), 'Europe/Rome', "yyyy-MM-dd'T'HH:mm");
  lista.forEach(x => { if (['audio', 'video', 'scritto'].includes(x.tipo) && x.quando && x.quando > adesso) { x.programmato = true; if (!scrive) { x.link = ''; x.testo = ''; x.materiali = ''; } } });
  aggiungiRisposte(lista, adesso);
  const extra = { lab: lab, fz: fz, cambi: cambiDi(CHI && CHI.cod), adesso: Date.now() };   // adesso: l'ora del foglio, per far partire i brani insieme anche sui telefoni con l'orologio sbagliato
  if (CHI && CHI.novizio) return Object.assign(contenutiNovizio(lista), extra);
  return Object.assign({ ok: true, contenuti: lista, ritiri: titoli, ora: idRitiro(), chiCe: chiCe() }, extra);
}
function salvaContenuto(d) {
  if (!puoScrivere(d.codice)) return { ok: false, errore: 'Solo Roberto può pubblicare qui.' };
  if (d.id) {
    const c = valori(foglioContenuti()).find((r, k) => k > 0 && String(r[0]) === String(d.id));
    if (!c) return { ok: false, tolto: true, errore: 'Intanto è stato tolto da un altro dispositivo, quindi non l\'ho salvato. Se serve ancora, pubblicalo di nuovo.' };
    if (d.base) {   // si scrive solo quello che la persona ha cambiato
      const ora = { ritiro: c[2], titolo: c[3], testo: c[4], link: c[5], quando: isoCella(c[6]).slice(0, 16), ripeti: c[7], durata: Number(c[8]) || '', materiali: c[10], novizi: /^s/i.test(String(c[11] || '')) };
      const B = Object.assign({}, d.base, { quando: String(d.base.quando || '').slice(0, 16), durata: Number(d.base.durata) || '', novizi: !!d.base.novizi });
      d = Object.assign({}, d); Object.keys(ora).forEach(k => { d[k] = d[k] === undefined ? ora[k] : scelto(B[k], ora[k], k === 'durata' ? Number(d[k]) || '' : k === 'novizi' ? !!d[k] : d[k]); });
    }
  }
  const t = (x, n) => String(x == null ? '' : x).trim().slice(0, n);
  const tipo = t(d.tipo, 20);
  if (!TIPI_CONT.includes(tipo)) return { ok: false, errore: 'Tipo sconosciuto.' };
  const link = t(d.link, 500);
  if (link && !/^https:\/\//.test(link)) return { ok: false, errore: 'Il link deve cominciare con https://' };
  if (tipo === 'gruppo' && !link) return { ok: false, errore: 'Serve il link di invito del gruppo WhatsApp.' };
  if (tipo === 'meditazione' && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t(d.quando, 16))) return { ok: false, errore: 'Serve giorno e ora della meditazione.' };
  if (tipo === 'incontro' && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t(d.quando, 16))) return { ok: false, errore: "Serve giorno e ora dell'incontro." };
  if (tipo === 'ritiro' && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t(d.quando, 16))) return { ok: false, errore: 'Serve il primo giorno del ritiro.' };
  if (tipo === 'ritiro' && !t(d.titolo, 200)) return { ok: false, errore: 'Scrivi il titolo del ritiro.' };
  if (tipo === 'tema' && !t(d.ritiro, 40)) return { ok: false, errore: 'Scegli il ritiro del tema.' };
  if (['audio', 'video', 'scritto'].includes(tipo) && t(d.quando, 16) && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t(d.quando, 16))) return { ok: false, errore: "Il giorno e l'ora dell'uscita non sono validi." };
  if ((tipo === 'audio' || tipo === 'video') && !link) return { ok: false, errore: 'Serve il link dove si ascolta o si guarda.' };
  const materiali = t(d.materiali, 500);
  if (materiali && !/^https:\/\//.test(materiali)) return { ok: false, errore: 'Il link dei materiali deve cominciare con https://' };
  if (!t(d.titolo, 200) && !t(d.testo, 5000)) return { ok: false, errore: 'Scrivi almeno il titolo o il testo.' };
  const sh = foglioContenuti(), v = valori(sh);
  const id = t(d.id, 40) || ('C-' + Utilities.getUuid().slice(0, 8));
  const riga = [id, tipo, t(d.ritiro, 40), t(d.titolo, 200), t(d.testo, 5000), link, t(d.quando, 16), t(d.ripeti, 20), Number(d.durata) || '', new Date(), materiali, tipo === 'meditazione' && d.novizi === true ? 'sì' : '', '', ''];
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === id);
  if (tipo === 'meditazione') {
    // il brano: d.brano = ID appena caricato, '' = toglilo, assente = resta quello di prima
    let br = i > 0 ? String(v[i][13] || '') : '';
    if (d.brano !== undefined && leggiLab().musica) {
      const nuovo = t(d.brano, 20);
      if (!nuovo) br = '';
      else if (!(leggiBrano(br) && leggiBrano(br).id === nuovo)) { const m = metaBrano(nuovo); if (!m || !m.pronto) return { ok: false, errore: 'Il brano non è arrivato tutto: caricalo di nuovo.' };
        br = JSON.stringify({ id: m.id, n: m.n, t: m.t, b: m.b, p: m.p, s: m.s, h: m.h }); }
    }
    riga[13] = br;
    // la versione cambia solo se cambia qualcosa che conta per chi medita
    const firma = r => [r[3], r[4], r[5], isoCella(r[6]).slice(0, 16), r[7], Number(r[8]) || 20, r[13] || ''].join('|');
    riga[12] = i > 0 && v[i][12] && firma(v[i]) === firma(riga) ? String(v[i][12]) : 'v' + Utilities.getUuid().slice(0, 8);
    if (i > 0 && firma(v[i]) !== firma(riga)) avvisaCambio(v[i], riga, d.avvisa !== false);
  }
  if (tipo === 'incontro' && i > 0) {   // i materiali si aggiungono dopo l'incontro: da soli non sono un cambio
    const firma = r => [r[3], r[4], r[5], isoCella(r[6]).slice(0, 16), Number(r[8]) || 90].join('|');
    if (firma(v[i]) !== firma(riga)) avvisaCambio(v[i], riga, d.avvisa !== false);
  }
  if (i > 0) scrivi(sh.getRange(i + 1, 1, 1, riga.length), [riga]);
  else {
    aggiungi(sh, riga);
    if (d.avvisa !== false) annunciaContenuto({ id: id, tipo: tipo, titolo: riga[3], testo: riga[4], quando: riga[6], novizi: !!riga[11] }, CHI && CHI.cod);
    else if (riga[6] && ['audio', 'video', 'scritto'].includes(tipo)) segnaFatto(id + '|u|' + riga[6], Math.max(0, Math.floor((new Date(riga[6] + ':00Z') - new Date(oraRoma() + ':00Z')) / 60000)));   // niente avviso nemmeno all'uscita
  }
  return leggiContenuti(true);
}
function togliContenuto(d) {
  if (!puoScrivere(d.codice)) return { ok: false, errore: 'Solo Roberto può togliere i contenuti.' };
  const sh = foglioContenuti(), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[0]) === String(d.id));
  if (i > 0 && ['meditazione', 'incontro'].includes(String(v[i][1]))) avvisaCambio(v[i], null, d.avvisa !== false);
  if (i > 0) { togliRighe(sh, i + 1); togliRisposte(r => String(r[0]) === String(d.id)); }
  return leggiContenuti(true);
}

/* ======================= Meditazioni cambiate o tolte (dalla versione 3.16) =======================
   I dati di una meditazione stanno solo qui: le app li rileggono. Chi aveva detto «Ci sarò» riceve un avviso sul telefono e, siccome può non
   arrivare, trova in Oggi una riga che resta finché non la chiude. Una riga per persona e meditazione: vale l'ultimo cambio. */
const F_CAMBI = 'Avvisi alle persone';
const INTEST_CAMBI = ['ID', 'Codice persona', 'ID contenuto', 'Testo', 'Data', 'Scritto il', 'Da riconfermare'];
/** prima e dopo sono righe di Contenuti; dopo = null se la meditazione è stata tolta. */
function avvisaCambio(prima, dopo, manda) {
  const id = String(prima[0]), ora = oraRoma(), q0 = isoCella(prima[6]).slice(0, 16), meet = String(prima[1]) === 'incontro', min = meet ? 90 : 20, durata = Number(prima[8]) || min;
  if (!q0) return;
  const chi = {};   // persona → la prossima volta per cui aveva risposto
  righeDi(F_RISP).filter(r => String(r[0]) === id).forEach(r => { const g = isoCella(r[1]).slice(0, 16), c = String(r[2]); if (g && spostaOra(g, durata) >= ora && (!chi[c] || g < chi[c])) chi[c] = g; });
  const inSospeso = {};   // chi non ha ancora riconfermato dopo un cambio di prima
  righeDi(F_CAMBI).filter(r => String(r[2]) === id && r[6] && spostaOra(isoCella(r[4]).slice(0, 16), durata) >= ora).forEach(r => { const c = String(r[1]); if (!chi[c]) { chi[c] = isoCella(r[4]).slice(0, 16); inSospeso[c] = 1; } });
  const vale = g => !!dopo && prossimoInizio(isoCella(dopo[6]).slice(0, 16), String(dopo[7] || ''), spostaOra(g, -1)) === g;
  if (dopo) togliRisposte(r => String(r[0]) === id && isoCella(r[1]) && spostaOra(isoCella(r[1]).slice(0, 16), durata) >= ora && !vale(isoCella(r[1]).slice(0, 16)));   // la risposta valeva per un'altra ora
  const nome = (meet ? 'L\'incontro ' : '') + '«' + (String((dopo || prima)[3] || '').trim() || (meet ? 'Su Meet' : 'Meditazione')) + '»', nuova = dopo ? prossimoInizio(isoCella(dopo[6]).slice(0, 16), String(dopo[7] || ''), ora) : '';
  const cose = [], b0 = leggiBrano(prima[13]), b1 = dopo && leggiBrano(dopo[13]), musica = leggiLab().musica;
  if (dopo) {
    if ((Number(dopo[8]) || min) !== durata) cose.push('ora dura ' + (Number(dopo[8]) || min) + ' minuti');
    if (musica && (b0 && b0.id) !== (b1 && b1.id)) cose.push(!b1 ? 'non c\'è più il brano' : b0 ? 'il brano è cambiato' : 'c\'è un brano da ascoltare insieme');
    if (String(dopo[3]) !== String(prima[3])) cose.push('il titolo è cambiato');
    if (meet) { if (String(dopo[4]) !== String(prima[4])) cose.push('la descrizione è cambiata'); if (String(dopo[5]) !== String(prima[5])) cose.push('il link è cambiato'); }
    else if (String(dopo[4]) !== String(prima[4]) || String(dopo[5]) !== String(prima[5])) cose.push('la guida è cambiata');
  }
  const gruppi = {}, sh = foglioCon(F_CAMBI, INTEST_CAMBI);
  Object.keys(chi).filter(c => c !== (CHI && CHI.cod)).forEach(c => {
    const g = chi[c], spostata = !dopo || !vale(g) || !!inSospeso[c];
    const testo = !dopo ? nome + ' di ' + quandoDetto(g) + ' non si fa più.' : spostata ? nome + (nuova ? (meet ? ' è stato spostato: ora è ' : ' è stata spostata: ora è ') + quandoDetto(nuova) : ' di ' + quandoDetto(g) + ' non si fa più') + (nuova && cose.length ? ', e ' + cose.join(', ') : '') + '.'
      : cose.length ? nome + ' di ' + quandoDetto(g) + ': ' + cose.join(', ') + '.' : '';
    if (!testo) return;
    const v = valori(sh), k = v.findIndex((r, j) => j > 0 && String(r[1]) === c && String(r[2]) === id), dariconf = !!dopo && !!nuova && spostata;
    const riga = ['A-' + Utilities.getUuid().slice(0, 8), c, id, testoFermo(testo), nuova || g, new Date(), dariconf ? 'sì' : ''];
    if (k > 0) scrivi(sh.getRange(k + 1, 1, 1, riga.length), [riga]); else aggiungi(sh, riga);
    (gruppi[testo] = gruppi[testo] || { a: [], g: spostata }).a.push(c);
  });
  if (manda) Object.keys(gruppi).forEach(t => mettiInCoda({ cosa: '*', a: gruppi[t].a, t: meet ? (!dopo ? 'Meet annullato' : gruppi[t].g ? 'Meet spostato' : 'Meet cambiato') : !dopo ? 'Meditazione annullata' : gruppi[t].g ? 'Meditazione spostata' : 'Meditazione cambiata', b: t, u: 'oggi', ttl: 172800 }));
}
/* Il ritiro in corso cambia date, posto o ritrovo (dalla versione 3.18): lo sa chi ha confermato la presenza, con un avviso sul telefono e una riga
   in Oggi che resta finché non la chiude. Una riga sola per persona: se cambia ancora prima che la legga, dice tutto quello che è cambiato.
   Nella colonna "ID contenuto": ritiro|ID del ritiro|cose cambiate. */
function dateERitrovo() {
  const t = k => String(voceRaduno(k) || '').trim();
  return { date: quandoEDove({ 'Dal': voceRaduno('Dal'), 'Al': voceRaduno('Al') }), posto: t('Posto'), ritrovo: t('Ritrovo') };
}
/** prima = dateERitrovo() letto prima di salvare. Dice quante persone sono avvisate e chi, senza account, va avvisato a voce; null se non è cambiato niente. */
function avvisaRitiroCambiato(prima) {
  const ora = dateERitrovo(), cose = ['date', 'posto', 'ritrovo'].filter(k => ora[k] && ora[k] !== prima[k]), al = dataIso(voceRaduno('Al')) || dataIso(voceRaduno('Dal'));
  if (!cose.length || (al && al < oggiIso())) return null;
  const io = CHI && CHI.cod, id = 'ritiro|' + idRitiro() + '|', conAccount = righeDi(F_ACCOUNT).filter(r => !inAttesa(r)).map(r => String(r[1]));
  const iscr = righeDi(F_ISCR).filter(r => r[1] && !(io && String(r[11]) === io)), a = [];
  iscr.forEach(r => { const c = String(r[11] || ''); if (c && conAccount.indexOf(c) >= 0 && a.indexOf(c) < 0) a.push(c); });
  const nome = '«' + (String(voceRaduno('Titolo') || '').trim() || 'Il ritiro') + '»', FRASE = { date: 'nuove date, ', posto: 'il posto è ', ritrovo: 'il ritrovo è ' };
  const testo = L => nome + ': ' + L.map(k => FRASE[k] + ora[k].replace(/[.\s]+$/, '')).join('; ') + '.';
  if (a.length) {
    const sh = foglioCon(F_CAMBI, INTEST_CAMBI), v = valori(sh), nuove = [];
    a.forEach(c => {
      const k = v.findIndex((r, j) => j > 0 && String(r[1]) === c && String(r[2]).indexOf(id) === 0), gia = k > 0 ? String(v[k][2]).split('|')[2].split(',') : [];
      const tutte = ['date', 'posto', 'ritrovo'].filter(x => ora[x] && (cose.indexOf(x) >= 0 || gia.indexOf(x) >= 0));
      const riga = ['A-' + Utilities.getUuid().slice(0, 8), c, id + tutte.join(','), testoFermo(testo(tutte)), al, new Date(), ''];
      if (k > 0) scrivi(sh.getRange(k + 1, 1, 1, riga.length), [riga]); else nuove.push(riga);
    });
    aggiungiTutte(sh, nuove);
    mettiInCoda({ cosa: '*', a: a, t: cose[0] === 'date' ? 'Cambiano le date del ritiro' : cose[0] === 'posto' ? 'Cambia il posto del ritiro' : 'Cambia il ritrovo del ritiro', b: testo(cose), u: 'oggi', ttl: 259200 });
  }
  return { avvisati: a.length, senza: iscr.filter(r => a.indexOf(String(r[11] || '')) < 0).map(r => String(r[2])).slice(0, 30) };
}
function cambiDi(cod) {
  const rit = cod ? 'ritiro|' + idRitiro() + '|' : '';   // di un ritiro finito non serve più
  return cod ? righeDi(F_CAMBI).filter(r => String(r[1]) === cod && (!/^ritiro\|/.test(String(r[2])) || String(r[2]).indexOf(rit) === 0)).map(r => ({ ritiro: /^ritiro\|/.test(String(r[2])), id: String(r[0]), cont: String(r[2]), testo: testoCella(r[3]), riconferma: !!r[6] })) : [];
}
function togliCambi(scegli) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_CAMBI);
  if (!sh) return;
  const v = valori(sh);
  for (let k = v.length - 1; k > 0; k--) if (scegli(v[k])) togliRighe(sh, k + 1);
}
/** { id }: la persona ha letto l'avviso. Ognuno chiude solo i suoi. */
function cambioLetto(d) {
  const cod = CHI && CHI.cod;
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  togliCambi(r => String(r[0]) === String(d.id || '') && String(r[1]) === cod);
  return { ok: true, cambi: cambiDi(cod) };
}

/* ======================= Il Lab (dalla versione 3.16) =======================
   Funzioni sperimentali. Tutti vedono quali ci sono e quali sono accese; le accende e le spegne chi guida o organizza, per tutti insieme.
   Spenta la musica, una meditazione con un brano resta e si fa senza: il brano torna se si riaccende. */
const VOCE_LAB = 'Lab', FUNZIONI_LAB = ['musica'];
function leggiLab() {
  const accese = String(voceRaduno(VOCE_LAB) || '').split(',').map(x => x.trim()), r = {};
  FUNZIONI_LAB.forEach(f => r[f] = accese.indexOf(f) >= 0);
  return r;
}
/** { funzione, attiva } */
function salvaLab(d) {
  if (!passwordOrgGiusta(d.parola)) return { ok: false, errore: 'Il Lab lo cambiano solo Roberto e chi organizza.' };
  if (FUNZIONI_LAB.indexOf(d.funzione) < 0) return { ok: false, errore: 'Funzione sconosciuta.' };
  const r = leggiLab(); r[d.funzione] = d.attiva === true;
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), VOCE_LAB, FUNZIONI_LAB.filter(f => r[f]).join(', '));
  return { ok: true, lab: leggiLab() };
}

/* ======================= Le funzioni dell'app (dalla versione 3.24) =======================
   Chi gestisce il foglio e lo sciamano, e solo loro, accendono e spengono le parti dell'app per tutti. La base c'è sempre: account, ruoli, Oggi, Lavagna, calendario, ritiro, iscrizioni, profilo.
   Spenta: non si legge, non si scrive e non manda avvisi; i dati restano nel foglio e tornano quando si riaccende.
   Voce "Funzioni dell'app" del foglio Raduno: le accese separate da virgola; vuota = la scelta iniziale; "nessuna" = solo la base.
   Una funzione nuova va aggiunta qui e nella pagina (FUNZ). */
const VOCE_FZ = 'Funzioni dell\'app';
const FZ_TUTTE = ['passaggi', 'cambusa', 'contributi', 'delega', 'messaggi', 'gruppi', 'notifiche', 'meet', 'materiali', 'passati', 'meditazioni', 'adesso', 'diario', 'cammino', 'novizi', 'cantiere'];
const FZ_INIZIO = ['passaggi', 'cambusa', 'contributi', 'delega', 'notifiche'];
const FZ_TIPO = { messaggio: 'messaggi', gruppo: 'gruppi', incontro: 'meet', audio: 'materiali', video: 'materiali', scritto: 'materiali', tema: 'passati', ricordo: 'passati', brano: 'passati', meditazione: 'meditazioni' };
const FZ_AZIONE = { passaggio: 'passaggi', togliPassaggio: 'passaggi', sali: 'passaggi', proponi: 'cambusa', porto: 'cambusa', dispensa: 'cambusa', menu: 'cambusa', contributo: 'contributi', contributoStato: 'contributi',
  telefono: 'notifiche', provaNotifica: 'notifiche', brano: 'meditazioni', cantiereManda: 'cantiere', cantiereVotazione: 'cantiere', cantiereVota: 'cantiere', cantiereDecidi: 'cantiere' };
const FZ_AVVISO = { passaggi: 'passaggi', piatti: 'cambusa', contributi: 'contributi', cantiere: 'cantiere' };   // la pagina che un avviso apre
function leggiFunzioni() {
  const x = String(voceRaduno(VOCE_FZ) || '').trim(), accese = x ? x.split(',').map(k => k.trim()) : FZ_INIZIO, r = {};
  FZ_TUTTE.forEach(k => r[k] = accese.indexOf(k) >= 0);
  return r;
}
function accesa(k) { return leggiFunzioni()[k]; }
/** La richiesta riguarda una parte spenta? Quello che toglie (un contenuto, una delega, un telefono) resta possibile. */
function azioneSpenta(d) {
  let k = FZ_AZIONE[d.a];
  if (d.a === 'contenuto') k = FZ_TIPO[d.tipo];
  if (d.a === 'delega' && d.attiva === true) k = 'delega';
  if (d.a === 'novizio' && d.come === 'novizio') k = 'novizi';
  if (d.a === 'rispondi') { const r = righeDi(F_CONT).find(x => String(x[0]) === String(d.id || '')); k = r && FZ_TIPO[String(r[1])]; }
  return !!k && !accesa(k);
}
/** { accese: { chiave: true | false } }: cambia solo le funzioni indicate. */
function salvaFunzioni(d) {
  if (!puoDelegare(d.parola)) return { ok: false, errore: 'Le funzioni dell\'app le cambiano solo Roberto e chi gestisce il foglio.' };
  const n = d.accese && typeof d.accese === 'object' ? d.accese : {}, k = Object.keys(n), r = leggiFunzioni();
  if (!k.length || k.some(x => FZ_TUTTE.indexOf(x) < 0 || typeof n[x] !== 'boolean')) return { ok: false, errore: 'Funzione sconosciuta.' };
  k.forEach(x => r[x] = n[x]);
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), VOCE_FZ, FZ_TUTTE.filter(x => r[x]).join(', ') || 'nessuna');
  MEMO_RUOLI = {};
  return { ok: true, fz: leggiFunzioni() };
}

/* ---------- i brani delle meditazioni ----------
   Non è una trasmissione dal vivo: ogni telefono scarica il brano prima e lo fa partire all'ora fissata.
   I brani stanno in un file a parte nel Drive di chi gestisce il foglio, «Il Tamtam – brani»: una scheda per brano, divisa in pezzi.
   Un foglio e non un mp3 perché così basta il permesso sui fogli, che c'è già; l'accesso a tutto Drive non serve.
   Prima riga = i dati del brano; poi righe di 40.000 caratteri (il massimo di una cella è 50.000), 50 per ogni pezzo da 1.500.000 byte.
   Ogni cella comincia con "f:", così il foglio non la scambia mai per una formula. */
const PEZZO_BRANO = 1500000, CELLA_BRANO = 40000, RIGHE_PEZZO = 50, MAX_BRANO = 30000000;
const TIPI_BRANO = ['audio/mpeg', 'audio/ogg', 'audio/aac', 'audio/mp4'];
function leggiBrano(x) {
  try { const b = JSON.parse(String(x || '')); return b && /^B-[0-9a-f]{8}$/.test(b.id) ? b : null; } catch (e) { return null; }
}
function libroBrani(crea) {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty('BRANI_ID');
  if (id) try { return SpreadsheetApp.openById(id); } catch (e) { }   // tolto a mano: se ne fa uno nuovo
  if (!crea) return null;
  const l = SpreadsheetApp.create('Il Tamtam – brani (lo usa l\'app, non modificarlo)');
  p.setProperty('BRANI_ID', l.getId());
  return l;
}
const schedaBrano = id => { const l = /^B-[0-9a-f]{8}$/.test(String(id || '')) && libroBrani(false); return l ? l.getSheets().find(s => s.getName() === id) || null : null; };
function metaBrano(id) { const sh = schedaBrano(id); try { return sh ? JSON.parse(String(sh.getRange(1, 1).getValue()).slice(2)) : null; } catch (e) { return null; } }
/** Roberto carica un brano a pezzi: { passo: 'inizio', nome, tipo, byte, secondi, impronta } → { id, pezzi }, poi { passo: 'pezzo', id, n, dati }, poi { passo: 'fine', id }. */
function caricaBrano(d) {
  if (!puoScrivere(d.parola)) return { ok: false, errore: 'I brani li carica Roberto.' };
  if (!leggiLab().musica) return { ok: false, errore: 'La musica nelle meditazioni è spenta: si accende dal Lab.' };
  if (d.passo === 'inizio') {
    const b = Number(d.byte) || 0;
    if (TIPI_BRANO.indexOf(d.tipo) < 0) return { ok: false, errore: 'Serve un file mp3, ogg, aac o m4a.' };
    if (b < 1000 || b > MAX_BRANO) return { ok: false, errore: b > MAX_BRANO ? 'Il brano è troppo pesante: al massimo 30 MB.' : 'Il file è vuoto.' };
    if (!/^[0-9a-f]{64}$/.test(String(d.impronta || ''))) return { ok: false, errore: 'Il file non si legge bene: riprova.' };
    pulisciBrani();
    const m = { id: 'B-' + Utilities.getUuid().slice(0, 8), n: String(d.nome || 'Brano').replace(/[\r\n]+/g, ' ').trim().slice(0, 120), t: d.tipo, b: b, p: Math.ceil(b / PEZZO_BRANO), s: Math.max(0, Math.round(Number(d.secondi) || 0)), h: d.impronta, dal: Date.now(), pronto: false };
    const sh = libroBrani(true).insertSheet(m.id), servono = 1 + m.p * RIGHE_PEZZO, ci = sh.getMaxRows();
    if (ci < servono) sh.insertRowsAfter(ci, servono - ci);
    scrivi(sh.getRange(1, 1), [['f:' + JSON.stringify(m)]]);
    return { ok: true, id: m.id, pezzi: m.p };
  }
  const m = metaBrano(d.id), sh = schedaBrano(d.id);
  if (!m) return { ok: false, errore: 'Il caricamento è scaduto: ricomincia.' };
  if (m.pronto) return { ok: false, errore: 'Questo brano è già completo.' };
  if (d.passo === 'pezzo') {
    const n = Number(d.n), dati = String(d.dati || ''), byte = n === m.p - 1 ? m.b - n * PEZZO_BRANO : PEZZO_BRANO, celle = [];
    if (!(n >= 0 && n < m.p) || n % 1 || !/^[A-Za-z0-9+\/]+={0,2}$/.test(dati) || dati.length !== Math.ceil(byte / 3) * 4) return { ok: false, errore: 'Un pezzo del brano è arrivato rovinato: riprova.' };
    for (let k = 0; k < dati.length; k += CELLA_BRANO) celle.push(['f:' + dati.slice(k, k + CELLA_BRANO)]);
    scrivi(sh.getRange(2 + n * RIGHE_PEZZO, 1, celle.length, 1), celle);
    return { ok: true };
  }
  if (d.passo === 'fine') {
    for (let n = 0; n < m.p; n++) if (!String(sh.getRange(2 + n * RIGHE_PEZZO, 1).getValue())) return { ok: false, manca: n, errore: 'Manca un pezzo del brano: riprova.' };
    m.pronto = true; scrivi(sh.getRange(1, 1), [['f:' + JSON.stringify(m)]]);
    return { ok: true, id: m.id };
  }
  return { ok: false, errore: 'Richiesta sconosciuta' };
}
/** Un pezzo del brano di una meditazione. Lo riceve solo chi quella meditazione la vede. */
function pezzoBrano(id, brano, n) {
  const r = righeDi(F_CONT).find(x => String(x[0]) === String(id || '') && String(x[1]) === 'meditazione'), b = r && leggiBrano(r[13]);
  if (!leggiLab().musica || !b || b.id !== String(brano || '') || CHI.novizio && !/^s/i.test(String(r[11] || ''))) return { ok: false, errore: 'Questo brano non c\'è più.' };
  const sh = schedaBrano(b.id); n = Number(n);
  if (!sh || !(n >= 0 && n < b.p) || n % 1) return { ok: false, errore: 'Questo brano non c\'è più.' };
  const byte = n === b.p - 1 ? b.b - n * PEZZO_BRANO : PEZZO_BRANO;
  return { ok: true, dati: sh.getRange(2 + n * RIGHE_PEZZO, 1, Math.ceil(Math.ceil(byte / 3) * 4 / CELLA_BRANO), 1).getValues().map(x => String(x[0]).slice(2)).join('') };
}
/** Via i brani che non servono più: caricamenti lasciati a metà, meditazioni tolte, meditazioni finite da due giorni. */
function pulisciBrani() {
  const l = libroBrani(false);
  if (!l) return;
  const sh = SpreadsheetApp.getActive().getSheetByName(F_CONT), v = sh ? valori(sh) : [], usati = {}, prima = oraRoma(-2880);
  v.forEach((r, k) => { const b = k > 0 && leggiBrano(r[13]); if (!b) return;
    if (!String(r[7] || '') && isoCella(r[6]).slice(0, 16) < prima) scrivi(sh.getRange(k + 1, 14), [['']]); else usati[b.id] = 1; });
  l.getSheets().forEach(s => { const id = s.getName(); if (!/^B-/.test(id) || usati[id]) return;
    const m = metaBrano(id); if (!m || Date.now() - m.dal > 864e5) l.deleteSheet(s); });
}

/* ======================= L'immagine di un ritiro (dalla versione 3.9) =======================
   Senza una scelta l'app mostra il paesaggio della stagione. Roberto (o chi organizza, per il ritiro in corso) può scegliere
   un altro paesaggio o una foto sua, che vedono tutti. La foto arriva già rimpicciolita dal telefono e senza luogo dello scatto;
   sta nel foglio "Foto dei ritiri", divisa in più celle perché una cella di Excel, se il foglio si scarica, tiene al massimo 32.767 caratteri.
   Ogni pezzo comincia con "f:", così il foglio non lo scambia mai per una formula. */
const F_FOTO = 'Foto dei ritiri';
const INTEST_FOTO = ['ID ritiro', 'Immagine', 'Versione', 'Cambiata il', 'Foto 1', 'Foto 2', 'Foto 3', 'Foto 4', 'Foto 5'];
const PAESAGGI = ['primavera', 'estate', 'autunno', 'inverno'], PEZZO_FOTO = 30000, PEZZI_FOTO = 5;
/** { ID ritiro: { s: paesaggio o "foto", v: versione } }, senza le foto: ogni telefono le chiede solo quando cambiano. */
function immaginiRitiri() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_FOTO), r = {};
  if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(x => { if (x[0] && x[1]) r[String(x[0])] = { s: String(x[1]), v: String(x[2]) }; });
  return r;
}
function fotoRitiro(id) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_FOTO);
  const r = sh && valori(sh).slice(1).find(x => String(x[0]) === String(id || '') && String(x[1]) === 'foto');
  return r ? { ok: true, v: String(r[2]), foto: r.slice(4, 4 + PEZZI_FOTO).map(x => String(x).replace(/^f:/, '')).join('') } : { ok: false, errore: 'Questo ritiro non ha una foto.' };
}
/** { ritiro, scelta: '' (la stagione della data) | paesaggio | 'foto', foto: JPEG in base64 } */
function salvaImmagine(d) {
  const id = String(d.ritiro || '').trim(), scelta = String(d.scelta || ''), foto = String(d.foto || '');
  if (!soloSciamano(d.codice)) return { ok: false, errore: "L'immagine del ritiro la sceglie solo lo sciamano." };
  const rs = SpreadsheetApp.getActive().getSheetByName(F_RITIRI);
  if (id !== idRitiro() && !(rs && valori(rs).slice(1).some(r => String(r[0]) === id))) return { ok: false, errore: 'Ritiro non trovato.' };
  if (scelta && scelta !== 'foto' && !PAESAGGI.includes(scelta)) return { ok: false, errore: 'Immagine sconosciuta.' };
  if (scelta === 'foto' && !/^\/9j\/[A-Za-z0-9+\/]+={0,2}$/.test(foto)) return { ok: false, errore: 'La foto non è valida: sceglila di nuovo.' };
  if (scelta === 'foto' && foto.length > PEZZO_FOTO * PEZZI_FOTO) return { ok: false, errore: 'La foto è troppo pesante: scegline un\'altra.' };
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_FOTO);
  if (!sh) { sh = ss.insertSheet(F_FOTO); scrivi(sh.getRange(1, 1, 1, INTEST_FOTO.length), [INTEST_FOTO]).setFontWeight('bold'); sh.setFrozenRows(1); }
  const i = valori(sh).findIndex((r, k) => k > 0 && String(r[0]) === id), pezzi = [];
  for (let k = 0; k < PEZZI_FOTO; k++) { const x = scelta === 'foto' ? foto.slice(k * PEZZO_FOTO, (k + 1) * PEZZO_FOTO) : ''; pezzi.push(x ? 'f:' + x : ''); }
  const riga = [id, scelta, 'v' + Utilities.getUuid().slice(0, 8), new Date()].concat(pezzi);
  if (!scelta) { if (i > 0) togliRighe(sh, i + 1); }   // si torna alla stagione: la foto di prima non resta nel foglio
  else if (i > 0) scrivi(sh.getRange(i + 1, 1, 1, riga.length), [riga]);
  else aggiungi(sh, riga);
  return { ok: true, immagini: immaginiRitiri() };
}

/* ======================= Il cantiere dell'app (dalla versione 3.10) =======================
   Le persone mandano idee e problemi. Roberto (o il proprietario del foglio) li legge col nome e decide: approva, non approva, oppure
   apre una votazione di 1, 2 o 3 giorni e decide dopo. A chi ha scritto arriva sempre la risposta.
   Gli altri vedono solo ciò che va ai voti, senza sapere di chi è l'idea. Nel foglio "Voti del cantiere" non c'è il nome di chi vota:
   c'è un'impronta diversa per ogni votazione, che serve a contare un voto a testa. Decisa la cosa restano solo i totali. */
const F_CANT = 'Cantiere', F_CVOTI = 'Voti del cantiere';
const INTEST_CANT = ['ID', 'Codice persona', 'Nome', 'Tipo', 'Testo', 'Scritto il', 'Stato', 'Domanda ai voti', 'Fine del voto', 'Sì', 'No', 'Risposta', 'Risposto il', 'App e telefono'];
const INTEST_CVOTI = ['ID', 'Impronta di chi vota', 'Voto'];
const GIORNI_VOTO = [1, 2, 3];
function foglioCon(nome, intest) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(nome);
  if (!sh) { sh = ss.insertSheet(nome); scrivi(sh.getRange(1, 1, 1, intest.length), [intest]).setFontWeight('bold'); sh.setFrozenRows(1); }
  else if (letti(sh)[0].length < intest.length) scrivi(sh.getRange(1, 1, 1, intest.length), [intest]).setFontWeight('bold');   // una colonna in più rispetto a prima
  return sh;
}
/** Un testo scritto da una persona non deve mai diventare una formula del foglio. */
const testoFermo = t => /^[=+\-@']/.test(t) ? ' ' + t : t;
const righeDi = nome => { const sh = SpreadsheetApp.getActive().getSheetByName(nome); return sh ? valori(sh).slice(1).filter(r => r[0]) : []; };
const improntaVoto = (id, cod) => impronta('voto|' + id + '|' + cod);
/** Quello che può vedere chi chiede. Stati: nuovo, voto, si (approvata), no (non approvata). */
function cantiere(p) {
  const cod = personaDaChiave(p), guida = puoScrivere(p), gestisce = !guida && proprietario(p), ora = oraRoma(), righe = righeDi(F_CANT), voti = {};
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  if (righe.length) righeDi(F_CVOTI).forEach(v => (voti[String(v[0])] = voti[String(v[0])] || []).push(v));
  const voci = righe.map(r => {
    const id = String(r[0]), stato = String(r[6]), mio = String(r[1]) === cod, fine = isoCella(r[8]).slice(0, 16), suoi = voti[id] || [];
    const segnalato = gestisce && !mio && String(r[3]) === 'problema';   // chi gestisce il foglio legge i problemi, ma decide Roberto
    if (!guida && !mio && !segnalato && (!fine || CHI && CHI.novizio)) return null;   // un novizio vede solo quello che ha scritto
    const x = { id: id, tipo: String(r[3]), stato: stato, fine: fine, aperta: stato === 'voto' && fine > ora };
    if (fine) {
      x.domanda = testoCella(r[7]);
      const si = stato === 'voto' ? suoi.filter(v => v[2] === 'si').length : Number(r[9]) || 0, no = stato === 'voto' ? suoi.length - si : Number(r[10]) || 0;
      x.votanti = si + no;
      if (!x.aperta || guida) { x.si = si; x.no = no; }   // finché si vota, gli altri non vedono come va: ognuno sceglie da sé
      const io = suoi.find(v => String(v[1]) === improntaVoto(id, cod)); x.voto = io ? String(io[2]) : '';
    }
    if (guida || mio || segnalato) { x.testo = testoCella(r[4]); x.scritto = isoCella(r[5]).slice(0, 16); x.risposta = testoCella(r[11]); x.mio = mio; }
    if (guida || segnalato) { x.nome = testoCella(r[2]); x.telefono = testoCella(r[13]); }
    return x;
  }).filter(Boolean).reverse();
  return { ok: true, guida: guida, voci: voci };
}
/** I numeri per Oggi e per il Quadro: votazioni a cui manca il voto di chi chiede, cose da leggere o da decidere, risposte ricevute (il telefono sa quali sono già state lette). */
function cantiereInBreve(p) {
  const c = cantiere(p);
  return !c.ok ? null : { voti: c.voci.filter(x => x.aperta && !x.voto).length, nuovi: c.guida ? c.voci.filter(x => x.stato === 'nuovo' || x.stato === 'voto' && !x.aperta).length : 0,
    risposte: c.voci.filter(x => x.mio && x.risposta && (x.stato === 'si' || x.stato === 'no')).slice(0, 20).map(x => x.id),
    problemi: c.guida ? [] : c.voci.filter(x => !x.mio && x.nome && x.stato === 'nuovo').slice(0, 20).map(x => x.id) };
}
/** { tipo: idea | problema, testo, dispositivo } */
function cantiereManda(d) {
  const cod = personaDaChiave(d.parola), testo = String(d.testo || '').trim().slice(0, 2000), tipo = d.tipo === 'problema' ? 'problema' : 'idea';
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  if (CHI && CHI.novizio && tipo !== 'problema') return { ok: false, errore: 'Le idee per l\'app le propongono gli studenti. Se qualcosa non funziona, invece, segnalalo.' };
  if (testo.length < 5) return { ok: false, errore: 'Scrivi qualche parola in più.' };
  const c = CacheService.getScriptCache(), k = 'cantiere|' + cod, n = Number(c.get(k)) || 0;
  if (n >= 5) return { ok: false, errore: 'Hai già mandato cinque messaggi: riprova tra qualche ora.' };
  const r = righeDi(F_ACCOUNT).find(x => String(x[1]) === cod) || [], nome = String(r[2] || '').replace(/\s+/g, ' ').trim();
  aggiungi(foglioCon(F_CANT, INTEST_CANT), ['F-' + Utilities.getUuid().slice(0, 8), cod, testoFermo(nome), tipo, testoFermo(testo), new Date(), 'nuovo', '', '', '', '', '', '',
    tipo === 'problema' ? testoFermo('app ' + (Number(d.app) || '?') + ', foglio ' + VERSIONE + ' · ' + String(d.dispositivo || '').slice(0, 200)) : '']);
  c.put(k, String(n + 1), 21600);
  // le idee a chi guida; un problema anche a chi gestisce l'app, che può doverlo risolvere
  const a = codiciSciamani().concat(tipo === 'problema' ? codiciProprietario() : []);
  if (a.length) mettiInCoda({ cosa: '*', a: a, non: cod, t: tipo === 'idea' ? "Un'idea nel cantiere dell'app" : 'Un problema segnalato nel cantiere', b: nome + ': ' + testo, u: 'cantiere', ttl: 86400 });
  return cantiere(d.parola);
}
function rigaCantiere(id) {
  const sh = foglioCon(F_CANT, INTEST_CANT), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[0]) === String(id || ''));
  return i > 0 ? { sh: sh, n: i + 1, r: v[i] } : null;
}
/** Roberto apre una votazione: { id, domanda, giorni: 1, 2 o 3 }. L'avviso parte subito, a tutti i telefoni con le notifiche attive. */
function cantiereVotazione(d) {
  if (!puoScrivere(d.parola)) return { ok: false, errore: 'Le votazioni le apre Roberto.' };
  const x = rigaCantiere(d.id), domanda = String(d.domanda || '').trim().slice(0, 500), giorni = Number(d.giorni) || 1;
  if (!x) return { ok: false, errore: 'Non lo trovo più.' };
  if (String(x.r[6]) !== 'nuovo') return { ok: false, errore: String(x.r[6]) === 'voto' ? 'È già stata messa ai voti.' : 'È già stata decisa.' };
  if (domanda.length < 5) return { ok: false, errore: 'Scrivi che cosa si vota.' };
  if (!GIORNI_VOTO.includes(giorni)) return { ok: false, errore: 'La votazione può durare 1, 2 o 3 giorni.' };
  const fine = oraRoma(giorni * 1440);
  scrivi(x.sh.getRange(x.n, 7, 1, 3), [['voto', testoFermo(domanda), fine]]);
  mettiInCoda({ cosa: '*', non: CHI && CHI.cod, t: "Il cantiere dell'app: si vota", b: 'Fino a ' + quandoDetto(fine) + '. ' + domanda, u: 'cantiere', ttl: giorni * 86400, fino: fine });
  return cantiere(d.parola);
}
/** { id, si: true | false }: un voto a testa, si può cambiare finché la votazione è aperta. */
function cantiereVota(d) {
  const cod = personaDaChiave(d.parola), x = rigaCantiere(d.id);
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  if (!x || String(x.r[6]) !== 'voto' || isoCella(x.r[8]).slice(0, 16) <= oraRoma()) return { ok: false, errore: 'Questa votazione è finita.' };
  const id = String(x.r[0]), h = improntaVoto(id, cod), sh = foglioCon(F_CVOTI, INTEST_CVOTI), i = valori(sh).findIndex((r, k) => k > 0 && String(r[0]) === id && String(r[1]) === h);
  if (i > 0) scrivi(sh.getRange(i + 1, 3), [[d.si === true ? 'si' : 'no']]); else aggiungi(sh, [id, h, d.si === true ? 'si' : 'no']);
  return cantiere(d.parola);
}
/** Roberto decide e risponde: { id, si, risposta }. Vale anche a votazione aperta: in quel caso la chiude. */
function cantiereDecidi(d) {
  if (!puoScrivere(d.parola)) return { ok: false, errore: 'Decide Roberto.' };
  const x = rigaCantiere(d.id), risposta = String(d.risposta || '').trim().slice(0, 2000), si = d.si === true;
  if (!x) return { ok: false, errore: 'Non lo trovo più.' };
  if (!['nuovo', 'voto'].includes(String(x.r[6]))) return { ok: false, errore: 'È già stata decisa.' };
  if (risposta.length < 2 && String(x.r[1]) !== personaDaChiave(d.parola)) return { ok: false, errore: 'Scrivi una risposta per chi l\'ha mandata.' };
  const id = String(x.r[0]), cod = String(x.r[1]), voti = righeDi(F_CVOTI).filter(v => String(v[0]) === id), n = voti.filter(v => v[2] === 'si').length;
  scrivi(x.sh.getRange(x.n, 7), [[si ? 'si' : 'no']]);
  scrivi(x.sh.getRange(x.n, 10, 1, 4), [[isoCella(x.r[8]) ? n : '', isoCella(x.r[8]) ? voti.length - n : '', testoFermo(risposta), new Date()]]);
  togliVoti(v => String(v[0]) === id);
  // la risposta arriva sul telefono; se l'avviso non parte, resta scritta in Oggi finché la persona non la legge
  if (cod && cod !== (CHI && CHI.cod)) mettiInCoda({ cosa: '*', a: [cod], t: "Roberto ti ha risposto nel cantiere", b: risposta, u: 'cantiere', ttl: 259200 });
  return cantiere(d.parola);
}
function togliVoti(scegli) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_CVOTI);
  if (!sh) return;
  const v = valori(sh);
  for (let k = v.length - 1; k > 0; k--) if (scegli(v[k])) togliRighe(sh, k + 1);
}
/** Chi cancella l'account: via quello che aspettava ancora risposta e i suoi voti; di ciò che è già ai voti o deciso resta il testo, senza la persona. */
function togliDalCantiere(cod) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_CANT);
  if (!sh) return;
  const v = valori(sh), miei = {};
  v.slice(1).forEach(r => { miei[improntaVoto(String(r[0]), cod)] = 1; });
  togliVoti(r => miei[String(r[1])]);
  for (let k = v.length - 1; k > 0; k--) if (String(v[k][1]) === cod) { if (String(v[k][6]) === 'nuovo') togliRighe(sh, k + 1); else scrivi(sh.getRange(k + 1, 2, 1, 2), [['', '']]); }
}
/** Dal giro ogni 10 minuti: una votazione finita va decisa. */
function avvisaVotiFiniti() {
  const ora = oraRoma(), sci = codiciSciamani();
  if (sci.length) righeDi(F_CANT).filter(r => String(r[6]) === 'voto').forEach(r => { const fine = isoCella(r[8]).slice(0, 16);
    if (fine <= ora && fine > oraRoma(-2880) && segnaFatto(String(r[0]) + '|v')) mettiInCoda({ cosa: '*', a: sci, t: 'La votazione è finita', b: 'Guarda com\'è andata e decidi: ' + testoCella(r[7]), u: 'cantiere', ttl: 86400 }); });
}

/* ======================= Risposte al Tamtam (dalla versione 3.5) =======================
   Una riga per risposta: "Ci sarò" a una meditazione (Data = quella volta precisa, anche se si ripete) o "Ti ho sentito"
   a un messaggio (Data vuota: di questi si vede solo il numero). Alle meditazioni lo sciamano vede sempre i nomi; gli studenti
   vedono i nomi, il numero o niente, come ha scelto lui. Chi ha risposto quando i nomi non si vedevano resta senza nome
   per gli altri anche se la scelta cambia dopo (colonna "Nome visibile"). */
const VOCE_CHI_CE = "Chi c'è alle meditazioni", CHI_CE = ['nomi', 'numero', 'niente'];
const chiCe = () => { const x = String(voceRaduno(VOCE_CHI_CE) || '').trim().toLowerCase(); return CHI_CE.includes(x) ? x : 'numero'; };
/** { scelta: nomi | numero | niente }: la decide lo sciamano dal suo profilo. */
function scegliChiCe(d) {
  if (!CHI || !CHI.sciamano) return { ok: false, errore: 'Questa scelta la fa Roberto.' };
  if (!CHI_CE.includes(d.scelta)) return { ok: false, errore: 'Scelta sconosciuta.' };
  scriviVoce(SpreadsheetApp.getActive().getSheetByName(F_RADUNO), VOCE_CHI_CE, d.scelta);
  return leggiContenuti(true);
}
const F_RISP = 'Risposte';
const INTEST_RISP = ['ID contenuto', 'Data', 'Codice persona', 'Scritto il', 'Nome visibile'];
const isoCella = x => x instanceof Date ? Utilities.formatDate(x, 'Europe/Rome', 'yyyy-MM-dd HH:mm').replace(' ', 'T') : String(x == null ? '' : x);
const spostaOra = (q, min) => new Date(new Date(q + ':00Z').getTime() + min * 60000).toISOString().slice(0, 16);
function foglioRisposte() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_RISP);
  if (!sh) { sh = ss.insertSheet(F_RISP); scrivi(sh.getRange(1, 1, 1, INTEST_RISP.length), [INTEST_RISP]).setFontWeight('bold'); sh.setFrozenRows(1); sh.getRange('A:C').setNumberFormat('@'); }
  return sh;
}
function togliRisposte(scegli) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_RISP);
  if (!sh) return;
  const v = valori(sh);
  for (let k = v.length - 1; k > 0; k--) if (scegli(v[k])) togliRighe(sh, k + 1);
}
/** { id, data, si, nomi }: data = giorno e ora della meditazione a cui si risponde; nomi = la persona ha letto che il suo nome
 *  si vedrà. Rispondere due volte non conta doppio. */
const DURATA = { meditazione: 20, incontro: 90 };   // minuti, quando non sono scritti
function rispondi(d) {
  const cod = CHI && CHI.cod, id = String(d.id || '');
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  const sc = SpreadsheetApp.getActive().getSheetByName(F_CONT), r = sc && id ? valori(sc).find((x, k) => k > 0 && String(x[0]) === id) : null;
  if (!r || !['messaggio', 'meditazione', 'incontro'].includes(String(r[1]))) return { ok: false, errore: 'Non lo trovo più: Roberto potrebbe averlo tolto.' };
  if (CHI.novizio && !(String(r[1]) === 'meditazione' && /^s/i.test(String(r[11] || '')))) return { ok: false, errore: SOLO_STUDENTI };
  let data = '';
  if (String(r[1]) !== 'messaggio') {
    data = String(d.data || '').slice(0, 16);
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(data) || prossimoInizio(isoCella(r[6]), String(r[7] || ''), spostaOra(data, -1)) !== data)
      return { ok: false, errore: 'Il giorno o l\'ora sono cambiati: chiudi e riapri l\'app.' };
    if (spostaOra(data, Number(r[8]) || DURATA[r[1]]) < oraRoma()) return { ok: false, errore: String(r[1]) === 'incontro' ? 'Questo incontro è già finito.' : 'Questa meditazione è già finita.' };
  }
  const sh = foglioRisposte(), i = valori(sh).findIndex((x, k) => k > 0 && String(x[0]) === id && isoCella(x[1]) === data && String(x[2]) === cod);
  if (d.si === true && i < 0) aggiungi(sh, [id, data, cod, new Date(), data && d.nomi === true && chiCe() === 'nomi' ? 'sì' : 'no']);
  if (d.si !== true && i > 0) togliRighe(sh, i + 1);
  if (data && d.si === true) togliCambi(r => String(r[1]) === cod && String(r[2]) === id);   // ha riconfermato
  return leggiContenuti(puoScrivere(d.parola));
}
/** A ogni messaggio, meditazione e Meet: risp = quante risposte per data, mie = le date a cui ha risposto chi chiede,
 *  chi = i nomi, solo per meditazioni e Meet: tutti allo sciamano, agli altri secondo la scelta di Roberto. */
function aggiungiRisposte(lista, adesso) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_RISP), righe = sh ? valori(sh).slice(1).filter(r => r[0]) : [];
  if (!righe.length) return;
  const io = (CHI && CHI.cod) || '', nomi = {}, per = {}, sci = !!(CHI && CHI.sciamano), vede = chiCe(), giro = !CHI;   // giro = i promemoria automatici
  if (sci || vede === 'nomi') valori(SpreadsheetApp.getActive().getSheetByName(F_PERSONE)).slice(1).forEach(r => nomi[String(r[0])] = String(r[1] || ''));
  righe.forEach(r => (per[String(r[0])] = per[String(r[0])] || []).push(r));
  lista.forEach(x => {
    const med = x.tipo === 'meditazione' || x.tipo === 'incontro';
    if ((!med && x.tipo !== 'messaggio') || !per[x.id]) return;
    x.risp = {}; x.mie = []; if (med && (sci || vede === 'nomi')) x.chi = {};
    per[x.id].forEach(r => { const g = isoCella(r[1]);
      if (med && spostaOra(g, 1440) < adesso) return;   // le volte passate non servono più alla pagina
      if (!med || sci || giro || vede !== 'niente') x.risp[g] = (x.risp[g] || 0) + 1;
      if (io && String(r[2]) === io) x.mie.push(g);
      if (x.chi && (sci || String(r[4]) === 'sì')) (x.chi[g] = x.chi[g] || []).push(nomi[String(r[2])] || 'Senza nome'); });
    if (x.chi) Object.keys(x.chi).forEach(g => x.chi[g].sort((a, b) => a.localeCompare(b, 'it')));
  });
}

/* ======================= Contributi =======================
   Chi partecipa sceglie se contribuire online (link di pagamento di Roberto, voce "Link contributo online")
   o al ritiro. Chi organizza segna quando l'ha ricevuto. Il pagamento online non arriva da solo nel foglio:
   chi versa preme "Ho versato" e chi organizza controlla. */
const F_CONTR = 'Contributi';
const INTEST_CONTR = ['ID ritiro', 'Codice iscrizione', 'Nome', 'Come', 'Stato', 'Aggiornato il'];
function foglioContributi() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_CONTR);
  if (!sh) { sh = ss.insertSheet(F_CONTR); scrivi(sh.getRange(1, 1, 1, INTEST_CONTR.length), [INTEST_CONTR]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function rigaContributo(codIscr) {
  const sh = foglioContributi(), v = valori(sh), id = idRitiro();
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === id && String(r[1]) === String(codIscr));
  return { sh, v, i, id };
}
/** Chi ha confermato la presenza negli ultimi 14 giorni, tranne chi chiede. Il telefono sa quali ha già visto. */
function confermeRecenti() {
  const da = Date.now() - 14 * 864e5;
  return valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).slice(1)
    .filter(r => r[1] && r[0] instanceof Date && r[0].getTime() > da && !(CHI.cod && String(r[11]) === CHI.cod))
    .sort((a, b) => b[0] - a[0]).slice(0, 60).map(r => ({ c: String(r[1]), nome: String(r[2]) }));
}
/** Quanti, tra gli iscritti di adesso, hanno versato online e aspettano che chi organizza controlli. */
function contributiDaControllare() {
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(F_CONTR);
  if (!sh) return 0;
  const id = idRitiro(), iscritti = valori(ss.getSheetByName(F_ISCR)).slice(1).map(r => String(r[1]));
  return valori(sh).filter((r, k) => k > 0 && String(r[0]) === id && /da controllare/.test(String(r[4])) && iscritti.indexOf(String(r[1])) >= 0).length;
}
function mioContributo(codIscr) {
  if (!codIscr) return { ok: false };
  const r = righeDi(F_ISCR).find(q => String(q[1]) === String(codIscr));
  if (r && !sua(r)) return { ok: false };
  const x = rigaContributo(codIscr);
  return { ok: true, contributo: x.i > 0 ? { come: String(x.v[x.i][3]), stato: String(x.v[x.i][4]) } : null };
}
function scegliContributo(d) {
  const iscr = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).find((r, k) => k > 0 && String(r[1]) === String(d.codice || ''));
  if (!iscr || !sua(iscr)) return { ok: false, errore: 'Prima conferma la tua presenza al ritiro.' };
  const come = ({ online: 'online', acconto: 'acconto online', ritiro: 'al ritiro' })[d.come];
  if (!come) return { ok: false, errore: 'Scegli come contribuire.' };
  const x = rigaContributo(d.codice);
  if (x.i > 0 && /ricevuto/.test(String(x.v[x.i][4]))) return { ok: true, contributo: { come: String(x.v[x.i][3]), stato: String(x.v[x.i][4]) } };
  const stato = come === 'al ritiro' ? 'da ricevere al ritiro' : come === 'acconto online'
    ? (d.versato ? 'acconto versato, da controllare' : 'acconto online, non ancora versato')
    : (d.versato ? 'versato online, da controllare' : 'online, non ancora versato');
  const riga = [x.id, String(d.codice), String(iscr[2]), come, stato, new Date()];
  if (/da controllare/.test(stato) && !(x.i > 0 && String(x.v[x.i][4]) === stato))
    mettiInCoda({ cosa: '*', a: chiApprovaPiatti(), non: CHI && CHI.cod, t: 'Un contributo da controllare', b: String(iscr[2]) + ' ha versato ' + (come === 'online' ? 'il contributo' : 'l\'acconto') + ' online.', u: 'contributi', ttl: 172800 });
  if (x.i > 0) scrivi(x.sh.getRange(x.i + 1, 1, 1, riga.length), [riga]); else aggiungi(x.sh, riga);
  return { ok: true, contributo: { come, stato } };
}
function statoContributo(d) {
  if (!passwordOrgGiusta(d.codiceOrg)) return { ok: false, errore: 'Password organizzatore sbagliata.' };
  const x = rigaContributo(d.codiceIscr);
  const c0 = x.i > 0 ? String(x.v[x.i][3]) : '';
  if (d.visto !== undefined && String(d.visto) !== (x.i > 0 ? String(x.v[x.i][4]) : ''))
    return { ok: false, cambiato: true, errore: 'Intanto il contributo è cambiato: guarda com\'è adesso e poi segnalo.' };
  const stato = d.ricevuto ? (c0 === 'acconto online' && d.soloAcconto ? 'acconto ricevuto, resto al ritiro' : 'ricevuto')
    : (c0 === 'online' ? 'versato online, da controllare' : c0 === 'acconto online' ? 'acconto versato, da controllare' : 'da ricevere al ritiro');
  if (x.i > 0) scrivi(x.sh.getRange(x.i + 1, 5, 1, 2), [[stato, new Date()]]);
  else {
    const iscr = valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).find((r, k) => k > 0 && String(r[1]) === String(d.codiceIscr || ''));
    if (!iscr) return { ok: false, errore: 'Iscrizione non trovata.' };
    aggiungi(x.sh, [x.id, String(d.codiceIscr), String(iscr[2]), 'al ritiro', stato, new Date()]);
  }
  return { ok: true };
}


/* ======================= Account personali (dalla versione 2.0) =======================
   Ognuno entra con la sua email e la sua password. Nel foglio "Account" c'è solo l'IMPRONTA della
   password (SHA-256 ripetuto, con un sale diverso per ogni persona): la password in chiaro non è
   scritta da nessuna parte. Il telefono tiene solo una chiave d'accesso (foglio "Accessi", anche lì solo l'impronta).
   Ruoli: studente (nessuna parola nella colonna), novizio, sciamano, organizzatore. Chi ha l'email della voce "Email di chi organizza"
   del foglio Raduno è il proprietario: sempre organizzatore, e dice chi è lo sciamano. Lo sciamano (Roberto) e il
   proprietario possono delegare l'organizzazione a uno studente; il delegato non può nominare nessuno. */
const F_ACCOUNT = 'Account';
const INTEST_ACCOUNT = ['Email', 'Codice persona', 'Nome', 'Impronta della password', 'Ruoli', 'Creato il', 'Ultimo accesso', 'Informativa e 18 anni', 'Delega', 'Stato', 'Vorrebbe partecipare'];
const RUOLI = ['sciamano', 'organizzatore', 'novizio'];
function foglioAccount() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_ACCOUNT);
  if (!sh) { sh = ss.insertSheet(F_ACCOUNT); scrivi(sh.getRange(1, 1, 1, INTEST_ACCOUNT.length), [INTEST_ACCOUNT]).setFontWeight('bold'); sh.setFrozenRows(1); }
  else if (letti(sh)[0].length < INTEST_ACCOUNT.length) scrivi(sh.getRange(1, 1, 1, INTEST_ACCOUNT.length), [INTEST_ACCOUNT]).setFontWeight('bold');
  return sh;
}
/** Impronta di una password: "sha:sale:esadecimale", SHA-256 ripetuto 200 volte su sale|password. */
function pwSalvata(pw, sale) {
  sale = sale || Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  let h = sale + '|' + String(pw);
  for (let i = 0; i < 200; i++) h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h, Utilities.Charset.UTF_8)
    .map(b => (b < 0 ? b + 256 : b).toString(16).padStart(2, '0')).join('');
  return 'sha:' + sale + ':' + h;
}
function pwGiusta(salvata, pw) {
  salvata = String(salvata || '').trim(); pw = String(pw || '');
  if (!salvata || !pw) return false;
  if (!/^sha:/.test(salvata)) return false;   // in chiaro non vale niente
  const sale = salvata.split(':')[1];
  return pwSalvata(pw, sale) === salvata;
}
function rigaAccount(email) {
  const sh = foglioAccount(), e = normContatto(email), v = valori(sh);
  const i = e ? v.findIndex((r, k) => k > 0 && normContatto(r[0]) === e) : -1;
  return { sh, v, i };
}
function emailOrganizzatore() { return normContatto(String(voceRaduno('Email di chi organizza') || '')); }
/** Account e ruoli di una chiave personale. Si leggono dal foglio a ogni richiesta (una volta sola per richiesta):
 *  così una delega tolta smette di valere subito, senza aspettare che scada una copia. */
let MEMO_RUOLI = {};
function accountDi(chiave) {
  const cod = personaDaChiave(chiave);
  if (!cod) return { ruoli: [], proprietario: false };
  if (MEMO_RUOLI[cod]) return MEMO_RUOLI[cod];
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ACCOUNT), eo = emailOrganizzatore();
  const r = sh ? valori(sh).find((x, k) => k > 0 && String(x[1]) === cod) : null;
  const ru = r ? String(r[4] || '').split(',').map(t => t.trim()).filter(t => RUOLI.indexOf(t) >= 0) : [];
  const pr = !!(r && eo && normContatto(r[0]) === eo);
  if (!pr && ru.indexOf('organizzatore') >= 0 && !accesa('delega')) ru.splice(ru.indexOf('organizzatore'), 1);   // delega spenta: torna studente finché non si riaccende
  if (pr && ru.indexOf('organizzatore') < 0) ru.push('organizzatore');
  return MEMO_RUOLI[cod] = { ruoli: ru.length > 1 ? ru.filter(t => t !== 'novizio') : ru, proprietario: pr };   // chi guida o organizza non è novizio
}
function ruoliDi(chiave) { return accountDi(chiave).ruoli.slice(); }
function nuovaChiave(cod, nome, email) {
  const chiave = 'k-' + Utilities.getUuid().replace(/-/g, '').toLowerCase(), ora = new Date();
  aggiungi(foglioAccessi(), [impronta('chiave|' + chiave), cod, nome, email, ora, ora]);
  return chiave;
}
function togliChiave(chiave) {
  const h = impronta('chiave|' + String(chiave).trim()), sh = SpreadsheetApp.getActive().getSheetByName(F_ACCESSI);
  if (sh) { const v = valori(sh); for (let i = v.length - 1; i > 0; i--) if (String(v[i][0]) === h) togliRighe(sh, i + 1); }
  CacheService.getScriptCache().remove('ch|' + h);
}
function rispostaAccesso(chiave, cod, nome) {
  return { ok: true, chiave: chiave, nome: nome, ruoli: ruoliDi(chiave) };
}
const PW_ERR = p => String(p || '').length < 8 ? 'La password deve avere almeno 8 caratteri.' : '';
/** Entrare con email e password. Dopo 8 tentativi sbagliati l'account aspetta 15 minuti. */
function accedi(d) {
  const email = emailPulita(d.email);
  if (!email || !d.password) return { ok: false, errore: 'Scrivi email e password.' };
  const c = CacheService.getScriptCache(), k = 'tent|' + normContatto(email), n = Number(c.get(k) || 0);
  if (n >= 8) return { ok: false, errore: 'Troppi tentativi: riprova tra un quarto d\'ora, o usa «Password dimenticata?».' };
  const x = rigaAccount(email);
  if (x.i < 1 || !pwGiusta(x.v[x.i][3], d.password)) {
    c.put(k, String(n + 1), 900);
    return { ok: false, errore: x.i < 1 ? 'Non trovo un account con questa email: crealo con «Crea il tuo account».' : 'La password non è giusta.' };
  }
  c.remove(k);
  if (inAttesa(x.v[x.i])) {
    if (normContatto(email) !== emailOrganizzatore()) return attesaDi(x.v[x.i]);
    x.v[x.i] = fraIPresenti(x.sh, x.i, '');   // il proprietario del foglio non aspetta nessuno
  }
  const r = x.v[x.i], cod = String(r[1]), nome = String(r[2] || '');
  scrivi(x.sh.getRange(x.i + 1, 7), [[new Date()]]);
  if (d.vecchia && personaDaChiave(d.vecchia) === cod) togliChiave(d.vecchia);   // rientro dallo stesso telefono: la chiave vecchia non serve più
  return rispostaAccesso(nuovaChiave(cod, nome, email), cod, nome);
}
/** Nuovo account o password dimenticata: col codice arrivato per email si sceglie la password. */
function impostaPassword(d) {
  const email = emailPulita(d.email), cod6 = String(d.codiceEmail || '').replace(/\D/g, '');
  const e1 = PW_ERR(d.password);
  if (e1) return { ok: false, errore: e1 };
  const c = CacheService.getScriptCache(), k = 'acc|' + normContatto(email), s = email ? c.get(k) : null;
  if (!s) return { ok: false, errore: 'Il codice è scaduto: chiedine uno nuovo.' };
  const x0 = JSON.parse(s);
  if (impronta('acc|' + cod6) !== x0.h) {
    x0.n++;
    if (x0.n >= 5) { c.remove(k); return { ok: false, errore: 'Troppi tentativi: chiedi un codice nuovo.' }; }
    c.put(k, JSON.stringify(x0), 900);
    return { ok: false, errore: "Il codice non è giusto: controlla l'ultima email ricevuta." };
  }
  const x = rigaAccount(email), ora = new Date();
  let cod, nome;
  if (x.i > 0) {   // password dimenticata: la cambia e toglie gli accessi vecchi
    cod = String(x.v[x.i][1]); nome = String(x.v[x.i][2] || '');
    scrivi(x.sh.getRange(x.i + 1, 4), [[pwSalvata(d.password)]]);
    if (inAttesa(x.v[x.i]) && normContatto(email) !== emailOrganizzatore()) { c.remove(k); return attesaDi(x.v[x.i]); }   // password nuova, ma si aspetta ancora Roberto
    if (inAttesa(x.v[x.i])) cod = String(fraIPresenti(x.sh, x.i, '')[1]);
    scrivi(x.sh.getRange(x.i + 1, 7), [[ora]]);
    togliAccessi(cod);
  } else {         // account nuovo: la persona c'è già nell'archivio (ritiri passati) oppure si aggiunge
    if (d.informativa !== true) return { ok: false, errore: "Per creare l'account spunta la casella sull'informativa e sui 18 anni." };
    nome = String(d.nome || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    const p = personaDaEmail(email);
    if (!nome && !p) return { ok: false, errore: 'Scrivi il tuo nome.' };
    if (normContatto(email) !== emailOrganizzatore()) {   // chiunque altro aspetta che Roberto confermi: per ora niente chiave e niente profilo
      nome = nome || p.nome;
      const riga = [email, 'att-' + Utilities.getUuid().replace(/-/g, '').slice(0, 12), nome, pwSalvata(d.password), '', ora, '', 'sì, ' + oggiIso(), '', IN_ATTESA + oggiIso()];
      aggiungi(x.sh, riga);
      c.remove(k);
      avvisaRichiesta(nome);
      return attesaDi(riga);
    }
    cod = p ? p.cod : registraPersona(nome, '', '', false, '', '', '', '', email);
    if (p && !nome) nome = p.nome;
    aggiungi(x.sh, [email, cod, nome, pwSalvata(d.password), '', ora, ora, 'sì, ' + oggiIso()]);
  }
  c.remove(k);
  return rispostaAccesso(nuovaChiave(cod, nome, email), cod, nome);
}
/* ---------- iscrizioni approvate da Roberto (dalla versione 3.6) ----------
   Colonna "Stato" del foglio Account: vuota per chi aveva l'account da prima, "in attesa dal …" per chi si è appena
   registrato, "confermato il … da …" dopo il sì. In attesa non si ha nessuna chiave: dall'app non si legge niente.
   Conferma chi può anche delegare: Roberto e il proprietario del foglio, non un organizzatore delegato. */
const IN_ATTESA = 'in attesa dal ', GIORNI_ATTESA = 30;
const inAttesa = r => String(r[9] || '').indexOf(IN_ATTESA.trim()) === 0;
function attesaDi(r) { return { ok: false, attesa: true, nome: String(r[2] || ''), errore: 'Roberto non ha ancora confermato il tuo accesso: ti arriva un\'email appena lo fa.' }; }
/** La riga del foglio Account passa da "in attesa" a confermata: solo ora la persona entra nell'archivio Persone. */
function fraIPresenti(sh, i, da, novizio) {
  const r = valori(sh)[i].slice(0, INTEST_ACCOUNT.length), p = personaDaEmail(r[0]);
  r[1] = p ? p.cod : registraPersona(String(r[2]), '', '', false, '', '', '', '', String(r[0]));
  r[6] = new Date();   // i 24 mesi senza accessi si contano da qui
  if (novizio) r[4] = 'novizio';
  r[9] = 'confermato il ' + oggiIso() + (da ? ' da ' + da : '');
  scrivi(sh.getRange(i + 1, 1, 1, r.length), [r]);
  return r;
}
function richiesteInAttesa() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ACCOUNT);
  return sh ? valori(sh).slice(1).filter(r => r[0] && inAttesa(r)).map(r => { const p = personaDaEmail(r[0]);
    return { id: String(r[1]), nome: String(r[2] || ''), email: String(r[0]), dal: r[5] instanceof Date ? Utilities.formatDate(r[5], 'Europe/Rome', 'yyyy-MM-dd') : '', noto: !!p }; }) : [];
}
/** Una richiesta nuova: un'email e un avviso sul telefono a Roberto; se Roberto non ha ancora l'account, a chi gestisce il foglio. */
function avvisaRichiesta(nome) {   // la richiesta resta comunque in cima al Quadro e all'Organizzazione
  const sc = codiciSciamani(), a = sc.length ? sc : codiciProprietario();
  if (a.length) mettiInCoda({ cosa: '*', a: a, t: nome + ' chiede di entrare', b: 'Aspetta la tua conferma nel Tamtam.', u: sc.length ? 'quadro' : 'dashboard', ttl: 172800 });
  const org = chiApprovaPiatti().filter(c => a.indexOf(c) < 0);   // chi ha la delega lo sa, ma conferma Roberto
  if (org.length) mettiInCoda({ cosa: '*', a: org, t: nome + ' chiede di entrare', b: 'La conferma la dà Roberto.', u: 'dashboard', ttl: 172800 });
}
/** { richiesta, si, come }: sì = entra, come "novizio" o come studente, e riceve l'email di conferma; no = la richiesta si cancella, senza avvisi. */
function approvaIscrizione(d) {
  if (!puoDelegare(d.parola)) return { ok: false, errore: 'Gli accessi li conferma Roberto.' };
  const sh = foglioAccount(), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[1]) === String(d.richiesta || '') && inAttesa(r));
  if (i < 1) return { ok: false, errore: 'Questa richiesta non c\'è più.', attese: richiesteInAttesa() };
  const io = personaDaChiave(d.parola), chi = v.find((r, k) => k > 0 && String(r[1]) === io), nome = String(v[i][2] || ''), email = String(v[i][0]);
  const nov = d.come === 'novizio' && accesa('novizi');
  let posta = true;
  if (d.si === true) {
    fraIPresenti(sh, i, chi ? String(chi[2] || chi[0]) : '', nov);
    SpreadsheetApp.flush();
    try {
      MailApp.sendEmail(email, 'Il Tamtam – il tuo accesso è confermato',
        'Ciao ' + nome + ',\n\nRoberto ha confermato il tuo accesso al Tamtam. Ora puoi entrare con la tua email e la password che hai scelto:\n\n    ' + SITO_APP + (nov ? '\n\nPer cominciare puoi provare una meditazione, conoscere Roberto e vedere quando sono i ritiri. Il resto dell\'app si apre più avanti, quando Roberto ti fa passare a studente.' : '') + '\n\nA presto.\n');
    } catch (e) { posta = false; }
  } else if (d.si === false) togliRighe(sh, i + 1);
  else return { ok: false, errore: 'Scegli se far entrare questa persona.' };
  return { ok: true, nome: nome, posta: posta, attese: richiesteInAttesa(), novizi: elencoNovizi() };
}

/* ---------- novizi (dalla versione 3.14) ----------
   Un primo passo per chi vuole provare. Serve comunque il sì di Roberto. Sciamano >> organizzatore >> studente >> novizio.
   Che cosa può leggere e scrivere un novizio è scritto qui: tutto il resto è chiuso, anche quello che si aggiungerà. */
const NOVIZIO_LEGGE = ['info', 'foto', 'brano', 'cantiere', 'cammino', 'contenuti'];
const NOVIZIO_SCRIVE = ['mandaAvvisi', 'telefono', 'togliTelefono', 'provaNotifica', 'cantiereManda', 'rispondi', 'profilo', 'cambiaPassword', 'cancellaSalute', 'cancellaAccount', 'vorrei', 'cambioLetto'];
const SOLO_STUDENTI = 'Questa parte si apre quando Roberto ti fa passare a studente.';
const eNovizio = r => /(^|,)\s*novizio\s*(,|$)/.test(String(r[4] || '')) && !/sciamano|organizzatore/.test(String(r[4] || '')) && normContatto(r[0]) !== emailOrganizzatore();
function codiciNovizi() { return righeDi(F_ACCOUNT).filter(r => !inAttesa(r) && eNovizio(r)).map(r => String(r[1])); }
/** "ID del ritiro|data": vale solo per il ritiro in corso, così a un ritiro nuovo si ricomincia. */
const vorrebbe = r => String(r[10] || '').split('|')[0] === String(voceRaduno('ID ritiro') || '-');
function elencoNovizi() {
  return righeDi(F_ACCOUNT).filter(r => !inAttesa(r) && eNovizio(r)).map(r => ({ id: String(r[1]), nome: String(r[2] || ''), email: String(r[0]),
    dal: (/confermato il (\d{4}-\d{2}-\d{2})/.exec(String(r[9] || '')) || [])[1] || '', vorrebbe: vorrebbe(r) }));
}
/** Le informazioni per un novizio: il ritiro in due righe e nient'altro. Si parte da un oggetto vuoto e si aggiunge, mai il contrario. */
function infoNovizio(i, chiave) {
  const R = i.raduno, io = personaDaChiave(chiave), r = righeDi(F_ACCOUNT).find(x => String(x[1]) === io) || [], pp = chiavePubblicaPush(), im = {};
  if ((i.immagini || {})[i.ritiro]) im[i.ritiro] = i.immagini[i.ritiro];
  return { ok: true, v: i.v, ritiro: i.ritiro, ruoli: ['novizio'], novizio: true, vorrei: vorrebbe(r), presentazione: String((R.tutto || {})['Presentazione di chi guida'] || ''),
    raduno: { tutto: {}, titolo: R.titolo, argomento: R.argomento, quando: R.quando, dal: R.dal, al: R.al, posto: R.posto, ritrovo: '', mappa: '', indirizzo: '', accessibilita: '', note: '', cosaPortare: '',
      dispensaAggiornata: '', pasti: [], quota: '', whatsapp: false, nascoste: [], spente: [] },
    iscritti: 0, totali: {}, conti: {}, menu: [], portare: [], dispensa: [], ingredienti: {}, passaggi: [], immagini: im,
    cantiere: cantiereInBreve(chiave), lab: leggiLab(), fz: leggiFunzioni(), push: { pub: pp, pronte: !!pp } };
}
/** Le meditazioni aperte anche a loro, le date dei ritiri e, della didattica, solo i titoli. Nessun nome di chi c'è. */
function contenutiNovizio(lista) {
  const L = [];
  lista.forEach(x => {
    if (x.tipo === 'meditazione' && x.novizi) { delete x.chi; L.push(x); }
    else if (x.tipo === 'ritiro') L.push({ id: x.id, tipo: x.tipo, titolo: x.titolo, testo: x.testo, quando: x.quando, durata: x.durata });
    else if (['incontro', 'audio', 'video', 'scritto'].includes(x.tipo)) L.push({ id: x.id, tipo: x.tipo, titolo: x.titolo, scritto: x.scritto, chiuso: true });
  });
  return { ok: true, contenuti: L, ritiri: {}, ora: idRitiro(), chiCe: chiCe() === 'niente' ? 'niente' : 'numero' };
}
/** { persona, come: studente | novizio }. Chi è passato a studente riceve un avviso, o un'email se non ha le notifiche. */
function cambiaNovizio(d) {
  if (!puoDelegare(d.parola)) return { ok: false, errore: 'Lo decide Roberto.' };
  const sh = foglioAccount(), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[1]) === String(d.persona || '') && !inAttesa(r)), nov = d.come === 'novizio';
  if (i < 1) return { ok: false, errore: 'Account non trovato.' };
  if (!nov && d.come !== 'studente') return { ok: false, errore: 'Scegli novizio o studente.' };
  if (nov === eNovizio(v[i])) return { ok: true, novizi: elencoNovizi() };
  if (nov && String(v[i][4] || '').trim()) return { ok: false, errore: 'Chi guida o organizza non può essere novizio: prima togli il ruolo.' };
  if (nov && iscrittoOra(String(v[i][1]))) return { ok: false, errore: 'Ha già confermato la presenza al ritiro: resta studente.' };
  if (nov) togliRichieste(r => String(r[11]) === String(v[i][1]));
  scrivi(sh.getRange(i + 1, 5), [[nov ? 'novizio' : '']]); scrivi(sh.getRange(i + 1, 11), [['']]);
  MEMO_RUOLI = {};
  if (!nov) {
    const cod = String(v[i][1]), t = 'Ora hai tutta l\'app: didattica, Tamtam, i ritiri passati. Il tuo diario è rimasto com\'era.';
    mettiInCoda({ cosa: '*', a: [cod], t: 'Roberto ti ha accolto tra gli studenti', b: t, u: 'oggi', ttl: 259200 });   // e in Oggi trova «Sei tra gli studenti»
  }
  return { ok: true, novizi: elencoNovizi() };
}
/** { si }: un novizio vorrebbe venire al ritiro in corso. Roberto riceve un avviso e lo vede nel Quadro. */
function vorreiPartecipare(d) {
  const cod = personaDaChiave(d.parola), sh = foglioAccount(), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[1]) === cod);
  if (i < 1 || !eNovizio(v[i])) return { ok: false, errore: 'Conferma la presenza dalla pagina del ritiro.' };
  const era = vorrebbe(v[i]), si = d.si === true;
  scrivi(sh.getRange(i + 1, 11), [[si ? idRitiro() + '|' + oggiIso() : '']]);
  const c = CacheService.getScriptCache(), k = 'vorrei|' + cod;
  if (si && !era && !c.get(k)) { c.put(k, '1', 21600);
    const a = codiciSciamani(); if (a.length) mettiInCoda({ cosa: '*', a: a, t: String(v[i][2] || 'Un novizio') + ' vorrebbe partecipare', b: 'Al ritiro «' + String(voceRaduno('Titolo') || '') + '». Lo trovi nella Lavagna, tra i novizi.', u: 'quadro', ttl: 86400 }); }
  return { ok: true, vorrei: si };
}
function togliAccessi(cod) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ACCESSI);
  if (!sh) return;
  const v = valori(sh);
  const via = [];
  for (let i = v.length - 1; i > 0; i--) if (String(v[i][1]) === String(cod)) { via.push('ch|' + v[i][0]); togliRighe(sh, i + 1); }
  togliTelefoni(r => String(r[1]) === String(cod));   // e quei telefoni non ricevono più avvisi (chi rientra li riattiva da sé)
  CacheService.getScriptCache().removeAll(via);   // le chiavi tolte smettono subito di valere
}
function cambiaPasswordPersonale(d) {
  const cod = personaDaChiave(d.parola);
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  const e1 = PW_ERR(d.nuova);
  if (e1) return { ok: false, errore: e1 };
  const sh = foglioAccount(), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[1]) === cod);
  if (i < 1 || !pwGiusta(v[i][3], d.vecchia)) return { ok: false, errore: 'La password attuale non è giusta.' };
  scrivi(sh.getRange(i + 1, 4), [[pwSalvata(d.nuova)]]);
  return { ok: true };
}
/** Il profilo: i dati fondamentali della persona, che restano per i prossimi ritiri.
 *  Alla conferma di un ritiro la persona sceglie cosa condividere con chi cucina. */
function salvaProfilo(d) {
  const cod = personaDaChiave(d.parola);
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  const F = SpreadsheetApp.getActive().getSheetByName(F_PERSONE), righe = valori(F), q = righe.find((r, k) => k > 0 && String(r[0]) === cod);
  let unito = false;
  if (d.base && q) {
    const B = d.base, ora = { nome: q[1], contatto: q[2], consenso: /^s/i.test(String(q[6] || '')), alimentazione: q[7], intolleranze: listaDa(q[8]), gravita: q[9], note: q[10], salute: q[12] };
    const s = saluteUnita(Object.assign({}, B, { consenso: B.consensoSalute }), ora, Object.assign({}, d, { consenso: d.consensoSalute }), ['note', 'salute']);
    const era = [d.nome, d.contatto, d.consensoSalute, d.alimentazione, d.intolleranze, d.gravita, d.note, d.salute].map(testoDi).join('\n');
    d = Object.assign({}, d, { nome: scelto(B.nome, ora.nome, d.nome), contatto: uguale(d.contatto, B.contatto) ? (/@/.test(String(ora.contatto)) ? '' : ora.contatto) : d.contatto, consensoSalute: s.consenso,
      alimentazione: s.consenso ? s.alimentazione || 'tutto' : '', intolleranze: s.intolleranze || [], gravita: s.gravita || '', note: s.note || '', salute: s.salute || '' });
    unito = era !== [d.nome, d.contatto, d.consensoSalute, d.alimentazione, d.intolleranze, d.gravita, d.note, d.salute].map(testoDi).join('\n');
  }
  const t = (s, n) => String(s || '').trim().slice(0, n), nome = t(d.nome, 80);
  if (!nome) return { ok: false, errore: 'Serve il nome.' };
  const tel = t(d.contatto, 80);
  if (tel) { const e = erroreContatto(tel, ''); if (e) return { ok: false, errore: e }; }
  const ALIM = ['tutto', 'carne_poco', 'vegetariano', 'vegano'], INT = ['celiachia', 'glutine', 'lattosio', 'frutta_guscio', 'altro'];
  const sh = colonnaIn(SpreadsheetApp.getActive().getSheetByName(F_PERSONE), INTEST_PERSONE.concat(['Salute']));
  const v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[0]) === cod);
  if (i < 1) return { ok: false, errore: "Non ti trovo nell'archivio: chiedi a chi organizza." };
  scrivi(sh.getRange(i + 1, 2, 1, 2), [[nome, tel || String(v[i][2] || '')]]);
  // alimentazione, intolleranze, salute e note restano nel profilo SOLO con il consenso esplicito (con la data)
  const si = !!d.consensoSalute;
  scrivi(sh.getRange(i + 1, 7, 1, 5), [[si ? 'sì, ' + oggiIso() : 'no', si && ALIM.includes(d.alimentazione) ? d.alimentazione : '',
    si ? (d.intolleranze || []).filter(x => INT.includes(x)).join(', ') : '', si ? (d.gravita === 'tracce' ? 'tracce' : (d.gravita === 'lieve' ? 'lieve' : '')) : '', si ? t(d.note, 1000) : '']]);
  scrivi(sh.getRange(i + 1, INTEST_PERSONE.length + 1), [[si ? t(d.salute, 1000) : '']]);
  const a = rigaAccount(String(v[i][11] || ''));
  if (a.i > 0) scrivi(a.sh.getRange(a.i + 1, 3), [[nome]]);
  return { ok: true, unito: unito, persona: { nome: nome, contatto: tel || String(v[i][2] || ''), tieni: si, consensoSalute: si, alimentazione: si ? d.alimentazione || '' : '', intolleranze: si ? d.intolleranze || [] : [], gravita: si ? d.gravita || '' : '', note: si ? d.note || '' : '', salute: si ? d.salute || '' : '' } };
}
/** Chi ha l'account conferma un ritiro: nel suo profilo cambia solo la data dell'ultima iscrizione. */
function segnaIscrizionePersona(cod) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_PERSONE);
  const v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[0]) === cod);
  if (i > 0) scrivi(sh.getRange(i + 1, 5), [[oggiIso()]]);
  return cod;
}
/** Roberto e il proprietario: l'elenco degli account, per scegliere chi delegare. */
function elencoAccount(codice) {
  if (!puoDelegare(codice)) return { ok: false, errore: 'Solo Roberto può vedere e scegliere chi organizza.' };
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ACCOUNT), eo = emailOrganizzatore(), io = personaDaChiave(codice);
  const l = sh ? valori(sh).slice(1).filter(r => r[0] && !inAttesa(r)).map(r => ({ email: String(r[0]), codice: String(r[1]), nome: String(r[2] || ''),
    ruoli: String(r[4] || '').split(',').map(t => t.trim()).filter(t => RUOLI.indexOf(t) >= 0), fisso: !!eo && normContatto(r[0]) === eo, io: !!io && String(r[1]) === io,
    delega: String(r[8] || ''), ultimo: r[6] instanceof Date ? Utilities.formatDate(r[6], 'Europe/Rome', 'dd/MM/yyyy') : '' })) : [];
  return { ok: true, account: l };
}
const AVVISO_DELEGA = 'Prima leggi e conferma: chi organizza vede i dati dei partecipanti, compresa la salute di chi l\'ha condivisa.';
/** Dà o toglie la delega a organizzare: { persona, attiva, confermo }. Vale dalla richiesta successiva. */
function cambiaDelega(d) {
  if (!soloSciamano(d.codice)) return { ok: false, errore: 'La delega la dà e la toglie solo lo sciamano.' };
  return scriviRuolo(d, 'organizzatore');
}
/** Il ruolo di sciamano lo dà e lo toglie solo il proprietario: { persona, attiva, confermo }. */
function cambiaRuoli(d) {
  if (!proprietario(d.codice)) return { ok: false, errore: 'Solo il proprietario del foglio può cambiare i ruoli.' };
  return scriviRuolo(d, 'sciamano');
}
function scriviRuolo(d, ruolo) {
  const attiva = d.attiva === true, sh = foglioAccount(), v = valori(sh);
  const i = v.findIndex((r, k) => k > 0 && String(r[1]) === String(d.persona || ''));
  if (i < 1 || inAttesa(v[i])) return { ok: false, errore: 'Account non trovato.' };
  if (attiva && d.confermo !== true) return { ok: false, errore: AVVISO_DELEGA };
  if (ruolo === 'organizzatore' && emailOrganizzatore() && normContatto(v[i][0]) === emailOrganizzatore()) return { ok: false, errore: "È il proprietario del foglio: resta sempre organizzatore." };
  const ru = String(v[i][4] || '').split(',').map(t => t.trim()).filter(t => RUOLI.indexOf(t) >= 0 && t !== ruolo && !(attiva && t === 'novizio')).concat(attiva ? [ruolo] : []);
  scrivi(sh.getRange(i + 1, 5), [[ru.join(', ')]]);
  if (ruolo === 'organizzatore') {
    const io = personaDaChiave(d.codice), chi = v.find((r, k) => k > 0 && String(r[1]) === io);
    scrivi(sh.getRange(i + 1, 9), [[(attiva ? 'data il ' : 'tolta il ') + Utilities.formatDate(new Date(), 'Europe/Rome', 'dd/MM/yyyy') + (chi ? ' da ' + String(chi[2] || chi[0]) : '')]]);
  }
  MEMO_RUOLI = {};
  return elencoAccount(d.codice);
}


/* ======================= Privacy (dalla versione 2.2) =======================
   - Agli altri partecipanti non arrivano i conti su intolleranze e note (in un gruppo piccolo si capirebbe chi è):
     li vede solo chi organizza. I contatti dei passaggi arrivano solo a chi ha confermato la presenza.
   - Dopo GIORNI_DATI_RITIRO giorni dalla fine del ritiro si cancellano alimentazione, intolleranze e note delle
     iscrizioni e i contatti dei passaggi (anche nell'archivio dei passaggi).
   - Gli account fermi da MESI_ACCOUNT_FERMI mesi si cancellano con i loro dati.
   I due tempi si cambiano nel foglio Raduno (voci qui sotto), senza toccare il codice. */
const GIORNI_DATI_RITIRO = 30, MESI_ACCOUNT_FERMI = 24;
const VOCE_GIORNI = 'Giorni dopo il ritiro per cancellare i dati', VOCE_MESI = 'Mesi senza accessi per cancellare un account';
function numeroVoce(k, base) { const n = parseInt(String(voceRaduno(k) || ''), 10); return n > 0 ? n : base; }
function chiChiede(parola, codiceOrg) {
  const org = passwordOrgGiusta(codiceOrg) || passwordOrgGiusta(parola);
  const cod = personaDaChiave(parola) || '';
  let iscr = org ? true : null;   // si guarda nelle Iscrizioni solo quando serve
  return { org: org, cod: cod, get iscritto() { return iscr === null ? iscr = iscrittoOra(cod) : iscr; }, set iscritto(x) { iscr = x; }, sciamano: ruoliDi(parola).indexOf('sciamano') >= 0, novizio: ruoliDi(parola).indexOf('novizio') >= 0 };
}
function iscrittoOra(cod) {
  if (!cod) return false;
  const is = SpreadsheetApp.getActive().getSheetByName(F_ISCR);   // Iscrizioni = il ritiro in corso (Partecipazioni ha solo chi sceglie il cammino)
  return !!is && valori(is).some((r, k) => k > 0 && String(r[11]) === String(cod));
}
function riservato(i) {
  const togli = c => { if (c) ['senzaGlutine', 'celiaci', 'senzaLattosio', 'fruttaGuscio', 'conNote'].forEach(k => c[k] = 0); };
  togli(i.totali); Object.keys(i.conti || {}).forEach(k => togli(i.conti[k]));
  i.salutePrivata = true;
  if (!CHI.iscritto) i.passaggi = (i.passaggi || []).map(p => Object.assign({}, p, { contatto: '', email: '', mappa: '' }));
}
function dataGiorno(v) { const s = dataIso(v); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; }
function pulisciDatiVecchi() {
  const ss = SpreadsheetApp.getActive(), giorni = numeroVoce(VOCE_GIORNI, GIORNI_DATI_RITIRO), mesi = numeroVoce(VOCE_MESI, MESI_ACCOUNT_FERMI);
  const limite = Utilities.formatDate(new Date(Date.now() - giorni * 864e5), 'Europe/Rome', 'yyyy-MM-dd');
  // il ritiro in corso è finito da più di N giorni: via i dati alimentari e sanitari delle iscrizioni e i contatti dei passaggi
  const al = dataGiorno(voceRaduno('Al')) || dataGiorno(voceRaduno('Dal'));
  if (al && al < limite) {
    const is = ss.getSheetByName(F_ISCR);
    if (is && is.getLastRow() > 1) is.getRange(2, 6, is.getLastRow() - 1, 4).clearContent(); dimentica();   // Alimentazione, Intolleranze, Gravità, Note
    togliRichieste(() => true);
    const pa = ss.getSheetByName(F_PASS);
    if (pa && pa.getLastRow() > 1) anonimizzaPassaggi(pa, () => true);
  }
  // archivio dei passaggi: niente contatti dei ritiri finiti da più di N giorni
  const ar = ss.getSheetByName(F_PASS_ARCH), rs = ss.getSheetByName(F_RITIRI);
  if (ar && rs && ar.getLastRow() > 1) {
    const fine = {}; valori(rs).slice(1).forEach(r => fine[String(r[0])] = dataGiorno(r[4]) || dataGiorno(r[3]));
    anonimizzaPassaggi(ar, r => { const f = fine[String(r[0])]; return f && f < limite; });
  }
  // risposte alle meditazioni passate da più di 30 giorni
  const lim30 = Utilities.formatDate(new Date(Date.now() - 30 * 864e5), 'Europe/Rome', 'yyyy-MM-dd');
  togliRisposte(r => r[1] !== '' && isoCella(r[1]).slice(0, 10) < lim30);
  togliCambi(r => !(new Date(r[5]) > new Date(Date.now() - 30 * 864e5)));   // avvisi mai chiusi
  togliRinunce(r => !(new Date(r[4]) > new Date(Date.now() - 60 * 864e5)));   // rinunce di più di 60 giorni fa
  // richieste di iscrizione rimaste senza risposta
  const sa0 = ss.getSheetByName(F_ACCOUNT);
  if (sa0) { const v = valori(sa0), lim = new Date(Date.now() - GIORNI_ATTESA * 864e5);
    for (let k = v.length - 1; k > 0; k--) if (inAttesa(v[k]) && v[k][5] instanceof Date && v[k][5] < lim) togliRighe(sa0, k + 1); }
  // account fermi da troppo tempo
  const ac = ss.getSheetByName(F_ACCOUNT);
  if (ac) {
    const soglia = new Date(); soglia.setMonth(soglia.getMonth() - mesi);
    const uso = {}, sa = ss.getSheetByName(F_ACCESSI);   // vale anche l'ultimo uso della chiave del telefono
    if (sa) valori(sa).slice(1).forEach(r => { const t = r[5] instanceof Date ? r[5] : r[4]; if (t instanceof Date && (!uso[r[1]] || t > uso[r[1]])) uso[r[1]] = t; });
    valori(ac).slice(1).filter(r => { if (!r[0]) return false;
      const t = [r[6], r[5], uso[String(r[1])]].filter(x => x instanceof Date).sort((a, b) => b - a)[0];
      return t && t < soglia; }).forEach(r => eliminaAccount(String(r[1])));
  }
}
/** Nei passaggi toglie tutto ciò che indica una persona (nome, contatti, note, mappa, passeggeri, chiave):
 *  restano solo offro/cerco, il paese, la tratta, le date e i posti, che servono alle statistiche. */
const PASS_PERSONALI = ['Nome', 'Contatto', 'Note', 'Passeggeri', 'Chiave', 'Mappa', 'Email', 'Persona', 'Codici a bordo'];
function anonimizzaPassaggi(sh, scegli) {
  if (!sh || letti(sh).length < 2) return;
  const v = valori(sh), h = v[0].map(String), cols = PASS_PERSONALI.map(n => h.indexOf(n)).filter(i => i >= 0), iN = h.indexOf('Nome');
  let cambi = false;
  for (let k = 1; k < v.length; k++) {
    if (!scegli(v[k]) || (iN >= 0 && v[k][iN] === '—')) continue;
    cols.forEach(i => v[k][i] = i === iN ? '—' : ''); cambi = true;
  }
  if (cambi) scrivi(sh.getRange(1, 1, v.length, h.length), v);
}
/** Cancella un account e i dati della persona: account, accessi, profilo, iscrizione e contributo del ritiro in corso, partecipazioni. */
const HA_VERSATO = /versato, da controllare|versato online, da controllare|ricevuto/;   // stati di un contributo che è già stato versato
function eliminaAccount(cod) {
  if (!cod) return;
  const ss = SpreadsheetApp.getActive();
  const via = (nome, col, val) => { const sh = ss.getSheetByName(nome); if (!sh) return [];
    const v = valori(sh), tolte = [];
    for (let k = v.length - 1; k > 0; k--) if (String(v[k][col]) === String(val)) { tolte.push(v[k]); togliRighe(sh, k + 1); }
    return tolte; };
  const si = ss.getSheetByName(F_ISCR), vi = si ? valori(si) : [], ii = vi.findIndex((r, k) => k > 0 && String(r[11]) === cod);
  const lasciato = ii > 0 ? togliImpegni(vi, ii, 'non viene più al ritiro') : [];
  togliNomeArchivi(cod);
  const acc = via(F_ACCOUNT, 1, cod); togliAccessi(cod); togliDalCantiere(cod);
  const email = acc.length ? String(acc[0][0]).trim().toLowerCase() : '';
  const iscr = via(F_ISCR, 11, cod);
  // i contributi versati restano (servono per i conti, anche se nessuno li ha ancora controllati); gli altri si cancellano
  let versato = '';
  const sc = ss.getSheetByName(F_CONTR);
  if (sc) { const v = valori(sc), cods = iscr.map(r => String(r[1]));
    for (let k = v.length - 1; k > 0; k--) if (cods.includes(String(v[k][1]))) { if (HA_VERSATO.test(String(v[k][4]))) versato = String(v[k][4]); else togliRighe(sc, k + 1); } }
  // i suoi passaggi: via quelli del ritiro in corso, senza nome e contatti quelli in archivio
  if (email) {
    const pa = ss.getSheetByName(F_PASS);
    if (pa && letti(pa).length > 1) { const v = valori(pa), iE = v[0].map(String).indexOf('Email');
      for (let k = v.length - 1; k > 0; k--) if (String(v[k][15] || '') === cod || (iE >= 0 && String(v[k][iE]).trim().toLowerCase() === email)) togliRighe(pa, k + 1); }
    const ar = ss.getSheetByName(F_PASS_ARCH);
    if (ar && letti(ar).length > 1) { const h = letti(ar)[0].map(String), iE = h.indexOf('Email'), iP = h.indexOf('Persona');
      anonimizzaPassaggi(ar, r => iP >= 0 && String(r[iP]) === cod || iE >= 0 && String(r[iE]).trim().toLowerCase() === email); }
  }
  via(F_PART, 3, cod); via(F_RISP, 2, cod); via(F_CAMBI, 1, cod); via(F_RINUNCE, 2, cod); via(F_RICH, 11, cod); via(F_PERSONE, 0, cod);
  if (iscr.length) aggiornaRitiro();
  MEMO_RUOLI = {};
  nonPronte();
  return { iscritto: iscr.length ? String(iscr[0][2]).trim() : '', lasciato: lasciato, versato: versato };
}
/** Il nome di chi cancella l'account esce anche dai piatti e dalle auto dei ritiri passati, se nessun altro si chiama così. */
function togliNomeArchivi(cod) {
  const P = righeDi(F_PERSONE), io = P.find(r => String(r[0]) === cod), nome = io ? String(io[1]).trim() : '';
  const solo = !!nome && P.filter(r => normNome(r[1]) === normNome(nome)).length === 1, ss = SpreadsheetApp.getActive();
  const ma = ss.getSheetByName(F_MENU_ARCH), pa = ss.getSheetByName(F_PASS_ARCH);
  if (solo && ma) valori(ma).forEach((r, k) => { if (!k) return;
    const chi = String(r[5] || '').split(/\s*(?:,|\+)\s*/).filter(Boolean), altri = chi.filter(x => normNome(x) !== normNome(nome));
    if (altri.length < chi.length) scrivi(ma.getRange(k + 1, 6), [[altri.join(', ')]]); });
  if (pa) { const v = valori(pa), h = v[0].map(String), iP = h.indexOf('Passeggeri'), iC = h.indexOf('Codici a bordo');
    v.forEach((r, k) => { if (!k || !testoCella(r[iP])) return;
      const x = []; x[10] = r[iP]; x[16] = iC >= 0 ? r[iC] : '';
      const l = leggiBordo(x), altri = l.filter(p => p.cod ? p.cod !== cod : !(solo && eLui(p, '', nome)));
      if (altri.length < l.length) { scrivi(pa.getRange(k + 1, iP + 1), [[scriviPasseggeri(altri)]]); if (iC >= 0) scrivi(pa.getRange(k + 1, iC + 1), [[codiciBordo(altri)]]); } }); }
}
function cancellaAccount(d) {
  const cod = personaDaChiave(d.parola);
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  const sh = foglioAccount(), v = valori(sh), i = v.findIndex((r, k) => k > 0 && String(r[1]) === cod);
  if (i < 1 || !pwGiusta(v[i][3], d.password)) return { ok: false, errore: 'La password non è giusta.' };
  const x = eliminaAccount(cod), al = dataGiorno(voceRaduno('Al')) || dataGiorno(voceRaduno('Dal'));
  if (x.iscritto && !(al && oggiIso() > al)) mettiInCoda({ cosa: '*', a: chiApprovaPiatti(), non: cod, t: x.iscritto + ' non viene più', b: 'Ha cancellato il suo account. ' + (x.versato ? 'Contributo: ' + x.versato + '. ' : '') + (x.lasciato.length ? 'Lascia ' + x.lasciato.join(', ') + '.' : 'Non aveva preso impegni.'), u: 'dashboard', ttl: 172800 });
  return { ok: true };
}
/** Toglie dal profilo e dall'iscrizione al ritiro in corso alimentazione, intolleranze, salute e note. */
function cancellaSalute(d) {
  const cod = personaDaChiave(d.parola);
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  const ss = SpreadsheetApp.getActive(), sp = ss.getSheetByName(F_PERSONE), v = valori(sp);
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === cod);
  if (i > 0) { scrivi(sp.getRange(i + 1, 7, 1, 5), [['no', '', '', '', '']]); if (v[0].length > INTEST_PERSONE.length) scrivi(sp.getRange(i + 1, INTEST_PERSONE.length + 1), [['']]); }
  [F_ISCR, F_RICH].forEach(nome => { const is = ss.getSheetByName(nome), w = is ? valori(is) : [];
    for (let k = 1; k < w.length; k++) if (String(w[k][11]) === cod) scrivi(is.getRange(k + 1, 6, 1, 4), [['tutto', '', '', '']]); });
  return { ok: true };
}

/* ======================= Notifiche sul telefono (Web Push) =======================
   Non serve Firebase né nessun altro conto: ogni telefono, quando la persona attiva le notifiche, riceve dal suo browser
   un indirizzo (di Google per Android, di Apple per iPhone) e lo salva qui, nel foglio "Telefoni". L'avviso parte da
   questo codice, firmato con una coppia di chiavi che l'app crea da sola la prima volta che entra lo sciamano.
   La chiave privata resta nelle proprietà dello script: non sta nel foglio e non esce mai verso la pagina.
   Il testo di ogni avviso è cifrato per quel telefono (RFC 8291): Google e Apple lo consegnano senza poterlo leggere. */
const F_TEL = 'Telefoni';
const INTEST_TEL = ['Impronta', 'Codice persona', 'Indirizzo', 'Chiave del telefono', 'Segreto del telefono', 'Cosa riceve', 'Attivato il', 'Ultimo avviso', 'Silenzio'];
const COSE_PUSH = ['roberto', 'promemoria', 'passaggi'];   // da Roberto · meditazioni e Meet · la mia auto
const SITO_APP = 'https://eliofenoglio.github.io/pagine/cerchio/app/';
/** Solo i veri servizi di notifica dei browser: questo codice non deve chiamare indirizzi qualsiasi. */
const SERVIZI_PUSH = /^https:\/\/(fcm\.googleapis\.com|(?:[a-z0-9-]+\.)*push\.apple\.com|(?:[a-z0-9-]+\.)*push\.services\.mozilla\.com|(?:[a-z0-9-]+\.)*notify\.windows\.com)\/[^\s"'<>]+$/;
function foglioTelefoni() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(F_TEL);
  if (!sh) { sh = ss.insertSheet(F_TEL); scrivi(sh.getRange(1, 1, 1, INTEST_TEL.length), [INTEST_TEL]).setFontWeight('bold'); sh.setFrozenRows(1); }
  else if (letti(sh)[0].length < INTEST_TEL.length) scrivi(sh.getRange(1, 1, 1, INTEST_TEL.length), [INTEST_TEL]).setFontWeight('bold');
  return sh;
}
/** Le ore di silenzio si scrivono "dalle 22 alle 8" (così il foglio non le scambia per una data). */
const ORE_SILENZIO = /^dalle (\d{1,2}) alle (\d{1,2})$/;
function silenzioValido(x) { const m = ORE_SILENZIO.exec(String(x || '').trim()); return m && m[1] < 24 && m[2] < 24 && Number(m[1]) !== Number(m[2]) ? m[0] : ''; }
/** Vero se adesso (ora italiana) quel telefono non vuole essere disturbato. */
function inSilenzio(x) {
  const m = ORE_SILENZIO.exec(silenzioValido(x));
  if (!m) return false;
  const h = Number(oraRoma().slice(11, 13)), da = Number(m[1]), a = Number(m[2]);
  return da < a ? h >= da && h < a : h >= da || h < a;
}
const propPush = () => PropertiesService.getScriptProperties();
const chiavePubblicaPush = () => String(propPush().getProperty('PUSH_PUBBLICA') || '');

/** La prima volta che entra lo sciamano (o il proprietario): crea le chiavi e accende il controllo ogni 10 minuti. Le volte dopo controlla soltanto. */
function predisponiNotifiche(d) {
  if (!puoScrivere(d.parola)) return { ok: false, errore: 'Le notifiche le predispone lo sciamano.' };
  let nuove = false;
  if (!chiavePubblicaPush()) {
    const priv = numeroCasuale(), pub = puntoBytes(ecMul(priv, curva().G));
    propPush().setProperties({ PUSH_PRIVATA: b64u(numBytes(priv, 32)), PUSH_PUBBLICA: b64u(pub) });
    nuove = true;
  }
  return { ok: true, pub: chiavePubblicaPush(), nuove: nuove, giro: accendiGiro(), telefoni: quantiTelefoni() };
}
function accendiGiro() {
  try {
    if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'giroNotifiche'))
      ScriptApp.newTrigger('giroNotifiche').timeBased().everyMinutes(10).create();
    return true;
  } catch (e) { return false; }
}
function codiciSciamani() {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_ACCOUNT);
  return sh ? valori(sh).slice(1).filter(r => /(^|,)\s*sciamano\s*(,|$)/.test(String(r[4] || ''))).map(r => String(r[1])) : [];
}
/** Il codice di chi gestisce il foglio (l'account con l'email della voce "Email di chi organizza"), se è già entrato. */
function codiciProprietario() {
  const eo = emailOrganizzatore();
  return eo ? righeDi(F_ACCOUNT).filter(r => !inAttesa(r) && normContatto(r[0]) === eo).map(r => String(r[1])) : [];
}
function quantiTelefoni() {   // persone con almeno un telefono attivo
  const sh = SpreadsheetApp.getActive().getSheetByName(F_TEL);
  return sh ? new Set(valori(sh).slice(1).filter(r => r[0]).map(r => String(r[1]))).size : 0;
}
/** Una persona attiva le notifiche su questo telefono, o cambia che cosa vuole ricevere. */
function salvaTelefono(d) {
  const cod = personaDaChiave(d.parola);
  if (!cod) return { ok: false, errore: 'Entra di nuovo con il tuo account.' };
  if (!chiavePubblicaPush()) return { ok: false, errore: 'Le notifiche non sono ancora pronte: si preparano da sole la prima volta che Roberto entra nell\'app.' };
  const ind = String(d.indirizzo || '').trim(), p = String(d.p256dh || '').trim(), au = String(d.auth || '').trim();
  if (ind.length > 1000 || !SERVIZI_PUSH.test(ind)) return { ok: false, errore: 'Questo browser usa un servizio di notifiche che non conosco.' };
  try { if (daB64u(au).length !== 16) throw 0; puntoDaBytes(daB64u(p)); } catch (e) { return { ok: false, errore: 'Il telefono non ha dato chiavi valide: riprova.' }; }
  const cose = COSE_PUSH.filter(k => (Array.isArray(d.cose) ? d.cose : COSE_PUSH).includes(k)).join(', ');
  const sh = foglioTelefoni(), v = valori(sh), h = impronta('tel|' + ind), i = v.findIndex((r, k) => k > 0 && String(r[0]) === h);
  if (i > 0) {
    scrivi(sh.getRange(i + 1, 1, 1, 7), [[h, cod, ind, p, au, cose, String(v[i][1]) === cod ? v[i][6] : new Date()]]);
    if (d.silenzio !== undefined) scrivi(sh.getRange(i + 1, 9), [[silenzioValido(d.silenzio)]]);   // un'app più vecchia non lo manda: resta com'era
  } else {
    aggiungi(sh, [h, cod, ind, p, au, cose, new Date(), '', silenzioValido(d.silenzio)]);
    const suoi = valori(sh).map((r, k) => [r, k]).filter(([r, k]) => k > 0 && String(r[1]) === cod);
    if (suoi.length > 5) togliRighe(sh, suoi[0][1] + 1);   // al massimo cinque telefoni a persona: via il più vecchio
  }
  return { ok: true };
}
function togliTelefono(d) {
  const cod = personaDaChiave(d.parola), h = impronta('tel|' + String(d.indirizzo || '').trim());
  if (cod) togliTelefoni(r => String(r[1]) === cod && String(r[0]) === h);
  return { ok: true };
}
function togliTelefoni(scegli) {
  const sh = SpreadsheetApp.getActive().getSheetByName(F_TEL);
  if (!sh) return;
  const v = valori(sh);
  for (let k = v.length - 1; k > 0; k--) if (scegli(v[k])) togliRighe(sh, k + 1);
}

/* ---------- la coda: chi scrive mette in coda, la pagina (o il giro ogni 10 minuti) fa partire ---------- */
function leggiPush(k, base) { try { return JSON.parse(propPush().getProperty(k) || '') || base; } catch (e) { return base; } }
/** La coda degli avvisi, divisa in pezzi: una proprietà dello script tiene al massimo 9 KB. */
const avvisiInCoda = () => !!(propPush().getProperty('PUSH_CODA') || propPush().getProperty('PUSH_DOPO'));
function leggiCoda() {
  const p = propPush(); let t = p.getProperty('PUSH_CODA') || '';
  for (let i = 1, x; t && (x = p.getProperty('PUSH_CODA_' + i)); i++) t += x;
  try { return JSON.parse(t) || []; } catch (e) { return []; }
}
function scriviCoda(q) {
  const p = propPush(), pezzi = q.length ? JSON.stringify(q).match(/[\s\S]{1,2500}/g) : [], nome = i => 'PUSH_CODA' + (i ? '_' + i : '');   // 2500 caratteri: sotto i 9 KB anche con accenti ed emoji
  pezzi.forEach((x, i) => p.setProperty(nome(i), x));
  for (let i = pezzi.length; p.getProperty(nome(i)); i++) p.deleteProperty(nome(i));
}
/** m = { cosa, a: [codici persona] oppure niente = tutti, non: codice da escludere, t: titolo, b: testo, u: pagina dell'app, ttl, urgente,
 *  fino: dopo quest'ora non serve più, tDopo: titolo se arriva il giorno dopo (servono a chi è nelle ore di silenzio) } */
function mettiInCoda(m) {
  try {
    if (!chiavePubblicaPush()) return;
    const fz = leggiFunzioni();
    if (!fz.notifiche || FZ_AVVISO[m.u] && !fz[FZ_AVVISO[m.u]]) return;   // parte spenta: nessun avviso
    const q = leggiCoda();
    m.t = String(m.t || '').slice(0, 80); m.b = String(m.b || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    q.push(m);
    scriviCoda(q.slice(-80));
  } catch (e) { }   // un avviso che non parte non deve mai bloccare quello che la persona sta salvando
}
/** Prende la coda (dentro il lucchetto) e la spedisce (fuori: gli altri non aspettano).
 *  Chi è nelle sue ore di silenzio riceve l'avviso quando finiscono: l'avviso aspetta in PUSH_DOPO, una volta per ogni orario
 *  di silenzio (campo "per"). Se nel frattempo è passato (campo "fino") non parte più. */
function spedisciCoda(lock) {
  if (!accesa('notifiche')) { scriviCoda([]); propPush().deleteProperty('PUSH_DOPO'); lock.releaseLock(); return { ok: true, partiti: 0 }; }
  const q = leggiCoda(), dopo = leggiPush('PUSH_DOPO', []), ora = oraRoma();
  if (q.length) scriviCoda([]);
  const pronti = dopo.filter(m => !inSilenzio(m.per)), restano = dopo.filter(m => inSilenzio(m.per));
  const sh = SpreadsheetApp.getActive().getSheetByName(F_TEL);
  const tel = (q.length || pronti.length) && sh ? valori(sh).slice(1).filter(r => r[0]) : [];
  const novizi = tel.length ? codiciNovizi() : [];   // gli avvisi per tutti non vanno ai novizi, salvo quelli segnati anche per loro (nov)
  const vuole = (r, m) => (m.a || m.nov || !novizi.includes(String(r[1]))) && (m.cosa === '*' || String(r[5]).split(', ').includes(m.cosa)) && (!m.a || m.a.includes(String(r[1]))) && ![].concat(m.non || '').map(String).includes(String(r[1]));
  const giri = q.map(m => {
    const suoi = tel.filter(r => vuole(r, m)), zitti = suoi.filter(r => inSilenzio(r[8]));
    [...new Set(zitti.map(r => String(r[8])))].forEach(per => restano.push(Object.assign({}, m, { per: per, giorno: ora.slice(0, 10) })));
    return [m, suoi.filter(r => !zitti.includes(r))];
  }).concat(pronti.filter(m => !m.fino || m.fino > ora).map(m =>
    [m.tDopo && m.giorno !== ora.slice(0, 10) ? Object.assign({}, m, { t: m.tDopo }) : m, tel.filter(r => String(r[8]) === m.per && vuole(r, m))]));
  if (dopo.length || restano.length) {
    while (JSON.stringify(restano).length > 8500) restano.shift();   // una proprietà dello script tiene al massimo 9 KB
    if (restano.length) propPush().setProperty('PUSH_DOPO', JSON.stringify(restano)); else propPush().deleteProperty('PUSH_DOPO');
  }
  if (q.length) SpreadsheetApp.flush();
  lock.releaseLock();
  if (!tel.length) return { ok: true, partiti: 0 };
  let partiti = 0; const morti = {}, vivi = {};
  giri.forEach(([m, telefoni]) => {
    const a = telefoni.filter(r => !morti[r[0]]);
    spedisci(a, m).forEach((c, i) => { if (c >= 200 && c < 300) { partiti++; vivi[a[i][0]] = 1; } else if (c === 404 || c === 410) morti[a[i][0]] = 1; });
  });
  segnaTelefoni(morti, vivi);
  return { ok: true, partiti: partiti };
}
/** I telefoni che non rispondono più (app tolta, permesso revocato) si cancellano da soli. */
function segnaTelefoni(morti, vivi) {
  const l = LockService.getScriptLock();
  try { l.waitLock(20000); } catch (e) { return; }
  dimentica();
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(F_TEL), v = valori(sh), ora = new Date();
    for (let k = v.length - 1; k > 0; k--) { if (morti[v[k][0]]) togliRighe(sh, k + 1); else if (vivi[v[k][0]]) scrivi(sh.getRange(k + 1, 8), [[ora]]); }
    SpreadsheetApp.flush();
  } finally { l.releaseLock(); }
}
/** "Prova": un avviso solo ai telefoni di chi lo chiede, con la risposta del servizio di notifica. Con d.dopo parte dopo un minuto, per dare
 *  il tempo di chiudere l'app: si aspetta fuori dal lucchetto, così gli altri intanto salvano. */
function provaNotifica(d, lock) {
  const cod = personaDaChiave(d.parola), sh = SpreadsheetApp.getActive().getSheetByName(F_TEL);
  const a = cod && sh ? valori(sh).slice(1).filter(r => String(r[1]) === cod) : [];
  if (!a.length) return { ok: false, errore: 'Prima attiva le notifiche su questo telefono.' };
  if (d.dopo) {
    const m = CacheService.getScriptCache(), k = 'prova|' + cod;
    if (m.get(k)) return { ok: false, errore: 'Una prova sta già per partire: aspetta un minuto.' };
    m.put(k, '1', 70);
    lock.releaseLock();
    Utilities.sleep(60000);
  }
  const c = spedisci(a, d.dopo ? { t: 'Gli avvisi arrivano', b: 'È la prova che hai chiesto un minuto fa.', u: 'oggi', ttl: 600 } : { t: 'Le notifiche funzionano', b: 'Il Tamtam ti avviserà così.', u: 'oggi', ttl: 600 });
  const morti = {}; c.forEach((x, i) => { if (x === 404 || x === 410) morti[a[i][0]] = 1; });
  if (Object.keys(morti).length) { if (d.dopo) segnaTelefoni(morti, {}); else togliTelefoni(r => morti[r[0]]); }
  const buoni = c.filter(x => x >= 200 && x < 300).length;
  return buoni ? { ok: true, partiti: buoni } : { ok: false, errore: 'L\'avviso non è partito (risposta ' + c.join(', ') + '). Spegni e riaccendi le notifiche, poi riprova.' };
}

/* ---------- che cosa si annuncia ---------- */
const oraRoma = (piu) => Utilities.formatDate(new Date(Date.now() + (piu || 0) * 60000), 'Europe/Rome', "yyyy-MM-dd'T'HH:mm");
/** Appena Roberto pubblica una cosa nuova. I contenuti programmati si annunciano all'uscita (giroNotifiche). */
function annunciaContenuto(x, cod) {
  const poi = x.quando && x.quando > oraRoma(), M = {
    messaggio: ['Un messaggio di Roberto', x.titolo || x.testo, 'cerchio'],
    meditazione: ['Nuova meditazione a distanza', (x.titolo || 'Meditazione') + ', ' + quandoDetto(x.quando), 'oggi'],
    incontro: ['Nuovo incontro su Meet', (x.titolo || 'Incontro con Roberto') + ', ' + quandoDetto(x.quando), 'oggi'],
    ritiro: ['Un nuovo ritiro in calendario', x.titolo + ', dal ' + quandoDetto(x.quando).replace(/ alle .*/, ''), 'calendario'],
    ricordo: ['La cartolina del ritiro', x.titolo || 'Roberto ha aggiunto un ricordo del ritiro', 'ritiripassati'],
    audio: ['Un nuovo audio da Roberto', x.titolo, 'archivio'], video: ['Un nuovo video da Roberto', x.titolo, 'archivio'], scritto: ['Un nuovo scritto di Roberto', x.titolo, 'archivio'] }[x.tipo];
  if (!M || (['audio', 'video', 'scritto'].includes(x.tipo) && poi)) return;
  if (['audio', 'video', 'scritto'].includes(x.tipo) && x.quando) segnaFatto(x.id + '|u|' + x.quando);
  mettiInCoda({ cosa: 'roberto', t: M[0], b: M[1], u: M[2], non: cod, nov: !!x.novizi || x.tipo === 'ritiro', ttl: 86400 });
}
const GIORNI_SETT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI_ANNO = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
function quandoDetto(q) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/.exec(q);
  return m ? GIORNI_SETT[new Date(Date.UTC(m[1], m[2] - 1, m[3])).getUTCDay()] + ' ' + Number(m[3]) + ' ' + MESI_ANNO[m[2] - 1] + ' alle ' + m[4] : '';
}
/** Il prossimo inizio dopo "adesso" (testi "aaaa-mm-ggThh:mm", ora italiana), anche per ciò che si ripete. */
function prossimoInizio(q, ripeti, adesso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(q);
  if (!m) return '';
  const d = new Date(Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5])), testo = () => d.toISOString().slice(0, 16);
  for (let n = 0; ripeti && testo() <= adesso && n < 1200; n++) { if (ripeti === 'settimana') d.setUTCDate(d.getUTCDate() + 7); else d.setUTCMonth(d.getUTCMonth() + 1); }
  return testo() > adesso ? testo() : '';
}
/** Ogni avviso programmato parte una volta sola. Vero se è la prima volta. */
function segnaFatto(k, fra) {
  const f = leggiPush('PUSH_FATTI', {}), ora = Math.floor(Date.now() / 60000);
  if (f[k]) return false;
  Object.keys(f).forEach(x => { if (f[x] < ora - 3 * 1440) delete f[x]; });
  f[k] = ora + (fra || 0);
  propPush().setProperty('PUSH_FATTI', JSON.stringify(f));
  return true;
}
/** Gira da solo ogni 10 minuti: promemoria il giorno prima e mezz'ora prima, contenuti programmati che escono, avvisi rimasti in coda. */
function giroNotifiche() {
  if (spostato()) return;   // gli avvisi li manda il nuovo archivio
  CHI = null;   // non c'è nessuno che chiede
  if (!chiavePubblicaPush()) return;
  const lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch (e) { return; }
  dimentica();
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(F_CONT), ora = oraRoma();
    if (sh && letti(sh).length > 1) leggiContenuti(true).contenuti.forEach(x => {
      if (x.tipo === 'meditazione' || x.tipo === 'incontro') {
        const q = prossimoInizio(x.quando, x.ripeti, ora), che = x.titolo || (x.tipo === 'incontro' ? 'Incontro con Roberto' : 'Meditazione a distanza');
        if (!q) return;
        if (q <= oraRoma(30)) { if (segnaFatto(x.id + '|m|' + q)) {
          const n = x.risp && x.risp[q] || 0, mt = x.tipo === 'incontro', sci = n ? codiciSciamani() : [];
          mettiInCoda({ cosa: 'promemoria', nov: !!x.novizi, t: x.tipo === 'incontro' ? 'Tra poco su Meet' : 'Tra poco meditiamo insieme', b: che + ', alle ' + q.slice(11), u: 'oggi', non: sci.length ? sci : '', ttl: 1800, urgente: true, fino: q });
          if (sci.length) mettiInCoda({ cosa: 'promemoria', a: sci, t: n === 1 ? (mt ? 'Una persona ti aspetta su Meet' : 'Una persona medita con te') : n + (mt ? ' persone ti aspettano su Meet' : ' persone meditano con te'), b: che + ', alle ' + q.slice(11), u: 'oggi', ttl: 1800, urgente: true, fino: q }); } }
        else if (q <= oraRoma(1440) && q > oraRoma(1380)) { if (segnaFatto(x.id + '|g|' + q)) mettiInCoda({ cosa: 'promemoria', nov: !!x.novizi, t: x.tipo === 'incontro' ? 'Domani su Meet' : 'Domani meditiamo insieme', b: che + ', ' + quandoDetto(q), u: 'oggi', ttl: 43200, fino: q, tDopo: x.tipo === 'incontro' ? 'Oggi su Meet' : 'Oggi meditiamo insieme' }); }
      } else if (['audio', 'video', 'scritto'].includes(x.tipo) && x.quando && x.quando <= ora && x.quando > oraRoma(-360) && segnaFatto(x.id + '|u|' + x.quando))
        annunciaContenuto(Object.assign({}, x, { quando: '' }), '');
    });
    if (accesa('cantiere')) avvisaVotiFiniti();
    spedisciCoda(lock);
  } finally { lock.releaseLock(); }
}
/** Le persone iscritte al ritiro in corso con questi nomi (chi è a bordo di un'auto è scritto col nome). */
function personeDaNomi(nomi) {
  const n = x => normNome(String(x || '').replace(/[,()]/g, ' ')), cerca = nomi.map(n);
  return valori(SpreadsheetApp.getActive().getSheetByName(F_ISCR)).slice(1).filter(r => r[11] && cerca.includes(n(r[2]))).map(r => String(r[11]));
}

/* ---------- spedizione: firma VAPID (RFC 8292) e cifratura (RFC 8291, aes128gcm) ---------- */
/** Manda lo stesso avviso a più telefoni; torna i codici di risposta (0 = il servizio non ha risposto). */
function spedisci(tel, m) {
  if (!tel.length) return [];
  const testo = JSON.stringify({ t: m.t, b: m.b, u: m.u || 'oggi' }), codici = [];
  const rich = tel.map(r => {
    try {
      const url = String(r[2]);
      if (!SERVIZI_PUSH.test(url)) return null;
      return { url: url, method: 'post', contentType: 'application/octet-stream', muteHttpExceptions: true,
        headers: { TTL: String(m.ttl || 3600), Urgency: 'high', 'Content-Encoding': 'aes128gcm', Authorization: autorizzazione(/^https:\/\/[^/]+/.exec(url)[0]) },
        payload: segnati(cifraPush(testoBytes(testo), daB64u(String(r[3])), daB64u(String(r[4])))) };
    } catch (e) { return null; }
  });
  for (let i = 0; i < rich.length; i += 40) {
    const gruppo = rich.slice(i, i + 40), buone = gruppo.filter(Boolean);
    let ris = [];
    if (buone.length) try { ris = UrlFetchApp.fetchAll(buone).map(x => x.getResponseCode()); } catch (e) { ris = buone.map(() => 0); }
    gruppo.forEach(g => codici.push(g ? ris.shift() : 0));
  }
  return codici;
}
/** Il lasciapassare firmato per un servizio di notifica: vale 12 ore, si tiene pronto per 5. */
function autorizzazione(origine) {
  const pub = chiavePubblicaPush(), c = CacheService.getScriptCache(), k = 'vapid|' + origine + '|' + pub.slice(0, 20), s = c.get(k);
  if (s) return s;
  const parte = o => b64u(testoBytes(JSON.stringify(o)));
  const corpo = parte({ typ: 'JWT', alg: 'ES256' }) + '.' + parte({ aud: origine, exp: Math.floor(Date.now() / 1000) + 43200, sub: SITO_APP });
  const a = 'vapid t=' + corpo + '.' + b64u(firmaES256(testoBytes(corpo), daB64u(propPush().getProperty('PUSH_PRIVATA')))) + ', k=' + pub;
  c.put(k, a, 18000);
  return a;
}
function cifraPush(testo, pubTel, segreto) {
  const eph = numeroCasuale(), pubEph = puntoBytes(ecMul(eph, curva().G));
  const comune = numBytes(ecMul(eph, puntoDaBytes(pubTel))[0], 32), sale = bytesCasuali().slice(0, 16);
  const ikm = hkdf(segreto, comune, testoBytes('WebPush: info\0').concat(pubTel, pubEph), 32);
  const chiave = hkdf(sale, ikm, testoBytes('Content-Encoding: aes128gcm\0'), 16), nonce = hkdf(sale, ikm, testoBytes('Content-Encoding: nonce\0'), 12);
  return sale.concat([0, 0, 16, 0, 65], pubEph, aesGcm(chiave, nonce, testo.concat([2])));
}

/* ---------- byte, impronte e casualità (Google non offre ES256 né AES: sono scritti qui sotto) ---------- */
const segnati = a => a.map(b => b > 127 ? b - 256 : b), positivi = a => Array.from(a, b => b & 255);
function testoBytes(s) { const u = unescape(encodeURIComponent(s)), a = []; for (let i = 0; i < u.length; i++) a.push(u.charCodeAt(i)); return a; }
const sha256 = a => positivi(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, segnati(a)));
const hmac = (chiave, a) => positivi(Utilities.computeHmacSha256Signature(segnati(a), segnati(chiave)));
const hkdf = (sale, ikm, info, n) => hmac(hmac(sale, ikm), info.concat([1])).slice(0, n);
const B64U = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function b64u(a) { let s = ''; for (let i = 0; i < a.length; i += 3) { const n = a.length - i, x = a[i] << 16 | (a[i + 1] || 0) << 8 | (a[i + 2] || 0);
  s += B64U[x >> 18] + B64U[x >> 12 & 63] + (n > 1 ? B64U[x >> 6 & 63] : '') + (n > 2 ? B64U[x & 63] : ''); } return s; }
function daB64u(s) { const a = []; let x = 0, n = 0; for (const c of String(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')) { const v = B64U.indexOf(c); if (v < 0) throw new Error('base64');
  x = (x << 6 | v) & 0xffffff; n += 6; if (n >= 8) { n -= 8; a.push(x >> n & 255); } } return a; }
/** 32 byte imprevedibili: gli identificativi casuali di Google (generatore sicuro) mescolati con SHA-256. */
const bytesCasuali = () => sha256(testoBytes(Array.from({ length: 6 }, () => Utilities.getUuid()).join('|')));

/* ---------- curva P-256 ---------- */
let _curva = null;
function curva() {
  if (_curva) return _curva;
  const n = h => BigInt('0x' + h);
  return _curva = { p: n('ffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), n: n('ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
    b: n('5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'), z: BigInt(0), u: BigInt(1), d: BigInt(2), t: BigInt(3), q: BigInt(4), o: BigInt(8),
    G: [n('6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), n('4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')] };
}
const bytesNum = a => BigInt('0x' + a.map(b => b.toString(16).padStart(2, '0')).join(''));
function numBytes(x, n) { const h = x.toString(16).padStart(n * 2, '0'), a = []; for (let i = 0; i < h.length; i += 2) a.push(parseInt(h.substr(i, 2), 16)); return a; }
const puntoBytes = P => [4].concat(numBytes(P[0], 32), numBytes(P[1], 32));
function modP(a, m) { const r = a % m; return r < curva().z ? r + m : r; }
function inverso(a, m) { const C = curva(); let r0 = m, r1 = modP(a, m), s0 = C.z, s1 = C.u; while (r1 !== C.z) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; } return modP(s0, m); }
function puntoDaBytes(a) {
  const C = curva();
  if (a.length !== 65 || a[0] !== 4) throw new Error('punto');
  const x = bytesNum(a.slice(1, 33)), y = bytesNum(a.slice(33));
  if (x >= C.p || y >= C.p || modP(y * y - (x * x * x - C.t * x + C.b), C.p) !== C.z) throw new Error('punto');   // deve stare sulla curva
  return [x, y];
}
function ecDoppio(P) {
  const C = curva(), p = C.p, X = P[0], Y = P[1], Z = P[2];
  if (Z === C.z || Y === C.z) return [C.u, C.u, C.z];
  const zz = Z * Z % p, yy = Y * Y % p, S = C.q * X * yy % p, M = modP(C.t * (X - zz) * (X + zz), p), X3 = modP(M * M - C.d * S, p);
  return [X3, modP(M * (S - X3) - C.o * yy * yy, p), modP(C.d * Y * Z, p)];
}
function ecSomma(P, Q) {   // P e Q in coordinate jacobiane
  const C = curva(), p = C.p;
  if (P[2] === C.z) return Q; if (Q[2] === C.z) return P;
  const z1 = P[2] * P[2] % p, z2 = Q[2] * Q[2] % p, U1 = P[0] * z2 % p, U2 = Q[0] * z1 % p, S1 = P[1] * z2 % p * Q[2] % p, S2 = Q[1] * z1 % p * P[2] % p;
  if (U1 === U2) return S1 === S2 ? ecDoppio(P) : [C.u, C.u, C.z];
  const H = modP(U2 - U1, p), R = modP(S2 - S1, p), H2 = H * H % p, H3 = H2 * H % p, V = U1 * H2 % p, X3 = modP(R * R - H3 - C.d * V, p);
  return [X3, modP(R * (V - X3) - S1 * H3, p), H * P[2] % p * Q[2] % p];
}
function ecMul(k, P) {
  const C = curva(), J = [P[0], P[1], C.u], bit = k.toString(2);
  let R = [C.u, C.u, C.z];
  for (let i = 0; i < bit.length; i++) { R = ecDoppio(R); if (bit[i] === '1') R = ecSomma(R, J); }
  const zi = inverso(R[2], C.p), z2 = zi * zi % C.p;
  return [R[0] * z2 % C.p, R[1] * z2 % C.p * zi % C.p];
}
function numeroCasuale() { const C = curva(); for (;;) { const k = bytesNum(bytesCasuali()); if (k > C.z && k < C.n) return k; } }
function firmaES256(dati, privata) {
  const C = curva(), d = bytesNum(privata), e = bytesNum(sha256(dati));
  for (;;) {
    const k = bytesNum(hmac(privata, bytesCasuali().concat(sha256(dati))));
    if (k <= C.z || k >= C.n) continue;
    const r = ecMul(k, C.G)[0] % C.n; if (r === C.z) continue;
    const s = modP(inverso(k, C.n) * (e + r * d), C.n); if (s === C.z) continue;
    return numBytes(r, 32).concat(numBytes(s, 32));
  }
}

/* ---------- AES-128-GCM ---------- */
let _sbox = null;
function sbox() {
  if (_sbox) return _sbox;
  const s = [99]; let p = 1, q = 1;
  do { p = (p ^ (p << 1) ^ (p & 128 ? 27 : 0)) & 255; q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 255; if (q & 128) q ^= 9;
    const x = q ^ (q << 1 | q >> 7) ^ (q << 2 | q >> 6) ^ (q << 3 | q >> 5) ^ (q << 4 | q >> 4); s[p] = (x ^ 99) & 255; } while (p !== 1);
  return _sbox = s;
}
function aesBlocco(chiave) {
  const S = sbox(), w = chiave.slice(); let rc = 1;
  for (let i = 16; i < 176; i += 4) { let t = w.slice(i - 4, i); if (i % 16 === 0) { t = [S[t[1]] ^ rc, S[t[2]], S[t[3]], S[t[0]]]; rc = (rc << 1 ^ (rc & 128 ? 27 : 0)) & 255; } for (let j = 0; j < 4; j++) w.push(w[i - 16 + j] ^ t[j]); }
  const x2 = b => (b << 1 ^ (b & 128 ? 27 : 0)) & 255;
  return blocco => {
    let s = blocco.map((b, i) => b ^ w[i]);
    for (let g = 1; g <= 10; g++) {
      let t = s.map((_, i) => S[s[(i + 4 * (i % 4)) % 16]]);
      if (g < 10) { const m = []; for (let c = 0; c < 16; c += 4) { const a = t.slice(c, c + 4), z = a[0] ^ a[1] ^ a[2] ^ a[3]; for (let j = 0; j < 4; j++) m.push(a[j] ^ z ^ x2(a[j] ^ a[(j + 1) % 4])); } t = m; }
      s = t.map((b, i) => b ^ w[g * 16 + i]);
    }
    return s;
  };
}
/** Testo cifrato seguito dal sigillo di 16 byte (senza dati aggiuntivi, nonce di 12 byte). */
function aesGcm(chiave, nonce, testo) {
  const E = aesBlocco(chiave), C = curva(), H = bytesNum(E(new Array(16).fill(0))), R = BigInt('0xe1000000000000000000000000000000');
  const conta = n => nonce.concat([n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255]), cifrato = [];
  for (let i = 0; i < testo.length; i += 16) { const k = E(conta(2 + i / 16)); testo.slice(i, i + 16).forEach((b, j) => cifrato.push(b ^ k[j])); }
  const per = x => { let z = C.z, v = H; const b = x.toString(2).padStart(128, '0'); for (let i = 0; i < 128; i++) { if (b[i] === '1') z ^= v; v = v & C.u ? v >> C.u ^ R : v >> C.u; } return z; };
  let y = C.z;
  for (let i = 0; i < cifrato.length; i += 16) { const b = cifrato.slice(i, i + 16); while (b.length < 16) b.push(0); y = per(y ^ bytesNum(b)); }
  y = per(y ^ BigInt(cifrato.length * 8));
  const s = E(conta(1));
  return cifrato.concat(numBytes(y, 16).map((b, i) => b ^ s[i]));
}

/* ======================= Aggiornare questo codice a distanza (dalla versione 3.8) =======================
   Il foglio sta nell'account di Roberto; chi gestisce l'app tocca «Aggiorna il foglio» in Organizza e questo codice:
   1. scarica da GitHub la versione nuova e controlla che sia firmata con la chiave di chi gestisce (qui c'è solo la metà pubblica);
   2. copia tutte le schede in un secondo foglio dello stesso account;
   3. mette il codice nuovo nel progetto e lo pubblica allo STESSO indirizzo;
   4. chiede alla versione nuova se funziona: se non risponde bene, rimette quella di prima.
   Lo fa con i permessi già dati da Roberto: nessuna sua password esce da qui. Un permesso nuovo invece lo può dare solo lui.
   Preparazione, una volta sola: vedi ISTRUZIONI.md, poi menu Tamtam > Prepara gli aggiornamenti a distanza. */
const PERMESSI = ['https://www.googleapis.com/auth/spreadsheets', 'https://www.googleapis.com/auth/script.external_request', 'https://www.googleapis.com/auth/script.send_mail',
  'https://www.googleapis.com/auth/script.scriptapp', 'https://www.googleapis.com/auth/script.container.ui', 'https://www.googleapis.com/auth/userinfo.email',
  'https://www.googleapis.com/auth/script.projects', 'https://www.googleapis.com/auth/script.deployments'];   // uguali a "oauthScopes" di appsscript.json
const FONTE_CODICE = 'https://raw.githubusercontent.com/ElioFenoglio/pagine/main/cerchio/app/codice/Code.gs';
const API_SCRIPT = 'https://script.googleapis.com/v1/projects/';
const GIORNI_COPIA = 7;

/** Quello che si legge in un Code.gs senza eseguirlo: numero, nome della versione, permessi, novità. */
function leggiVersione(t) {
  const v = /^const VERSIONE = (\d+);/m.exec(t), n = /^\/\/ L'app dei ritiri – Code\.gs – versione ([\d.]+)/.exec(t), p = /^const PERMESSI = \[([\s\S]*?)\];/m.exec(t);
  if (!v || !n || !p) return null;
  const righe = t.split('\n'), i = righe.findIndex(r => r.indexOf('//         ' + n[1] + ' ') === 0), nov = [];
  for (let k = i; i > 0 && k < righe.length && /^\/\/ {9}/.test(righe[k]) && (k === i || !/^\/\/ {9}\d+\.\d/.test(righe[k])); k++) nov.push(righe[k].replace(/^\/\/ +/, ''));
  return { v: Number(v[1]), nome: n[1], permessi: p[1].match(/https:[^']+/g) || [], novita: nov.join(' ').slice(n[1].length + 1, 900) };
}
const esadecimale = a => a.map(b => b.toString(16).padStart(2, '0')).join('');
const improntaCodice = t => esadecimale(positivi(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8)));
/** Quello che si firma: numero della versione e impronta di tutto il testo. */
const daFirmare = (v, h) => 'tamtam-codice|' + v + '|' + h;
/** Controlla una firma ECDSA P-256 (64 byte, base64url) con la chiave pubblica (65 byte, base64url). */
function firmaGiusta(testo, firma, pubblica) {
  try {
    const C = curva(), f = daB64u(String(firma).replace(/\s+/g, '')), Q = puntoDaBytes(daB64u(pubblica));
    if (f.length !== 64) return false;
    const r = bytesNum(f.slice(0, 32)), s = bytesNum(f.slice(32)), e = bytesNum(sha256(testoBytes(testo)));
    if (r <= C.z || r >= C.n || s <= C.z || s >= C.n) return false;
    const w = inverso(s, C.n), A = ecMul(modP(e * w, C.n), C.G), B = ecMul(modP(r * w, C.n), Q);
    const S = ecSomma([A[0], A[1], C.u], [B[0], B[1], C.u]);
    if (S[2] === C.z) return false;
    const zi = inverso(S[2], C.p);
    return modP(modP(S[0] * zi % C.p * zi, C.p), C.n) === r;
  } catch (e) { return false; }
}
/** Una chiamata all'API di Apps Script con il permesso di chi ha pubblicato l'app (Roberto). */
function apiScript(metodo, dove, corpo) {
  const o = { method: metodo, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true };
  if (corpo) { o.contentType = 'application/json'; o.payload = JSON.stringify(corpo); }
  const x = UrlFetchApp.fetch(API_SCRIPT + ScriptApp.getScriptId() + dove, o), c = x.getResponseCode();
  let r = {}; try { r = JSON.parse(x.getContentText()); } catch (e) { }
  if (c >= 200 && c < 300) return r;
  const m = String((r.error && r.error.message) || '');
  throw new Error(/has not enabled the Apps Script API/i.test(m) ? "l'API di Apps Script è spenta nell'account di Roberto (script.google.com/home/usersettings)."
    : /has not been used in project|is disabled|SERVICE_DISABLED/i.test(m) ? "manca il progetto Google Cloud collegato, o lì l'API di Apps Script non è accesa."
    : /insufficient|scope/i.test(m) ? 'Roberto deve autorizzare di nuovo il codice (menu Tamtam > Prepara gli aggiornamenti a distanza).' : 'Google ha risposto ' + c + (m ? ': ' + m.slice(0, 160) : '') + '.');
}
/** Il deployment che l'app usa davvero: quello il cui identificativo sta nell'indirizzo /exec. */
function deploymentApp(indirizzo) {
  const id = (/^https:\/\/script\.google\.com\/macros\/s\/([\w-]+)\/exec$/.exec(String(indirizzo || '').trim()) || [])[1];
  if (!id) throw new Error("non riconosco l'indirizzo dell'app.");
  const d = apiScript('get', '/deployments/' + id), n = d.deploymentConfig && d.deploymentConfig.versionNumber;
  if (!n) throw new Error("l'indirizzo dell'app non è collegato a una versione pubblicata.");
  return { id: id, versione: n, descrizione: String(d.deploymentConfig.description || ''), url: 'https://script.google.com/macros/s/' + id + '/exec' };
}
const pubblicaVersione = (dep, n, descr) => apiScript('put', '/deployments/' + dep.id, { deploymentConfig: { scriptId: ScriptApp.getScriptId(), versionNumber: n, manifestFileName: 'appsscript', description: descr } });
/** La versione pubblicata risponde e legge bene il foglio? Google può metterci qualche secondo a cambiarla. */
function rispondeBene(url, v) {
  for (let i = 0; i < 8; i++) {
    if (i) Utilities.sleep(4000);
    try {
      const x = UrlFetchApp.fetch(url + '?a=salute&t=' + Date.now(), { muteHttpExceptions: true }), r = JSON.parse(x.getContentText());
      if (r.v === v) return r.ok === true;   // è lei: se dice di no non serve aspettare
    } catch (e) { }
  }
  return false;
}
/** La risposta di a=salute: chiunque può chiederla, non dice niente dei dati. */
function salute() {
  try { MEMO_RUOLI = {}; CHI = chiChiede(''); info(); leggiContenuti(false); return { ok: true, v: VERSIONE }; } catch (e) { return { ok: false, v: VERSIONE }; }
}
function copiaSicurezza() {
  const ss = SpreadsheetApp.getActive(), p = propPush(), nome = 'Tamtam – copia di sicurezza (si cancella da sola)';
  let c = null; try { const id = p.getProperty('AGG_COPIA'); if (id) c = SpreadsheetApp.openById(id); } catch (e) { }
  if (!c) { c = SpreadsheetApp.create(nome); p.setProperty('AGG_COPIA', c.getId()); }
  svuotaCopia(c);
  const base = c.getSheets()[0]; scrivi(base.getRange(1, 1), [['Copia fatta il ' + Utilities.formatDate(new Date(), 'Europe/Rome', 'dd/MM/yyyy HH:mm') + ', prima di aggiornare il codice. Si svuota dopo ' + GIORNI_COPIA + ' giorni.']]);
  ss.getSheets().forEach(s => s.copyTo(c).setName(s.getName()));
  p.setProperty('AGG_COPIA_IL', String(Date.now()));
  SpreadsheetApp.flush();
}
/** Lascia una sola scheda vuota. */
function svuotaCopia(c) {
  const f = c.getSheets(), v = c.insertSheet('Copia ' + Date.now());
  f.forEach(s => c.deleteSheet(s));
  return v;
}
/** Ogni mattina: la copia contiene dati personali, dopo GIORNI_COPIA giorni si svuota. */
function pulisciCopia() {
  const p = propPush(), il = Number(p.getProperty('AGG_COPIA_IL') || 0);
  if (!il || Date.now() - il < GIORNI_COPIA * 864e5) return;
  svuotaCopia(SpreadsheetApp.openById(p.getProperty('AGG_COPIA')));
  p.deleteProperty('AGG_COPIA_IL');
}
function scaricaCodice() {
  const x = UrlFetchApp.fetch(FONTE_CODICE, { muteHttpExceptions: true });
  if (x.getResponseCode() !== 200) throw new Error('GitHub non risponde: riprova tra poco.');
  const t = x.getContentText('UTF-8'), n = leggiVersione(t);
  if (!n) throw new Error('il file su GitHub non sembra il codice del Tamtam.');
  n.testo = t; n.impronta = improntaCodice(t);
  return n;
}
/** I file del progetto, con quale tiene questo codice e quali permessi sono già dichiarati. */
function progetto(versione) {
  const files = (apiScript('get', '/content' + (versione ? '?versionNumber=' + versione : '')).files || []).map(f => ({ name: f.name, type: f.type, source: f.source }));
  const mio = files.filter(f => f.type === 'SERVER_JS' && leggiVersione(f.source)), man = files.find(f => f.name === 'appsscript');
  let permessi = []; try { permessi = JSON.parse(man.source).oauthScopes || []; } catch (e) { }
  if (mio.length !== 1) throw new Error('nel progetto non trovo un solo file con il codice del Tamtam.');
  return { files: files, mio: mio[0], permessi: permessi };
}
const versioneNome = () => { const m = leggiUltimo(); return m && m.v === VERSIONE ? m.nome : ''; };
function leggiUltimo() { return leggiPush('AGG_ULTIMO', null); }
/** Le richieste della pagina: { passo: 'stato' | 'installa' | 'indietro', indirizzo, firma, impronta }. Solo il proprietario. */
function aggiornamento(d, lock) {
  if (!proprietario(d.parola)) return { ok: false, errore: 'Il foglio lo aggiorna solo chi lo gestisce.' };
  const p = propPush(), pub = String(p.getProperty('AGG_PUBBLICA') || '');
  try {
    if (d.passo === 'stato') {
      const r = { ok: true, v: VERSIONE, nome: versioneNome(), ultimo: leggiUltimo(), manca: [] }, n = scaricaCodice();
      r.nuova = { v: n.v, nome: n.nome, novita: n.novita, impronta: n.impronta };
      if (!pub) r.manca.push('la tua chiave: nel foglio, menu Tamtam > Prepara gli aggiornamenti a distanza.');
      try { const pr = progetto(); r.permessiNuovi = n.permessi.filter(x => pr.permessi.indexOf(x) < 0).length; deploymentApp(d.indirizzo); } catch (e) { r.manca.push(e.message); }
      return r;
    }
    if (d.passo !== 'installa' && d.passo !== 'indietro') return { ok: false, errore: 'Richiesta sconosciuta' };
    if (!pub) return { ok: false, errore: 'Manca la chiave: nel foglio, menu Tamtam > Prepara gli aggiornamenti a distanza.' };
    if (Date.now() - Number(p.getProperty('AGG_IN_CORSO') || 0) < 6 * 60000) return { ok: false, errore: 'Un aggiornamento è già in corso: aspetta qualche minuto.' };
    p.setProperty('AGG_IN_CORSO', String(Date.now()));
    try { return d.passo === 'installa' ? installa(d, pub, lock) : tornaIndietro(d, lock); } finally { p.deleteProperty('AGG_IN_CORSO'); svuotaCache(); }
  } catch (e) { return { ok: false, errore: 'Non è cambiato niente: ' + e.message }; }
}
function installa(d, pub, lock) {
  const n = scaricaCodice();
  if (n.v <= VERSIONE) return { ok: false, errore: 'Il foglio ha già questa versione, o una più nuova.' };
  if (d.impronta !== n.impronta) return { ok: false, errore: 'Il codice su GitHub è cambiato mentre lo guardavi: ricontrolla e firma di nuovo.' };
  if (!firmaGiusta(daFirmare(n.v, n.impronta), d.firma, pub)) return { ok: false, errore: 'La firma non è valida per questa versione: non ho installato niente.' };
  const pr = progetto(), dep = deploymentApp(d.indirizzo), nuovi = n.permessi.filter(x => pr.permessi.indexOf(x) < 0);
  if (nuovi.length) return { ok: false, permessi: nuovi, errore: 'Questa versione chiede a Google un permesso nuovo, e può darlo solo Roberto dal suo account: va installata a mano insieme a lui.' };
  copiaSicurezza();
  lock.releaseLock();   // da qui in poi gli altri possono continuare a usare l'app
  const prima = pr.mio.source;
  const scrivi = testo => { pr.mio.source = testo; apiScript('put', '/content', { files: pr.files }); };
  let toccato = false, num = 0;
  try {
    toccato = true; scrivi(n.testo);
    num = apiScript('post', '/versions', { description: 'Tamtam ' + n.nome }).versionNumber;
    if (!num) throw new Error('Google non ha creato la versione.');
    pubblicaVersione(dep, num, 'Tamtam ' + n.nome);
    if (!rispondeBene(dep.url, n.v)) throw new Error('la versione nuova non risponde bene.');
  } catch (e) {
    let tornato = true;
    try { if (num) pubblicaVersione(dep, dep.versione, dep.descrizione); } catch (e2) { tornato = false; }
    try { if (toccato) scrivi(prima); } catch (e2) { tornato = false; }
    if (tornato && num) tornato = rispondeBene(dep.url, VERSIONE);
    segnaAggiornamento({ esito: tornato ? 'annullato' : 'da controllare', da: VERSIONE, v: tornato ? VERSIONE : 0, nome: versioneNome(), provata: n.nome });
    return { ok: false, tornato: tornato, errore: tornato ? 'Aggiornamento annullato: ' + e.message + ' Il foglio funziona con la versione di prima e i dati non sono cambiati.'
      : 'Aggiornamento non riuscito (' + e.message + ') e non sono sicuro che la versione di prima sia tornata: apri il foglio, Estensioni > Apps Script > Gestisci deployment, e scegli la versione ' + dep.versione + '.' };
  }
  segnaAggiornamento({ esito: 'riuscito', da: VERSIONE, v: n.v, nome: n.nome, prima: dep.versione });
  return { ok: true, v: n.v, nome: n.nome };
}
/** Rimette la versione pubblicata prima dell'ultimo aggiornamento (il codice, non i dati). */
function tornaIndietro(d, lock) {
  const u = leggiUltimo();
  if (!u || u.esito !== 'riuscito' || !u.prima || u.v !== VERSIONE) return { ok: false, errore: "Non c'è una versione precedente a cui tornare." };
  const dep = deploymentApp(d.indirizzo), pr = progetto(u.prima), ora = progetto();
  lock.releaseLock();
  pubblicaVersione(dep, u.prima, 'Tamtam: tornata alla versione di prima');
  if (!rispondeBene(dep.url, u.da)) {
    pubblicaVersione(dep, dep.versione, dep.descrizione);
    return { ok: false, errore: 'La versione di prima non risponde bene: ho lasciato quella attuale.' };
  }
  try { ora.mio.source = pr.mio.source; apiScript('put', '/content', { files: ora.files }); } catch (e) { }   // l'app usa già la versione di prima: qui si riallinea solo l'editor
  segnaAggiornamento({ esito: 'tornato indietro', da: VERSIONE, v: u.da, nome: '' });
  return { ok: true, v: u.da, nome: '' };
}
function segnaAggiornamento(x) { x.quando = Utilities.formatDate(new Date(), 'Europe/Rome', "yyyy-MM-dd'T'HH:mm"); propPush().setProperty('AGG_ULTIMO', JSON.stringify(x)); }
/** Dal menu del foglio, la prima volta: registra la chiave pubblica di chi gestisce e controlla che tutto sia pronto.
 *  Si cambia solo da qui, dal foglio aperto: dalla pagina non si può. */
function preparaAggiornamenti() {
  const ui = SpreadsheetApp.getUi(), p = propPush(), c0 = p.getProperty('AGG_PUBBLICA');
  const r = ui.prompt('Aggiornamenti a distanza', (c0 ? "Una chiave c'è già: incolla quella nuova solo se vuoi cambiarla, altrimenti lascia vuoto." : 'Incolla la chiave PUBBLICA di chi gestisce il foglio (dallo strumento «Firma il Tamtam»).'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const c = r.getResponseText().replace(/\s+/g, '');
  if (c) {
    try { puntoDaBytes(daB64u(c)); } catch (e) { ui.alert('Questa non è una chiave pubblica valida: non ho cambiato niente.'); return; }
    p.setProperty('AGG_PUBBLICA', c);
  } else if (!c0) { ui.alert('Senza la chiave gli aggiornamenti a distanza restano spenti.'); return; }
  let m = '';
  try { const pr = progetto(), no = PERMESSI.filter(x => pr.permessi.indexOf(x) < 0); if (no.length) m = 'nel file appsscript.json mancano ' + no.length + ' permessi: copialo di nuovo da GitHub.'; } catch (e) { m = e.message; }
  ui.alert(m ? 'Chiave salvata, ma manca ancora qualcosa: ' + m : 'Tutto pronto: da adesso chi gestisce il foglio può aggiornarlo dall\'app.');
}

/* ======================= Trasloco (dalla versione 4.5) =======================
   L'archivio nuovo chiede tutto a quello vecchio: schede, chiavi delle notifiche, brani. Così nessuno deve rifare l'account o riattivare gli avvisi.
   Lo può chiedere solo chi gestisce il foglio ("Email di chi organizza"), con la sua password E il codice arrivato per email: qui escono anche
   le impronte delle password e i dati sulla salute. Con chiudi:true da quel momento qui non si legge e non si scrive più, e ogni app viene mandata
   all'indirizzo nuovo; "riapri" annulla. */
const PROP_TRASLOCO = ['PUSH_PRIVATA', 'PUSH_PUBBLICA', 'PUSH_CODA', 'PUSH_DOPO', 'PUSH_FATTI', 'PW_ADMIN_SERVIZIO_SHA', 'POSTA_URL', 'POSTA_CHIAVE'];
const INDIRIZZO_NUOVO = /^https:\/\/(script\.google\.com\/macros\/s\/[\w-]+\/exec|[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/api)$/;
/** Se l'archivio ha traslocato: la risposta per tutti, con l'indirizzo nuovo. Se no null. */
function spostato() {
  let x = null; try { x = JSON.parse(PropertiesService.getScriptProperties().getProperty('SPOSTATO') || 'null'); } catch (e) { }
  return x && x.u ? { ok: false, spostato: x.u, appMin: Math.max(APP_MINIMA, Number(x.app) || 0), errore: 'Il Tamtam ha cambiato casa: chiudi l\'app e riaprila.' } : null;
}
/** { passo: 'codice' | 'tutto' | 'brano' | 'riapri', email, password, codiceEmail, gettone, chiudi, indirizzo, app } */
function trasloco(d) {
  const no = t => ({ ok: false, errore: t }), c = CacheService.getScriptCache(), p = PropertiesService.getScriptProperties();
  const conGettone = () => /^[0-9a-f]{32}$/.test(String(d.gettone || '')) && c.get('trasloco|' + impronta('trasloco|' + d.gettone)) === 'ok';
  if (d.passo === 'brano') {
    const sh = conGettone() && schedaBrano(d.id), da = Number(d.da), m = sh && metaBrano(d.id);
    if (!m || !(da >= 1) || da % 1) return no('Il trasloco è scaduto: ricomincia.');
    const tot = 1 + m.p * RIGHE_PEZZO, n = Math.min(RIGHE_PEZZO, tot - da + 1);
    return { ok: true, righe: n > 0 ? sh.getRange(da, 1, n, 1).getValues().map(x => String(x[0])) : [], tot: tot };
  }
  if (d.passo === 'riapri' && conGettone()) { p.deleteProperty('SPOSTATO'); return { ok: true }; }
  if (['codice', 'tutto', 'riapri'].indexOf(d.passo) < 0) return no('Richiesta sconosciuta');
  // chi è: password (con lo stesso limite di tentativi dell'accesso) ed email di chi gestisce il foglio
  const email = emailPulita(d.email), k = 'tent|' + normContatto(email), n = Number(c.get(k) || 0), x = email ? rigaAccount(email) : { i: -1 };
  if (n >= 8) return no('Troppi tentativi: riprova tra un quarto d\'ora.');
  if (x.i < 1 || !emailOrganizzatore() || normContatto(email) !== emailOrganizzatore() || !pwGiusta(x.v[x.i][3], d.password)) {
    c.put(k, String(n + 1), 900);
    return no('Email o password non giuste. Serve l\'account di chi gestisce l\'archivio.');
  }
  if (d.passo === 'codice') return chiediCodice(d);
  const kc = 'acc|' + normContatto(email), s = c.get(kc), cod = s && JSON.parse(s);
  if (!cod) return no('Il codice è scaduto: chiedine uno nuovo.');
  if (impronta('acc|' + String(d.codiceEmail || '').replace(/\D/g, '')) !== cod.h) {
    cod.n++; if (cod.n >= 5) c.remove(kc); else c.put(kc, JSON.stringify(cod), 900);
    return no('Il codice non è giusto: controlla l\'ultima email ricevuta.');
  }
  c.remove(kc); c.remove(k);
  if (d.passo === 'riapri') { p.deleteProperty('SPOSTATO'); return { ok: true }; }
  if (d.chiudi) {
    if (!INDIRIZZO_NUOVO.test(String(d.indirizzo || ''))) return no('L\'indirizzo nuovo non è valido.');
    p.setProperty('SPOSTATO', JSON.stringify({ u: d.indirizzo, app: Number(d.app) || 0, il: oggiIso() }));   // si chiude PRIMA di copiare: dopo la copia non si salva più niente qui
  }
  try {
    if (!p.getProperty('POSTA_CHIAVE')) p.setProperty('POSTA_CHIAVE', esadecimale(bytesCasuali()));
    const fogli = SpreadsheetApp.getActive().getSheets().map(f => ({ nome: f.getName(), righe: f.getDataRange().getValues().map(r => r.map(v => v instanceof Date ? { d: v.getTime() } : v)) })), prop = {};
    PROP_TRASLOCO.forEach(q => { const v = p.getProperty(q); if (v) prop[q] = v; });
    for (let i = 1, v; (v = p.getProperty('PUSH_CODA_' + i)); i++) prop['PUSH_CODA_' + i] = v;
    const l = libroBrani(false), g = Utilities.getUuid().replace(/-/g, '');
    c.put('trasloco|' + impronta('trasloco|' + g), 'ok', 1800);
    return { ok: true, formato: 1, v: VERSIONE, il: new Date().toISOString(), fogli: fogli, proprieta: prop, brani: l ? l.getSheets().map(f => f.getName()).filter(f => /^B-/.test(f)) : [], gettone: g };
  } catch (e) { if (d.chiudi) p.deleteProperty('SPOSTATO'); throw e; }
}
/** Spedisce un'email per conto dell'archivio traslocato, che ha ricevuto questa chiave durante il trasloco. */
function postaPerAltri(d) {
  const k = PropertiesService.getScriptProperties().getProperty('POSTA_CHIAVE'), a = emailPulita(d.per);
  if (!k || impronta('posta|' + d.chiave) !== impronta('posta|' + k)) return { ok: false, errore: 'Chiave sbagliata.' };
  if (!a || !d.oggetto || !d.testo) return { ok: false, errore: 'Email incompleta.' };
  try {
    const m = { to: a, subject: String(d.oggetto).slice(0, 200), body: String(d.testo).slice(0, 10000) }; if (emailPulita(d.rispondi)) m.replyTo = emailPulita(d.rispondi);
    MailApp.sendEmail(m); return { ok: true };
  } catch (e) { return { ok: false, errore: 'Google non ha spedito: ' + String(e && e.message).slice(0, 120) }; }
}

return { doGet, doPost, prepara, giroNotifiche, controlloGiornaliero, svuotaCache, segnaTelefoni, pwSalvata, foglioAccount, aggiungi, scriviVoce, registraPersona, valori, creaNuovoRitiro, accountDi, togliChiave, spostato, FZ_TUTTE, VOCE_FZ, VERSIONE };
}
