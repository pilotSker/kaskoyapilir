/* KASKO ek modülü 5 (ek5.js): yeni sıralama tasarımı, başarım bildirimi, tek seferlik bar animasyonu, halka, menü ve üst çubuk düzeni. */
try{(function(){
if(window.__EK5)return;window.__EK5=1;
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var st=document.createElement("style");st.textContent=[
/* sol menü: okunur boyut */
"@media (min-width:760px) and (orientation:landscape){#nav2 button{font-size:1.02rem!important;font-weight:500!important;padding:9px 14px!important}#nav2 button svg{width:24px!important;height:24px!important}.sb-brand{gap:12px!important;padding:6px 8px 14px!important}.sb-brand img{width:46px!important;height:46px!important;border-radius:13px!important}.sb-brand b{font-size:1.3rem!important;font-weight:800!important}.sb-sep{font-size:.78rem!important}}",
/* üst çubuk: sayfanın üstü düz renk, kenar parıltıları aşağıda başlasın */
"html{background:var(--g1)!important}body{background:radial-gradient(900px 500px at 0% 40%,rgba(127,127,135,.12),transparent 60%),radial-gradient(700px 420px at 100% 45%,rgba(127,127,135,.08),transparent 60%),var(--g1)!important}body::before{top:12vmax!important}",
/* halka: parlama yok, %100'de yeşil */
".ringw.full svg{filter:none!important}.ringw.full .ringt{color:#2fb26a;font-weight:800}",
/* barlar yalnızca tek seferlik (JS) animasyonla */
".tabin .bar i,.tabin .pd .pb,.pd .pb{animation:none!important}",
/* başarım bildirimi */
"#achb{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translate(-50%,-140%);z-index:850;display:flex;align-items:center;gap:12px;max-width:min(92vw,460px);padding:12px 16px;border-radius:18px;background:var(--ink);color:var(--card);box-shadow:0 10px 30px rgba(0,0,0,.35);transition:transform .45s cubic-bezier(.2,1.2,.4,1)}#achb.on{transform:translate(-50%,0)}#achb .ai{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--card);color:var(--ink);flex:none}#achb b{display:block;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;opacity:.75}#achb .an{font-weight:800;font-size:1.02rem}#achb small{opacity:.8}",
/* yeni sıralama */
".bm-seg{display:inline-flex;background:var(--barbg);border-radius:14px;padding:4px;gap:4px;margin:0 0 12px}.bm-seg button{border:0;background:transparent;padding:8px 14px;border-radius:10px;font-weight:600;color:var(--mut)}.bm-seg button.on{background:var(--card);color:var(--ink);box-shadow:var(--sh)}",
".bm-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap}",
".bm-pod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:10px;align-items:end;margin:6px 0 16px}",
".bm-p{position:relative;background:var(--card);border-radius:22px;padding:18px 6px 12px;text-align:center;box-shadow:var(--sh);border:1px solid var(--line);min-width:0}.bm-p.p1{padding-top:26px;background:linear-gradient(180deg,rgba(255,196,60,.24),var(--card) 72%)}.bm-p.p2{background:linear-gradient(180deg,rgba(160,172,196,.24),var(--card) 72%)}.bm-p.p3{background:linear-gradient(180deg,rgba(205,127,50,.22),var(--card) 72%)}",
".bm-rk{position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:.75rem;font-weight:800;background:var(--ink);color:var(--card)}",
".bm-p .pn,.bm-r .pn{margin:6px 0 0!important;font-size:.95rem!important;font-weight:700!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bm-v{font-size:1.05rem;font-weight:800;margin-top:2px}.bm-p.p1 .bm-v{font-size:1.25rem}.bm-p button{margin-top:6px}",
".bm-r{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:16px;padding:10px 12px;margin-bottom:8px;border:1px solid var(--line)}.bm-r.me{border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}.bm-rn{width:26px;text-align:center;font-weight:800;color:var(--mut)}.bm-rm{flex:1;min-width:0}.bm-r .pn{margin:0!important;text-align:left}",
".bm-bar{height:6px;border-radius:99px;background:var(--barbg);margin-top:6px;overflow:hidden}.bm-bar i{display:block;height:100%;border-radius:99px;background:var(--ink)}.bm-rv{font-weight:800;white-space:nowrap}"
].join("");document.head.appendChild(st);

/* başarım bildirimi: ismi ve açıklamasıyla ekranda görünür */
function busy(){return["a2","wk","ws","auth"].some(function(id){var e=$(id);return e&&!e.classList.contains("hide")})}
function achBanner(names){var n=0;(function go(){if(busy()&&n++<40)return setTimeout(go,1500);
 var l=achList(),parts=String(names).split(", "),html=parts.map(function(nm){var a=l.filter(function(x){return x[1]===nm})[0];return'<div class="an">'+esc(nm)+'</div>'+(a?'<small>'+esc(a[2])+'</small>':'')}).join("");
 var old=$("achb");if(old)old.remove();var d=document.createElement("div");d.id="achb";d.innerHTML='<div class="ai">'+ic("trophy",22)+'</div><div><b>Başarım açıldı</b>'+html+'</div>';d.onclick=function(){d.classList.remove("on");setTimeout(function(){d.remove()},500);try{mBadges()}catch(e){}};document.body.appendChild(d);
 requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add("on")})});setTimeout(function(){if(d.parentNode){d.classList.remove("on");setTimeout(function(){d.remove()},500)}},8000)})()}
