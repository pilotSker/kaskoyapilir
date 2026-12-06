/* KASKO ek modülü 6 (ek6.js): özet ve PDF, ekran süresi, ödev sonuç düzeni, sayaç bildirimi, giriş ekranı gizliliği, animasyon düzeni. */
try{(function(){
if(window.__EK6)return;window.__EK6=1;
function pad(n){return("0"+n).slice(-2)}
IC.phone='<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>';
var st=document.createElement("style");st.textContent=[
".task.done .t div{text-decoration:none!important}",
".bar i,.pd .pb,.task{animation:none!important}input[type=checkbox]:checked:not(.popck){animation:none!important}#nav2 button.on svg{animation:none!important}",
"#nav2{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}@media (min-width:760px) and (orientation:landscape){#nav2{top:0!important;bottom:0!important;height:auto!important;background:var(--card)!important;transform:translateZ(0)}}",
"body.lockd .wrap,body.lockd #nav2,body.lockd #toast,body.lockd .top2,body.lockd #newver,body.lockd #achb{visibility:hidden!important}",
".bm-pod{align-items:end}.bm-p{display:flex;flex-direction:column;align-items:center;padding-bottom:64px!important}.bm-p.p1{min-height:270px}.bm-p.p2{min-height:232px}.bm-p.p3{min-height:200px}.bm-p button{position:absolute!important;top:8px;left:8px;margin:0!important}.bm-p .bm-rk{top:auto!important;right:auto!important;left:50%;bottom:12px;transform:translateX(-50%);width:46px;height:46px;font-size:1.4rem;border-radius:14px}",
/* özet / PDF önizleme */
"#prnWrap{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.55);overflow:auto;padding:16px}#prnWrap .bar0{position:sticky;top:0;display:flex;gap:8px;justify-content:center;margin-bottom:12px;z-index:1}",
"#prnDoc{background:#fff;color:#111;max-width:820px;margin:0 auto;padding:22px 24px;border-radius:12px;font:13px/1.45 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}",
"#prnDoc .ph{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:10px;margin-bottom:14px}#prnDoc .pt{font-size:22px;font-weight:800}#prnDoc .ps{color:#555;margin-top:2px}#prnDoc .pl{font-weight:800;letter-spacing:.06em}",
"#prnDoc .pk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}#prnDoc .pb2{border:1px solid #ccc;border-radius:10px;padding:10px;text-align:center}#prnDoc .pb2 b{display:block;font-size:20px}#prnDoc .pb2 span{color:#555;font-size:11px}",
"#prnDoc h4{margin:14px 0 6px;font-size:14px;border-bottom:1px solid #ddd;padding-bottom:3px}#prnDoc .pr{display:flex;align-items:center;gap:8px;padding:3px 0;border-bottom:1px dotted #e3e3e3;break-inside:avoid}#prnDoc .pr .n{width:120px;flex:none}#prnDoc .pr .b{flex:1;height:8px;background:#e5e5e5;border-radius:6px;overflow:hidden}#prnDoc .pr .b i{display:block;height:100%;background:#222}#prnDoc .pr .v{width:150px;flex:none;text-align:right}",
"#prnDoc .pg{break-inside:avoid}#prnDoc .pf{margin-top:16px;color:#777;font-size:11px;text-align:right}",
"@media print{body.printing>*:not(#prnWrap){display:none!important}body.printing #prnWrap{position:static!important;inset:auto!important;background:#fff!important;padding:0!important;overflow:visible!important}#prnWrap .bar0{display:none!important}#prnDoc{max-width:none!important;border-radius:0!important;padding:0!important;margin:0!important}html,body{background:#fff!important}body::before,body::after{display:none!important}@page{size:A4;margin:12mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important}}",
".scrrow{display:flex;gap:6px;margin-bottom:6px}.scrrow input[type=text]{flex:1;min-width:0}.scrrow input[type=number]{width:84px}"
].join("");document.head.appendChild(st);

/* ödev ekle listesinde Paragraf en üstte */
var _dl=DERSL;DERSL=function(){return["Paragraf"].concat(_dl().filter(function(x){return x!=="Paragraf"}))};
[].forEach.call(document.querySelectorAll("select"),function(s){var f=s.options[0];if(f&&f.textContent==="TYT Türkçe"&&![].some.call(s.options,function(o){return o.textContent==="Paragraf"})){var o=document.createElement("option");o.textContent="Paragraf";s.insertBefore(o,f)}});

/* soru sayısı girilip sonuç girilmediyse: boş değil, "çözüldü" sayılır */
function qEntry(k,ders,n){return{id:Date.now()+Math.floor(Math.random()*1e6),date:T,ders:ders||"Genel",n:n,d:null,b:0,rk:k,auto:1}}
(function(){if(!S.cfg.autoQ){S.tasks.forEach(function(t){if(t.done)t._aq=1});S.cfg.autoQ=1}})();
function syncAuto(){var ch=false;S.tasks.forEach(function(t){var k="t"+t.id,has=S.sorular.some(function(s){return s.rk===k});
 if(t.done&&t.n>0&&!t._aq&&!has&&!(S.res[k]&&(S.res[k].d+S.res[k].y>0))){S.sorular.push(qEntry(k,t.subj,t.n));t._aq=1;ch=true}
 else if(!t.done&&t._aq){S.sorular=S.sorular.filter(function(s){return!(s.rk===k&&s.auto)});delete t._aq;ch=true}});if(ch){save();rr()}}
document.addEventListener("change",function(e){var t=e.target;if(t&&t.hasAttribute&&t.hasAttribute("data-c"))setTimeout(syncAuto,0)});
var _rt=resTxt;resTxt=function(k){var s=_rt(k),o=S.res[k];if(s&&!(o&&o.unk))return s;var e=S.sorular.filter(function(x){return x.rk===k&&x.d==null})[0];return e?" · "+e.n+" soru çözüldü":s};
var _at=addTaskV2;addTaskV2=function(){var yap=$("mSt")&&$("mSt").value==="1",d=$("mRd").value,y=$("mRy").value,b=$("mRb").value,n=parseInt($("mN").value,10)||0;
 if(yap&&n>0&&d===""&&y===""&&b===""){var ders=$("mD").value,ti=$("mT").value.trim();if(!ders&&!ti){alert("Ders seç ya da ödev adı yaz.");return}if(!ti)ti=ders+" ödevi";
  var t={id:Date.now(),title:ti,subj:ders,due:$("mDue").value||T,done:true,n:n,_aq:1};S.tasks.push(t);S.sorular.push(qEntry("t"+t.id,ders,n));save();closeModal();rr();return}
 _at()};
var _sr=saveRes;saveRes=function(k){var N=$("xN")?parseInt($("xN").value,10)||0:0;
 if(N>0&&$("xD").value===""&&$("xY").value===""&&$("xB").value===""){var i=resInfo(k);if(!i)return;var dk=parseInt($("xK").value,10)||0;clearRes(k);S.res[k]={d:0,y:0,b:0,dk:dk,n:N,unk:1};S.sorular.push(qEntry(k,i.ders,N));if(dk>0)S.logs.push({date:iso(now6()),subj:i.ders||GENEL,sec:dk*60,rk:k});markDone(k);save();closeModal();rr();return}
 _sr(k)};
$("mdl").addEventListener("click",function(e){var b=e.target.closest('[data-m="doneOnly"]');if(!b)return;var k=b.getAttribute("data-k"),i=resInfo(k);if(i&&i.n>0&&!S.sorular.some(function(s){return s.rk===k})){S.sorular.push(qEntry(k,i.ders,i.n));var t=S.tasks.filter(function(x){return"t"+x.id===k})[0];if(t)t._aq=1;save();rr()}});

/* giriş ekranı açıkken arkadaki uygulama görünmesin */
function lockSync(){var a=$("auth");document.body.classList.toggle("lockd",!!a&&!a.classList.contains("hide"))}
if($("auth")){new MutationObserver(lockSync).observe($("auth"),{attributes:true,attributeFilter:["class","style"]});lockSync()}

/* sayaç 2 saati geçince tüm cihazlara bildirim */
setInterval(function(){try{if(!(window.T2&&T2.run))return;var lv=Math.floor(tmNow()/7200);if(lv<1)return;var key=String(T2.st||T2.t0||"x")+":"+lv;if(lsGet("yks-t2h")===key)return;lsSet("yks-t2h",key);
 fetch(vbase()+"/api/poke",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json","x-token":getToken()},body:JSON.stringify({to:"self",kind:"timer",msg:"Sayaç "+(lv*2)+" saat oldu. Küçük bir mola ver, su iç."})}).catch(function(){})}catch(e){}},6000);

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
 var rows=dayRows(rg),mx=Math.max.apply(null,rows.map(function(r){return r.m}).concat([1])),html="";
 if(rows.length)html+='<h3>Günlük çalışma ve soru</h3>'+rows.map(function(r){return'<div class="bl"><span>'+esc(r.a)+'</span><div class="bar"><i style="width:'+(r.m/mx*100)+'%"></i></div><span>'+fmtMin(r.m)+' · '+r.q+' soru</span></div>'}).join("");
 var sc=scrIn(rg);if(sc.length){var tot=sum(sc,function(x){return x.m}),ap=scrApps(sc);html+='<h3>Ekran süresi</h3><div class="empty" style="padding:0 0 6px">Toplam '+fmtMin(tot)+' · günlük ort. '+fmtMin(tot/sc.length)+'</div>'+sc.map(function(x){return'<div class="bl"><span>'+esc(dayName(x.d))+'</span><div class="bar"><i style="width:'+Math.min(100,x.m/Math.max.apply(null,sc.map(function(y){return y.m}))*100)+'%"></i></div><span>'+fmtMin(x.m)+'</span></div>'}).join("")+(ap.length?'<div class="empty" style="padding:6px 0 0">En çok: '+ap.map(function(a){return esc(a.ad)+' '+fmtMin(a.dk)}).join(' · ')+'</div>':'')}
 var grid=card.querySelector(".grid.stats");if(grid&&html)grid.insertAdjacentHTML("afterend",html)}
var _ro=renderOzet;renderOzet=function(){_ro();try{enhanceOzet()}catch(e){}};

/* temiz PDF: önizleme sayfası + yazdır */
function printDoc(){var rg=prange(OZ.p),inP=function(d){return d>=rg.from&&d<=rg.to},nm=PNAMES[OZ.p];
 var logs=S.logs.filter(function(l){return inP(l.date)}),by={};logs.forEach(function(l){by[l.subj]=(by[l.subj]||0)+l.sec/60});
 var ks=Object.keys(by).sort(function(a,b){return by[b]-by[a]}),tot=sum(ks,function(k){return by[k]});
 var qs=S.sorular.filter(function(s){return inP(s.date)}),qn=sum(qs,function(s){return s.n}),kn=qs.filter(function(s){return s.d!=null}),kq=sum(kn,function(s){return s.n}),kd=sum(kn,function(s){return s.d}),kb=sum(qs,function(s){return s.b||0});
 var qb={};qs.forEach(function(s){qb[s.ders]=(qb[s.ders]||0)+s.n});var qk=Object.keys(qb).sort(function(a,b){return qb[b]-qb[a]});
 var tk=S.tasks.filter(function(t){return inP(t.due)}),td=tk.filter(function(t){return t.done}).length,topen=tk.filter(function(t){return!t.done&&t.due<=T});
 var dn=S.denemeler.filter(function(x){return inP(x.date)}),sc=scrIn(rg),rows=dayRows(rg),mx=Math.max.apply(null,rows.map(function(r){return r.m}).concat([1]));
 var bx=function(b,s){return'<div class="pb2"><b>'+b+'</b><span>'+s+'</span></div>'},pr=function(n,p,v){return'<div class="pr"><span class="n">'+esc(n)+'</span><div class="b"><i style="width:'+p+'%"></i></div><span class="v">'+v+'</span></div>'};
 var h='<div id="prnDoc"><div class="ph"><div><div class="pt">Çalışma Özeti</div><div class="ps">'+esc(nm)+prlabel(rg)+' · '+esc(ME)+'</div></div><div class="pl">KASKO YKS</div></div>';
 h+='<div class="pk">'+bx(fmtMin(tot),"Toplam çalışma")+bx(qn,"Toplam çözülen soru")+(kn.length?bx(kd+" / "+(kq-kd)+" / "+kb,"Doğru / yanlış / boş"):"")+(tk.length?bx(td+"/"+tk.length,"Biten ödev"):"")+(sc.length?bx(fmtMin(sum(sc,function(x){return x.m})),"Ekran süresi"):"")+'</div>';
 if(rows.length)h+='<h4>Günlük çalışma ve soru</h4><div class="pg">'+rows.map(function(r){return pr(r.a,r.m/mx*100,fmtMin(r.m)+" · "+r.q+" soru")}).join("")+'</div>';
 if(ks.length)h+='<h4>Derse göre süre</h4><div class="pg">'+ks.map(function(k){return pr(k,by[k]/by[ks[0]]*100,fmtMin(by[k]))}).join("")+'</div>';
 if(qk.length)h+='<h4>Derse göre soru</h4><div class="pg">'+qk.map(function(k){return pr(k,qb[k]/qb[qk[0]]*100,qb[k]+" soru")}).join("")+'</div>';
 if(topen.length)h+='<h4>Yapılmayan ödevler</h4><div class="pg">'+topen.slice(0,15).map(function(t){return'<div class="pr"><span class="n" style="width:auto;flex:1">'+esc(t.title)+'</span><span class="v">'+fd(t.due)+'</span></div>'}).join("")+(topen.length>15?'<div class="pr"><span class="n">… ve '+(topen.length-15)+' ödev daha</span></div>':'')+'</div>';
 if(dn.length)h+='<h4>Denemeler</h4><div class="pg">'+dn.map(function(x){return'<div class="pr"><span class="n" style="width:auto;flex:1">'+esc(x.name)+' ('+esc(x.type)+')</span><span class="v">'+fd(x.date)+' · '+totNet(x)+' net</span></div>'}).join("")+'</div>';
 if(sc.length){var ap=scrApps(sc),smx=Math.max.apply(null,sc.map(function(x){return x.m}));h+='<h4>Ekran süresi</h4><div class="pg">'+sc.map(function(x){return pr(dayName(x.d),x.m/smx*100,fmtMin(x.m))}).join("")+(ap.length?'<div class="pr"><span class="n" style="width:auto;flex:1">En çok kullanılan: '+ap.map(function(a){return esc(a.ad)+" "+fmtMin(a.dk)}).join(" · ")+'</span></div>':"")+'</div>'}
 return h+'<div class="pf">Oluşturulma: '+new Date().toLocaleDateString("tr-TR")+'</div></div>'}
function openPrint(){closePrint();var w=document.createElement("div");w.id="prnWrap";w.innerHTML='<div class="bar0"><button data-pr="go">Yazdır / PDF kaydet</button><button class="ghost" data-pr="x">Kapat</button></div>'+printDoc();document.body.appendChild(w);document.body.classList.add("printing")}
function closePrint(){var w=$("prnWrap");if(w)w.remove();document.body.classList.remove("printing")}
document.addEventListener("click",function(e){if(e.target.closest('[data-act="pdf"]')){e.preventDefault();e.stopPropagation();openPrint();return}var b=e.target.closest("[data-pr]");if(!b)return;if(b.getAttribute("data-pr")==="go")window.print();else closePrint()},true);

/* ekran süresi (Daha fazla) */
var SCR=null;
function nzs(s){return String(s||"").toLowerCase().replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
function minOf(s){if(typeof s==="number")return s;var t=String(s||"").toLowerCase(),h=t.match(/(\d+)\s*(sa|saat|h)/),m=t.match(/(\d+)\s*(dk|dakika|m)/);return(h?+h[1]*60:0)+(m?+m[1]:0)}
function guessDay(et){var t=String(et||"").toLowerCase();if(/bug[uuü]n/.test(t))return T;if(/d[uü]n/.test(t))return addDays(-1);var M=["oca","sub","mar","nis","may","haz","tem","agu","eyl","eki","kas","ara"],n=nzs(t).match(/(\d{1,2})(oca|sub|mar|nis|may|haz|tem|agu|eyl|eki|kas|ara)/);if(n){var y=new Date().getFullYear(),d=y+"-"+pad(M.indexOf(n[2])+1)+"-"+pad(+n[1]);if(d>T)d=(y-1)+"-"+pad(M.indexOf(n[2])+1)+"-"+pad(+n[1]);return d}return null}
function mScreen(){var days=Object.keys(S.ekran||{}).sort().reverse().slice(0,14);SCR=null;
 openModal('<h2>Ekran süresi</h2><div class="empty" style="padding:0 0 8px">Ekran Süresi ekran görüntülerini seç. Aynı gün için birden fazla görüntü seçebilirsin; uygulamalar toplanır, iki görüntüde görünen uygulama bir kez sayılır.</div><div class="row"><input type="file" id="scF" accept="image/*" multiple></div><div class="row"><input type="date" id="scDay" value="'+T+'"><button data-act="scRead">Oku</button></div><div id="scMsg" class="empty" style="padding:0"></div><div id="scOut"></div>'+(days.length?'<h3>Kayıtlı günler</h3>'+days.map(function(d){return'<div class="task"><div class="t"><div>'+esc(dayName(d))+' · '+fmtMin(S.ekran[d].m)+'</div><small>'+(S.ekran[d].apps||[]).slice(0,3).map(function(a){return esc(a.ad)}).join(", ")+'</small></div><button class="ghost sm" data-act="scDel:'+d+'">Sil</button></div>'}).join(""):"")+'<div class="row"><button class="ghost" data-m="close">Kapat</button></div>')}
function scDraw(){var o=$("scOut");if(!o||!SCR)return;var tot=sum(SCR.apps,function(a){return Number(a.dk)||0});
 o.innerHTML='<h3>Uygulamalar · toplam '+fmtMin(tot)+'</h3>'+SCR.apps.map(function(a,i){return'<div class="scrrow"><input type="text" data-sa="'+i+'" value="'+esc(a.ad)+'"><input type="number" min="0" data-sm="'+i+'" value="'+(Number(a.dk)||0)+'"><button class="ghost sm" data-act="scX:'+i+'">×</button></div>'}).join("")+'<div class="row"><button class="ghost sm" data-act="scAdd">+ Satır</button></div>'+(SCR.shown&&Math.abs(SCR.shown-tot)>Math.max(10,SCR.shown*.1)?'<div class="empty" style="padding:4px 0;color:var(--bad)">Görüntüde toplam '+fmtMin(SCR.shown)+' yazıyor, senin toplamın '+fmtMin(tot)+'. Eksik uygulama olabilir.</div>':'')+'<div class="row"><button data-act="scSave">Kaydet</button></div>'}
async function scRead(){var fs=[].slice.call($("scF").files||[]).slice(0,10),msg=$("scMsg");if(!fs.length){msg.textContent="Önce görüntü seç.";return}if(!sample){msg.textContent="Yapay zekâ bu sürümde kullanılamıyor.";return}
 var apps={},shown=0,days={},tries=0;msg.innerHTML='<span class="spn"></span> Okunuyor…';
 try{for(var i=0;i<fs.length;i+=4){var chunk=fs.slice(i,i+4),imgs=[];for(var j=0;j<chunk.length;j++)imgs.push(await shrink(chunk[j]));
  var r=await sample.json("Bu görüntüler iPhone/iPad 'Ekran Süresi' ekran görüntüleridir (aynı güne ait olabilir, kaydırılarak çekilmiş olabilir; aynı uygulama iki görüntüde tekrar görünebilir). Görüntülerdeki HER uygulamanın adını ve o gün kullanım süresini oku. Süreyi dakikaya çevir (1 sa 5 dk = 65; 45 sn = 1). 'Toplam', 'Sosyal', 'Eğlence', 'Üretkenlik', 'Okuma' gibi KATEGORİ veya toplam satırlarını uygulama olarak yazma. Aynı uygulamayı birden fazla yazma. Görüntüde tarih ('Bugün', 'Dün', 'Pazartesi', '27 Kas' gibi) görünüyorsa 'etiket' alanına AYNEN yaz. En üstte toplam ekran süresi yazıyorsa 'toplam' alanına dakika olarak yaz, yoksa null.\nSADECE JSON döndür: {\"etiket\":\"\",\"toplam\":null,\"uygulamalar\":[{\"ad\":\"\",\"dk\":0}]}",{images:imgs,cache:false});
  (r.uygulamalar||[]).forEach(function(a){var k=nzs(a.ad),dk=minOf(a.dk);if(!k||!(dk>0)||/^(toplam|total|sosyal|eglence|uretkenlik|okuma|bilgi|okumavebilgi|diger|tumu|kategoriler)$/.test(k))return;if(!apps[k]||apps[k].dk<dk)apps[k]={ad:String(a.ad).slice(0,40),dk:dk}});
  if(r.toplam)shown=Math.max(shown,minOf(r.toplam));var g=guessDay(r.etiket);if(g)days[g]=(days[g]||0)+1}
  var best=Object.keys(days).sort(function(a,b){return days[b]-days[a]})[0];if(best)$("scDay").value=best;
  SCR={apps:Object.keys(apps).map(function(k){return apps[k]}).sort(function(a,b){return b.dk-a.dk}),shown:shown};
  msg.textContent=SCR.apps.length?"Okundu. Günü ve süreleri kontrol edip Kaydet'e bas.":"Uygulama okunamadı, satırları elle ekleyebilirsin.";scDraw()}
 catch(e){msg.textContent=(e&&e.message)||"Okunamadı."}}
function scSave(){if(!SCR)return;var day=$("scDay").value||T;S.ekran=S.ekran||{};var apps=SCR.apps.filter(function(a){return a.ad&&Number(a.dk)>0}).map(function(a){return{ad:String(a.ad).slice(0,40),dk:Math.round(Number(a.dk))}});if(!apps.length){alert("Kaydedilecek uygulama yok.");return}
 if(S.ekran[day]&&!confirm(dayName(day)+" için kayıt var, üstüne yazılsın mı?"))return;S.ekran[day]={m:sum(apps,function(a){return a.dk}),apps:apps.slice(0,30)};save();toast("Ekran süresi kaydedildi");mScreen()}
var _mm6=mMore;mMore=function(){_mm6();var list=[].slice.call(document.querySelectorAll("#mdl .mi")),at=list.filter(function(b){return(b.textContent||"").indexOf("Ayarlar")>=0})[0];
 var b=document.createElement("button");b.className="mi";b.setAttribute("data-act","scrOpen");b.innerHTML=ic("phone",22)+"<span>Ekran süresi</span>"+ic("chev",18);if(at)at.parentNode.insertBefore(b,at);else $("mdl").querySelector(".sheet").appendChild(b)};
document.addEventListener("click",function(e){var el=e.target.closest("[data-act]");if(!el)return;var a=el.getAttribute("data-act").split(":"),k=a[0];
 if(k==="scrOpen"){closeModal();setTimeout(mScreen,30)}else if(k==="scRead")scRead();
 else if(k==="scX"&&SCR){SCR.apps.splice(+a[1],1);scDraw()}else if(k==="scAdd"&&SCR){SCR.apps.push({ad:"",dk:0});scDraw()}
 else if(k==="scSave")scSave();else if(k==="scDel"){delete S.ekran[a[1]];save();mScreen()}});
document.addEventListener("input",function(e){var t=e.target;if(!SCR||!t.getAttribute)return;var i=t.getAttribute("data-sa"),m=t.getAttribute("data-sm");if(i!=null)SCR.apps[+i].ad=t.value;else if(m!=null){SCR.apps[+m].dk=Number(t.value)||0;var h=$("scOut")&&$("scOut").querySelector("h3");if(h)h.textContent="Uygulamalar · toplam "+fmtMin(sum(SCR.apps,function(x){return Number(x.dk)||0}))}});
/* ek6 değişirse yeni sürüm uyarısı */
var E6=null;function chk6(){if(document.hidden||$("newver"))return;fetch("ek6.js?v="+Date.now(),{method:"HEAD",cache:"no-store"}).then(function(r){var s=r.headers.get("etag")||r.headers.get("last-modified")||r.headers.get("content-length")||"";if(!s)return;if(E6===null){E6=s;return}if(s!==E6&&!$("newver")){var d=document.createElement("div");d.id="newver";d.innerHTML='<div><b>Yeni sürüm yayınlandı</b><small>Siteyi yenileyince yeni haline geçersin</small></div><button data-nv="go">Siteyi yenile</button><button class="x" data-nv="x" aria-label="Kapat">×</button>';document.body.appendChild(d)}}).catch(function(){})}
setTimeout(chk6,9000);setInterval(chk6,60000);
try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek6.js",err)}
