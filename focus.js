const FocusUI=(()=>{
'use strict';
const $=id=>document.getElementById(id);
const nice=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:2});
const labelDay=d=>new Date(d+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'short'});
const safe=x=>esc(String(x));
const txt=(id,t)=>{const a=$(id);if(a&&a.textContent!==t){if(a.childNodes.length===1&&a.firstChild.nodeType===3)a.firstChild.nodeValue=t;else a.textContent=t}};
const ticks='<svg class="k20-ticks" viewBox="0 0 300 94" fill="none" stroke="currentColor" aria-hidden="true">'+Array.from({length:61},(_,i)=>`<path transform="rotate(${(i-30)*2.25} 150 142)" d="M150 4v${i%5?5:10}" opacity="${i%5?.33:.9}" stroke-width="${i%5?1:1.8}"/>`).join('')+'</svg>';
const miniSvg=path=>`<svg viewBox="0 0 24 24" height="16" width="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
let baseMin=0,job=0,minute=-1,fullMinute=-1;
const periods=['today','yday','week','w5','m1','all'];
let records=false;
function subjects(){return opts([...new Set([GENEL,...SUBJ,...DERSL(),T2.subj])],T2.subj)}
function timer(){
 baseMin=minsOn(T);minute=-1;
 return `<div class="card k20-clock">
 <div class="k20-head"><b>Çalışma sayacı</b><select aria-label="Çalışılacak ders" id="tmSubj">${subjects()}</select></div>
 <div class="k20-dial">${ticks}<div id="tmClock" class="timer">${fmt(tmNow())}</div><div id="tmToday">Bugün ${fmtMin(baseMin+tmNow()/60)}</div></div>
 <div id="tmSess"></div>
 <div class="k20-actions"><button data-act="tmT" id="tmTb"></button><button class="ghost" data-act="tmS">Kaydet</button><button class="ghost" data-act="tmF" title="Tam ekran">${ic("full",16)} Tam ekran</button></div>
 <div class="k20-quick"><button data-act="sd">+ Manuel süre</button><button data-act="tmR">Sıfırla</button></div></div>
 <div id="k20-panel">${stats()}</div>`
}
function stats(){
 const choices=periods.map(p=>`<option value="${p}" ${HP===p?'selected':''}>${PNAMES[p]}</option>`).join('');
 return `<div class="k20-switch"><button data-k20="sum" aria-pressed="${!records}">Özet</button><button data-k20="records" aria-pressed="${records}">Kişisel rekorlar</button>${records?'<small>Tüm zamanlar</small>':`<select id="k20-period" aria-label="Özet dönemi">${choices}</select>`}</div>
 <div class="grid stats k20-stats">${records?best():statTiles()}</div>`
}
function best(){
 const map=dayMap(),keys=Object.keys(map),cells=[];
 const tile=(v,k,d)=>`<div class="card stat"><b>${v}</b><span>${k}${d?' · '+labelDay(d):''}</span></div>`;
 for(const key of ['m','q']){
  const d=keys.reduce((a,b)=>!a||map[b][key]>map[a][key]?b:a,'');
  const v=d?map[d][key]:0;
  cells.push(tile(v>0?key==='m'?fmtMin(v):nice(v):'—',key==='m'?'Günlük süre':'Günlük soru',v?d:''))
 }
 for(const type of ['TYT','AYT Sayısal']){
  const x=S.denemeler.reduce((a,b)=>b.type===type&&(!a||totNet(b)>totNet(a))?b:a,null);
  if(x)cells.push(tile(nice(totNet(x)),type.slice(0,3)+' neti',x.date));
 }
 const st=streakInfo();if(st.best)cells.push(tile(st.best+' gün','En uzun seri'));
 if(cells.length%2===1)cells.push(tile(nice(Math.max(0,...Object.values(S.tasks.reduce((a,t)=>{if(t.done)a[t.due]=(a[t.due]||0)+1;return a},{})))),'Bir günde biten ödev'));
 return cells.join('')
}
function label(){
 const n=T2.run?'Durdur':T2.el?'Devam':'Başlat';
 if($('tmTb'))$('tmTb').innerHTML=miniSvg(T2.run?'M8 5v14M16 5v14':'M7 4l12 8-12 8Z')+n;
 txt('fsTb',n);minute=-1;fullMinute=-1;syncTick()
}
function today(){
 const m=baseMin+tmNow()/60,goal=S.cfg.goalMin||120;
 if(minute!==Math.floor(m)){minute=Math.floor(m);txt('tmToday','Bugün toplam · '+fmtMin(m))}
 if(!$('fsT').classList.contains('hide')){
  const stamp=Math.floor(Date.now()/60000);
  if(fullMinute!==stamp){fullMinute=stamp;txt('fsNow',new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}))}
  const p=Math.min(100,Math.floor(m*100/goal));
  txt('k20-target',`Bugün ${fmtMin(m)} / ${fmtMin(goal)} · %${p}`);
  if($('k20-track').style.width!==p+'%')$('k20-track').style.width=p+'%';
 }
}
function syncTick(){
 clearTimeout(job);job=0;
 if(document.hidden)return;
 const full=!$('fsT').classList.contains('hide');
 if(!full&&document.body.dataset.tab!=='plan')return;
 const elapsed=tmNow();
 txt(full?'fsClock':'tmClock',fmt(elapsed));today();
 if(T2.run||full)job=setTimeout(syncTick,T2.run?Math.max(80,1010-(elapsed*1000%1000)):60010-Date.now()%60000)
}
function enter(){$('fsSubj').innerHTML=subjects();fullMinute=-1;syncTick()}
const catalog={ilk:'İlk adım',q100:'Isınma',q1000:'Soru makinesi',q5000:'Soru canavarı',h10:'Saatçi',h100:'Çalışkan arı',mar:'Maraton',s3:'3 gün seri',s7:'7 gün seri',s30:'30 gün seri',gece:'Gece kuşu',sabah:'Sabahçı',d5:'Deneme avcısı',od25:'Ödev kurdu',ok:'Mükemmeliyetçi',lv10:'Seviye 10'};
const awardIcon=k=>ic(k[0]==='s'?'flame':k[0]==='h'||k==='mar'?'timer':k[0]==='q'?'list':k==='d5'?'clip':k==='gece'?'moon':k==='ok'?'spark':'trophy',21);
function owned(){return Object.keys(catalog).filter(k=>S.cfg.ach?.[k])}
function featured(){
 const all=owned();return (Array.isArray(S.cfg.showcase)?S.cfg.showcase:all.slice(-4)).filter(k=>all.includes(k)).slice(0,4)
}
const medals=keys=>`<div class="k20-medals">${keys.map(k=>`<div><div>${awardIcon(k)}</div><small>${catalog[k]}</small></div>`).join('')}</div>`;
function showcase(){
 const user=BD.u?.find(r=>r.u===ME),xp=xpOf(),l=lvOf(xp),p=featured();
 return `<div id="k20-vitrine"><div class="k20-head"><b>Profil vitrini</b><button class="ghost sm" data-k20="edit">Düzenle</button></div>
 <div class="k20-person">${Study.frame(ME,user?.av,48)}<div><b>${safe(ME)}</b><small>Seviye ${l.l} · ${nice(xp)} XP</small></div><div><b>${streakInfo().cur} gün</b><small>Çalışma serisi</small></div></div>
 ${p.length?medals(p):'<small>Vitrinine kazandığın rozetlerden ekleyebilirsin.</small>'}</div>`
}
let draft=[];
function editor(){
 const keys=owned();
 openModal(`<div class="k20-edit"><div class="k20-head"><h2>Profil vitrini</h2><button data-m="close" class="ghost sm">Kapat</button></div><p>${keys.length?'Sıralamada göstermek istediğin en fazla 4 rozeti seç.':'Başarım kazandığında rozetlerin burada görünecek.'}</p>
 <div class="k20-picks">${keys.map(k=>`<button data-k20="badge:${k}" aria-pressed="${draft.includes(k)}">${awardIcon(k)}${catalog[k]}</button>`).join('')}</div>
 <div class="k20-head"><span>${draft.length} / 4 rozet</span><button data-k20="commit">Kaydet</button></div></div>`)
}
function showUser(n){
 const user=BD.u?.find(r=>r.u===n);if(!user)return;
 const badges=Array.isArray(user.av?.showcase)?user.av.showcase.filter(k=>Object.prototype.hasOwnProperty.call(catalog,k)).slice(0,4):[];
 const label={today:"Bugün",yday:"Dün",week:"Bu hafta",w5:"Son 5 hafta",m1:"Son 1 ay",all:"Tüm zamanlar"}[BD.p]||"Seçilen dönem";
 const span=bprange(BD.p);
 const period=BD.p==='all'||BD.p==='today'||BD.p==='yday'?label:fd(span.from)+' – '+fd(span.to);
 openModal(`<div class="k20-head"><h2>${safe(n)}</h2><button type="button" data-m="close" class="ghost sm">Kapat</button></div>
  <div class="friend41"><small>${safe(period)}</small>
   <div class="compare41"><div><small>Çalışma süresi</small>${fmtMin(Math.max(0,+user.min||0))}</div><div><small>Çözülen soru</small>${nice(Math.max(0,+user.q||0))}</div></div>
   <h3>Başarımlar</h3>${badges.length?medals(badges):'<small>Vitrinde henüz başarım yok.</small>'}
  </div>`)
}
function init(){
 document.addEventListener('keydown',ev=>{
  if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches('#siraOut [data-profile41] [role=button]')){ev.preventDefault();ev.target.click()}
 });
 document.addEventListener('visibilitychange',syncTick);
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('fsT').classList.contains('hide'))fsClose()});
 new MutationObserver(syncTick).observe(document.body,{attributes:true,attributeFilter:['data-tab']});
 $('fsSubj').onchange=()=>{T2.subj=$('fsSubj').value;if($('tmSubj'))$('tmSubj').value=T2.subj;tmPersist()};
 $('home2').addEventListener('change',ev=>{if(ev.target.id==='k20-period'&&periods.includes(ev.target.value)){HP=ev.target.value;$('k20-panel').innerHTML=stats()}});
 document.addEventListener('click',ev=>{
  const person=ev.target.closest('#siraOut [data-profile41]');
  if(person&&!ev.target.closest("button,[data-act],a")){
   const nm=person.dataset.profile41;
   if(nm===ME)$('k20-vitrine')?.scrollIntoView({block:'center'});else showUser(nm);
   return
  }
  const b=ev.target.closest('[data-k20]');if(!b)return;
  const [action,k]=b.dataset.k20.split(':');
  if(action==='sum'||action==='records'){records=action==='records';$('k20-panel').innerHTML=stats()}
  if(action==='edit'){draft=featured();editor()}
  if(action==='badge'){
   if(draft.includes(k))draft=draft.filter(x=>x!==k);
   else if(draft.length<4&&owned().includes(k))draft.push(k);
   else return toast('Önce bir rozet çıkar.');
   editor()
  }
  if(action==='commit'){
   S.cfg.showcase=draft.filter(k=>owned().includes(k)).slice(0,4);save();closeModal();renderBoard();toast('Vitrin kaydedildi')
  }
 })
}
return {init,timer,label,today,syncTick,enter,showcase};
})();
