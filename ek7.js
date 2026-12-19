/* KASKO ek modülü 7 (ek7.js): boş ekranlar, sürpriz (jest), yapay zekâ ile sohbet ve daha kapsamlı yorum, sıralama sadeleştirme. */
try{(function(){
if(window.__EK7)return;window.__EK7=1;
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var st=document.createElement("style");st.textContent=[
'[data-act="bstyle"]{display:none!important}',
".es{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 10px;color:var(--mut);text-align:center}.es svg{width:54px;height:54px;opacity:.55}.es b{font-weight:600}.es small{opacity:.8}",
".aichat{margin-top:12px}.aichat .thr .aiq{margin:10px 0 4px;padding:8px 12px;border-radius:14px;background:var(--barbg);font-weight:600}.aichat .row{align-items:flex-end}.aichat textarea{flex:1;min-width:0}",
".jestcard{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,rgba(255,105,140,.2),var(--card));border:1px solid var(--line);cursor:pointer}.jestcard .jh{font-size:1.7rem}.jestcard small{display:block;color:var(--mut)}",
"#jestOv{position:fixed;inset:0;z-index:1500;background:radial-gradient(900px 600px at 50% 30%,#2a1020,#0b0610 70%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;-webkit-tap-highlight-color:transparent;animation:jin .6s ease}@keyframes jin{from{opacity:0}}",
"#jestOv .jx{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);right:16px;background:rgba(255,255,255,.12);border:0;color:#fff;width:40px;height:40px;border-radius:50%;font-size:1.4rem}",
".jbox{max-width:680px;min-height:150px;font-size:clamp(1.5rem,4.6vw,2.4rem);font-weight:700;line-height:1.35;display:flex;align-items:center;justify-content:center;flex-direction:column;transition:opacity .35s}",
".jt{white-space:pre-wrap}.jcur::after{content:'';display:inline-block;width:2px;height:1em;background:#fff;margin-left:3px;vertical-align:-.12em;animation:blk 1s steps(1) infinite}@keyframes blk{50%{opacity:0}}",
".jhint{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 34px);opacity:0;transition:opacity .6s;color:rgba(255,255,255,.65);font-size:.95rem}.jhint.on{opacity:1}",
".jdots{position:absolute;top:calc(env(safe-area-inset-top,0px) + 26px);left:50%;transform:translateX(-50%);display:flex;gap:6px}.jdots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.25)}.jdots i.on{background:#fff}",
".hrt{display:inline-block;animation:hpop .7s cubic-bezier(.3,1.6,.5,1) both}@keyframes hpop{from{transform:scale(0);opacity:0}}",
".jm span{display:inline-block;opacity:0;animation:jfade .45s ease forwards}.jm .w{margin:0 .35em}@keyframes jfade{to{opacity:1}}",
".jg{position:relative;width:min(88vw,520px);height:min(60vh,520px)}.jg img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;border-radius:18px;opacity:0;transform:scale(1.03);transition:opacity .5s,transform .6s}.jg img.on{opacity:1;transform:none}.jcap{margin-top:10px;font-size:1rem;font-weight:500;color:rgba(255,255,255,.85);min-height:1.4em}",
".jph{display:flex;gap:6px;align-items:center;margin-bottom:6px}.jph img{width:46px;height:46px;object-fit:cover;border-radius:8px}.jph input{flex:1;min-width:0}"
].join("");document.head.appendChild(st);

/* sıralama: sadece yeni görünüm */
S.cfg.boardStyle="modern";
document.addEventListener("click",function(e){if(e.target.closest('[data-act="bstyle"]')){e.preventDefault();e.stopPropagation()}},true);

/* boş ekranlar: "Henüz kayıt yok" */
var GEN=/^(kayıt yok\.?|yok\.?|—|hiç kayıt yok\.?|henüz .{0,45}(yok|eklemedin|eklenmemiş)\.?|bu (dönemde|hafta) .{0,45}(yok|eklemedin)\.?|aktif duyuru yok\.?)$/i;
var ESV='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 38l8-20h28l8 20"/><path d="M10 38h14l3 6h10l3-6h14v12a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"/></svg>';
function emptyEnhance(){[].forEach.call(document.querySelectorAll(".empty:not([data-es])"),function(el){var t=el.textContent.trim();el.setAttribute("data-es","1");if(!GEN.test(t))return;el.classList.add("es");el.innerHTML=ESV+'<b>Henüz kayıt yok</b>'+(/^(kayıt yok|yok|—|hiç kayıt yok)\.?$/i.test(t)||/^henüz kayıt yok/i.test(t)?'':'<small>'+esc(t)+'</small>')})}
var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;emptyEnhance()})}).observe(document.body,{childList:true,subtree:true});emptyEnhance();

