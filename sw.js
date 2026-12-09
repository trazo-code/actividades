// Bitácora Actividades — service worker: guarda la app en el teléfono para que abra sin internet.
// En cada actualización, VERSION debe coincidir con APP_VERSION de index.html y con CAMBIOS.md,
// para que el teléfono descargue la versión nueva.
const VERSION = 'bitacora-1.11.2';
// Las tipografías van en una caja aparte que NO se borra al cambiar de versión (no cambian).
const FUENTES = 'bitacora-fuentes-1';
const APP = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
const FUENTE_CSS = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono&display=swap';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP))
    // Intenta guardar la hoja de tipografías desde ya; si no hay internet, no impide instalar.
    .then(() => caches.open(FUENTES)).then(c => c.match(FUENTE_CSS).then(h => h || c.add(new Request(FUENTE_CSS, { mode: 'no-cors' })))).catch(() => {})
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FUENTES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // La página: abre al instante con la copia guardada y, si hay internet, la actualiza en segundo plano.
  // Así no se queda esperando a la red con señal débil o sin internet.
  if (req.mode === 'navigate') {
    const net = fetch(req).then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      return r;
    });
    e.respondWith(caches.match('./index.html').then(hit => hit || net));
    e.waitUntil(net.then(() => {}, () => {}));
    return;
  }

  // Tipografías: siempre de la caja guardada; solo se descargan la primera vez.
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open(FUENTES).then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
      return r;
    }))));
    return;
  }

  // Archivos de la app: copia guardada primero, y se actualiza en segundo plano.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
