/* KASKO ek modülü 9 (ek9.js): sürprizin başında kaydırarak açılan mektup. */
try{(function(){
if(window.__EK9)return;window.__EK9=1;
var OK=false,DEF="Talha,\n\nBu mektubu açtığına göre devamını da görmek istersin. Küçük bir sürprizim var; hazırsan başlayalım.\n\n— Seni düşünen bir dostun";
var st=document.createElement("style");st.textContent=[
"#letOv{position:fixed;inset:0;z-index:1600;background:radial-gradient(900px 600px at 50% 35%,#2b1d12,#0b0806 72%);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;touch-action:none;animation:jin .5s ease;-webkit-user-select:none;user-select:none}",
"#letOv .env{--p:0;position:relative;width:min(82vw,430px);aspect-ratio:1.5;perspective:900px;cursor:grab}",
"#letOv .bk{position:absolute;inset:0;background:#cfae7c;border-radius:10px;box-shadow:0 18px 40px rgba(0,0,0,.5)}",
"#letOv .lt{position:absolute;left:7%;right:7%;bottom:8%;height:78%;background:#fffaf0;border-radius:6px;transform:translateY(calc(var(--p) * -46%));z-index:2;box-shadow:0 2px 8px rgba(0,0,0,.25)}",
"#letOv .fr{position:absolute;inset:0;z-index:3;background:#e3c597;clip-path:polygon(0 100%,100% 100%,100% 36%,50% 74%,0 36%);border-radius:10px}",
"#letOv .fl{position:absolute;left:0;right:0;top:0;height:62%;z-index:4;background:#d6b583;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top center;transform:rotateX(calc(var(--p) * -180deg));border-radius:10px 10px 0 0}#letOv .fl.open{z-index:1}",
"#letOv .sl{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);font-size:1.6rem}",
"#letOv .lh{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 38px);color:rgba(255,255,255,.7);font-size:.95rem}",
"#letOv .lb{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 76px)}",
"#letOv .paper{width:min(86vw,460px);max-height:70vh;overflow:auto;background:#fffaf0;color:#2a2118;border-radius:10px;padding:26px 24px;font:500 1.1rem/1.6 Georgia,'Times New Roman',serif;box-shadow:0 20px 50px rgba(0,0,0,.55);animation:ppin .7s cubic-bezier(.2,1,.3,1)}@keyframes ppin{from{opacity:0;transform:translateY(40px) scale(.94)}}"
].join("");document.head.appendChild(st);
function letterRun(text,cb){var old=$("letOv");if(old)old.remove();var ov=document.createElement("div");ov.id="letOv";
 ov.innerHTML='<div class="env" id="env"><div class="bk"></div><div class="lt"></div><div class="fr"></div><div class="fl" id="fl"><span class="sl">❤️</span></div></div><div class="lh">Yukarı kaydırarak aç</div>';document.body.appendChild(ov);
 var env=ov.querySelector("#env"),fl=ov.querySelector("#fl"),p=0,drag=false,y0=0,done=false;
 function setP(v){p=Math.max(0,Math.min(1,v));env.style.setProperty("--p",p);fl.classList.toggle("open",p>.5)}
 function anim(to,ms,end){var from=p,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/ms);setP(from+(to-from)*k);if(k<1)requestAnimationFrame(f);else if(end)end()})(t0)}
 function showPaper(){ov.innerHTML='<div class="paper" id="paper"></div><div class="lh">Dokun: devam</div>';ov.querySelector("#paper").innerHTML=esc(text).replace(/\n/g,"<br>");setTimeout(function(){ov.onclick=function(){ov.remove();cb()}},700)}
 function finish(){if(done)return;done=true;anim(1,350,function(){setTimeout(showPaper,400)})}
 ov.addEventListener("pointerdown",function(e){if(done)return;drag=true;y0=e.clientY;try{ov.setPointerCapture(e.pointerId)}catch(x){}});
 ov.addEventListener("pointermove",function(e){if(!drag||done)return;setP((y0-e.clientY)/170)});
 ov.addEventListener("pointerup",function(){if(!drag||done)return;drag=false;if(p>.6)finish();else anim(0,250)});
 setTimeout(function(){if(!done&&$("letOv")===ov){var b=document.createElement("button");b.className="ghost sm lb";b.textContent="Aç";b.onclick=finish;ov.appendChild(b)}},5000)}
function savedLetter(){try{return(JSON.parse(lsGet("yks-jest"))||{}).letter||""}catch(e){return""}}
document.addEventListener("click",function(e){if(OK)return;var el=e.target.closest('[data-act="jestOpen"],[data-act="jPrev"]');if(!el)return;
 var txt=el.getAttribute("data-act")==="jPrev"?(($("jLt")||{}).value||""):savedLetter();if(!txt.trim())return;
 e.stopPropagation();e.preventDefault();letterRun(txt,function(){OK=true;el.click();OK=false})},true);
/* hazırlık penceresine mektup kutusu */
new MutationObserver(function(){var f=$("jF");if(f&&!$("jLt")){var v=lsGet("yks-jest-letter");if(v==null)v=DEF;f.insertAdjacentHTML("beforebegin",'<label style="display:block;color:var(--mut);font-size:.8rem;margin-bottom:6px">Mektup (başta kaydırarak açılır, boş bırakırsan mektup olmaz)<textarea id="jLt" rows="4" style="width:100%;margin-top:2px"></textarea></label>');$("jLt").value=v}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("input",function(e){if(e.target&&e.target.id==="jLt")lsSet("yks-jest-letter",e.target.value)});
var _api=api;api=function(a,x){if(a==="jest_set"&&x&&x.jest&&$("jLt"))x.jest.letter=$("jLt").value;return _api.apply(this,arguments)};
})()}catch(err){console.warn("ek9.js",err)}
