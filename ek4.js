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

/* yeni sürüm uyarısı: dosyalar değişirse (otomatik) bildirir, yenileyen kişide çıkmaz */
var WATCH=["index.html","ek.js","ek2.js","ek3.js","ek4.js","ek5.js","sw.js"],ET=null;
function sigNow(){return Promise.all(WATCH.map(function(f){return fetch(f+"?v="+Date.now(),{method:"HEAD",cache:"no-store"}).then(function(r){return r.headers.get("etag")||r.headers.get("last-modified")||r.headers.get("content-length")||""}).catch(function(){return""})}))}
function chk(){if(document.hidden||$("newver"))return;sigNow().then(function(a){if(a.some(function(x){return!x}))return;var s=a.join("|");if(ET===null){ET=s;return}if(s!==ET){ET=s;showNew()}})}
function showNew(){if($("newver"))return;var d=document.createElement("div");d.id="newver";d.innerHTML='<div><b>Yeni sürüm hazır</b><small>Hazır olduğunda siteyi yenileyebilirsin.</small></div><button data-nv="go">Siteyi yenile</button><button class="x" data-nv="x" aria-label="Kapat">×</button>';document.body.appendChild(d)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-nv]");if(!b)return;if(b.getAttribute("data-nv")==="x"){$("newver").remove();return}
 var done=function(){location.reload()};try{Promise.all([navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update()}))}):0,window.caches?caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}):0]).then(done,done)}catch(x){done()}});
window.__chkVer=chk;setTimeout(chk,8000);setInterval(chk,60000);document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(chk,1500)});

})()}catch(err){console.warn("ek4.js",err)}