/* yapay zekâ: sohbet devamı + daha kapsamlı yorum */
function attachChat(after,base,first){var old=document.querySelector(".aichat");if(old)old.remove();var d=document.createElement("div");d.className="aichat";d.innerHTML='<div class="thr"></div><div class="row"><textarea rows="2" placeholder="Yazının devamına yaz… (örn. Fizikten nereden başlayayım?)"></textarea><button class="sm">Gönder</button></div>';after.insertAdjacentElement("afterend",d);
 var turns=[],thr=d.querySelector(".thr"),ta=d.querySelector("textarea"),btn=d.querySelector("button");
 btn.onclick=async function(){var q=ta.value.trim();if(!q||!sample)return;ta.value="";btn.disabled=true;var u=document.createElement("div");u.className="aiq";u.textContent=q;thr.appendChild(u);var a=document.createElement("div");a.className="ai";a.innerHTML='<span class="spn"></span> Düşünüyor…';thr.appendChild(a);
  var tr="Koç (ilk yorum): "+String(first||"").slice(0,6000)+"\n"+turns.map(function(t){return"Öğrenci: "+t.q+"\nKoç: "+t.a}).join("\n");
  var pr="Sen deneyimli ve samimi bir YKS koçusun. Türkçe yaz, somut ve kısa tut (en fazla 250 kelime). Aşağıda öğrencinin verileri ve şimdiye kadarki konuşma var. Yeni mesaja bu verilere dayanarak cevap ver; veride olmayan şeyi uydurma.\nVERİ:\n"+String(base).slice(0,9000)+"\nKONUŞMA:\n"+tr+"\nÖğrenci: "+q+"\nKoç:",out="";
  try{await sample(pr,{cache:false,onText:function(r){out=r.text;a.innerHTML=md(out)}});turns.push({q:q,a:out})}catch(e){a.textContent="Yanıt alınamadı, tekrar dene."}btn.disabled=false}}
function extraData(){var from=addDays(-13),by={},qb={};S.logs.forEach(function(l){if(l.date>=from)by[l.subj]=Math.round((by[l.subj]||0)+l.sec/60)});S.sorular.forEach(function(s){if(s.date>=from)qb[s.ders]=(qb[s.ders]||0)+s.n});
 var ek=Object.keys(S.ekran||{}).sort().slice(-7).map(function(d){return{gun:d,dk:S.ekran[d].m,uygulamalar:(S.ekran[d].apps||[]).slice(0,3).map(function(a){return a.ad+" "+a.dk+" dk"})}});
 var hd=(S.hata||[]).filter(function(e){return!e.done&&e.next<=T});
 return{son14GunDersDk:by,son14GunDersSoru:qb,sonEkranSuresi:ek,netHedefleri:S.hedef||{},tekrarBekleyenHata:hd.length,hataKonulari:hd.slice(0,8).map(function(e){return e.subj+": "+e.topic})}}
var _aiRun=aiRun;aiRun=async function(kind,prompt,shown,opts){var deep=kind==="Deneme analizi";
 if(deep){prompt=prompt.replace(/en fazla \d+ kelime/,"en fazla 600 kelime")+"\nEK VERİLER: "+JSON.stringify(extraData())+"\nBaşlıklarla yaz: Genel durum, Güçlü yönler, Zayıf dersler ve konular (nedenleriyle, öncelik sırasıyla), Çalışma düzeni ve telefon kullanımı yorumu (veri varsa), Hedefe kalan ve yol haritası, Bu haftanın günlere bölünmüş planı, Sonraki denemede dikkat edilecekler. Somut sayılar ver, tekrar etme."}
 await _aiRun(kind,prompt,shown,opts);var el=$("aiSheet");if(el&&el.textContent&&!/Düşünüyor|kullanılamıyor|alınamadı/.test(el.textContent)&&(deep||kind==="Özet yorumu"))attachChat(el,prompt,el.textContent)};
