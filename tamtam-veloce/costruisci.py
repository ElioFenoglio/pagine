# Prende Code.gs e l'app così come sono e li prepara per Cloudflare. Uso: python3 -I costruisci.py <cartella prova-locale>
import sys, shutil, pathlib, re
D = pathlib.Path(sys.argv[1]); Q = pathlib.Path(__file__).parent
gs = (D / 'Code.gs').read_text()
SERVIZI = 'SpreadsheetApp, Session, ScriptApp, PropertiesService, UrlFetchApp, MailApp, Utilities, ContentService, LockService, CacheService'
FUORI = 'doGet, doPost, prepara, giroNotifiche, controlloGiornaliero, svuotaCache, segnaTelefoni, pwSalvata, foglioAccount, aggiungi, scriviVoce, registraPersona, valori, creaNuovoRitiro, FZ_TUTTE, VOCE_FZ, VERSIONE'
(Q / 'src/codice.js').write_text('// GENERATO da costruisci.py: è Code.gs senza modifiche, dentro una funzione che riceve i servizi al posto di Google.\n'
  f'export function creaCodice({{ {SERVIZI} }}) {{\n{gs}\nreturn {{ {FUORI} }};\n}}\n')
html = (D / 'app.html').read_text()
assert 'const API_URL = "/api";' in html
P = Q / 'public'; P.mkdir(exist_ok=True)
(P / 'index.html').write_text(html)
shutil.copytree(D / 'app', P, dirs_exist_ok=True)
m = (P / 'manifest.webmanifest').read_text()
m = m.replace('"name": "Il Tamtam"', '"name": "Il Tamtam (prova Cloudflare)"').replace('"short_name": "Il Tamtam"', '"short_name": "Tamtam veloce"')
(P / 'manifest.webmanifest').write_text(m); print(m)
(P / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')
