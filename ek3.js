/* KASKO ek modülü 3 (ek3.js): şu an çalışanlar, net hedefi, yazı boyutu, sıralama animasyonu. */
try{(function(){
if(window.__EK3)return;window.__EK3=1;
var st=document.createElement("style");st.textContent=[
"@media (min-width:760px) and (orientation:landscape){#nav2 button{font-size:1.05rem!important;font-weight:600;padding:9px 14px!important;color:var(--ink)}#nav2 button:not(.on){opacity:.88}#nav2 button svg{width:22px!important;height:22px!important}.sb-brand{font-size:1.15rem!important}.sb-sep{font-size:.78rem!important}}",
".pd .pb{animation:none}",
".livebar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}.livebar>b{font-size:.9rem}.lv{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:var(--barbg);font-size:.85rem}.lv i{width:8px;height:8px;border-radius:50%;background:#2fb26a;box-shadow:0 0 6px rgba(47,178,106,.8)}",
".ng input{width:150px;max-width:100%}"
].join("");document.head.appendChild(st);

/* şu an çalışanlar */
var LIVE=[],LIVESIG="",lastRun=false,lastBeat=0,liveOk=true;
function pres(on){try{api("pres",{on:on,since:(window.T2&&T2.t0)||Date.now()}).catch(function(){})}catch(e){}}
setInterval(function(){var run=!!(window.T2&&T2.run),n=Date.now();if(run&&(!lastRun||n-lastBeat>60000)){pres(true);lastBeat=n}else if(!run&&lastRun){pres(false)}lastRun=run},4000);
function since(s){var m=Math.max(0,Math.floor((Date.now()-s)/60000));return m<1?"şimdi başladı":m+" dk"}
function liveHtml(){if(!liveOk)return"";return'<div class="livebar"><b>Şu an çalışanlar</b>'+(LIVE.length?LIVE.map(function(x){return'<span class="lv"><i></i>'+esc(x.u)+" · "+since(x.s)+'</span>'}).join(""):'<span style="color:var(--mut);font-size:.85rem">Şu an kimse sayaç açmadı</span>')+'</div>'}
var _rbK=renderBoard;renderBoard=function(){_rbK();var el=$("siraOut");if(el)el.insertAdjacentHTML("afterbegin",liveHtml())};
function loadLive(){if(document.hidden)return;var s=$("sira");if(!s||s.classList.contains("hide"))return;
 api("live").then(function(r){if(r&&r.ok){var sig=JSON.stringify((r.live||[]).map(function(x){return x.u+x.s}));liveOk=true;if(sig!==LIVESIG||true){LIVESIG=sig;LIVE=r.live||[];renderBoard()}}else if(r&&r.error==="Bilinmeyen işlem"){liveOk=false}}).catch(function(){})}
setInterval(loadLive,40000);
document.addEventListener("click",function(e){if(e.target.closest('#nav2 [data-go="sira"]'))setTimeout(loadLive,350)});

/* net hedefi */
function ngMax(t){return(EXAMS[t]||[]).reduce(function(a,x){return a+x[1]},0)}
function ngList(t){return S.denemeler.filter(function(x){return x.type===t}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0})}
function ngNums(t){return ngList(t).map(function(x){return Number(totNet(x))||0})}
function ngCard(t){var n=ngNums(t),g=Number((S.cfg.netGoals||{})[t])||0,mx=ngMax(t),last=n.length?n[n.length-1]:0,best=n.length?Math.max.apply(null,n):0,l3=n.slice(-3),avg=l3.length?l3.reduce(function(a,b){return a+b},0)/l3.length:0,p=g?Math.min(100,Math.max(0,last/g*100)):0;
 return'<div class="card ng" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;margin:0 0 6px"><b>Net hedefi · '+esc(t)+'</b><span style="color:var(--mut);font-size:.85rem">'+(g?r2(last)+" / "+g:"hedef yok")+'</span></div>'+(g?'<div class="bar"><i style="width:'+p+'%"></i></div><small style="display:block;margin-top:6px">'+(last>=g?"Hedefe ulaştın!":"Hedefe "+r2(g-last)+" net kaldı")+" · en iyi "+r2(best)+" · son 3 ort. "+r2(avg)+'</small>':'<small>Bu tür için hedef net belirle, ilerlemeni burada takip et.</small>')+'<div class="row" style="margin:8px 0 0"><input type="number" id="ngIn" step="0.25" min="0" max="'+mx+'" placeholder="Hedef net (en çok '+mx+')" value="'+(g||"")+'"><button class="sm" data-act="ngSave:'+esc(t)+'">Kaydet</button>'+(g?'<button class="ghost sm" data-act="ngDel:'+esc(t)+'">Kaldır</button>':"")+'</div></div>'}
var _raK=renderAnaliz;renderAnaliz=function(){_raK();var o=$("aOut");if(o)o.insertAdjacentHTML("afterbegin",ngCard($("aType").value))};
function ngHome(){var g=S.cfg.netGoals||{},ks=Object.keys(g).filter(function(k){return g[k]>0&&ngList(k).length});if(!ks.length)return;var h=$("home2");
 var rows=ks.map(function(t){var n=ngNums(t),last=n[n.length-1],p=Math.min(100,Math.max(0,last/g[t]*100));return'<div style="margin-bottom:8px"><div class="row" style="margin:0 0 4px;justify-content:space-between"><span>'+esc(t)+'</span><span style="color:var(--mut)">'+r2(last)+" / "+g[t]+'</span></div><div class="bar"><i style="width:'+p+'%"></i></div></div>'}).join("");
 var el=document.createElement("div");el.className="card";el.style.marginBottom="12px";el.innerHTML='<b>Net hedefi</b><div style="margin-top:8px">'+rows+'</div>';
 var gr=h.querySelector(".ringw"),gc=gr&&gr.closest(".card");if(gc&&gc.parentNode)gc.parentNode.insertBefore(el,gc);else h.insertBefore(el,h.firstChild)}
var _rhK=renderHome;renderHome=function(){_rhK();try{ngHome()}catch(e){}};
document.addEventListener("click",function(e){var el=e.target.closest("[data-act]");if(!el)return;var a=el.getAttribute("data-act").split(":"),k=a[0];
 if(k==="ngSave"){var t=a[1],v=parseFloat($("ngIn").value),mx=ngMax(t);if(!(v>0))return;v=Math.min(v,mx);S.cfg.netGoals=S.cfg.netGoals||{};S.cfg.netGoals[t]=v;save();renderAnaliz();renderHome();toast("Hedef kaydedildi")}
 else if(k==="ngDel"){if(S.cfg.netGoals)delete S.cfg.netGoals[a[1]];save();renderAnaliz();renderHome()}});
try{renderHome();renderAnaliz()}catch(e){}
})()}catch(err){console.warn("ek3.js",err)}
