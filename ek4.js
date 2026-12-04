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
var WATCH=["index.html","ek.js","ek2.js","ek3.js","ek4.js","ek5.js","sw.js"],ET=null;
function sigNow(){return Promise.all(WATCH.map(function(f){return fetch(f+"?v="+Date.now(),{method:"HEAD",cache:"no-store"}).then(function(r){return r.headers.get("etag")||r.headers.get("last-modified")||r.headers.get("content-length")||""}).catch(function(){return""})}))}
function chk(){if(document.hidden||$("newver"))return;sigNow().then(function(a){if(a.some(function(x){return!x}))return;var s=a.join("|");if(ET===null){ET=s;return}if(s!==ET)showNew()})}
function showNew(){if($("newver"))return;var d=document.createElement("div");d.id="newver";d.innerHTML='<div><b>Yeni sürüm yayınlandı</b><small>Siteyi yenileyince yeni haline geçersin</small></div><button data-nv="go">Siteyi yenile</button><button class="x" data-nv="x" aria-label="Kapat">×</button>';document.body.appendChild(d)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-nv]");if(!b)return;if(b.getAttribute("data-nv")==="x"){$("newver").remove();return}
 var done=function(){location.reload()};try{Promise.all([navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update()}))}):0,window.caches?caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}):0]).then(done,done)}catch(x){done()}});
window.__chkVer=chk;setTimeout(chk,8000);setInterval(chk,60000);document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(chk,1500)});

