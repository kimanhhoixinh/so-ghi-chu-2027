// Giữ sẵn khung của app trên máy để mở được cả khi mất mạng. Có mạng thì luôn lấy bản mới.
const NAME = 'so2027-khung', SHELL = ['./', 'config.js', 'google.js', 'zip.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : e.request;
  e.respondWith((async () => {
    const c = await caches.open(NAME), old = await c.match(key);
    if (font && old) return old;
    try { const r = await fetch(e.request, old ? { signal: AbortSignal.timeout(5000) } : {}); if (r.ok) c.put(key, r.clone()); return r; } catch (x) { if (old) return old; throw x; }
  })());
});
