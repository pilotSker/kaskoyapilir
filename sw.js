const CACHE="kasko-v32", STAGING="kasko-v32-stage";
const CORE=["./","./index.html","./study.css","./focus.js","./reader.js","./learn.js","./study.js","./icon-180.png","./icon.svg","./logo.jpg",
 ...Array.from({length:10},(_,i)=>'./ek'+(i?i+1:'')+'.js')];
const assets=CORE.filter(x=>/\.(css|js)$/.test(x));
const origin=self.location.origin;
const fileUrl=name=>new URL(name,self.registration.scope);
const assetNames=new Set(assets.map(x=>fileUrl(x).pathname));
const home=fileUrl("./"),index=fileUrl("./index.html");
const fresh=url=>fetch(url,{cache:"no-store"});
const tag=(url,v)=>{const u=new URL(url);u.searchParams.set("_k32",v);return u.href};
const valid=v=>v&&/^[a-z0-9_.-]{1,128}$/i.test(v);
self.addEventListener("install",e=>{
 e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(CORE.map(x=>new Request(fileUrl(x),{cache:"reload"})));
  await self.skipWaiting()
 })())
});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(/^kasko-v\d+(-stage)?$/.test(name)&&name!==CACHE&&name!==STAGING)await caches.delete(name);
 await self.clients.claim();
 const clients=await self.clients.matchAll({type:"window"});
 clients.forEach(c=>c.postMessage({type:"KASKO_CHECK"}))
})()));
// Stage a complete release separately. Never mix failed downloads into the working cache.
const jobs=new Map();
async function stage(id){
 const c=await caches.open(STAGING);
 const stamp=tag(index,id);
 if(await c.match(stamp))return;
 const names=assets.slice(),html=await fresh(index.href);
 if(!html.ok||!html.headers.get("content-type")?.includes("text/html"))throw Error("index");
 const markup=await html.text();
 if(!markup.includes('id="nav2"'))throw Error("unexpected index");
 // Read the new HTML so additional scripts included by a future update are fetched too.
 const page=markup.replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=["'])([^"']+\.(?:css|js))(["'])/gi,(m,start,file,last)=>{
  const u=new URL(file,home);
  if(u.origin!==origin||u.pathname.startsWith("/api/"))return m;
  const name=u.pathname;
  if(!names.some(x=>fileUrl(x).pathname===name))names.push(name);
  return start+tag(u,id)+last
 });
 async function worker(){
  while(names.length){
   const u=fileUrl(names.shift()),r=await fresh(u.href);
   if(!r.ok||r.headers.get("content-type")?.includes("text/html"))throw Error("asset");
   await c.put(tag(u,id),r)
  }
 }
 await Promise.all([worker(),worker(),worker(),worker()]);
 await c.put(stamp,new Response(page,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}));
 const keys=await c.keys();
 for(const key of keys)if(new URL(key.url).searchParams.get("_k32")!==id)await c.delete(key)
}
self.addEventListener("message",e=>{
 const id=e.data?.id,port=e.ports?.[0];
 if(e.data?.type!=="KASKO_PREPARE"||!valid(id)||!port)return;
 if(!jobs.has(id))jobs.set(id,stage(id).finally(()=>jobs.delete(id)));
 e.waitUntil(jobs.get(id).then(()=>port.postMessage(true),()=>port.postMessage(false)))
});
self.addEventListener("fetch",e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=="GET"||u.origin!==origin||u.pathname.startsWith("/api/")||req.headers.has("range"))return;
 const isDoc=req.mode==="navigate"&&(u.pathname===home.pathname||u.pathname===index.pathname);
 const id=u.searchParams.get("_k32");
 const path=isDoc?index.href:u.origin+u.pathname;
 if(!isDoc&&!CORE.some(x=>fileUrl(x).pathname===u.pathname)&&!(valid(id)&&/\.(js|css)$/.test(u.pathname)))return;
 e.respondWith((async()=>{
  if(valid(id)){
   const ready=await caches.match(tag(path,id),{cacheName:STAGING}).catch(()=>null);
   if(ready){
    try{await (await caches.open(CACHE)).put(path,ready.clone())}catch{}
    return ready
   }
  }
  // Manual refresh must not race a stale two-second fallback.
  try{
   const res=await fresh(req);
   if(!res.ok){if(res.status>=500)throw Error("server");return res}
   if(!res.redirected)try{await (await caches.open(CACHE)).put(path,res.clone())}catch{}
   return res
  }catch{
   if(!u.searchParams.has("_fresh32")){
    const fallback=await caches.match(path,{cacheName:CACHE});
    if(fallback)return fallback
   }
   return Response.error()
  }
 })())
})
;
self.addEventListener('push', (e) => {
  let d = { title: 'KASKO YKS', body: '' };
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title, { body: d.body, tag: d.tag || undefined, icon: 'icon-180.png', badge: 'icon-180.png', data: { url: d.url || './' } }),
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => l.forEach((c) => c.postMessage({ type: 'push', tag: d.tag, title: d.title, body: d.body }))),
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
    for (const c of l) if ('focus' in c) { if(e.notification.data?.url==='./#defter35')c.postMessage({type:'openNote35'});return c.focus() }
    return clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