var _c5=celebrate;celebrate=function(t,s,i){if(t==="BAŞARIM AÇILDI"){achBanner(s);return}_c5(t,s,i)};

/* barlar: sekmeye girince yalnızca bir kez, sonraki otomatik yenilemelerde tekrar etmez */
var ENTRY=null,raf=0;
function tryAnim(){raf=0;if(!ENTRY||ENTRY.done||Date.now()-ENTRY.t>4000)return;var sec=document.querySelector("section:not(.hide)");if(!sec)return;
 var bars=sec.querySelectorAll(".bar i,.pd .pb,.bm-bar i"),rows=sec.querySelectorAll(".bm-p,.bm-r");if(!bars.length&&!rows.length)return;ENTRY.done=true;if(RM)return;
 [].forEach.call(sec.querySelectorAll(".bar i,.bm-bar i"),function(el){el.style.transformOrigin="left";el.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:650,easing:"ease-out"})});
 [].forEach.call(sec.querySelectorAll(".pd .pb"),function(el){el.style.transformOrigin="bottom";el.animate([{transform:"scaleY(.15)",opacity:.2},{transform:"scaleY(1)",opacity:1}],{duration:600,easing:"cubic-bezier(.2,1,.3,1)"})});
 [].forEach.call(rows,function(el,i){el.animate([{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:420,delay:Math.min(i,10)*45,easing:"ease-out",fill:"backwards"})})}
document.addEventListener("click",function(e){if(e.target.closest("#nav2 [data-go],#tabs [data-t]")){ENTRY={t:Date.now(),done:false};setTimeout(tryAnim,160)}},true);
new MutationObserver(function(){if(ENTRY&&!ENTRY.done&&!raf)raf=requestAnimationFrame(tryAnim)}).observe(document.body,{childList:true,subtree:true});

/* halka %100: yeşil */
function ringFix(){[].forEach.call(document.querySelectorAll(".ringw"),function(w){var full=/^\s*100%/.test((w.querySelector(".ringt")||{}).textContent||"");w.classList.toggle("full",full);var c=w.querySelectorAll("svg circle")[1];if(c)c.setAttribute("stroke",full?"#2fb26a":"var(--ink)")})}
var _rh5=renderHome;renderHome=function(){_rh5();try{ringFix()}catch(e){}};

