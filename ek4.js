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
if(typeof goalConfetti==="function"){var _gc=goalConfetti;goalConfetti=function(){var s=sess();if(!s)return;if(Date.now()-FIRST_T<4000){lsSet("yks-conf-"+T,"1");return}var a=arguments;_gc.apply(null,a)}}

/* yeni sürüm uyarısı: dosyalar değişirse (otomatik) bildirir, yenileyen kişide çıkmaz */
var WATCH=["index.html","ek.js","ek2.js","ek3.js","ek4.js","sw.js"],ET=null;
function sigNow(){return Promise.all(WATCH.map(function(f){return fetch(f+"?v="+Date.now(),{method:"HEAD",cache:"no-store"}).then(function(r){return r.headers.get("etag")||r.headers.get("last-modified")||r.headers.get("content-length")||""}).catch(function(){return""})}))}
function chk(){if(document.hidden||$("newver"))return;sigNow().then(function(a){if(a.some(function(x){return!x}))return;var s=a.join("|");if(ET===null){ET=s;return}if(s!==ET)showNew()})}
function showNew(){if($("newver"))return;var d=document.createElement("div");d.id="newver";d.innerHTML='<div><b>Yeni sürüm yayınlandı</b><small>Siteyi yenileyince yeni haline geçersin</small></div><button data-nv="go">Siteyi yenile</button><button class="x" data-nv="x" aria-label="Kapat">×</button>';document.body.appendChild(d)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-nv]");if(!b)return;if(b.getAttribute("data-nv")==="x"){$("newver").remove();return}
 var done=function(){location.reload()};try{Promise.all([navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update()}))}):0,window.caches?caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}):0]).then(done,done)}catch(x){done()}});
window.__chkVer=chk;setTimeout(chk,8000);setInterval(chk,120000);document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(chk,1500)});

