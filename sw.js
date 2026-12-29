// Vroum Service sans réseau : dernière version d'abord, copie locale si le réseau manque ou tarde.
const CACHE = 'vroum-v1', WAIT = 3000;
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  ...['barlow-latin-500', 'barlow-latin-600', 'barlow-condensed-latin-600', 'barlow-condensed-latin-700'].map(f => `fonts/${f}-normal.woff2`)];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))));
});
// Le stockage est partagé avec les autres pages de la même adresse : ne supprimer que les siens.
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('vroum-') && n !== CACHE).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : url.origin + url.pathname;
  // Polices et icônes ne changent pas : copie locale directe.
  if (/\.(woff2|png)$/.test(url.pathname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(r => r || fetch(e.request)));
    return;
  }
  // no-store : sinon une requête restée pendue bloquerait les suivantes.
  const net = fetch(url.href, { cache: 'no-store' }).then(async r => {
    if (r.ok) { const copy = r.clone(); await caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await caches.open(CACHE).then(c => c.match(key));
    if (!saved) return net;
    const late = new Promise(ok => setTimeout(ok, WAIT, null));
    const r = await Promise.race([net.catch(() => null), late]);
    return r && r.ok ? r : saved;
  })());
});
