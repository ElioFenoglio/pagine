# Il Tamtam: l'archivio

L'archivio dell'[app dei ritiri](https://eliofenoglio.github.io/pagine/cerchio/app/) su Cloudflare, al posto del foglio Google. Parte vuoto.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ElioFenoglio/pagine/tree/prova-cloudflare/tamtam)

- **`/trasloco/`** porta qui un archivio intero da un altro posto (foglio Google con Code.gs 4.5 o più nuovo, un altro archivio come questo, una copia di sicurezza): dati, account, foto, brani e chiavi delle notifiche. Serve l'account di chi gestisce l'app e un codice via email. Da lì si può anche tornare indietro.
- **`/archivio/`** mostra i dati come in un foglio e li scarica. Solo per chi gestisce l'app.
- **`/api`** riceve le richieste dell'app.

I dati stanno in un solo oggetto, nell'Unione Europea. Le email le spedisce lo script Google da cui è arrivato l'archivio: indirizzo e chiave passano da soli durante il trasloco e non sono scritti qui.

`src/codice.js` è `Code.gs` senza modifiche, generato da `costruisci.py`; `src/google.js` rifà i servizi di Google su SQLite. Per aggiornare: `python3 -I costruisci.py <cartella prova-locale> vera`. Per provare sul computer: `npm run dev`.
