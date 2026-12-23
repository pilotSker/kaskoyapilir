/* KASKO ek modülü 6 (ek6.js): özet ve PDF, ekran süresi, ödev sonuç düzeni, sayaç bildirimi, giriş ekranı gizliliği, animasyon düzeni. */
try{(function(){
if(window.__EK6)return;window.__EK6=1;
function pad(n){return("0"+n).slice(-2)}
IC.phone='<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>';
var st=document.createElement("style");st.textContent=[
".task.done .t div{text-decoration:none!important}",
".bar i,.pd .pb,.task{animation:none!important}input[type=checkbox]:checked:not(.popck){animation:none!important}#nav2 button.on svg{animation:none!important}",
"html,body{overscroll-behavior-y:none}@media (min-width:760px) and (orientation:landscape){#nav2{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;top:0!important;bottom:0!important;height:auto!important;background:var(--card)!important;overflow-y:auto;overscroll-behavior:none;transform:translateZ(0)}#nav2 button{padding:clamp(4px,1.15vh,9px) 14px!important}.sb-brand{padding-bottom:clamp(4px,1vh,14px)!important}}",
"body.lockd .wrap,body.lockd #nav2,body.lockd #toast,body.lockd .top2,body.lockd #newver,body.lockd #achb{visibility:hidden!important}",
".bm-pod{align-items:end}.bm-p{display:flex;flex-direction:column;align-items:center;padding-bottom:64px!important}.bm-p.p1{min-height:270px}.bm-p.p2{min-height:232px}.bm-p.p3{min-height:200px}.bm-p button{position:absolute!important;top:8px;left:8px;margin:0!important}.bm-p .bm-rk{top:auto!important;right:auto!important;left:50%;bottom:12px;transform:translateX(-50%);width:46px;height:46px;font-size:1.4rem;border-radius:14px}",
/* özet / PDF önizleme */
"#prnWrap{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.55);overflow:auto;padding:16px}#prnWrap .bar0{position:sticky;top:0;display:flex;gap:8px;justify-content:center;margin-bottom:12px;z-index:1}",
"#prnDoc{background:#fff;color:#111;max-width:820px;margin:0 auto;padding:22px 24px;border-radius:12px;font:13px/1.45 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}",
"#prnDoc .ph{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:10px;margin-bottom:14px}#prnDoc .pt{font-size:22px;font-weight:800}#prnDoc .ps{color:#555;margin-top:2px}#prnDoc .pl{font-weight:800;letter-spacing:.06em}",
"#prnDoc .pk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}#prnDoc .pb2{border:1px solid #ccc;border-radius:10px;padding:10px;text-align:center}#prnDoc .pb2 b{display:block;font-size:20px}#prnDoc .pb2 span{color:#555;font-size:11px}",
"#prnDoc h4{margin:14px 0 6px;font-size:14px;border-bottom:1px solid #ddd;padding-bottom:3px}#prnDoc .pr{display:flex;align-items:center;gap:8px;padding:3px 0;border-bottom:1px dotted #e3e3e3;break-inside:avoid}#prnDoc .pr .n{width:120px;flex:none}#prnDoc .pr .b{flex:1;height:8px;background:#e5e5e5;border-radius:6px;overflow:hidden}#prnDoc .pr .b i{display:block;height:100%;background:#222}#prnDoc .pr .v{width:150px;flex:none;text-align:right}",
"#prnDoc .pg{break-inside:avoid}#prnDoc .pf{margin-top:16px;color:#777;font-size:11px;text-align:right}#prnDoc .sb{color:#666;font-size:11px;padding:0 0 5px}#prnDoc .pnote{color:#444;margin:-4px 0 12px}#prnWrap .bar0{flex-wrap:wrap;align-items:center}#prnWrap .bar0 input,#prnWrap .bar0 select{max-width:190px;padding:8px 10px;border-radius:10px;border:0}",
"@media print{body.printing>*:not(#prnWrap){display:none!important}body.printing #prnWrap{position:static!important;inset:auto!important;background:#fff!important;padding:0!important;overflow:visible!important}#prnWrap .bar0{display:none!important}#prnDoc{max-width:none!important;border-radius:0!important;padding:0!important;margin:0!important}html,body{background:#fff!important}body::before,body::after{display:none!important}@page{size:A4;margin:12mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important}}",
".scrrow{display:flex;gap:6px;margin-bottom:6px}.scrrow input[type=text]{flex:1;min-width:0}.scrrow input[type=number]{width:84px}"
].join("");document.head.appendChild(st);

/* ödev ekle listesinde Paragraf en üstte */
var _dl=DERSL;DERSL=function(){return["Paragraf"].concat(_dl().filter(function(x){return x!=="Paragraf"}))};
[].forEach.call(document.querySelectorAll("select"),function(s){var f=s.options[0];if(f&&f.textContent==="TYT Türkçe"&&![].some.call(s.options,function(o){return o.textContent==="Paragraf"})){var o=document.createElement("option");o.textContent="Paragraf";s.insertBefore(o,f)}});

/* soru sayısı girilip sonuç girilmediyse: boş değil, "çözüldü" sayılır */
function qEntry(k,ders,n){return{id:Date.now()+Math.floor(Math.random()*1e6),date:resultDate(k),ders:ders||"Genel",n:n,d:null,b:0,rk:k,auto:1}}
(function(){if(!S.cfg.autoQ){S.tasks.forEach(function(t){if(t.done)t._aq=1});S.cfg.autoQ=1}})();
function syncAuto(){var ch=false;S.tasks.forEach(function(t){var k="t"+t.id,has=S.sorular.some(function(s){return s.rk===k});
 if(t.done&&t.n>0&&!t._aq&&!has&&!(S.res[k]&&(S.res[k].d+S.res[k].y+(S.res[k].b||0)>0))){S.sorular.push(qEntry(k,t.subj,t.n));t._aq=1;ch=true}
 else if(!t.done&&t._aq){S.sorular=S.sorular.filter(function(s){return!(s.rk===k&&s.auto)});delete t._aq;ch=true}});if(ch){save();rr()}}
document.addEventListener("change",function(e){var t=e.target;if(t&&t.hasAttribute&&t.hasAttribute("data-c"))setTimeout(syncAuto,0)});
var _rt=resTxt;resTxt=function(k){var s=_rt(k),o=S.res[k];if(s&&!(o&&o.unk))return s;var e=S.sorular.filter(function(x){return x.rk===k&&x.d==null})[0];return e?" · "+e.n+" soru çözüldü":s};
var _at=addTaskV2;addTaskV2=function(){var yap=$("mSt")&&$("mSt").value==="1",d=$("mRd").value,y=$("mRy").value,b=$("mRb").value,n=parseInt($("mN").value,10)||0;
 if(yap&&n>0&&d===""&&y===""&&b===""){var ders=$("mD").value,ti=$("mT").value.trim();if(!ders&&!ti){alert("Ders seç ya da ödev adı yaz.");return}if(!ti)ti=ders+" ödevi";
  var t={id:Date.now(),title:ti,subj:ders,due:$("mDue").value||T,done:true,n:n,_aq:1};S.tasks.push(t);S.sorular.push(qEntry("t"+t.id,ders,n));save();closeModal();rr();return}
 _at()};
var _sr=saveRes;saveRes=function(k){var N=$("xN")?parseInt($("xN").value,10)||0:0;
 if(N>0&&$("xD").value===""&&$("xY").value===""&&$("xB").value===""){var i=resInfo(k);if(!i)return;var dk=parseInt($("xK").value,10)||0;clearRes(k);S.res[k]={d:0,y:0,b:0,dk:dk,n:N,unk:1};S.sorular.push(qEntry(k,i.ders,N));if(dk>0)S.logs.push({date:resultDate(k),subj:i.ders||GENEL,sec:dk*60,rk:k});markDone(k);save();closeModal();rr();return}
 _sr(k)};
window.doneQuestions25=function(k){var i=resInfo(k);if(i&&i.n>0&&!S.sorular.some(function(s){return s.rk===k})){S.sorular.push(qEntry(k,i.ders,i.n));var t=S.tasks.filter(function(x){return"t"+x.id===k})[0];if(t)t._aq=1;}};

/* giriş ekranı açıkken arkadaki uygulama görünmesin */
function lockSync(){var a=$("auth");document.body.classList.toggle("lockd",!!a&&!a.classList.contains("hide"))}
if($("auth")){new MutationObserver(lockSync).observe($("auth"),{attributes:true,attributeFilter:["class","style"]});lockSync()}

/* Check immediately on resume and at each two hour mark. */

let sending32=false,retry32=0;
let revision34=0,offline34=null;
function schedule34(){
 if(window.preview24||window.demoApi||!window.T2||!getToken())return;
 const start=Number(T2.st||T2.t0||Date.now());
 const running=!!T2.run,elapsed=Math.max(0,tmNow()),who=window.ME||'';
 const revision=revision34=Math.max(revision34+1,Date.now());
 const state={start,running,revision,elapsed};
 const key="yks-mola34-"+who;
 if(!running)lsSet(key,'');
 const ready=r=>{
  if(revision!==revision34||who!==(window.ME||''))return;
  if(!r?.ok){offline34=r?.disabled?null:state;if(r?.disabled)lsSet(key,"");return}
  offline34=null;lsSet(key,running?String(start):"")
 };
 fetch(vbase()+"/api/mola",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json","x-token":getToken()},body:JSON.stringify(state)}).then(r=>r.json()).then(ready).catch(()=>ready(null))
}
for(const k of ['tmToggle','tmSave','tmReset']){
 const old=window[k];window[k]=function(...args){
  const running=T2.run,el=T2.el;const result=old.apply(this,args);
  if(T2.run!==running||T2.el!==el)schedule34();
  return result
 }
}
function resume34(){
 if(document.hidden)return;
 if(offline34||window.T2?.run&&lsGet("yks-mola34-"+(window.ME||""))!==String(T2.st||T2.t0))schedule34()
}
setTimeout(resume34,3500);
document.addEventListener('visibilitychange',resume34);
window.addEventListener('online',resume34);
navigator.serviceWorker?.addEventListener("message",e=>{if(e.data?.tag?.startsWith("mola-")&&T2.run)lsSet("yks-t2h-"+(window.ME||""),String(T2.st||T2.t0)+":"+Math.floor(tmNow()/7200))});

async function remind32(){
 if(sending32||!window.T2?.run||!getToken()||!navigator.onLine||Date.now()<retry32||window.preview24)return;
 const n=Math.floor(tmNow()/7200);
 if(n<1||lsGet("yks-mola34-"+(window.ME||""))===String(T2.st||T2.t0))return;
 const who=window.ME||"",key=String(T2.st||T2.t0)+":"+n;
 const slot="yks-t2h-"+who;
 if(lsGet(slot)===key||lsGet("yks-t2h")===key)return;
 sending32=true;
 const attempt=async()=>{
  if(lsGet(slot)===key)return;
  const stop=new AbortController(),wait=setTimeout(()=>stop.abort(),20000);
  try{
   const response=await fetch(vbase()+"/api/poke",{method:"POST",keepalive:true,signal:stop.signal,headers:{"Content-Type":"application/json","x-token":getToken()},body:JSON.stringify({to:"self",kind:"timer",msg:`Sayaç ${n*2} saat oldu. Küçük bir mola ver, su iç.`})});
   if(response.ok&&(await response.json()).ok){lsSet(slot,key);retry32=0}
   else retry32=Date.now()+120000;
  }finally{clearTimeout(wait)}
 };
 try{
  if(navigator.locks?.request)await navigator.locks.request("kasko-mola",attempt);
  else await attempt()
 }catch{retry32=Date.now()+60000}finally{sending32=false}
}
setInterval(()=>{if(!document.hidden&&window.T2?.run){remind32();if(offline34&&Date.now()-revision34>60000)resume34()}},30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)remind32()});
window.addEventListener("pageshow",remind32);
window.addEventListener("online",()=>{retry32=0;remind32()});


/* özet: günlük süre + soru, ödev yoksa gizle, ekran süresi */
function dayName(d){return new Date(d+"T12:00:00").toLocaleDateString("tr-TR",{weekday:"short",day:"numeric",month:"short"})}
function dayRows(rg){var d0=rg.from,d1=rg.to<T?rg.to:T,rows=[];if(d0>d1)return rows;var qm={};S.sorular.forEach(function(s){qm[s.date]=(qm[s.date]||0)+s.n});
 for(var d=d0,i=0;d<=d1&&i<800;d=nextDay(d),i++)rows.push({a:dayName(d),m:minsOn(d),q:qm[d]||0,e:(S.ekran&&S.ekran[d])?S.ekran[d].m:null,d:d});
 if(rows.length>35){var g=[];for(var k=0;k<rows.length;k+=7){var c=rows.slice(k,k+7);g.push({a:dayName(c[0].d)+" – "+dayName(c[c.length-1].d),m:sum(c,function(x){return x.m}),q:sum(c,function(x){return x.q}),e:c.some(function(x){return x.e!=null})?sum(c,function(x){return x.e||0}):null})}rows=g.slice(-12)}return rows}
function scrIn(rg){var o=[];Object.keys(S.ekran||{}).sort().forEach(function(d){if(d>=rg.from&&d<=rg.to)o.push({d:d,m:S.ekran[d].m,apps:S.ekran[d].apps||[]})});return o}
function scrApps(list){var m={};list.forEach(function(x){x.apps.forEach(function(a){m[a.ad]=(m[a.ad]||0)+a.dk})});return Object.keys(m).map(function(k){return{ad:k,dk:m[k]}}).sort(function(a,b){return b.dk-a.dk}).slice(0,6)}
function enhanceOzet(){var out=$("ozOut"),card=out&&out.querySelector(".card");if(!card)return;var rg=prange(OZ.p);
 [].forEach.call(card.querySelectorAll(".stat"),function(t){var sp=t.querySelector("span"),b=t.querySelector("b");if(sp&&b&&sp.textContent==="Biten ödev"&&/\/0$/.test(b.textContent.trim()))t.remove()});
 [].forEach.call(card.querySelectorAll("h3"),function(h){if(h.textContent==="Yapılmayan ödevler"){var nx=h.nextElementSibling;if(nx&&nx.classList.contains("empty")){nx.remove();h.remove()}}});
 var rows=dayRows(rg).filter(function(r){return r.m>0||r.q>0}),mx=Math.max.apply(null,rows.map(function(r){return r.m}).concat([1])),html="";
 if(rows.length)html+='<h3>Günlük çalışma ve soru</h3>'+rows.map(function(r){return'<div class="bl"><span>'+esc(r.a)+'</span><div class="bar"><i style="width:'+(r.m/mx*100)+'%"></i></div><span>'+fmtMin(r.m)+' · '+r.q+' soru</span></div>'}).join("");
 var sc=scrIn(rg);if(sc.length){var tot=sum(sc,function(x){return x.m}),ap=scrApps(sc);html+='<h3>Ekran süresi</h3><div class="empty" style="padding:0 0 6px">Toplam '+fmtMin(tot)+' · günlük ort. '+fmtMin(tot/sc.length)+'</div>'+sc.map(function(x){return'<div class="bl"><span>'+esc(dayName(x.d))+'</span><div class="bar"><i style="width:'+Math.min(100,x.m/Math.max.apply(null,sc.map(function(y){return y.m}))*100)+'%"></i></div><span>'+fmtMin(x.m)+'</span></div>'}).join("")+(ap.length?'<div class="empty" style="padding:6px 0 0">En çok: '+ap.map(function(a){return esc(a.ad)+' '+fmtMin(a.dk)}).join(' · ')+'</div>':'')}
 var grid=card.querySelector(".grid.stats");if(grid&&html)grid.insertAdjacentHTML("afterend",html)}
var _ro=renderOzet;renderOzet=function(){_ro();try{enhanceOzet()}catch(e){}};

/* temiz PDF / resim: tek model, iki çıktı (HTML + tuval) */
function pName(){return String(S.cfg.pdfName||ME||"")}
function sumModel(){var rg=prange(OZ.p),inP=function(d){return d>=rg.from&&d<=rg.to},nm=PNAMES[OZ.p];
 var by={};S.logs.forEach(function(l){if(inP(l.date))by[l.subj]=(by[l.subj]||0)+l.sec/60});
 var ks=Object.keys(by).sort(function(a,b){return by[b]-by[a]}),tot=sum(ks,function(k){return by[k]});
 var qs=S.sorular.filter(function(s){return inP(s.date)}),qn=sum(qs,function(s){return s.n}),kn=qs.filter(function(s){return s.d!=null}),kq=sum(kn,function(s){return s.n}),kd=sum(kn,function(s){return s.d}),kb=sum(qs,function(s){return s.b||0});
 var qb={};qs.forEach(function(s){qb[s.ders]=(qb[s.ders]||0)+s.n});var qk=Object.keys(qb).sort(function(a,b){return qb[b]-qb[a]});
 var tk=S.tasks.filter(function(t){return inP(t.due)}),td=tk.filter(function(t){return t.done}).length,topen=tk.filter(function(t){return!t.done&&t.due<=T});
 var dn=S.denemeler.filter(function(x){return inP(x.date)}),sc=scrIn(rg),rows=dayRows(rg),mx=Math.max.apply(null,rows.map(function(r){return r.m}).concat([1]));
 var m={title:"Çalışma Özeti",sub:nm+prlabel(rg),kpis:[{v:fmtMin(tot),l:"Toplam çalışma"},{v:String(qn),l:"Toplam çözülen soru"}],blocks:[]};
 if(kn.length)m.kpis.push({v:kd+" / "+(kq-kd)+" / "+kb,l:"Doğru / yanlış / boş"});if(tk.length)m.kpis.push({v:td+"/"+tk.length,l:"Biten ödev"});if(sc.length)m.kpis.push({v:fmtMin(sum(sc,function(x){return x.m})),l:"Ekran süresi"});
 if(rows.length)m.blocks.push({h:"Günlük çalışma ve soru",rows:rows.map(function(r){return{n:r.a,p:r.m/mx*100,v:fmtMin(r.m)+" · "+r.q+" soru"}})});
 if(ks.length)m.blocks.push({h:"Derse göre süre",rows:ks.map(function(k){return{n:k,p:by[k]/by[ks[0]]*100,v:fmtMin(by[k])}})});
 if(qk.length)m.blocks.push({h:"Derse göre soru",rows:qk.map(function(k){return{n:k,p:qb[k]/qb[qk[0]]*100,v:qb[k]+" soru"}})});
 if(topen.length)m.blocks.push({h:"Yapılmayan ödevler",rows:topen.slice(0,15).map(function(t){return{n:t.title,p:0,v:fd(t.due),nobar:1}}).concat(topen.length>15?[{n:"… ve "+(topen.length-15)+" ödev daha",p:0,v:"",nobar:1}]:[])});
 if(dn.length)m.blocks.push({h:"Denemeler",rows:dn.map(function(x){return{n:x.name+" ("+x.type+")",p:0,v:fd(x.date)+" · "+totNet(x)+" net",nobar:1}})});
 if(sc.length){var ap=scrApps(sc),smx=Math.max.apply(null,sc.map(function(x){return x.m}));m.blocks.push({h:"Ekran süresi",rows:sc.map(function(x){return{n:dayName(x.d),p:x.m/smx*100,v:fmtMin(x.m)}}).concat(ap.length?[{n:"En çok: "+ap.map(function(a){return a.ad+" "+fmtMin(a.dk)}).join(" · "),p:0,v:"",nobar:1}]:[])})}
 return m}
function scrModel(span){var range=span===-1?window.WeekPanel.range():null;var all=Object.keys(S.ekran||{}).sort(),from=range?range.from:span?addDays(-(span-1)):"0000-00-00",days=all.filter(function(d){return d>=from&&d<=(range?range.to:T)}),sc=days.map(function(d){return{d:d,m:S.ekran[d].m,apps:S.ekran[d].apps||[]}});
 var lbl=range?dayName(range.from)+" – "+dayName(range.to):span?"Son "+span+" gün":"Tüm kayıtlar",m={title:"Telefon Ekran Süresi Raporu",sub:lbl,kpis:[],blocks:[],note:"Bu rapor, öğrencinin iPhone/iPad Ekran Süresi kayıtlarından hazırlanmıştır. Her satır bir günü gösterir; süre, telefonun o gün toplam açık kaldığı süredir. Yalnızca kayıt girilen günler listelenir."};
 if(!sc.length){m.blocks.push({h:"Kayıt",text:"Bu aralıkta ekran süresi kaydı yok."});return m}
 var tot=sum(sc,function(x){return x.m}),mxd=sc.slice().sort(function(a,b){return b.m-a.m})[0],ap=scrApps(sc.map(function(x){return{apps:x.apps}})),apAll=(function(){var o={};sc.forEach(function(x){x.apps.forEach(function(a){o[a.ad]=(o[a.ad]||0)+a.dk})});return Object.keys(o).map(function(k){return{ad:k,dk:o[k]}}).sort(function(a,b){return b.dk-a.dk})})();
 m.kpis=[{v:fmtMin(tot),l:"Toplam telefon süresi"},{v:fmtMin(tot/sc.length),l:"Günlük ortalama"},{v:fmtMin(mxd.m),l:"En çok gün: "+dayName(mxd.d)}];if(apAll.length)m.kpis.push({v:apAll[0].ad,l:"En çok kullanılan ("+fmtMin(apAll[0].dk)+")"});
 m.blocks.push({h:"Kısaca",text:lbl+" içinde "+sc.length+" gün kayıtlı. Toplam "+fmtMin(tot)+" telefona bakılmış; günde ortalama "+fmtMin(tot/sc.length)+". En çok bakılan gün "+dayName(mxd.d)+" ("+fmtMin(mxd.m)+")."});
 var mx=mxd.m||1;m.blocks.push({h:"Gün gün telefon kullanımı",rows:sc.map(function(x){return{n:dayName(x.d),p:x.m/mx*100,v:fmtMin(x.m),s:x.apps.slice(0,3).map(function(a){return a.ad+" "+fmtMin(a.dk)}).join(" · ")}})});
 if(apAll.length){var amx=apAll[0].dk||1;m.blocks.push({h:"Uygulamalara göre toplam",rows:apAll.slice(0,10).map(function(a){return{n:a.ad,p:a.dk/amx*100,v:fmtMin(a.dk)+" (%"+Math.round(a.dk/tot*100)+")"}})})}
 return m}
function mHtml(m){var bx=function(k){return'<div class="pb2"><b>'+esc(k.v)+'</b><span>'+esc(k.l)+'</span></div>'},pr=function(r){return'<div class="pr"><span class="n"'+(r.nobar?' style="width:auto;flex:1"':'')+'>'+esc(r.n)+'</span>'+(r.nobar?'':'<div class="b"><i style="width:'+Math.max(0,Math.min(100,r.p))+'%"></i></div>')+'<span class="v">'+esc(r.v)+'</span></div>'+(r.s?'<div class="sb">'+esc(r.s)+'</div>':'')};
 return'<div id="prnDoc"><div class="ph"><div><div class="pt">'+esc(m.title)+'</div><div class="ps">'+esc(m.sub)+' · <span id="prnName">'+esc(pName())+'</span></div></div><div class="pl">KASKO YKS</div></div>'+(m.note?'<div class="pnote">'+esc(m.note)+'</div>':'')+(m.kpis.length?'<div class="pk">'+m.kpis.map(bx).join("")+'</div>':'')+m.blocks.map(function(b){return'<h4>'+esc(b.h)+'</h4><div class="pg">'+(b.rows?b.rows.map(pr).join(""):'<div class="pr">'+esc(b.text)+'</div>')+'</div>'}).join("")+'<div class="pf">Oluşturulma: '+new Date().toLocaleDateString("tr-TR")+'</div></div>'}
function mCanvas(m){var W=1080,P=48,F='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif',cv=document.createElement("canvas"),x=cv.getContext("2d");
 function wrap(t,mw,font){x.font=font;var w=String(t).split(" "),l="",o=[];w.forEach(function(s){var tt=l?l+" "+s:s;if(x.measureText(tt).width>mw&&l){o.push(l);l=s}else l=tt});if(l)o.push(l);return o}
 function fit(t,mw,font){x.font=font;t=String(t);if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+"…").width>mw)t=t.slice(0,-1);return t+"…"}
 var H=P*2+110,notel=m.note?wrap(m.note,W-2*P,"26px "+F):[];H+=notel.length*34+(notel.length?14:0);var kc=m.kpis.length,kr=Math.ceil(kc/3);H+=kr*128;
 m.blocks.forEach(function(b){H+=64;if(b.rows)b.rows.forEach(function(r){H+=46+(r.s?32:0)});else H+=wrap(b.text,W-2*P,"26px "+F).length*34+10});H+=60;
 cv.width=W;cv.height=H;x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);var y=P;
 x.fillStyle="#111";x.font="800 46px "+F;x.fillText(m.title,P,y+40);x.font="800 26px "+F;x.textAlign="right";x.fillText("KASKO YKS",W-P,y+36);x.textAlign="left";
 x.fillStyle="#555";x.font="28px "+F;x.fillText(fit(m.sub+" · "+pName(),W-2*P,"28px "+F),P,y+84);y+=100;x.fillStyle="#111";x.fillRect(P,y,W-2*P,3);y+=26;
 if(notel.length){x.fillStyle="#444";x.font="26px "+F;notel.forEach(function(l){x.fillText(l,P,y+26);y+=34});y+=14}
 if(kc){var bw=(W-2*P-2*16)/3;m.kpis.forEach(function(k,i){var cx=P+(i%3)*(bw+16),cy=y+Math.floor(i/3)*128;x.strokeStyle="#ccc";x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(cx,cy,bw,112,18):x.rect(cx,cy,bw,112);x.stroke();x.fillStyle="#111";x.textAlign="center";x.font="800 36px "+F;x.fillText(fit(k.v,bw-20,"800 36px "+F),cx+bw/2,cy+52);x.fillStyle="#555";x.font="22px "+F;x.fillText(fit(k.l,bw-20,"22px "+F),cx+bw/2,cy+90);x.textAlign="left"});y+=kr*128}
 m.blocks.forEach(function(b){y+=14;x.fillStyle="#111";x.font="800 30px "+F;x.fillText(b.h,P,y+28);y+=40;x.fillStyle="#ddd";x.fillRect(P,y,W-2*P,2);y+=10;
  if(b.rows)b.rows.forEach(function(r){var vw=240,nw=r.nobar?W-2*P-vw-10:330;x.fillStyle="#111";x.font="26px "+F;x.fillText(fit(r.n,nw,"26px "+F),P,y+30);
   if(!r.nobar){var bx0=P+nw+14,bw2=W-2*P-nw-vw-28;x.fillStyle="#e5e5e5";x.fillRect(bx0,y+16,bw2,14);x.fillStyle="#222";x.fillRect(bx0,y+16,bw2*Math.max(0,Math.min(100,r.p))/100,14)}
   x.fillStyle="#111";x.textAlign="right";x.font="26px "+F;x.fillText(fit(r.v,vw,"26px "+F),W-P,y+30);x.textAlign="left";y+=46;if(r.s){x.fillStyle="#666";x.font="22px "+F;x.fillText(fit(r.s,W-2*P,"22px "+F),P,y+4);y+=32}});
  else{x.fillStyle="#111";x.font="26px "+F;wrap(b.text,W-2*P,"26px "+F).forEach(function(l){x.fillText(l,P,y+28);y+=34});y+=10}});
 x.fillStyle="#888";x.font="20px "+F;x.textAlign="right";x.fillText("Oluşturulma: "+new Date().toLocaleDateString("tr-TR"),W-P,H-24);return cv}