ozAi=function(){if(!sample){alert("Yapay zekâ bu sürümde kullanılamıyor.");return}var o=$("ozAiOut");o.classList.remove("hide");o.textContent="Düşünüyor…";var oldc=document.querySelector(".aichat");if(oldc)oldc.remove();
 var pr="Sen deneyimli bir YKS koçusun. Türkçe, samimi yaz (en fazla 420 kelime). Aşağıdaki dönem özetini kapsamlı yorumla. Başlıklar: Bu dönemin özeti, İyi giden şeyler, Dikkat edilecekler (somut sayılarla), Telefon/ekran süresi (veri varsa), Önümüzdeki dönem için 5 maddelik plan, Son söz. Veride olmayanı uydurma.\nVERİ: "+JSON.stringify(ozData)+"\nEK VERİLER: "+JSON.stringify(extraData()),out="";
 (async function(){try{await sample(pr,{onText:function(r){out=r.text;o.innerHTML=md(out)},cache:false});attachChat(o,pr,out)}catch(e){o.textContent="Yorum alınamadı, tekrar dene."}})()};

/* sürpriz (jest) */
var JEST=null;
function jestLoad(){if(!getToken())return;var old27=JSON.stringify(JEST||null);var ts=lsGet("yks-jest-ts")||"";api("jest_get",{ts:ts}).then(function(r){if(!r||!r.ok)return;if(r.same){try{JEST=JSON.parse(lsGet("yks-jest"))}catch(e){}}else{JEST=r.jest;try{lsSet("yks-jest",JSON.stringify(r.jest||null));lsSet("yks-jest-ts",r.jest?String(r.jest.ts):"")}catch(e){}}if(old27!==JSON.stringify(JEST||null))UI28.quiet(renderHome)}).catch(function(){})}
var _rh7=renderHome;renderHome=function(){_rh7();try{var h=$("home2");[].forEach.call(h.querySelectorAll(".jestcard"),function(n){n.remove()});if(JEST&&JEST.full){var d=document.createElement("div");d.className="card jestcard wide";d.setAttribute("data-act","jestOpen");d.innerHTML='<span class="jh">❤️</span><div><b>Sana bir şey var</b><small>Dokun</small></div>';h.insertBefore(d,h.firstChild)}}catch(e){}};
function wait(ms){return new Promise(function(r){setTimeout(r,RM?0:ms)})}
function typeTo(el,text,ms){return new Promise(function(res){if(RM){el.textContent=text;res();return}el.classList.add("jcur");var i=0;(function t(){el.textContent=text.slice(0,++i);if(i<text.length)setTimeout(t,ms);else{el.classList.remove("jcur");res()}})()})}
function closeJ(){var o=$("jestOv");if(o)o.remove()}
function jestRun(J){closeJ();var ov=document.createElement("div");ov.id="jestOv";ov.innerHTML='<button class="jx" data-j="x" aria-label="Kapat">×</button><div class="jdots"><i></i><i></i><i></i><i></i><i></i></div><div class="jbox" id="jbox"></div><div class="jhint" id="jhint">Dokun</div>';document.body.appendChild(ov);
 var box=$("jbox"),hint=$("jhint"),dots=ov.querySelectorAll(".jdots i"),step=-1,busy=false,A=J.a||"Mehmet",B=J.b||"Nehir",full=J.full||"Mehmet Talha Görmez",ph=J.photos||[],pi=0;
 function mark(n){step=n;[].forEach.call(dots,function(d,i){d.classList.toggle("on",i<=n)})}
 function hintOn(v){hint.classList.toggle("on",!!v)}
 async function swap(html){box.style.opacity=0;await wait(320);box.innerHTML=html;box.style.opacity=1}
 async function go(){if(busy)return;busy=true;hintOn(false);
  if(step===-1){mark(0);box.innerHTML='<div class="jt" id="jt"></div>';await typeTo($("jt"),J.l1||"Senin hakkında çok şey biliyorum…",55);hint.textContent="Dokun"}
  else if(step===0){mark(1);await swap('<div class="jt">'+esc(String(J.l2||"Hayatında seni çok seven biri var").replace(/\s*❤️?\s*$/,""))+' <span class="hrt">❤️</span></div>');await wait(500)}
  else if(step===1){mark(2);await swap('<div class="jm" id="jm"></div>');var jm=$("jm"),dl=0;full.split(/\s+/).filter(Boolean).forEach(function(w){var s='<span class="w">';s+='<span style="animation-delay:'+(dl+=120)+'ms">'+esc(w.charAt(0).toUpperCase())+'</span>';for(var i=0;i<4;i++)s+='<span style="animation-delay:'+(dl+=110)+'ms">.</span>';jm.insertAdjacentHTML("beforeend",s+'</span>')});await wait(dl+500)}
  else if(step===2){mark(3);await swap('<div class="jt" id="jt"></div>');await typeTo($("jt"),A,95);$("jt").insertAdjacentHTML("beforeend",' <span class="hrt">❤️</span> <span id="jt2"></span>');await wait(650);await typeTo($("jt2"),B,95);hint.textContent="Dokun: birlikte fotoğraflarınız"}
  else if(step===3){if(!ph.length){closeJ();return}mark(4);await swap('<div class="jg" id="jg">'+ph.map(function(p,i){return'<img src="'+p.src+'" alt="" class="'+(i===0?"on":"")+'">'}).join("")+'</div><div class="jcap" id="jcap">'+esc(ph[0].cap||"")+'</div>');hint.textContent=ph.length>1?"Dokun: sonraki":"Dokun: kapat"}
  else if(step===4){pi++;if(pi>=ph.length){closeJ();return}var im=ov.querySelectorAll(".jg img");[].forEach.call(im,function(x,i){x.classList.toggle("on",i===pi)});$("jcap").textContent=ph[pi].cap||"";hint.textContent=pi===ph.length-1?"Dokun: kapat":"Dokun: sonraki"}
  busy=false;hintOn(true)}
 ov.onclick=function(e){if(e.target.closest('[data-j="x"]')){closeJ();return}go()};go()}
