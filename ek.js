/* KASKO ek modülü (ek.js). sw.js bunu sayfaya kendiliğinden ekler; yeni özellikler buradan yüklenir. */
try{(function(){
if(window.__EK)return;window.__EK=1;
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches,WQ=matchMedia("(min-width:760px) and (orientation:landscape)");
IC.cal2='<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>';IC.note='<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/>';
function pad(n){return("0"+n).slice(-2)}

/* stil */
var st=document.createElement("style");st.textContent=[
"@keyframes tabin{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:none}}",
".tabin{animation:tabin .28s ease-out}",
"@keyframes barin{from{transform:scaleX(0)}}@keyframes rise{from{transform:scaleY(0)}}",
".tabin .bar i{animation:barin .7s ease-out both;transform-origin:left}",
".tabin .pd .pb{animation:rise .6s cubic-bezier(.2,1,.3,1) both;transform-origin:bottom}",
".ringw.full svg{filter:drop-shadow(0 0 6px rgba(80,200,120,.65))}",
"@keyframes ckpop{0%{transform:scale(.6)}60%{transform:scale(1.3)}100%{transform:scale(1)}}input.popck{animation:ckpop .4s cubic-bezier(.3,1.6,.5,1)}",
".bst{position:fixed;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--ink);pointer-events:none;z-index:9999;animation:bst .6s ease-out forwards}@keyframes bst{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}",
"@keyframes shk{10%,50%,90%{transform:translateX(-5px)}30%,70%{transform:translateX(5px)}}body.shake{animation:shk .6s}",
".flame{animation:none!important}",
".ws-days span{font-size:.74rem;letter-spacing:0;white-space:nowrap}.ws-days>div{min-width:0}",
".cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}.cal b{font-size:.7rem;color:var(--mut);text-align:center;font-weight:600}",
".cd{aspect-ratio:1;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:.85rem;background:var(--barbg);position:relative;cursor:pointer}",
".cd.l1{background:rgba(130,130,140,.3)}.cd.l2{background:rgba(130,130,140,.5)}.cd.l3{background:rgba(110,110,120,.75);color:#fff}.cd.l4{background:var(--ink);color:var(--card)}",
".cd.today{outline:2px solid var(--ink);outline-offset:1px}.cd.sel{box-shadow:0 0 0 3px rgba(80,150,255,.55)}.cd.q::after{content:'';position:absolute;bottom:4px;width:5px;height:5px;border-radius:50%;background:#2fb26a}",
".cleg{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:.72rem;color:var(--mut)}.cleg i.cd{width:16px;height:16px;aspect-ratio:auto;border-radius:4px;display:inline-block;cursor:default}.cleg .dot{width:7px;height:7px;border-radius:50%;background:#2fb26a;display:inline-block;margin-left:8px}",
".hk .hb{display:flex;flex-direction:column;gap:6px;flex:none}.hk img{display:block;margin-top:6px;width:84px;height:84px;object-fit:cover;border-radius:10px}",
"@media (prefers-reduced-motion:reduce){.tabin,.tabin *,body.shake,input.popck{animation:none!important}}"
].join("\n");document.head.appendChild(st);

/* bildirim kutusu: tablette açık, telefonda küçük gelir */
NOPEN=lsGet("yks-nopen3")==null?WQ.matches:lsGet("yks-nopen3")==="1";
groupNotifs=function(){var sig=ANN.slice(0,3).map(function(a){return a.id}).join(",")+"|"+(lsGet("yks-md")||"");if(sig!==lsGet("yks-nsig2")){lsSet("yks-nsig2",sig);NOPEN=WQ.matches;lsSet("yks-nopen3",NOPEN?"1":"0")}_gn()};
document.addEventListener("click",function(e){if(e.target.closest('[data-act="ntog"]'))lsSet("yks-nopen3",NOPEN?"1":"0")});

/* yan menü ve Daha fazla */
(function(){var nav=$("nav2");[].forEach.call(nav.querySelectorAll(".wo span"),function(s){if(/Fotoğraftan/.test(s.textContent))s.textContent="Fotoğraftan ekle"});
 var d=nav.querySelector('.wo[data-go="ders"]');if(d)d.insertAdjacentHTML("afterend",'<button class="wo" data-act="ekCal">'+ic("cal2",24)+'<span>Takvim</span></button><button class="wo" data-act="ekHata">'+ic("note",24)+'<span>Hata defteri</span></button>')})();
mMore=function(){var w=WQ.matches,mi=function(a,i,t){return'<button class="mi" '+a+'>'+ic(i,22)+'<span>'+t+'</span>'+ic("chev",18)+'</button>'},g=function(k,i,t){return mi('data-m="goto" data-t="'+k+'"',i,t)};
 openModal('<h2>Daha fazla</h2>'+(w?"":mi('data-m="annNew"',"chat","Duyuru yap")+mi('data-m="ek" data-k="cal"',"cal2","Takvim")+mi('data-m="ek" data-k="hata"',"note","Hata defteri"))+mi('data-m="badges"',"trophy","Başarımlar")+(w?"":g("konu","book","Konular")+g("ders","cam","Fotoğraftan ekle")+g("yz","chat","Yapay zekâ"))+g("yedek","gear","Ayarlar ve yedek")+(isAdm()?g("admin","shield","Yönetici paneli"):""))};
$("mdl").addEventListener("click",function(e){var b=e.target.closest('[data-m="ek"]');if(!b)return;var k=b.getAttribute("data-k");closeModal();if(k==="cal"){CALSEL=null;mCal(0)}else mHata()});

/* takvim */

let CALOFF=0,CALSEL=null,calMode='time',calIndex;
const calDate=d=>new Date(d+'T12:00:00');
function mCal(off){
 CALOFF=off;
 const b=calDate(T);b.setDate(1);b.setMonth(b.getMonth()+off);
 const y=b.getFullYear(),m=b.getMonth(),first=iso(b),lead=(b.getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
 const date=n=>first.slice(0,8)+pad(n),gm=S.cfg.goalMin||120,gq=S.cfg.goalQ||50;
 if(!CALSEL||CALSEL.slice(0,7)!==first.slice(0,7))CALSEL=off?first:T;
 calIndex={};
 const dm=dayMap(),tot={min:0,q:0,done:0,tasks:0,days:0,exam:0},peak={v:0,d:''};
 for(let n=1;n<=dim;n++){
  const d=date(n);calIndex[d]={m:dm[d]?.m||0,q:dm[d]?.q||0,tasks:[],exams:[],subs:new Map(),done:0}
 }
 for(const l of S.logs){const x=calIndex[l.date];if(!x)continue;const label=l.subj||GENEL;x.subs.set(label,(x.subs.get(label)||0)+l.sec/60)}
 for(const t of S.tasks){const x=calIndex[t.due];if(x){x.tasks.push(t);if(t.done)x.done++}}
 for(const v of S.denemeler){const x=calIndex[v.date];if(x)x.exams.push(v)}
 const modes=[['time','Süre'],['q','Soru'],['task','Ödev']];
 const modeName=modes.find(([k])=>k===calMode)[1];
 let grid=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(n=>`<small>${n}</small>`).join('')+'<span></span>'.repeat(lead);
 for(let n=1;n<=dim;n++){
  const ds=date(n),x=calIndex[ds],r=calMode==='time'?x.m/gm:calMode==='q'?x.q/gq:x.done/(x.tasks.length||1),v=calMode==='time'?x.m:calMode==='q'?x.q:x.done;
  if(x.m>0||x.q)tot.days++;
  tot.min+=x.m;tot.q+=x.q;tot.tasks+=x.tasks.length;tot.done+=x.done;tot.exam+=x.exams.length;
  if(v>peak.v){peak.v=v;peak.d=ds}
  const grade=r>=1?4:r>=.66?3:r>=.33?2:r>0?1:0;
  grid+=`<button data-act="ekDay:${ds}" aria-label="${ds}, ${fmtMin(x.m)}, ${x.q} soru, ${x.tasks.length} ödev" class="k20-date g${grade}${ds===T?' now':''}" aria-pressed="${ds===CALSEL}">${n}<i>${x.exams.length?'<em class="exam"></em>':''}${x.q>=gq?'<em class="goal"></em>':''}${x.tasks.length>x.done?'<em class="pending"></em>':''}</i></button>`
 }
 const peakVal=calMode==='time'?fmtMin(peak.v):peak.v+' '+modeName.toLocaleLowerCase('tr-TR');
 const header=b.toLocaleDateString('tr-TR',{month:'long',year:'numeric'});
 openModal(`<div class="k20-cal">
 <div class="k20-head"><h2>Takvim</h2><button class="ghost sm" data-act="ekCal">Bugün</button><button class="ghost sm" data-m="close">Kapat</button></div>
 <div class="k20-calnav"><button class="ghost" aria-label="Önceki ay" data-act="ekCalP">‹</button><b>${header}</b><button class="ghost" aria-label="Sonraki ay" data-act="ekCalN">›</button></div>
 <div class="k20-month">${[['Çalışma',fmtMin(tot.min)],['Soru',tot.q.toLocaleString('tr-TR')],['Ödev',tot.done+'/'+tot.tasks],['Deneme',tot.exam]].map(([k,v])=>`<span><small>${k}</small><b>${v}</b></span>`).join('')}</div>
 <div class="k20-switch">${modes.map(([key,name])=>`<button data-cal="${key}" aria-pressed="${key===calMode}">${name}</button>`).join('')}</div>
 <div class="k20-days">${grid}</div>
 <div class="k20-key"><span>Az</span>${[1,2,3,4].map(k=>`<i class="g${k}"></i>`).join('')}<span>Çok</span><em class="exam"></em>Deneme<em class="goal"></em>Soru hedefi<em class="pending"></em>Ödev</div>
 <div class="k20-caption">${tot.days} aktif gün${peak.d?' · En iyi gün '+fd(peak.d)+' · '+peakVal:''}</div>
 <div id="calD"></div></div>`);
 calDetail()
}
function pickDay(ds){
 if(!calIndex[ds])return;
 const active=document.querySelector('.k20-date[aria-pressed="true"]');if(active)active.setAttribute('aria-pressed','false');
 CALSEL=ds;document.querySelector('.k20-date[data-act="ekDay:'+ds+'"]').setAttribute('aria-pressed','true');calDetail()
}
function calDetail(){
 const x=calIndex[CALSEL],node=$('calD');if(!node||!x)return;
 const heading=calDate(CALSEL).toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
 node.innerHTML=`<div class="k20-head"><b>${heading}</b><button data-cal="add" class="sm">+ Ödev</button></div>
 <small>${fmtMin(x.m)} çalışma · ${x.q} soru · ${x.done}/${x.tasks.length} ödev</small>
 ${Array.from(x.subs,([s,m])=>`<div class="k20-detail"><span>${esc(s)}</span><b>${fmtMin(m)}</b></div>`).join('')}
 ${x.exams.map(d=>`<div class="k20-detail"><span>${esc(d.name)} · ${esc(d.type)}</span><b>${totNet(d)} net</b></div>`).join('')}
 ${x.tasks.map(t=>`<div class="k20-detail"><span>${t.done?'✓':'○'} ${esc(t.title)}</span><small>${esc(t.subj||'')}</small></div>`).join('')}`
}
$('mdl').addEventListener('click',e=>{
 const k=e.target.closest('[data-cal]')?.dataset.cal;if(!k)return;
 if(k==='add'){mAdd(CALSEL);return}
 if(['time','q','task'].includes(k)){calMode=k;mCal(CALOFF)}
})


/* hata defteri ve tekrar hatırlatması */
var HI=[1,3,7,14,30],HF="due";
function hata(){S.hata=S.hata||[];return S.hata}
function hataDue(){return hata().filter(function(e){return!e.done&&e.next<=T})}
function hrow(e){var s=e.done?"Tamamlandı":(e.next<=T?"Bugün tekrar":"Tekrar: "+fd(e.next));return'<div class="task hk"><div class="t"><div><span class="tag">'+esc(e.subj||"Ders yok")+'</span> <b>'+esc(e.topic||"")+'</b></div>'+(e.note?'<small>'+esc(e.note)+'</small>':'')+'<small>'+s+' · '+(e.step||0)+'/'+HI.length+'</small>'+(e.img&&/^data:image\//.test(e.img)?'<img src="'+e.img+'" alt="">':'')+'</div><div class="hb">'+(e.done?'':'<button class="sm" data-act="ekHOk:'+e.id+'">Tekrar ettim</button>')+'<button class="ghost sm" data-act="ekHDel:'+e.id+'">Sil</button></div></div>'}
function mHata(f){var l=hata(),due=hataDue().length;HF=f||(due?"due":"all");
 var list=l.filter(function(e){return HF==="all"||(!e.done&&e.next<=T)}).sort(function(a,b){return(a.done-b.done)||(a.next<b.next?-1:1)});
 openModal('<h2>Hata defteri · '+l.length+'</h2><div class="row"><button class="'+(HF==="due"?"":"ghost ")+'sm" data-act="ekHF:due">Bugün tekrar ('+due+')</button><button class="'+(HF==="all"?"":"ghost ")+'sm" data-act="ekHF:all">Hepsi</button><button class="sm" data-act="ekHAdd">+ Ekle</button></div><div style="max-height:55vh;overflow:auto">'+(list.length?list.map(hrow).join(""):'<div class="empty">'+(HF==="due"?"Bugün tekrar edilecek soru yok.":"Henüz kayıt yok. + Ekle ile yanlış yaptığın soruyu kaydet.")+'</div>')+'</div><div class="row"><button class="ghost" data-m="close">Kapat</button></div>')}
function mHAdd(){openModal('<h2>Hata ekle</h2><div class="row"><select id="hD">'+opts(SUBJ,"","Ders seç")+'</select></div><input type="text" id="hT" placeholder="Konu" style="width:100%;margin-bottom:8px"><textarea id="hN" rows="2" maxlength="200" placeholder="Not (neden yanlış yaptın?)"></textarea><div class="row"><input type="file" id="hF" accept="image/*"></div><div class="empty" style="padding:0 0 8px">Tekrar günleri: 1, 3, 7, 14 ve 30 gün sonra.</div><div class="row"><button data-act="ekHSave">Kaydet</button><button class="ghost" data-act="ekHata">Vazgeç</button></div>')}
async function small(f){var b=await createImageBitmap(f),s=Math.min(1,480/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext("2d").drawImage(b,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.55)}
async function hSave(){var f=$("hF").files[0],img="";if(f){try{img=await small(f)}catch(e){}}
 hata().push({id:"h"+Date.now()+Math.floor(Math.random()*999),date:T,subj:$("hD").value,topic:$("hT").value.trim(),note:$("hN").value.trim(),img:img,step:0,next:plus(T,HI[0]),done:false});save();mHata("all");toast("Eklendi")}
function hOk(id){var e=hata().filter(function(x){return x.id===id})[0];if(!e)return;e.step=(e.step||0)+1;if(e.step>=HI.length)e.done=true;else e.next=plus(T,HI[e.step]);save();renderHome();mHata(HF);toast(e.done?"Tamamlandı":"Sonraki tekrar: "+fd(e.next))}
function hDel(id){if(!confirm("Silinsin mi?"))return;S.hata=hata().filter(function(x){return x.id!==id});save();renderHome();mHata(HF)}
function hataCard(){var h=$("home2"),n=hataDue().length;if(!n)return;var g=h.querySelector(".ringw"),gc=g&&g.closest(".card"),el=document.createElement("div");el.className="card";el.style.cssText="margin-bottom:12px;display:flex;align-items:center;gap:12px;justify-content:space-between";el.innerHTML='<div><b>Hata defteri</b><div style="color:var(--mut);font-size:.85rem">Bugün tekrar edeceğin '+n+' soru var</div></div><button class="sm" data-act="ekHata">Aç</button>';if(gc&&gc.parentNode)gc.parentNode.insertBefore(el,gc);else h.insertBefore(el,h.firstChild)}
var _rhE=renderHome;renderHome=function(){_rhE();try{hataCard();[].forEach.call(document.querySelectorAll(".ringw"),function(w){if(/^\s*100%/.test(w.textContent))w.classList.add("full")})}catch(e){}};

/* sabah bildirimi */
if(typeof MORN==="undefined")window.MORN=null;
function lblMorn(){var l=$("cfgMornL");if(l&&MORN)l.textContent=" Sabah bildirimi ("+pad(MORN.hour)+":"+pad(MORN.min)+")"}
function loadMorn(){try{api("ann_list").then(function(r){if(r&&r.morning){MORN=r.morning;lblMorn()}}).catch(function(){})}catch(e){}}
var cp=$("cfgPoke");if(cp&&cp.closest("label"))cp.closest("label").insertAdjacentHTML("afterend",'<label class="pm"><input type="checkbox" id="cfgMorn"><span id="cfgMornL"> Sabah bildirimi (10:00)</span></label>');
var cm=$("cfgMorn");if(cm)cm.onchange=function(){if(this.checked)delete S.cfg.morningOff;else S.cfg.morningOff=true;save()};
var _cf4=cfgFill;cfgFill=function(){_cf4();var c=$("cfgMorn");if(c)c.checked=!S.cfg.morningOff;lblMorn()};
var _raE=renderAdmin;renderAdmin=function(){_raE();if(AD.pw&&AD.sec==="bil"){var o=$("admOut"),m=MORN||{on:true,hour:10,min:0,text:""};if(o&&!o.querySelector("#mnT"))o.insertAdjacentHTML("beforeend",'<h3>Sabah bildirimi</h3><label class="pm"><input type="checkbox" id="mnOn" '+(m.on!==false?"checked":"")+'> Her sabah herkese gönder</label><div class="row"><input type="time" id="mnTm" value="'+pad(m.hour)+":"+pad(m.min)+'"></div><textarea id="mnT" rows="3" maxlength="120" placeholder="Herkese gidecek mesaj (boşsa listeden rastgele)">'+esc(m.text||"")+'</textarea><div class="row"><button data-act="ekMornSave">Kaydet</button></div>')}};
function mornSave(){var tm=($("mnTm").value||"10:00").split(":"),m={on:$("mnOn").checked,hour:+tm[0],min:+tm[1],text:$("mnT").value.trim()};api("admin_cfg_set",{pw:AD.pw,morning:m}).then(function(r){if(r.ok){MORN=m;lblMorn();toast("Sabah bildirimi kaydedildi")}else alert(r.error==="Bilinmeyen işlem"?"Apps Script kodunu güncelleyip yeniden dağıtman gerekiyor.":(r.error||"Hata"))})}

/* tek tıklama yöneticisi */
document.addEventListener("click",function(e){var el=e.target.closest("[data-act]");if(!el)return;var a=el.getAttribute("data-act").split(":"),k=a[0];
 if(k==="ekCal"){CALSEL=null;mCal(0)}else if(k==="ekCalP")mCal(CALOFF-1);else if(k==="ekCalN")mCal(CALOFF+1);else if(k==="ekDay")pickDay(a[1]);
 else if(k==="ekHata")mHata();else if(k==="ekHF")mHata(a[1]);else if(k==="ekHAdd")mHAdd();else if(k==="ekHSave")hSave();else if(k==="ekHOk")hOk(a[1]);else if(k==="ekHDel")hDel(a[1]);
 else if(k==="ekMornSave")mornSave()});

/* animasyonlar: sadece geçişte ve tek seferlik, sürekli dönen yok */
var LASTCK=null;
function burst(el){if(RM)return;var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;for(var i=0;i<8;i++){var d=document.createElement("i"),an=i*Math.PI/4;d.className="bst";d.style.cssText="left:"+cx+"px;top:"+cy+"px;--dx:"+Math.cos(an)*22+"px;--dy:"+Math.sin(an)*22+"px";document.body.appendChild(d);setTimeout(function(x){return function(){x.remove()}}(d),650)}}
document.addEventListener("change",function(e){var t=e.target;if(t&&t.type==="checkbox"&&t.checked&&(t.hasAttribute("data-c")||t.hasAttribute("data-rk"))){LASTCK=t.getAttribute("data-c")||t.getAttribute("data-rk");burst(t)}},true);
new MutationObserver(function(){if(!LASTCK)return;var k=LASTCK,el=document.querySelector('input[data-c="'+k+'"],input[data-rk="'+k+'"]');if(el){LASTCK=null;el.classList.add("popck")}}).observe(document.body,{childList:true,subtree:true});
var LSEC="";document.addEventListener("click",function(e){if(RM||!e.target.closest("#nav2 [data-go],#tabs [data-t]"))return;setTimeout(function(){var s=document.querySelector("section:not(.hide)");if(!s||s.id===LSEC)return;LSEC=s.id;s.classList.add("tabin");setTimeout(function(){s.classList.remove("tabin")},900)},40)});
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",function(e){var d=e.data;if(d&&d.type==="push"&&/dürttü/.test(d.title||"")){document.body.classList.add("shake");if(navigator.vibrate)navigator.vibrate([80,60,80]);setTimeout(function(){document.body.classList.remove("shake")},650)}});

/* özet: gün adları 3 harf */
try{var src=wkSlides.toString();if(src.indexOf("getDay()].slice(0,2)")>=0)(0,eval)(src.replace("getDay()].slice(0,2)","getDay()].slice(0,3)"))}catch(e){}

loadMorn();try{renderAll()}catch(e){}
})()}catch(err){console.warn("ek.js",err)}