var CUR={kind:"ozet",span:7};
function curModel(){return CUR.kind==="ekran"?scrModel(CUR.span):sumModel()}
function drawPrint(){var w=$("prnWrap");if(!w)return;var old=$("prnDoc");if(old)old.remove();w.insertAdjacentHTML("beforeend",mHtml(curModel()))}
function openPrint(kind){closePrint();CUR.kind=kind||"ozet";if(kind==="ekran")CUR.span=-1;var w=document.createElement("div");w.id="prnWrap";
 w.innerHTML='<div class="bar0"><button data-pr="go">Yazdır / PDF kaydet</button><button data-pr="img">Resim olarak kaydet</button><input type="text" id="prnIn" placeholder="Rapordaki isim" value="'+esc(pName())+'">'+(CUR.kind==="ekran"?'<select id="prnSpan"><option value="-1">Seçili hafta</option><option value="7">Son 7 gün</option><option value="14">Son 14 gün</option><option value="30">Son 30 gün</option><option value="0">Tüm kayıtlar</option></select>':'')+'<button class="ghost" data-pr="x">Kapat</button></div>';
 document.body.appendChild(w);document.body.classList.add("printing");if($("prnSpan"))$("prnSpan").value=String(CUR.span);drawPrint()}
function closePrint(){var w=$("prnWrap");if(w)w.remove();document.body.classList.remove("printing")}
function saveImg(){var cv=mCanvas(curModel()),nm=(CUR.kind==="ekran"?"ekran-suresi":"ozet")+".png";cv.toBlob(function(b){if(!b)return;var f=new File([b],nm,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"KASKO YKS"}).catch(function(){})}else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=nm;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},1500)}},"image/png")}
document.addEventListener("click",function(e){if(e.target.closest('[data-act="pdf"]')){e.preventDefault();e.stopPropagation();openPrint("ozet");return}var b=e.target.closest("[data-pr]");if(!b)return;var a=b.getAttribute("data-pr");if(a==="go")window.print();else if(a==="img")saveImg();else closePrint()},true);
document.addEventListener("input",function(e){if(e.target&&e.target.id==="prnIn"){S.cfg.pdfName=e.target.value.trim();var n=$("prnName");if(n)n.textContent=pName();clearTimeout(window.__pnT);window.__pnT=setTimeout(save,800)}});
document.addEventListener("change",function(e){if(e.target&&e.target.id==="prnSpan"){CUR.span=+e.target.value;drawPrint()}});