async function toJpeg(f,max,q){var b=await createImageBitmap(f),s=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext("2d").drawImage(b,0,0,c.width,c.height);return c.toDataURL("image/jpeg",q)}
var JD=null;
function jDraft(){var d=null;try{d=JSON.parse(lsGet("yks-jest-draft"))}catch(e){}return d||{to:"talhagormez",full:"Mehmet Talha Görmez",a:"Mehmet",b:"Nehir",l1:"Senin hakkında çok şey biliyorum…",l2:"Hayatında seni çok seven biri var",photos:[]}}
function jPhotos(){var o=$("jPh");if(o)o.innerHTML=JD.photos.map(function(p,i){return'<div class="jph"><img src="'+p.src+'" alt=""><input type="text" data-jc="'+i+'" placeholder="Yazı (isteğe bağlı)" value="'+esc(p.cap||"")+'"><button class="ghost sm" data-act="jPhX:'+i+'">×</button></div>'}).join("")}
function mJest(){JD=jDraft();var f=function(id,l,v){return'<label style="display:block;color:var(--mut);font-size:.8rem;margin-bottom:6px">'+l+'<input type="text" id="'+id+'" value="'+esc(v)+'" style="width:100%;margin-top:2px"></label>'};
 openModal('<h2>Sürpriz hazırla</h2>'+f("jTo","Alıcı kullanıcı adı",JD.to)+f("jFull","Tam isim (başharfleri noktalı çıkar)",JD.full)+f("jA","Ad (kalpten önce)",JD.a)+f("jB","Ad (kalpten sonra)",JD.b)+f("jL1","1. cümle",JD.l1)+f("jL2","2. cümle (sonuna ❤️ kendisi eklenir)",JD.l2)+'<div class="empty" style="padding:4px 0">Birlikte çekildiğiniz fotoğrafları ekle (en çok 10).</div><input type="file" id="jF" accept="image/*" multiple><div id="jPh"></div><div class="row"><button data-act="jPrev">Önizle</button><button data-act="jSave">Kaydet ve gönder</button></div><div class="row"><button class="ghost sm" data-act="jDel">Sürprizi sil</button><button class="ghost" data-m="close">Kapat</button></div><div id="jMsg" class="empty" style="padding:0"></div>');jPhotos()}
