// ============================================================
// SERVICE WORKER - BAR - PROGETTO: caffe-museo
// Cache separata dal mercato: NON mettere qui espositore.html
// o manifest del mercato. Solo file del bar.
// Da mettere nella STESSA cartella dell'index.html del bar.
// ============================================================
const CACHE = 'caffe-museo-v1';
const ASSETS = [
  './',
  'index.html'
  // Se nella cartella del bar ci sono anche questi file,
  // aggiungili qui togliendo il commento:
  // 'manifest.json',
  // 'icon-192.png',
  // 'icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rete per prima (dati sempre aggiornati), cache se non c'e' rete.
// Le richieste a Firebase (altro dominio) non vengono intercettate:
// passano sempre dirette, cosi' la sincronizzazione resta in tempo reale.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const cp = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, cp));
      return r;
    }).catch(() =>
      caches.match(e.request, { ignoreSearch: true })
        .then(m => m || caches.match('index.html'))
    )
  );
});
