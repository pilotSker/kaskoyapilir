/* KASKO ek modülü 2 (ek2.js): çakışma önleme ve sol menü düzeni. sw.js ek.js ile birlikte ekler. */
try{(function(){
if(window.__EK2)return;window.__EK2=1;
/* çakışma önleme: kutlamalar diğer ekranlar kapanana kadar bekler, yeni cihazda sahte kutlama olmaz */
function busyOv(){return["a2","wk","ws","auth"].some(function(id){var e=$(id);return e&&!e.classList.contains("hide")})||!!document.getElementById("gc")}
function later(fn){var n=0;(function go(){if(busyOv()&&n++<40)return setTimeout(go,1500);fn()})()}
var _cel2=celebrate;celebrate=function(t,s,i){later(function(){_cel2(t,s,i)})};
function synced(){return Number(lsGet("yks-lastsync")||0)>0}
function devInit(){if(!synced()||lsGet("yks-dev2")!=null)return;lsSet("yks-dev2","1");try{S.cfg.ach=S.cfg.ach||{};achList().forEach(function(a){if(a[3]>=a[4]&&!S.cfg.ach[a[0]])S.cfg.ach[a[0]]=T})}catch(e){}lsSet("yks-lv",String(lvOf(xpOf()).l));lsSet("yks-lv2","1");lsSet("yks-conf-"+T,"1")}
if(typeof goalConfetti==="function"){var _gcf=goalConfetti;goalConfetti=function(){if(!synced())return;devInit();var a=arguments;later(function(){_gcf.apply(null,a)})}}
var _ca=checkAch;checkAch=function(){if(!synced())return;devInit();_ca()};
/* sol menü: kısa ekranlarda sığsın */
var st2=document.createElement("style");st2.textContent="@media (min-width:760px) and (orientation:landscape){#nav2{overflow-y:auto;overscroll-behavior:contain}#nav2 button{flex:none;min-height:0}}@media (min-width:760px) and (orientation:landscape) and (max-height:860px){#nav2{padding-top:12px}.sb-brand{padding:0 8px 8px!important}.sb-brand img{width:32px;height:32px}#nav2 button{padding:8px 12px;font-size:.88rem;gap:12px}#nav2 button svg{width:20px;height:20px}.sb-sep{padding:6px 14px 2px!important}}";document.head.appendChild(st2);

try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek2.js",err)}
