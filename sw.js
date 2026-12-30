// Giữ sẵn khung của app trên máy để mở được cả khi mất mạng. Có mạng thì luôn lấy bản mới.
const NAME = 'so2027-khung-2', SHELL = ['./', 'config.js', 'google.js', 'zip.js', 'cn.js', 'cn-en.js', 'nguon.js', 'tomtat.js', 'quote.js', 'vui.js', 'lang.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : e.request;
  e.respondWith((async () => {
    const c = await caches.open(NAME), old = await c.match(key);
    if (font && old) return old;
    const o = { cache: 'no-cache' }; if (old) o.signal = AbortSignal.timeout(5000);
    const req = u.origin === location.origin ? new Request(e.request.url, o) : e.request;
    try { const r = await fetch(req, u.origin === location.origin ? undefined : o); if (r.ok) c.put(key, r.clone()); return r; } catch (x) { if (old) return old; throw x; }
  })());
});
