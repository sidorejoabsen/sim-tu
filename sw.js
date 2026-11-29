/* Service Worker SIM-TU v3.2 — jaringan diutamakan, cache sebagai cadangan.
   Tidak pernah menyentuh permintaan ke Google Apps Script (data selalu langsung ke server). */
const CACHE = 'simtu-shell-v3.2.0';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (!/^https?:$/.test(u.protocol)) return;
  if (/(^|\.)script\.google\.com$|(^|\.)googleusercontent\.com$/.test(u.hostname)) return;
  e.respondWith((async () => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    });
    net.catch(() => {});
    try { return await Promise.race([net, new Promise((_, rej) => setTimeout(rej, 8000))]); } catch (_) {}
    const hit = await caches.match(req);
    if (hit) return hit;
    try { return await net; } catch (_) {
      return req.mode === 'navigate' ? ((await caches.match('./index.html')) || Response.error()) : Response.error();
    }
  })());
});
