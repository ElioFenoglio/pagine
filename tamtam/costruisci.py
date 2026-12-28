# Prende Code.gs e l'app così come sono e li prepara per Cloudflare. Uso: python3 -I costruisci.py <cartella prova-locale> [vera]
import sys, shutil, pathlib, json
D = pathlib.Path(sys.argv[1]); Q = pathlib.Path(__file__).parent
gs = (D / 'Code.gs').read_text()
SERVIZI = 'SpreadsheetApp, Session, ScriptApp, PropertiesService, UrlFetchApp, MailApp, Utilities, ContentService, LockService, CacheService'
FUORI = 'doGet, doPost, prepara, giroNotifiche, controlloGiornaliero, svuotaCache, segnaTelefoni, pwSalvata, foglioAccount, aggiungi, scriviVoce, registraPersona, valori, creaNuovoRitiro, accountDi, togliChiave, spostato, FZ_TUTTE, VOCE_FZ, VERSIONE'
(Q / 'src/codice.js').write_text('// GENERATO da costruisci.py: è Code.gs senza modifiche, dentro una funzione che riceve i servizi al posto di Google.\n'
  f'export function creaCodice({{ {SERVIZI} }}) {{\n{gs}\nreturn {{ {FUORI} }};\n}}\n')

# Due pubblicazioni con lo stesso codice: "prova" (app compresa, persone inventate) e "vera" (solo archivio: l'app resta su GitHub Pages).
vera = len(sys.argv) > 2 and sys.argv[2] == 'vera'
P = Q / 'public'
if P.exists(): shutil.rmtree(P)
shutil.copytree(Q / 'pagine', P)
(P / 'archivio').mkdir(exist_ok=True); shutil.copy(D / 'lib/xlsx.full.min.js', P / 'archivio/xlsx.js')
(P / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')
if vera:
    shutil.rmtree(P / 'misura', ignore_errors=True); shutil.rmtree(Q / 'pagine/misura', ignore_errors=True); (Q / 'src/finti.js').unlink(missing_ok=True)
    # nell'archivio vero le persone inventate e i percorsi di prova non sono spenti: non ci sono proprio
    f = Q / 'src/index.js'; t = f.read_text()
    if 'semina' in t:
        i, k = t.index('\n  /* ---------- solo per la prova'), t.rindex('}\n'); t = t[:i].rstrip() + '\n' + t[k:]
        t = ''.join(r for r in t.splitlines(True) if 'semina' not in r and "startsWith('/prova/')" not in r and 'Con la variabile PROVA' not in r)
        t = t.replace('solo finché questo è vuoto\n', 'solo finché questo è vuoto */\n').replace('|prova\\/', '')
        for a in ('!this.env.PROVA && ', '&& !env.PROVA '): assert a in t; t = t.replace(a, '')
        t = t.replace('if (!this.env.PROVA) ', '')
        t = t.replace("'elio@prova.example'", "''")
        f.write_text(t)
    assert 'PROVA' not in t and '/prova' not in t
else:
    html = (D / 'app.html').read_text()
    assert 'const API_URL = "/api";' in html
    (P / 'index.html').write_text(html); shutil.copytree(D / 'app', P, dirs_exist_ok=True)
    m = (P / 'manifest.webmanifest').read_text().replace('"name": "Il Tamtam"', '"name": "Il Tamtam (prova Cloudflare)"').replace('"short_name": "Il Tamtam"', '"short_name": "Tamtam veloce"')
    (P / 'manifest.webmanifest').write_text(m)
nome = 'tamtam' if vera else 'tamtam-prova'
conf = {'$schema': 'node_modules/wrangler/config-schema.json', 'name': nome, 'main': 'src/index.js', 'compatibility_date': '2026-12-01', 'compatibility_flags': ['nodejs_compat'], 'workers_dev': True,
  'assets': {'directory': './public', 'binding': 'ASSETS', 'run_worker_first': ['/api', '/trasloco/*', '/archivio/leggi'] + ([] if vera else ['/prova/*'])},
  'durable_objects': {'bindings': [{'name': 'FOGLIO', 'class_name': 'Foglio'}]}, 'migrations': [{'tag': 'v1', 'new_sqlite_classes': ['Foglio']}],
  # gli indirizzi delle richieste contengono la chiave personale: nell'archivio vero non si registrano
  'observability': {'enabled': not vera}}
if not vera: conf['vars'] = {'PROVA': '1'}
(Q / 'wrangler.jsonc').write_text(json.dumps(conf, indent=2, ensure_ascii=False) + '\n')
k = json.loads((Q / 'package.json').read_text()); k['name'] = nome; k['version'] = '1.0.0'; k['description'] = 'Il Tamtam: l\'archivio dell\'app dei ritiri' if vera else 'Il Tamtam: versione di prova, solo persone inventate'
(Q / 'package.json').write_text(json.dumps(k, indent=2, ensure_ascii=False) + '\n')
