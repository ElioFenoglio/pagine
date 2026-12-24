/* Il Tamtam dei ritiri – service worker (fase 1 dell'app).
   La pagina si apre anche con poca rete: prima prova la rete, se non risponde usa l'ultima copia salvata.
   I dati (foglio Google) non passano da qui: li gestisce la pagina con la sua copia sul telefono. */
const CASSA = 'cerchio-v42';
const BASE = ['./', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png', 'icona-maschera.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CASSA).then(c => Promise.all([c.addAll(BASE), c.add('NOVITA.md').catch(() => { })])).then(() => self.skipWaiting())); });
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
/* Notifiche: il testo arriva già decifrato dal browser. Va mostrata sempre: iPhone toglie il permesso a chi non lo fa. */
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch (err) { }
  e.waitUntil(self.registration.showNotification(m.t || 'Il Tamtam dei ritiri', { body: m.b || "C'è qualcosa di nuovo: apri l'app.",
    icon: 'icona-192.png', badge: 'icona-192.png', lang: 'it', data: { u: /^[a-z]+$/.test(m.u || '') ? m.u : 'oggi' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = (e.notification.data || {}).u || 'oggi';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    const c = l.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ vai: u }); return c.focus(); }
    return self.clients.openWindow('./#' + u);
  }));
});