/* deneme okuma: yanlış ve boş soruları eksiksiz almak için iki aşamalı */
function sum(a){return a.reduce(function(x,y){return x+y},0)}
$("pdfFill").onclick=async function(){
 if(!sample||(!pdfText&&!pdfImgs.length))return;
 var ty=$("dType").value,o={cache:false},msg=$("pdfMsg");
 if(pdfImgs.length){if(await imgOK())o.images=pdfImgs;else if(!pdfText){msg.textContent="Bu görünümde görsel gönderilemiyor.";return}}
 msg.innerHTML='<span class="spn"></span> Gemini okuyor…';$("pdfFill").disabled=true;
 var ex=EXAMS[ty].map(function(d){return d[0]+" (maks "+d[1]+")"}).join(", "),kl=SUBJ.map(function(d){return d+": "+konuList(d).join("; ")}).join("\n"),txt=pdfText?"\n\nMETİN:\n"+pdfText.slice(0,12000):"";
 try{
  var r=await sample.json("Aşağıdaki deneme sonucu belgesinden (görsel ve/veya metin) "+ty+" için bilgileri çıkar.\n1) sonuclar: ders bazında DOGRU, YANLIS ve BOS sayıları. Dersler: "+ex+". Belgede farklı adlandırılmışsa en yakın eşleşmeyi kullan (Fizik+Kimya+Biyoloji = Fen Bilimleri ise toplamlarını yaz). Bulamazsan 0 yaz.\n2) yanlis: yanlış yapılan HER sorunun kaydı (ders, soru numarası no, konu). bos: boş bırakılan HER sorunun kaydı. Hiçbir soruyu atlama: yanlış sayısı kadar yanlış kaydı, boş sayısı kadar boş kaydı yaz. Belgede cevap anahtarı, öğrencinin işaretlediği cevaplar, soru metni ya da konu dağılımı varsa soru soru karşılaştırarak bul. Konu belirsizse o dersin konu listesinden en olası konuyu seç, ATLAMA. ders alanı şunlardan biri olmalı: "+SUBJ.join(", ")+". konu mümkünse şu listeden seç:\n"+kl+"\n3) ad: belgede yazan deneme adını AYNEN yaz (yayın adı ve deneme numarası), emin değilsen boş bırak.\nSADECE JSON döndür: {\"sonuclar\":[{\"ders\":\"\",\"dogru\":0,\"yanlis\":0,\"bos\":0}],\"yanlis\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}],\"bos\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}],\"ad\":\"\"}"+txt,o);
  var n=0;(r.sonuclar||[]).forEach(function(s){EXAMS[ty].forEach(function(d,i){if(d[0]===s.ders){document.querySelector('[data-i="'+i+'"][data-k="d"]').value=s.dogru||0;document.querySelector('[data-i="'+i+'"][data-k="y"]').value=s.yanlis||0;n++}})});
  if(r.ad&&!$("dName").value)$("dName").value=String(r.ad).slice(0,40);
  var expY=sum((r.sonuclar||[]).map(function(s){return Number(s.yanlis)||0})),expB=0;
  EXAMS[ty].forEach(function(d,i){var dv=Number(document.querySelector('[data-i="'+i+'"][data-k="d"]').value)||0,yv=Number(document.querySelector('[data-i="'+i+'"][data-k="y"]').value)||0;expB+=Math.max(0,d[1]-dv-yv)});
  var W=(r.yanlis||r.yanlis_konular||[]).slice(),B=(r.bos||r.bos_konular||[]).slice();
  function key(k){return k.ders+"|"+(k.no||k.konu)}
  for(var pass=0;pass<2&&(W.length<expY||B.length<expB);pass++){
   msg.innerHTML='<span class="spn"></span> Eksik yanlış/boş sorular aranıyor… ('+W.length+"/"+expY+" yanlış, "+B.length+"/"+expB+" boş)";
   var r2x=await sample.json("Aynı belge için eksik kalan soru kayıtlarını tamamla. Toplam yanlış: "+expY+", toplam boş: "+expB+".\nŞu ana kadar bulunan yanlışlar: "+JSON.stringify(W)+"\nBulunan boşlar: "+JSON.stringify(B)+"\nHenüz yazılmamış yanlış ve boş soruları bul ve SADECE yeni olanları yaz (aynı soruyu tekrar etme). ders şunlardan biri olmalı: "+SUBJ.join(", ")+". konu için şu listeye bak:\n"+kl+"\nSADECE JSON döndür: {\"yanlis\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}],\"bos\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}]}"+txt,o);
   var seenW={},seenB={};W.forEach(function(k){seenW[key(k)]=1});B.forEach(function(k){seenB[key(k)]=1});
   var gw=0,gb=0;(r2x.yanlis||[]).forEach(function(k){if(k&&!seenW[key(k)]){W.push(k);gw++}});(r2x.bos||[]).forEach(function(k){if(k&&!seenB[key(k)]){B.push(k);gb++}});
   if(!gw&&!gb)break}
  var add=0;[[W,"y"],[B,"b"]].forEach(function(pr){pr[0].forEach(function(k){if(!k||!k.konu||SUBJ.indexOf(k.ders)<0)return;var kn=konuList(k.ders).filter(function(x){return x.toLowerCase()===String(k.konu).toLowerCase()})[0]||String(k.konu).slice(0,60);kdList.push({ders:k.ders,konu:kn,t:pr[1]});add++})});
  renderKd();calcForm();
  msg.textContent=n?"Form dolduruldu. Yanlış: "+W.length+"/"+expY+", boş: "+B.length+"/"+expB+" soru bulundu"+(W.length<expY||B.length<expB?" (eksikleri elle ekleyebilirsin)":"")+". Kontrol edip kaydet.":"Sonuçlar eşleşmedi; elle girmen gerekebilir."}
 catch(e){msg.textContent=(e&&e.message)||"Gemini belgeden sonuçları çıkaramadı. Elle girebilirsin."}
 $("pdfFill").disabled=false};
})()}catch(err){console.warn("ek4.js",err)}
