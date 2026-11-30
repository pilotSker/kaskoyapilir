// Hızlı açılış: önce ağ (2 sn), yavaşsa/çevrimdışıysa önbellek. Sayfaya ek.js eklenir. Bildirimler de burada gösterilir.
const C = 'kasko-v4';
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then((c) => c.addAll(['./', './index.html', './icon-180.png', './logo.jpg'])).catch(() => {}));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
async function inject(res) {
  try {
    const t = await res.text();
    const out = t.indexOf('ek.js') >= 0 ? t : t.replace('</body>', '<script src="ek.js" defer></script></body>');
    return new Response(out, { status: res.status, statusText: res.statusText, headers: { 'content-type': 'text/html; charset=utf-8' } });
  } catch (e) { return res; }
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const isPage = e.request.mode === 'navigate' || u.pathname === '/' || u.pathname.endsWith('/index.html');
  e.respondWith(
    caches.open(C).then(async (c) => {
      const fresh = fetch(e.request).then((r) => { if (r && r.ok) c.put(e.request, r.clone()); return r; });
      const timeout = new Promise((res) => setTimeout(() => res(null), 2000));
      let r = null;
      try { r = await Promise.race([fresh, timeout]); } catch (err) {}
      if (!r) r = (await c.match(e.request, { ignoreSearch: true })) || (await fresh);
      return isPage && r && r.ok ? inject(r) : r;
    })
  );
});
self.addEventListener('push', (e) => {
  let d = { title: 'KASKO YKS', body: '' };
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title, { body: d.body, icon: 'icon-180.png', badge: 'icon-180.png', data: { url: d.url || './' } }),
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => l.forEach((c) => c.postMessage({ type: 'push', title: d.title, body: d.body }))),
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
    for (const c of l) if ('focus' in c) return c.focus();
    return clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
