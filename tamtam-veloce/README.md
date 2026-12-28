# Il Tamtam, versione di prova veloce

L'app dei ritiri su Cloudflare al posto del foglio Google. **Solo persone inventate**: serve a misurare i tempi.

- `src/codice.js` è `Code.gs` senza modifiche, generato da `costruisci.py`.
- `src/google.js` rifà i servizi di Google (foglio, cassa, posta, orari) su un database SQLite.
- `src/index.js` riceve le richieste. I dati stanno in un solo oggetto, nell'Unione Europea.
- `src/finti.js` crea le persone inventate. La password è `tamtam-prova` per tutti.
- Le email non partono: si leggono da `/prova/posta?email=…`.
- `/misura/` misura i tempi. `POST /prova/ricomincia` riporta tutto all'inizio.

Per aggiornare: `python3 -I costruisci.py <cartella prova-locale>`. Per provare sul computer: `npm run dev`.