/* deneme okuma: ders eşleştirme, tutarlılık kontrolü (net, toplam) ve eksik yanlış/boş arama */
function sum(a){return a.reduce(function(x,y){return x+y},0)}
function nz(s){return String(s||"").toLowerCase().replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
function words(s){return String(s||"").toLowerCase().replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(function(w){return w.length>=3})}
function findDers(ty,name){var L=EXAMS[ty],n=nz(name),i;if(!n)return-1;for(i=0;i<L.length;i++)if(nz(L[i][0])===n)return i;for(i=0;i<L.length;i++){var a=nz(L[i][0]);if(a&&(n.indexOf(a)>=0||a.indexOf(n)>=0))return i}
 var wn=words(name);for(i=0;i<L.length;i++){var wl=words(L[i][0]);if(wl.some(function(w){return wn.some(function(v){return v.indexOf(w)===0||w.indexOf(v)===0})}))return i}return-1}
function inp(i,k){return document.querySelector('[data-i="'+i+'"][data-k="'+k+'"]')}
function applyRes(ty,list,got){(list||[]).forEach(function(s){var i=findDers(ty,s.ders);if(i<0)return;var dv=Number(s.dogru)||0,yv=Number(s.yanlis)||0,bv=s.bos==null||s.bos===""?null:Number(s.bos),nt=s.net==null||s.net===""?null:parseFloat(String(s.net).replace(",","."));got[i]={d:dv,y:yv,b:bv,net:isNaN(nt)?null:nt};inp(i,"d").value=dv;inp(i,"y").value=yv});return got}
function issues(ty,got){var out=[];Object.keys(got).forEach(function(k){var g=got[k],mx=EXAMS[ty][k][1],nm=EXAMS[ty][k][0],bad=[];
 if(g.d+g.y>mx)bad.push("doğru+yanlış ("+(g.d+g.y)+") soru sayısını ("+mx+") aşıyor");
 if(g.b!=null&&g.d+g.y+g.b!==mx)bad.push("doğru+yanlış+boş = "+(g.d+g.y+g.b)+", olması gereken "+mx);
 if(g.net!=null&&Math.abs(g.d-g.y/4-g.net)>0.06)bad.push("belgedeki net "+g.net+" ama doğru−yanlış/4 = "+r2(g.d-g.y/4));
 if(bad.length)out.push(nm+": "+bad.join("; ")+" (okunan: doğru "+g.d+", yanlış "+g.y+(g.b!=null?", boş "+g.b:"")+")")});return out}
$("pdfFill").onclick=async function(){
 if(!sample||(!pdfText&&!pdfImgs.length))return;
 var ty=$("dType").value,o={cache:false},msg=$("pdfMsg");
 if(pdfImgs.length){if(await imgOK())o.images=pdfImgs;else if(!pdfText){msg.textContent="Bu görünümde görsel gönderilemiyor.";return}}
 msg.innerHTML='<span class="spn"></span> Gemini okuyor…';$("pdfFill").disabled=true;
 var names=EXAMS[ty].map(function(d){return d[0]}),ex=EXAMS[ty].map(function(d){return d[0]+" ("+d[1]+" soru)"}).join(", "),kl=SUBJ.map(function(d){return d+": "+konuList(d).join("; ")}).join("\n"),txt=pdfText?"\n\nMETİN:\n"+pdfText.slice(0,12000):"";
 var fmtJ='{"sonuclar":[{"ders":"","dogru":0,"yanlis":0,"bos":0,"net":null}]}';
 try{
  var got={},r=await sample.json("Aşağıdaki deneme sonucu belgesinden (görsel ve/veya metin) "+ty+" için ders bazında sonuçları çıkar.\nDersler: "+ex+".\nHer ders için DOGRU, YANLIS ve BOS sayısını ve belgede yazıyorsa o dersin NET değerini oku. 'ders' alanına SADECE şu adlardan birini yaz: "+JSON.stringify(names)+" (belgede farklı adlandırılmışsa en yakın dersi seç; Fizik+Kimya+Biyoloji gibi alt dersler Fen Bilimleri ise toplamlarını yaz). YANLIS = işaretlenmiş ama hatalı; BOS = hiç işaretlenmemiş, ikisini karıştırma. Doğru+yanlış+boş toplamı ders soru sayısına eşit olmalı. Net belgede yoksa null yaz. Değerleri tahmin etme, tabloda gördüğünü yaz; bulamazsan 0 yaz.\nAyrıca ad: belgede yazan deneme adını AYNEN yaz, emin değilsen boş bırak.\nSADECE JSON döndür: "+fmtJ.replace('}]}','}],"ad":""}')+txt,o);
  applyRes(ty,r.sonuclar,got);
  if(r.ad&&!$("dName").value)$("dName").value=String(r.ad).slice(0,40);
  var n=Object.keys(got).length,iss=issues(ty,got);
  if(n&&iss.length){msg.innerHTML='<span class="spn"></span> Sayılar tutarsız, belge yeniden okunuyor…';
   var rc=await sample.json("Önceki okumanda şu derslerde tutarsızlık var:\n- "+iss.join("\n- ")+"\nKurallar: doğru+yanlış+boş = ders soru sayısı; net = doğru − yanlış/4. Belgedeki ders tablosunu (doğru, yanlış, boş, net sütunları) bu kez satır satır, çok dikkatli yeniden oku ve TÜM dersler için düzeltilmiş değerleri ver. 'ders' alanı şunlardan biri olmalı: "+JSON.stringify(names)+" (dersler: "+ex+").\nSADECE JSON döndür: "+fmtJ+txt,o);
   applyRes(ty,rc.sonuclar,got);iss=issues(ty,got)}
  var expY=0,expB=0;EXAMS[ty].forEach(function(d,i){var dv=Number(inp(i,"d").value)||0,yv=Number(inp(i,"y").value)||0;expY+=yv;expB+=Math.max(0,d[1]-dv-yv)});
  var W=(r.yanlis||r.yanlis_konular||[]).slice(),B=(r.bos||r.bos_konular||[]).slice(),kl2=kl;
  function key(k){return k.ders+"|"+(k.no||k.konu)}
  /* konu kayıtları: önce hepsini iste, eksik kalırsa tamamlat */
  if(n&&(expY||expB)){msg.innerHTML='<span class="spn"></span> Yanlış ve boş sorular aranıyor…';
   var rt=await sample.json("Aynı belge için yanlış yapılan ve boş bırakılan HER sorunun kaydını çıkar. Toplam yanlış: "+expY+", toplam boş: "+expB+". Hiçbir soruyu atlama. Belgede cevap anahtarı, öğrencinin işaretlediği cevaplar, soru metni ya da konu dağılımı varsa soru soru karşılaştırarak bul. Konu belirsizse o dersin konu listesinden en olası konuyu seç. ders şunlardan biri olmalı: "+SUBJ.join(", ")+".\nKonu listesi:\n"+kl2+"\nSADECE JSON döndür: {\"yanlis\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}],\"bos\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}]}"+txt,o);
   W=(rt.yanlis||[]).slice();B=(rt.bos||[]).slice();
   for(var pass=0;pass<2&&(W.length<expY||B.length<expB);pass++){
    msg.innerHTML='<span class="spn"></span> Eksik sorular aranıyor… ('+W.length+"/"+expY+" yanlış, "+B.length+"/"+expB+" boş)";
    var r2x=await sample.json("Aynı belge için eksik kalan soru kayıtlarını tamamla. Toplam yanlış: "+expY+", toplam boş: "+expB+".\nBulunan yanlışlar: "+JSON.stringify(W)+"\nBulunan boşlar: "+JSON.stringify(B)+"\nHenüz yazılmamış yanlış ve boş soruları bul ve SADECE yeni olanları yaz (aynı soruyu tekrar etme). ders şunlardan biri olmalı: "+SUBJ.join(", ")+".\nKonu listesi:\n"+kl2+"\nSADECE JSON döndür: {\"yanlis\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}],\"bos\":[{\"ders\":\"\",\"no\":0,\"konu\":\"\"}]}"+txt,o);
    var seenW={},seenB={};W.forEach(function(k){seenW[key(k)]=1});B.forEach(function(k){seenB[key(k)]=1});
    var gw=0,gb=0;(r2x.yanlis||[]).forEach(function(k){if(k&&!seenW[key(k)]){W.push(k);gw++}});(r2x.bos||[]).forEach(function(k){if(k&&!seenB[key(k)]){B.push(k);gb++}});
    if(!gw&&!gb)break}}
  [[W,"y"],[B,"b"]].forEach(function(pr){pr[0].forEach(function(k){if(!k||!k.konu||SUBJ.indexOf(k.ders)<0)return;var kn=konuList(k.ders).filter(function(x){return x.toLowerCase()===String(k.konu).toLowerCase()})[0]||String(k.konu).slice(0,60);kdList.push({ders:k.ders,konu:kn,t:pr[1]})})});
  renderKd();calcForm();
  if(!n){msg.textContent="Ders adları eşleşmedi (gelen: "+(r.sonuclar||[]).map(function(s){return s.ders}).join(", ")+"). Elle girmen gerekebilir."}
  else msg.textContent="Form dolduruldu. Yanlış konu: "+W.length+"/"+expY+", boş konu: "+B.length+"/"+expB+"."+(iss.length?" DİKKAT, bu derslerde sayılar tutarsız, elle kontrol et: "+iss.map(function(x){return x.split(":")[0]}).join(", ")+".":"")+((W.length<expY||B.length<expB)?" Eksik konuları elle ekleyebilirsin.":"")+" Kontrol edip kaydet."}
 catch(e){msg.textContent=(e&&e.message)||"Gemini belgeden sonuçları çıkaramadı. Elle girebilirsin."}
 $("pdfFill").disabled=false};
})()}catch(err){console.warn("ek4.js",err)}
