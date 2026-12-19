// Uygulamanın çevrimdışı açılabilmesi için arayüz dosyalarını birlikte sakla.
const CACHE = 'kasko-v28';
const CORE = ['./','./index.html','./study.css','./focus.js','./reader.js','./learn.js','./study.js','./icon-180.png','./icon.svg','./logo.jpg',
  ...Array.from({length:10},(_,i)=>'./ek'+(i?i+1:'')+'.js')];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith('kasko-') && key!==CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET' || url.origin!==self.location.origin || url.pathname.startsWith('/api/'))return;
  const refresh=fetch(request).then(async response=>{
    if(response.ok){
      const cache=await caches.open(CACHE);
      await cache.put(request,response.clone()).catch(()=>{});
    }
    return response;
  });
  event.waitUntil(refresh.catch(()=>{}));
  event.respondWith((async()=>{
    const timeout=new Promise(resolve=>setTimeout(()=>resolve(null),2000));
    const result=await Promise.race([refresh,timeout]).catch(()=>null);
    if(result?.ok)return result;
    const cached=await caches.match(request,{ignoreSearch:true,cacheName:CACHE});
    return cached || result || refresh;
  })());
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