/* sıralama: açılışta bugün + yeni tasarım (eski tasarıma dönülebilir) */
var picked=false,firstLB=true;
document.addEventListener("click",function(e){if(e.target.closest('[data-act^="bp:"]'))picked=true},true);
var _lb=loadBoard;loadBoard=function(){if(firstLB){firstLB=false;if(!picked)BD.p="today"}return _lb()};
function bmFmt(x){return BD.c==="min"?fmtMin(x.min):BD.c==="q"?x.q+" soru":String(x.c31)}
function bmHead(){var b=function(on,a,t){return'<button class="'+(on?"on":"")+'" data-act="'+a+'">'+t+'</button>'};return'<div class="bm-top"><div class="bm-seg">'+b(BD.view==="rank","bv:rank","Sıralama")+b(BD.view==="gorev","bv:gorev","Lig ve görevler")+b(BD.view==="season","bv:season","Sezonlar")+'</div><button class="ghost sm" data-act="bstyle">Eski görünüm</button></div>'}
function bmProfile(){var mine=(BD.u||[]).filter(function(x){return x.u===ME})[0];return'<div class="row" style="margin-top:16px;align-items:center">'+Study.frame(ME,mine&&mine.av,48)+'<div style="flex:1"><b>Profilim</b><div style="color:var(--mut);font-size:.85rem">Çerçeven seviyenle birlikte değişir</div></div></div><div class="row"><label class="lbtn">Fotoğraf seç<input type="file" id="avIn" accept="image/*" style="display:none"></label><button class="ghost sm" data-act="avClr">Kaldır</button></div>'}
function renderModern(){var h='<div class="bm">'+bmHead();
 if(BD.view==="season"){h+=Learn.seasonHtml()}
 else if(BD.view==="gorev"){h+=missionsHtml()}
 else{var chips=function(x){return'<div class="chips">'+x+'</div>'},btn=function(on,a,t){return'<button class="'+(on?"":"ghost ")+'sm" data-act="'+a+'">'+t+'</button>'};
  h+=chips(btn(BD.c==="min","bc:min","Çalışma süresi")+btn(BD.c==="q","bc:q","Çözülen soru")+btn(BD.c==="c31","bc:c31","31"));
  h+=BD.c==="c31"?'<div class="empty" style="padding:0 0 8px">31 sıralaması tüm zamanların toplamıdır.</div>':chips(pch("bp",BD.p,["today","yday","week","w5","m1","all"]));
  if(BD.p==="week"&&BD.c!=="c31"){var w=monWeek(0);h+='<div class="empty" style="padding:0 0 6px">Haftalık lig · '+fd(w.from)+' – '+fd(w.to)+(BD.champ?' · Geçen hafta: <b>'+esc(BD.champ.u)+'</b>':'')+'</div>'}
  if(BD.err)h+='<div class="empty">'+esc(BD.err)+'</div>';
  else if(!BD.u)h+='<div class="empty"><span class="spn"></span> Yükleniyor…</div>';
  else{var l=localizeBoard(BD.u),key=BD.c,mx=Math.max.apply(null,l.map(function(x){return Number(x[key])||0}).concat([1])),top=l.slice(0,3);
   h+='<div class="bm-pod">'+[1,0,2].map(function(i){var x=top[i];if(!x)return'<div></div>';return'<div class="bm-p p'+(i+1)+'"><span class="bm-rk">'+(i+1)+'</span>'+Study.frame(x.u,x.av,i===0?72:56)+'<div class="pn">'+esc(x.u)+(x.u===ME?" (sen)":"")+'</div><div class="bm-v">'+bmFmt(x)+'</div>'+(x.u!==ME?'<button class="ghost sm" data-act="poke:'+esc(x.u)+'">Dürt</button>':'')+'</div>'}).join("")+'</div>';
   h+=l.slice(3).map(function(x,j){var p=Math.round((Number(x[key])||0)/mx*100);return'<div class="bm-r'+(x.u===ME?" me":"")+'"><span class="bm-rn">'+(j+4)+'</span>'+Study.frame(x.u,x.av,40)+'<div class="bm-rm"><div class="pn">'+esc(x.u)+(x.u===ME?" (sen)":"")+'</div><div class="bm-bar"><i style="width:'+p+'%"></i></div></div><span class="bm-rv">'+bmFmt(x)+'</span>'+(x.u!==ME?'<button class="ghost sm" data-act="poke:'+esc(x.u)+'">Dürt</button>':'')+'</div>'}).join("")}}
 h+=bmProfile()+'</div>';$("siraOut").innerHTML=h}
var _rbN=renderBoard;renderBoard=function(){if((S.cfg.boardStyle||"modern")==="classic"){_rbN();var o=$("siraOut");if(o)o.insertAdjacentHTML("beforeend",'<div class="row" style="margin-top:12px"><button class="ghost sm" data-act="bstyle">Yeni görünüme geç</button></div>');return}renderModern();try{(window.__decor||function(){})()}catch(e){}};
document.addEventListener("click",function(e){if(e.target.closest('[data-act="bstyle"]')){S.cfg.boardStyle=(S.cfg.boardStyle==="classic")?"modern":"classic";save();renderBoard()}});

/* tema rengini sık kontrol et (gece/gündüz geçişi) */
setInterval(function(){try{syncTheme()}catch(e){}},8000);
try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek5.js",err)}
