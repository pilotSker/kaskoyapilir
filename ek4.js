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
 const style=document.createElement("style");style.textContent=".top2 .rowb:has(#status32),body #shell28 .top2 .rowb{display:grid;grid-template-columns:repeat(2,auto);justify-items:center;align-items:center;gap:4px 6px}\n#status32{grid-column:1/-1;justify-self:end;font-size:clamp(10px,2.8vw,12px);line-height:1.3;color:var(--mut);white-space:nowrap;padding:0 2px 2px}\n#status32 b{font-weight:650;color:var(--ink)}\n.top2 .rowb .state29{display:none!important}\n#renew32{position:relative;display:grid;place-items:center;color:var(--ink);background:var(--card);border:1px solid var(--line);padding:0;width:40px;height:40px;border-radius:50%;box-shadow:none}\n#renew32.available:after{content:\"\";position:absolute;right:0;top:0;background:var(--plot,var(--ink));width:9px;height:9px;border:2px solid var(--card);border-radius:50%}\n#renew32.working svg{animation:spin .85s linear infinite}\n#pull32:not([hidden]){position:fixed;display:flex;align-items:center;gap:8px;left:50%;top:calc(2px + env(safe-area-inset-top,0px));z-index:360;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:24px;padding:9px 15px;white-space:nowrap;font-size:.81rem;box-shadow:0 8px 24px #0002;pointer-events:none}\n#pull32 svg{color:var(--plot,var(--ink))}\nbody #newver{position:fixed;box-sizing:border-box;width:max-content;max-width:calc(100vw - 24px);padding:11px 12px 11px 16px;gap:9px;z-index:390}\nbody #newver small{display:block;line-height:1.35;margin-top:2px}\nbody #newver button{padding:10px}\nbody #newver button.x{padding:7px;font-size:20px}\n\n#renew32{display:none}\n@media(min-width:760px) and (orientation:landscape){\n body #shell28 .top2 .rowb{grid-template-columns:repeat(3,auto)}\n #renew32{display:grid}\n}\nhtml.clock25:root body #fsT:not(.hide){background:#000!important;color:#fafafa;padding:0;gap:0;justify-content:center;align-items:center}\nhtml.clock25:root body #fsT #fsClock{font-size:min(22vw,9rem,35vh);font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:normal;color:#fafafa!important;white-space:nowrap}\nhtml.clock25:root body #fsT #fsNow{display:block;top:calc(24px + env(safe-area-inset-top,0px));color:#98989f;font-size:1.6rem;font-weight:600}\nhtml.clock25 #fsNow::after{content:attr(data-total)}\nhtml.clock25 #fsT :is(#fsSubj,.k20-progress,#k20-target){display:none!important}\nhtml.clock25:root body #fsT .fsb{bottom:calc(28px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:0 16px}\nhtml.clock25:root body #fsT .fsb button{padding:14px 22px;font-size:1rem;border-radius:12px;background:rgba(255,255,255,.1)!important;color:#fafafa!important;border:1px solid rgba(255,255,255,.12)}\nhtml.clock25:root body #fsT .fsb #fsTb{background:white!important;color:black!important;border-color:white}\n@media(max-height:410px){\n html.clock25:root body #fsT #fsNow{top:calc(6px + env(safe-area-inset-top,0px));font-size:1.15rem}\n html.clock25:root body #fsT .fsb{bottom:calc(6px + env(safe-area-inset-bottom,0px))}\n html.clock25:root body #fsT .fsb button{padding:10px 14px}\n}\nbody[data-tab=plan] #home2 .e24-run .k20-dial .e24-sweep{display:block!important;animation:drive36 3.45s linear infinite normal!important}\nhtml.clock25 body #home2 .e24-run .k20-dial .e24-sweep{display:none!important}\n";document.head.appendChild(style);
 function user(){
  const key=String(window.ME||"").trim().toLocaleLowerCase("tr-TR");
  const box=el("status32");
  box.hidden=!key;
  const bold=document.createElement('b');
  bold.textContent=lsGet("kasko-status42-"+key)||fallback42(key);
  box.replaceChildren(document.createTextNode("Medeni hâl · "),bold)
 }
 function fallback42(key){return key==="talhagormez"||key==="eymen3169"?"Sevgili":"Bekâr"}
 window.updateStatus42=function(account,value){
  const key=String(account).trim().toLowerCase();
  lsSet("kasko-status42-"+key,value);
  if(key===String(window.ME||"").trim().toLowerCase())user()
 };
 window.statusEditor42=function(x){
  const missing=typeof x.status42!=="string";
  return '<div class="card statusEdit42"><label for="statusText42">Medeni hâl</label><div class="row"><input id="statusText42" type="text" maxlength="80" autocomplete="off" placeholder="'+fallback42(x.u)+'" value="'+esc(x.status42||'')+'"'+(missing?' disabled':'')+'><button type="button" id="statusSave42" class="sm"'+(missing?' disabled':'')+'>Kaydet</button></div><small role="status">'+(missing?'Sunucuda güncel appscript.js henüz etkin değil.':'Boş kaydedersen varsayılan değer geri gelir.')+'</small></div>'
 };
 document.addEventListener("click",async e=>{
  const btn=e.target.closest("#statusSave42");
  if(!btn||btn.disabled)return;
  const x=AD.u?.find(row=>row.u===AD.view),input=el("statusText42");
  if(!x||!input)return;
  const note=btn.parentElement.nextElementSibling;
  btn.disabled=input.disabled=true;note.textContent="Kaydediliyor…";
  try{
   const res=await api('admin_status',{pw:AD.pw,user:x.u,value:input.value.trim()});
   if(!res.ok||typeof res.status42!=="string")throw Error(res.error||"Kaydedilemedi.");
   x.status42=input.value=res.status42;
   window.updateStatus42(x.u,res.status42);
   note.textContent="Kaydedildi · "+(res.status42||fallback42(x.u))
  }catch(err){note.textContent=err.message||"Kaydedilemedi."}
  finally{btn.disabled=input.disabled=false}
 });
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
   if((s.owner&&s.owner!==(ME||lsGet("yks-user")))||!Number.isFinite(s.el)||s.el<0||typeof s.run!=="boolean"||(s.run&&!(s.t0>0)))return;
   Object.assign(T2,{run:s.run,t0:s.t0||0,el:s.el,subj:s.subj||"Genel çalışma",sd:s.sd,st:s.st,spans:s.spans||[]});
   observed=raw;syncInputs();tmLabel();tmTick()
  }catch{}
 }
 function syncInputs(){for(const key of ["fsSubj","tmSubj"]){const s=el(key);if(s&&s.options.length)s.value=T2.subj}}
 function defaultSubject(){
  if(T2.run||T2.el>0)return;
  T2.subj="Genel çalışma";T2.st=0;T2.sd="";syncInputs();tmPersist()
 }
 let clockOwner42=window.ME||lsGet("yks-user")||"";
 window.restoreClockOwner42=function(account){
  if(!account||clockOwner42===account)return;
  clockOwner42=account;
  let draft;
  try{draft=JSON.parse(lsGet("yks-clock42-"+account)||"null")}catch{}
  Object.assign(T2,{run:false,t0:0,el:0,subj:"Genel çalışma",sd:"",st:0,spans:[]});
  if(draft?.owner===account&&Number.isFinite(draft.el)&&draft.el>=0&&(!draft.run||draft.t0>0)){
   Object.assign(T2,{run:!!draft.run,t0:draft.t0||0,el:draft.el,subj:draft.subj||"Genel çalışma",sd:draft.sd,st:draft.st,spans:draft.spans||[]})
  }
  tmPersist();syncInputs();tmLabel();tmTick()
 };
 if(!T2.run&&!T2.el)defaultSubject();
 for(const fn of ["tmSave","tmReset"]){
  const original=window[fn];window[fn]=function(...args){const x=original.apply(this,args);defaultSubject();return x}
 }
 function protectClock(){
  if(lsGet("yks-timer")!==observed){restoreTimer();return}
  if(T2.run||T2.el)tmPersist()
 }
 window.addEventListener("storage",e=>{if(e.key==="yks-timer")restoreTimer()});
 // The clock is timestamp-based. Keep a local checkpoint, never add partial time to totals.
 setInterval(()=>{if(T2.run&&!document.hidden)protectClock()},30000);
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
  return !!(el("entry26")||el("ex24-welcome")||el("prnWrap")||window.dEditId||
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
  if(e.cancelable)e.preventDefault();
  down.vertical=true;down.ready=dy>=94;
  gauge.hidden=dy<21;
  gauge.style.transform=`translate(-50%,${Math.min(dy*.46,56)}px)`;
  dial.style.transform=`rotate(${Math.min(360,dy*3.8)}deg)`;
  text.textContent=down.ready?"Yenilemek için bırak":"Yenilemek için çek"
 },{passive:false});
 shell.addEventListener("touchcancel",finishPull,{passive:true});
 shell.addEventListener("touchend",e=>{
  const t=e.changedTouches[0];
  const fire=down?.ready&&t&&t.identifier===down.id&&atTop()&&t.clientY-down.y>=90&&(t.clientY-down.y)>Math.abs(t.clientX-down.x)*1.85;
  finishPull();if(fire)refresh(true)
 },{passive:true});
 const target=el("k20-target"),clockHeader=el("fsNow");
 if(target&&clockHeader){
  const updateTotal=()=>{
   const total=target.textContent.split(" / ")[0].trim();
   clockHeader.dataset.total=total?" · "+total:"";
  };
  updateTotal();
  new MutationObserver(updateTotal).observe(target,{childList:true,characterData:true,subtree:true});
 }
})();
