/* KASKO ek modülü 4 (ek4.js): simgeler, giriş kutlama düzeni, yeni sürüm uyarısı, deneme okuma. */
try{(function(){
if(window.__EK4)return;window.__EK4=1;
var WQ=matchMedia("(min-width:760px) and (orientation:landscape)");
IC.spark='<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>';
IC.mega='<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8 8 0 0 1 0 12"/>';
var st=document.createElement("style");st.textContent="#newver{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:800;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:16px;background:var(--ink);color:var(--card);box-shadow:0 8px 28px rgba(0,0,0,.35);font-size:.9rem;max-width:92vw}#newver b{display:block}#newver small{opacity:.75}#newver button{background:var(--card);color:var(--ink);border:0;border-radius:10px;padding:8px 14px;font-weight:700}#newver .x{background:transparent;color:inherit;padding:4px 8px;opacity:.7}";document.head.appendChild(st);

/* simgeler: Yapay zekâ ve Duyuru yap farklı olsun */
function setIcon(btn,name){var s=btn&&btn.querySelector("svg");if(!s)return;var t=document.createElement("div");t.innerHTML=ic(name,s.getAttribute("width")||24);if(t.firstChild)s.replaceWith(t.firstChild)}
setIcon($("nav2").querySelector('.wo[data-go="yz"]'),"spark");setIcon($("nav2").querySelector('.wo[data-act="annNewSide"]'),"mega");
var _mm=mMore;mMore=function(){_mm();[].forEach.call(document.querySelectorAll("#mdl .mi"),function(b){var t=(b.querySelector("span")||{}).textContent,n=t==="Yapay zekâ"?"spark":t==="Duyuru yap"?"mega":"";if(n)setIcon(b,n)})};
/* geniş ekranda "Daha fazla" sadece Ayarlar/Yönetici sekmesindeyken yansın */
var _ns=navSync;navSync=function(t){_ns(t);if(WQ.matches){var mb=$("nav2").querySelector('[data-go="more"]');if(mb)mb.classList.toggle("on",t==="yedek"||t==="admin")}};

/* giriş yapınca seviye/başarım/hedef kutlaması çıkmasın; sadece gerçek ilerlemede çıksın */
var LX=null,FIRST_T=0;
function hasData(){return!!((S.logs&&S.logs.length)||(S.tasks&&S.tasks.length)||(S.sorular&&S.sorular.length)||(S.denemeler&&S.denemeler.length))}
function sess(){if(!hasData()){LX=null;return false}if(LX===null){LX=xpOf();FIRST_T=Date.now();try{S.cfg.ach=S.cfg.ach||{};achList().forEach(function(a){if(a[3]>=a[4]&&!S.cfg.ach[a[0]])S.cfg.ach[a[0]]=T})}catch(e){}lsSet("yks-lv",String(lvOf(LX).l));return"first"}return true}
var _cb=checkAch;checkAch=function(){var s=sess();if(!s)return;if(s==="first"){_cb();return}var xp=xpOf(),big=xp<LX||xp-LX>300;lsSet("yks-lv",String(lvOf(big?xp:LX).l));LX=xp;_cb()};
if(typeof goalConfetti==="function"){var _gc=goalConfetti;goalConfetti=function(){var s=sess();if(!s)return;var a=arguments;_gc.apply(null,a)}}


})()}catch(err){console.warn("ek4.js",err)}