/* ekran süresi (Daha fazla) */
var SCR=null;
function nzs(s){return String(s||"").toLowerCase().replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
function minOf(s){if(typeof s==="number")return s;var t=String(s||"").toLowerCase(),h=t.match(/(\d+)\s*(sa|saat|h)/),m=t.match(/(\d+)\s*(dk|dakika|m)/);return(h?+h[1]*60:0)+(m?+m[1]:0)}
function guessDay(et){var t=String(et||"").toLowerCase();if(/bug[uü]n/.test(t))return T;if(/d[uü]n/.test(t))return addDays(-1);var M=["oca","sub","mar","nis","may","haz","tem","agu","eyl","eki","kas","ara"],n=nzs(t).match(/(\d{1,2})(oca|sub|mar|nis|may|haz|tem|agu|eyl|eki|kas|ara)/);if(n){var y=new Date().getFullYear(),d=y+"-"+pad(M.indexOf(n[2])+1)+"-"+pad(+n[1]);if(d>T)d=(y-1)+"-"+pad(M.indexOf(n[2])+1)+"-"+pad(+n[1]);return d}return null}
function mScreen(){window.WeekPanel.open("phone")}
window.readWeekShots=scRead;
function scDraw(){var o=$("scOut");if(!o||!SCR)return;var tot=sum(SCR.apps,function(a){return Number(a.dk)||0});
 o.innerHTML='<h3>Uygulamalar · toplam '+fmtMin(tot)+'</h3>'+SCR.apps.map(function(a,i){return'<div class="scrrow"><input type="text" data-sa="'+i+'" value="'+esc(a.ad)+'"><input type="number" min="0" data-sm="'+i+'" value="'+(Number(a.dk)||0)+'"><button class="ghost sm" data-act="scX:'+i+'">×</button></div>'}).join("")+'<div class="row"><button class="ghost sm" data-act="scAdd">+ Satır</button></div>'+(SCR.shown&&Math.abs(SCR.shown-tot)>Math.max(10,SCR.shown*.1)?'<div class="empty" style="padding:4px 0;color:var(--bad)">Görüntüde toplam '+fmtMin(SCR.shown)+' yazıyor, senin toplamın '+fmtMin(tot)+'. Eksik uygulama olabilir.</div>':'')+'<div class="row"><button data-act="scSave">Kaydet</button></div>'}
async function scRead(files){const origin=$("scOut");var fs=files||[].slice.call($("scF").files||[]).slice(0,10),msg=$("scMsg");if(!fs.length){msg.textContent="Önce görüntü seç.";return}if(!sample){msg.textContent="Yapay zekâ bu sürümde kullanılamıyor.";return}
 var apps={},shown=0,days={},tries=0;msg.innerHTML='<span class="spn"></span> Okunuyor…';
 try{for(var i=0;i<fs.length;i+=4){var chunk=fs.slice(i,i+4),imgs=[];for(var j=0;j<chunk.length;j++)imgs.push(await shrink(chunk[j]));
  var r=await sample.json("Bu görüntüler iPhone/iPad 'Ekran Süresi' ekran görüntüleridir (aynı güne ait olabilir, kaydırılarak çekilmiş olabilir; aynı uygulama iki görüntüde tekrar görünebilir). Görüntülerdeki HER uygulamanın adını ve o gün kullanım süresini oku. Süreyi dakikaya çevir (1 sa 5 dk = 65; 45 sn = 1). 'Toplam', 'Sosyal', 'Eğlence', 'Üretkenlik', 'Okuma' gibi KATEGORİ veya toplam satırlarını uygulama olarak yazma. Aynı uygulamayı birden fazla yazma. Görüntüde tarih ('Bugün', 'Dün', 'Pazartesi', '27 Kas' gibi) görünüyorsa 'etiket' alanına AYNEN yaz. En üstte toplam ekran süresi yazıyorsa 'toplam' alanına dakika olarak yaz, yoksa null.\nSADECE JSON döndür: {\"etiket\":\"\",\"toplam\":null,\"uygulamalar\":[{\"ad\":\"\",\"dk\":0}]}",{images:imgs,cache:false});
  (r.uygulamalar||[]).forEach(function(a){var k=nzs(a.ad),dk=minOf(a.dk);if(!k||!(dk>0)||/^(toplam|total|sosyal|eglence|uretkenlik|okuma|bilgi|okumavebilgi|diger|tumu|kategoriler)$/.test(k))return;if(!apps[k]||apps[k].dk<dk)apps[k]={ad:String(a.ad).slice(0,40),dk:dk}});
  if(r.toplam)shown=Math.max(shown,minOf(r.toplam));var g=guessDay(r.etiket);if(g)days[g]=(days[g]||0)+1}
  var best=Object.keys(days).sort(function(a,b){return days[b]-days[a]})[0];if(!origin||!origin.isConnected)return;
  SCR={apps:Object.keys(apps).map(function(k){return apps[k]}).sort(function(a,b){return b.dk-a.dk}),shown:shown};
  window.WeekPanel.read(SCR.apps,SCR.shown,best)}
 catch(e){msg.textContent=(e&&e.message)||"Okunamadı."}}
function scSave(){if(!SCR)return;var day=$("scDay").value||T;S.ekran=S.ekran||{};var apps=SCR.apps.filter(function(a){return a.ad&&Number(a.dk)>0}).map(function(a){return{ad:String(a.ad).slice(0,40),dk:Math.round(Number(a.dk))}});if(!apps.length){alert("Kaydedilecek uygulama yok.");return}
 if(S.ekran[day]&&!confirm(dayName(day)+" için kayıt var, üstüne yazılsın mı?"))return;S.ekran[day]={m:sum(apps,function(a){return a.dk}),apps:apps.slice(0,30)};save();toast("Ekran süresi kaydedildi");mScreen()}
var _mm6=mMore;mMore=function(){_mm6();var list=[].slice.call(document.querySelectorAll("#mdl .mi")),at=list.filter(function(b){return(b.textContent||"").indexOf("Ayarlar")>=0})[0];
 var b=document.createElement("button");b.className="mi";b.setAttribute("data-act","scrOpen");b.innerHTML=ic("phone",22)+"<span>Ekran süresi</span>"+ic("chev",18);if(at)at.parentNode.insertBefore(b,at);else $("mdl").querySelector(".sheet").appendChild(b)};
document.addEventListener("click",function(e){var el=e.target.closest("[data-act]");if(!el)return;var a=el.getAttribute("data-act").split(":"),k=a[0];
 if(k==="scrOpen"){closeModal();setTimeout(mScreen,30)}else if(k==="scRep"){closeModal();openPrint("ekran")}else if(k==="scRead")scRead();
 else if(k==="scX"&&SCR){SCR.apps.splice(+a[1],1);scDraw()}else if(k==="scAdd"&&SCR){SCR.apps.push({ad:"",dk:0});scDraw()}
 else if(k==="scSave")scSave();else if(k==="scDel"){delete S.ekran[a[1]];save();mScreen()}});
document.addEventListener("input",function(e){var t=e.target;if(!SCR||!t.getAttribute)return;var i=t.getAttribute("data-sa"),m=t.getAttribute("data-sm");if(i!=null)SCR.apps[+i].ad=t.value;else if(m!=null){SCR.apps[+m].dk=Number(t.value)||0;var h=$("scOut")&&$("scOut").querySelector("h3");if(h)h.textContent="Uygulamalar · toplam "+fmtMin(sum(SCR.apps,function(x){return Number(x.dk)||0}))}});
try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek6.js",err)}
