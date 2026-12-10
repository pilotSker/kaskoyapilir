/* KASKO ek modülü 3 (ek3.js): sıralama (canlı çalışanlar, sessiz yenileme), sol menü ölçüsü, deneme gelişimi satırı. */
try{(function(){
if(window.__EK3)return;window.__EK3=1;
var st=document.createElement("style");st.textContent=[
"@media (min-width:760px) and (orientation:landscape){#nav2 button{font-size:.95rem!important;font-weight:500!important;padding:8px 14px!important}#nav2 button svg{width:22px!important;height:22px!important}.sb-brand{font-size:1.05rem!important}.sb-sep{font-size:.72rem!important}}",
".pd .pb{animation:none}",
".livebar{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;margin:0 0 12px;font-size:.85rem}",
".lvdot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#2fb26a;box-shadow:0 0 6px rgba(47,178,106,.8);margin-left:6px;vertical-align:middle}",
".lvt{font-size:.72rem;color:#2fb26a;margin-left:6px;font-weight:600}"
].join("");document.head.appendChild(st);

/* sıralama: sayaç açık olanlar herkeste yeşil noktayla görünür */
var LIVE=[],lastRun=false,lastBeat=0,LSIG="";
function pres(on){try{api("pres",{on:on,since:(window.T2&&(T2.st||T2.t0))||Date.now()}).catch(function(){})}catch(e){}}
setInterval(function(){var run=!!(window.T2&&T2.run),n=Date.now();if(run&&(!lastRun||n-lastBeat>60000)){pres(true);lastBeat=n}else if(!run&&lastRun){pres(false)}lastRun=run},4000);
function since(s){var m=Math.max(0,Math.floor((Date.now()-s)/60000));return m<1?"şimdi":m<60?m+" dk":Math.floor(m/60)+" sa "+(m%60)+" dk"}
function decorate(){var el=$("siraOut");if(!el)return;[].forEach.call(el.querySelectorAll(".lvdot,.lvt,.livebar"),function(n){n.remove()});
 var m={};LIVE.forEach(function(x){m[String(x.u).toLowerCase()]=x});
 [].forEach.call(el.querySelectorAll(".pn,.task .t>div:first-child"),function(n){var x=m[n.textContent.replace(/\s*\(sen\)\s*$/,"").trim().toLowerCase()];if(x)n.insertAdjacentHTML("beforeend",'<i class="lvdot"></i><span class="lvt">'+since(x.s)+'</span>')});
 if(LIVE.length)el.insertAdjacentHTML("afterbegin",'<div class="livebar"><i class="lvdot" style="margin:0"></i><b>Şu an çalışıyor:</b> '+LIVE.map(function(x){return esc(x.u)+' ('+since(x.s)+')'}).join(', ')+'</div>')}
window.__decor=decorate;var _rbK=renderBoard;renderBoard=function(){_rbK();decorate()};
function loadLive(){if(document.hidden)return;var s=$("sira");if(!s||s.classList.contains("hide"))return;
 api("live").then(function(r){if(r&&r.ok){var sig=JSON.stringify((r.live||[]).map(function(x){return x.u+x.s}));if(sig!==LSIG){LSIG=sig;LIVE=r.live||[];decorate()}}}).catch(function(){})}
setInterval(loadLive,45000);setInterval(function(){var s=$("sira");if(s&&!s.classList.contains("hide")&&LIVE.length)decorate()},60000);
document.addEventListener("click",function(e){if(e.target.closest('#nav2 [data-go="sira"]'))setTimeout(loadLive,350)});

/* sıralama yenilenirken "Yükleniyor" göstermesin, veri değişmediyse çizmesin */
var BSIG="",LASTP=null;
loadBoard=async function(){var had=!!BD.u&&LASTP===BD.p;LASTP=BD.p;if(!had){BD.u=null;BD.err="";renderBoard()}var r0=prange(BD.p);
 try{var r=await api("board",{from:r0.from,to:r0.to});if(r.ok){var sig=BD.p+JSON.stringify(r.users);if(!had||sig!==BSIG){BD.u=r.users;BD.err="";BSIG=sig;renderBoard()}}else if(!had){BD.err=r.error==="Bilinmeyen işlem"?"Sıralama için sunucu kodu güncellenmeli.":(r.error||"Yüklenemedi.");renderBoard()}}
 catch(e){if(!had){BD.err="Sunucuya ulaşılamadı.";renderBoard()}}};

/* net hedefi: mevcut hedef (Analiz sekmesi) deneme gelişimi satırında, tek ve küçük */
(function(){var g=S.cfg&&S.cfg.netGoals;if(g){S.hedef=S.hedef||{};Object.keys(g).forEach(function(k){if(!S.hedef[k])S.hedef[k]=g[k]});delete S.cfg.netGoals;try{save()}catch(e){}}})();
function trendLine(){var card=[].filter.call($("home2").querySelectorAll(".card"),function(c){var b=c.querySelector("b");return b&&b.textContent==="Deneme gelişimi"})[0];if(!card)return;
 var sub=card.querySelector("b").nextElementSibling;if(!sub)return;var m=sub.textContent.match(/^(.*?) · son net/);if(!m)return;var ty=m[1],
 nets=S.denemeler.filter(function(x){return x.type===ty}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0}).map(function(x){return Number(totNet(x))||0});if(!nets.length)return;
 var last=nets[nets.length-1],l3=nets.slice(-3),avg=l3.reduce(function(a,b){return a+b},0)/l3.length,g=S.hedef&&S.hedef[ty];
 sub.textContent=ty+" · son net "+r2(last)+" · ort. "+r2(avg)+(g?" · hedef "+g+(last>=g?" (ulaştın)":" ("+r2(g-last)+" kaldı)"):"")}
var _rhK=renderHome;renderHome=function(){_rhK();try{trendLine()}catch(e){}};
try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek3.js",err)}