function jRead(){JD.to=$("jTo").value.trim().toLowerCase();JD.full=$("jFull").value.trim();JD.a=$("jA").value.trim();JD.b=$("jB").value.trim();JD.l1=$("jL1").value.trim();JD.l2=$("jL2").value.trim();try{lsSet("yks-jest-draft",JSON.stringify(JD))}catch(e){}return JD}
var _mm7=mMore;mMore=function(){_mm7();if(!isAdm())return;var at=[].slice.call(document.querySelectorAll("#mdl .mi")).filter(function(b){return(b.textContent||"").indexOf("Ayarlar")>=0})[0],b=document.createElement("button");b.className="mi";b.setAttribute("data-act","jPrep");b.innerHTML=ic("note",22)+"<span>Sürpriz hazırla</span>"+ic("chev",18);if(at)at.parentNode.insertBefore(b,at)};
document.addEventListener("input",function(e){var c=e.target&&e.target.getAttribute&&e.target.getAttribute("data-jc");if(c!=null&&JD)JD.photos[+c].cap=e.target.value});
document.addEventListener("change",async function(e){if(e.target&&e.target.id==="jF"&&JD){var fs=[].slice.call(e.target.files).slice(0,10-JD.photos.length),m=$("jMsg");if(m)m.textContent="Fotoğraflar hazırlanıyor…";for(var i=0;i<fs.length;i++){try{JD.photos.push({src:await toJpeg(fs[i],720,.68),cap:""})}catch(x){}}if(m)m.textContent="";jPhotos()}});
document.addEventListener("click",async function(e){var el=e.target.closest("[data-act]");if(!el)return;var a=el.getAttribute("data-act").split(":"),k=a[0];
 if(k==="jestOpen"&&JEST)jestRun(JEST);
 else if(k==="jPrep"){closeModal();setTimeout(mJest,30)}
 else if(k==="jPhX"&&JD){JD.photos.splice(+a[1],1);jPhotos()}
 else if(k==="jPrev"&&JD){jRead();jestRun(JD)}
 else if(k==="jSave"&&JD){jRead();var m=$("jMsg");if(!JD.to||!JD.full){m.textContent="Alıcı ve isim gerekli.";return}m.innerHTML='<span class="spn"></span> Gönderiliyor…';
  var r=await api("jest_set",{pw:"hesap",to:JD.to,jest:{ts:Date.now(),full:JD.full,a:JD.a,b:JD.b,l1:JD.l1,l2:JD.l2,photos:JD.photos}}).catch(function(){return null});m.textContent=r&&r.ok?"Gönderildi. "+JD.to+" hesabında en üstte görünecek.":(r&&r.error==="Bilinmeyen işlem"?"Sunucu modülü henüz güncellenmedi, birkaç dakika sonra tekrar dene.":((r&&r.error)||"Gönderilemedi."))}
 else if(k==="jDel"&&JD){if(!confirm("Sürpriz silinsin mi?"))return;jRead();var r2=await api("jest_set",{pw:"hesap",to:JD.to,jest:null}).catch(function(){return null});$("jMsg").textContent=r2&&r2.ok?"Silindi.":"Silinemedi."}});
setTimeout(jestLoad,3500);setInterval(jestLoad,600000);

document.documentElement.classList.add("ekready");
try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek7.js",err);document.documentElement.classList.add("ekready")}