;(()=>{

 const el=k=>document.getElementById(k);
 const visible=k=>el(k)&&!el(k).classList.contains("hide");
 const shell=document.querySelector("#shell28>.wrap")||document.scrollingElement;
 const row=document.querySelector(".top2 .rowb");
 const icon=`<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none"><path d="M20 10a8.2 8.2 0 1 0-.5 5.3"/><path d="M20 4v6h-6"/></svg>`;
 row.insertAdjacentHTML("afterbegin",`<div id="status32"></div><button type="button" id="renew32" aria-label="Siteyi yenile" title="Siteyi yenile">${icon}</button>`);
 document.body.insertAdjacentHTML("beforeend",`<div id="pull32" hidden aria-hidden="true">${icon}<span>Yenilemek için çek</span></div>`);
 const style=document.createElement("style");style.textContent=".top2 .rowb:has(#status32),body #shell28 .top2 .rowb{display:grid;grid-template-columns:repeat(3,auto);justify-items:center;align-items:center;gap:4px 6px}\n#status32{grid-column:1/-1;justify-self:end;font-size:clamp(10px,2.8vw,12px);line-height:1.3;color:var(--mut);white-space:nowrap;padding:0 2px 2px}\n#status32 b{font-weight:650;color:var(--ink)}\n.top2 .rowb .state29{display:none!important}\n#renew32,#short32{position:relative;display:grid;place-items:center;color:var(--ink);background:var(--card);border:1px solid var(--line);padding:0;width:40px;height:40px;border-radius:50%;box-shadow:none}\n#renew32.available:after{content:\"\";position:absolute;right:0;top:0;background:var(--plot,var(--ink));width:9px;height:9px;border:2px solid var(--card);border-radius:50%}\n#renew32.working svg{animation:spin .85s linear infinite}\n#pull32:not([hidden]){position:fixed;display:flex;align-items:center;gap:8px;left:50%;top:calc(2px + env(safe-area-inset-top,0px));z-index:360;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:24px;padding:9px 15px;white-space:nowrap;font-size:.81rem;box-shadow:0 8px 24px #0002;pointer-events:none}\n#pull32 svg{color:var(--plot,var(--ink))}\nbody #newver{position:fixed;box-sizing:border-box;width:max-content;max-width:calc(100vw - 24px);padding:11px 12px 11px 16px;gap:9px;z-index:390}\nbody #newver small{display:block;line-height:1.35;margin-top:2px}\nbody #newver button{padding:10px}\nbody #newver button.x{padding:7px;font-size:20px}\n@media(max-width:480px){body .top2 h1{font-size:clamp(1.38rem,7vw,1.95rem);letter-spacing:-.02em}body .top2 .rowb #tmHdr,body .top2 .rowb .logo-btn,#renew32{width:37px;height:37px;padding:0}body .top2 .rowb #tmHdr svg{width:21px}}\nhtml.clock25 body #fsT:not(.hide){\n --plot:#fff;--e24:#fff;--ink:#fff;--mut:#ccc;--acc:#fff;--drop28:none;\n background:#000!important;color:#fff!important;gap:12px;\n padding:calc(78px + env(safe-area-inset-top)) max(10px,env(safe-area-inset-right),env(safe-area-inset-left)) calc(102px + env(safe-area-inset-bottom));font-variant-numeric:tabular-nums\n}\nhtml.clock25:root body #fsT #fsClock{\n width:max-content;max-width:none;white-space:nowrap;line-height:1.03;color:#fff!important;\n -webkit-text-fill-color:#fff!important;letter-spacing:-.055em;font-size:22.5vw;font-weight:650;\n font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,system-ui,sans-serif;flex:none\n}\nhtml.clock25:root body #fsT #fsNow,html.clock25:root body #fsT #k20-target{\n position:absolute;top:calc(env(safe-area-inset-top,0px) + 22px);display:block!important;left:0;right:0;text-align:center;font-size:clamp(1.25rem,4.8vw,1.85rem);line-height:1.2;font-weight:600;color:white!important\n}\nhtml.clock25:root body #fsT #k20-target{top:calc(env(safe-area-inset-top,0px) + 66px);font-size:clamp(.9rem,3.7vw,1.13rem);color:#ddd!important;font-weight:500}\nhtml.clock25:root body #fsT .k20-progress{background:#292929;height:4px;width:min(68vw,530px)}\nhtml.clock25:root body #fsT #k20-track{background:white!important}\nhtml.clock25:root body #fsT select#fsSubj{\n flex:none;width:auto;max-width:min(60vw,190px);min-width:0;min-height:34px!important;height:34px!important;line-height:1.2;\n appearance:auto!important;-webkit-appearance:menulist!important;font-size:14px!important;\n background:#131313!important;color:#fff!important;border:1px solid #3b3b3b!important;border-radius:12px;padding:4px 8px!important;text-align:center\n}\nhtml.clock25 body #fsT .fsb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:min(94vw,660px);margin:auto;gap:9px;padding:0;bottom:calc(20px + env(safe-area-inset-bottom,0px))}\nhtml.clock25:root body #fsT .fsb button{\n margin:0;border-radius:16px;background:#161616!important;color:white!important;line-height:1.22;\n padding:10px 4px;min-height:56px;font-size:clamp(1.02rem,2.1vw,1.2rem);border:1px solid #404040!important;font-weight:650\n}\nhtml.clock25:root body #fsT .fsb #fsTb{background:#fff!important;color:#000!important;border-color:#fff!important}\n@media(max-width:549px) and (min-height:480px){\n html.clock25 body #fsT .fsb{grid-template-columns:1fr 1fr;width:calc(100% - 32px)}\n html.clock25 body #fsT .fsb button{font-size:1.1rem}\n html.clock25 body #fsT:not(.hide){padding-bottom:calc(150px + env(safe-area-inset-bottom))}\n}\n@media(max-height:479px){\n html.clock25 body #fsT:not(.hide){padding:calc(38px + env(safe-area-inset-top)) max(10px,env(safe-area-inset-left),env(safe-area-inset-right)) calc(69px + env(safe-area-inset-bottom));gap:4px}\n html.clock25:root body #fsT #fsNow,html.clock25:root body #fsT #k20-target{top:calc(8px + env(safe-area-inset-top));width:auto;left:max(14px,env(safe-area-inset-left));right:auto;font-size:1rem;line-height:1.1}\n html.clock25:root body #fsT #k20-target{left:auto;right:max(14px,env(safe-area-inset-right));font-size:.9rem}\n html.clock25 body #fsT .fsb{bottom:calc(6px + env(safe-area-inset-bottom));width:min(84vw,630px)}\n html.clock25:root body #fsT .fsb button{min-height:46px}\n html.clock25:root body #fsT .k20-progress{margin:0}\n}\n@media(prefers-reduced-motion:reduce){#renew32.working svg{animation:none}}.rack32{display:flex;align-items:center;gap:7px;margin-top:5px}\nbody .top2 #short32{width:34px;height:34px;flex:none;border-radius:11px}\n.rack32 #today{margin:0;font-size:.79rem}\n#quickMenu32{margin:0;position:fixed;inset:0 auto 0 0;width:min(330px,87vw);height:100%;max-height:100%;border:0;background:var(--g1);color:var(--ink);overflow-y:auto;overscroll-behavior:none;padding:calc(env(safe-area-inset-top,0px) + 20px) 14px 24px calc(env(safe-area-inset-left,0px) + 14px);z-index:800}\n#quickMenu32::backdrop{background:#0008}\n#quickMenu32 header{display:flex;justify-content:space-between;align-items:center;font-size:1.15rem;margin:0 0 15px}\n#quickMenu32 button{background:var(--card);color:var(--ink);border:1px solid var(--line);font-size:1rem;box-shadow:none}\n#quickMenu32 header button{font-size:1.25rem;height:40px;width:40px;padding:0}\n#quickMenu32>button{width:100%;display:flex;align-items:center;gap:13px;min-height:54px;border-radius:15px;margin:7px 0;padding:12px 14px}\n#quickMenu32 button svg{color:var(--plot,var(--ink))}\nbody #nav2 button.on{color:var(--plot,var(--ink))}\n@media(min-width:760px) and (orientation:landscape){.top2 .rack32 #short32{display:none!important}}\n/* Motion on the active control only, no full-screen translations. */\nbody #shell28 .wrap>section:not(.hide),body .tabin,body #shell28 .wrap>section:not(.hide)>.card,body .tabin .card,body .tabin .task,body #mdl .v23-menu .mi{animation:none!important}\nbody .wrap .card,body #home2 .task,body .sheet{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nbody #nav2.e24-nav:before{transition:transform .15s ease-out}\nbody #nav2 button{transition:color .13s linear}\nbody #home2 .ky-glow{filter:none;opacity:.14}\nbody .v23-wide .mi,body .v23-wide .v23-cols{will-change:auto}\nbody #nav2 .wo{gap:10px}\nbody #nav2 .wo svg{flex-shrink:0}\nbody #nav2 .wo span{line-height:1.15}\n@media(pointer:coarse),(prefers-reduced-motion:reduce){body #nav2.e24-nav:before,body #nav2 button{transition:none}body .v23-in .v23-ring circle,body .v23-in .v23-chart i{animation:none!important}}\n";document.head.appendChild(style);
 function user(){
  const key=String(window.ME||"").trim().toLocaleLowerCase("tr-TR");
  const box=el("status32");
  box.hidden=!key;
  box.innerHTML="Medeni hâl · <b>"+(key==="talhagormez"||key==="eymen3169"?"Sevgili":"Bekâr")+"</b>";
 }
 user();new MutationObserver(user).observe(el("auth"),{attributes:true,attributeFilter:["class"]});
 const oldAccount=window.renderAcc;
 window.renderAcc=function(...args){const result=oldAccount.apply(this,args);user();return result};
 const persist=window.tmPersist;
 let observed=lsGet("yks-timer");
 window.tmPersist=function(){persist();observed=lsGet("yks-timer")};
 function restoreTimer(){
  const raw=lsGet("yks-timer");
  if(!raw||observed===raw)return;
  try{
   const s=JSON.parse(raw);
   if(!Number.isFinite(s.el)||s.el<0||typeof s.run!=="boolean"||(s.run&&!(s.t0>0)))return;
   Object.assign(T2,{run:s.run,t0:s.t0||0,el:s.el,subj:s.subj||"Genel çalışma",sd:s.sd,st:s.st,spans:s.spans||[]});
   observed=raw;syncInputs();tmLabel();tmTick()
  }catch{}
 }
 function syncInputs(){for(const key of ["fsSubj","tmSubj"]){const s=el(key);if(s&&s.options.length)s.value=T2.subj}}
 function defaultSubject(){
  if(T2.run||T2.el>0)return;
  T2.subj="Genel çalışma";T2.st=0;T2.sd="";syncInputs();tmPersist()
 }
 if(!T2.run&&!T2.el)defaultSubject();
 for(const fn of ["tmSave","tmReset"]){
  const original=window[fn];window[fn]=function(...args){const x=original.apply(this,args);defaultSubject();return x}
 }
 function protectClock(){
  if(lsGet("yks-timer")!==observed){restoreTimer();return}
  if(T2.run||T2.el)tmPersist()
 }
 window.addEventListener("storage",e=>{if(e.key==="yks-timer")restoreTimer()});
 window.addEventListener("pagehide",protectClock);
 window.addEventListener("pageshow",()=>{restoreTimer();tmTick()});
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden)protectClock();else{restoreTimer();tmTick()}
 });

 const here=new URL(location.href),param="_k32",fresh="_fresh32";
 let version=here.searchParams.get(param)||"",next="",ready=false,later=false,checking=false,loading=false;
 if(version||here.searchParams.has(fresh)){
  here.searchParams.delete(param);here.searchParams.delete(fresh);history.replaceState(history.state,"",here.href)
 }
 const drafts=new Set();
 let lastInput=Date.now(),lastChecked=0,applyId;
 function activity(){lastInput=Date.now()}
 for(const k of ["pointerdown","keydown","wheel","touchstart"])document.addEventListener(k,activity,{capture:true,passive:true});
 shell.addEventListener("scroll",activity,{passive:true});
 document.addEventListener("input",e=>{
  activity();const t=e.target;
  if(t.matches('textarea,[contenteditable=true],input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=date]):not([type=time])')){
   if((t.value||t.textContent||"").trim())drafts.add(t);else drafts.delete(t)
  }
 });
 function protectedView(){
  for(const t of drafts){
   if(!t.isConnected||!(t.value||t.textContent||"").trim())drafts.delete(t);
   else if(!t.closest(".hide"))return true
  }
  return !!(el("entry26")||el("quickMenu32")||el("ex24-welcome")||el("prnWrap")||window.dEditId||
   document.activeElement?.matches("textarea,input,select,[contenteditable=true]")||
   ["mdl","wk","a2","ws","fsT","auth"].some(visible)||
   Array.from(document.querySelectorAll('input[type=file]')).some(x=>x.files?.length&&!x.closest('.hide')))
 }
 function busy(){
  restoreTimer();
  return document.hidden||!navigator.onLine||window.T2?.run||window.pushing||!!lsGet("yks-dirty")||
   protectedView()||!!document.querySelector('#notice26,#gc,#achb')||!["plan","prog","ozet","sira","analiz"].includes(document.body.dataset.tab)
 }
 function banner(){
  if(later||!next)return;
  let node=el("newver");
  if(!node){
   node=document.createElement("div");node.id="newver";node.setAttribute("role","status");
   node.innerHTML='<div><b>Yeni sürüm hazır</b><small></small></div><button type="button" data-update32>Güncelle</button><button class="x" type="button" aria-label="Daha sonra" data-later32>×</button>';
   document.body.appendChild(node);
   node.querySelector("[data-update32]").onclick=()=>refresh(true);
   node.querySelector("[data-later32]").onclick=()=>{later=true;node.remove();el("renew32").classList.add("available")}
  }
  const line=!ready?"Güncelleme indiriliyor…":T2.run?"Sayaç durduğunda güncellenecek.":busy()?"İşin bitince güncellenecek.":"Boşta kaldığında otomatik uygulanacak.";
  if(node.querySelector("small").textContent!==line)node.querySelector("small").textContent=line
 }
 async function request(path,options={}){
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),12500);
  try{const r=await fetch(path,{cache:"no-store",signal:ac.signal,...options});if(!r.ok)throw Error("unavailable");return r}
  finally{clearTimeout(t)}
 }
 async function detect(){
  const r=await request("/api/version");
  const data=await r.json();if(!/^[a-z0-9_.-]{1,128}$/i.test(data.version||""))throw Error("version");
  return data.version
 }
 async function prepare(id){
  const worker=navigator.serviceWorker?.controller;
  if(!worker){
   const sources=["./index.html",...Array.from(document.querySelectorAll("script[src],link[rel=stylesheet]"),n=>n.src||n.href).filter(x=>new URL(x).origin===location.origin)];
   await Promise.all(sources.map(x=>request(x).then(r=>r.arrayBuffer())));
   return
  }
  await new Promise((resolve,reject)=>{
   const channel=new MessageChannel();
   const finish=ok=>{clearTimeout(stop);channel.port1.close();if(ok)resolve();else reject(Error("download"))};
   const stop=setTimeout(()=>finish(false),45000);
   channel.port1.onmessage=e=>finish(e.data===true);
   worker.postMessage({type:"KASKO_PREPARE",id},[channel.port2])
  });
 }
 function resetNotice(){
  el("newver")?.remove();el("renew32").classList.remove("available");ready=false;next="";later=false
 }
 async function check(force=false){
  if(window.preview24||document.hidden||!navigator.onLine||checking||loading||(!force&&Date.now()-lastChecked<15000))return;
  lastChecked=Date.now();checking=true;
  try{
   const id=await detect();
   if(!version)version=id;
   if(id===version){if(next)resetNotice();return}
   if(next!==id){resetNotice();next=id;banner()}
   if(ready)return;
   try{const reg=await navigator.serviceWorker?.getRegistration();await reg?.update()}catch{}
   await prepare(id);
   if(id!==await detect()){setTimeout(()=>check(true),800);return}
   ready=true;activity();banner();
   clearInterval(applyId);applyId=setInterval(()=>{
    if(!next||later){clearInterval(applyId);return}
    banner();
    if(ready&&!busy()&&!loading&&Date.now()-lastInput>30000)refresh(false)
   },3500)
  }catch{
   const line=el("newver")?.querySelector("small");if(line&&!ready)line.textContent="İndirme bağlantı gelince yeniden denenecek."
  }finally{checking=false}
 }
 window.__chkVer=()=>check(true);
 const onReturn=()=>{if(!document.hidden)check()};
 window.addEventListener("focus",onReturn);
 window.addEventListener("online",window.__chkVer);
 document.addEventListener("visibilitychange",onReturn);
 navigator.serviceWorker?.addEventListener("message",e=>{if(e.data?.type==="KASKO_CHECK")check(true)});
 setTimeout(()=>check(true),800);setInterval(onReturn,60000);
 async function refresh(manual){
  if(loading)return;
  if(window.preview24){toast("Önizleme · yenileme hareketi algılandı");return}
  if(!navigator.onLine){if(manual)toast("Çevrim dışısın. Bağlantıyı kontrol et.");return}
  if(manual&&protectedView()&&!confirm("Siteyi yenilersen açık formdaki kaydedilmemiş bilgiler kaybolabilir. Yenilensin mi?"))return;
  if(!manual&&(busy()||later||!ready))return;
  loading=true;el("renew32").classList.add("working");
  try{
   let id=ready?await detect().catch(()=>null):null;
   const staged=!!id&&id===next;
   if(!manual&&(!staged||busy()||later||Date.now()-lastInput<30000)){
    if(id&&id!==next)setTimeout(()=>check(true),500);
    loading=false;el("renew32").classList.remove("working");return
   }
   if(!staged)await request("./index.html?_fresh32="+Date.now(),{method:"HEAD"});
   protectClock();
   const u=new URL(location.href);
   u.searchParams.delete(fresh);u.searchParams.delete(param);
   if(staged)u.searchParams.set(param,id);else u.searchParams.set(fresh,String(Date.now()));
   location.replace(u.href)
  }catch{
   loading=false;el("renew32").classList.remove("working");activity();
   if(manual)toast("Bağlantı kurulamadı. Açık sayfan korundu.")
  }
 }
 el("renew32").onclick=()=>refresh(true);

 const gauge=el("pull32"),text=gauge.querySelector("span"),dial=gauge.querySelector('svg');
 let down=null;
 function finishPull(){down=null;gauge.hidden=true}
 function atTop(){return shell.scrollTop<=0&&window.scrollY<=0}
 shell.addEventListener("touchstart",e=>{
  finishPull();
  if(loading||e.touches.length!==1||!atTop()||window.visualViewport?.scale>1.05||["auth","fsT","mdl","wk","a2","ws"].some(visible))return;
  if(e.target.closest('input,textarea,select,button,a,[contenteditable],.ky-chart,.ky-days,.pg25-days,.v23-chart,canvas,video,[role=slider]'))return;
  for(let t=e.target;t&&t!==shell;t=t.parentElement)if((t.scrollWidth>t.clientWidth+2||t.scrollHeight>t.clientHeight+2)&&/auto|scroll/.test(getComputedStyle(t).overflow))return;
  const t=e.touches[0];down={x:t.clientX,y:t.clientY,id:t.identifier,vertical:false,ready:false}
 },{passive:true});
 shell.addEventListener("touchmove",e=>{
  if(!down)return;
  const t=e.touches[0];if(e.touches.length!==1||t.identifier!==down.id||!atTop())return finishPull();
  const dx=Math.abs(t.clientX-down.x),dy=t.clientY-down.y;
  if(!down.vertical&&Math.max(dx,Math.abs(dy))<12)return;
  if(dy<9||dy<dx*1.85)return finishPull();
  down.vertical=true;down.ready=dy>=94;
  gauge.hidden=dy<21;
  gauge.style.transform=`translate(-50%,${Math.min(dy*.46,56)}px)`;
  dial.style.transform=`rotate(${Math.min(360,dy*3.8)}deg)`;
  text.textContent=down.ready?"Yenilemek için bırak":"Yenilemek için çek"
 },{passive:true});
 shell.addEventListener("touchcancel",finishPull,{passive:true});
 shell.addEventListener("touchend",e=>{
  const t=e.changedTouches[0];
  const fire=down?.ready&&t&&t.identifier===down.id&&atTop()&&t.clientY-down.y>=90&&(t.clientY-down.y)>Math.abs(t.clientX-down.x)*1.85;
  finishPull();if(fire)refresh(true)
 },{passive:true});
 // Fit eight digits using the actual device font. Only measure on open and resize.
 let sizing=0;
 function fit(){
  sizing=0;
  if(!visible('fsT'))return;
  const face=el('fsClock'),pane=el('fsT');
  const width=pane.clientWidth,height=pane.clientHeight;
  if(!width||!height)return;
  face.style.fontSize="100px";
  const available=width-2*Math.max(9,parseFloat(getComputedStyle(pane).paddingLeft)||0);
  const fitWidth=available*100/Math.max(1,face.getBoundingClientRect().width);
  const extra=height<480?152:width<550?264:210;
  const size=Math.max(38,Math.floor(Math.min(fitWidth,(height-extra)/1.06)));
  face.style.fontSize=size+"px"
 }
 function size(){if(!sizing)sizing=requestAnimationFrame(fit)}
 new MutationObserver(size).observe(el('fsT'),{attributes:true,attributeFilter:["class"]});
 window.addEventListener("resize",size,{passive:true});
 window.visualViewport?.addEventListener("resize",size,{passive:true});
 if(visible('fsT'))size();

})();
