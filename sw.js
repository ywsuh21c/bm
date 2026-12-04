const C = 'bm';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'app.bin', 'icon-180.png', 'favicon.png']))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === location.origin, font = /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(u.hostname);
  if (!(own || font) || /ver\.txt$/.test(u.pathname) || r.cache === 'reload' || r.cache === 'no-store') return;
  const k = own ? u.origin + u.pathname : r;
  e.respondWith(caches.open(C).then(async (c) => {
    const hit = await c.match(k);
    const net = fetch(r).then((x) => { if (x && (x.ok || x.type === 'opaque')) c.put(k, x.clone()); return x; }).catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }));
});
