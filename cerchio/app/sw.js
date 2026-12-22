/* Il cerchio dei ritiri – service worker (fase 1 dell'app).
   La pagina si apre anche con poca rete: prima prova la rete, se non risponde usa l'ultima copia salvata.
   I dati (foglio Google) non passano da qui: li gestisce la pagina con la sua copia sul telefono. */
const CASSA = 'cerchio-v17';
const BASE = ['./', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png', 'icona-maschera.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CASSA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('cerchio-') && n !== CASSA).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/api')) return;   // foglio Google, font, mappe: direttamente in rete
  const pagina = r.mode === 'navigate';
  e.respondWith(
    fetch(pagina ? new Request(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : r).then(x => {   // la pagina sempre l'ultima pubblicata, non la copia del browser
      if (x.ok) { const copia = x.clone(); caches.open(CASSA).then(c => c.put(pagina ? './' : r, copia)); }
      return x;
    }).catch(() => caches.match(pagina ? './' : r).then(x => x || caches.match('./')))
  );
});
