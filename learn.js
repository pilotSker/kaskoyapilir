const Learn=(()=>{

  const day=d=>new Date(d+"T12:00:00");
  const stamp=d=>day(d).toLocaleDateString("tr-TR",{day:"numeric",month:"short"});
  const number=n=>r2(n).toLocaleString("tr-TR",{maximumFractionDigits:2});
  const signed=n=>(n>0?"+":"")+number(n);
  const head=title=>`<div class="ky-sheet-head"><h2>${title}</h2><button class="ghost sm" data-m="close">Kapat</button></div>`;
  const act=(id,title,attr="")=>`<button class="ghost sm" data-learn="${id}" ${attr}>${title}</button>`;
  const listOf=type=>S.denemeler.filter(x=>x.type===type).sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
  const switches=(names,on,key)=>`<div class="lp-tabs">${names.map((name,i)=>act(key,esc(name),`data-index="${i}" aria-pressed="${i===on}"`)).join("")}</div>`;
  const titleOf=x=>esc(x.name||x.type)+" · "+stamp(x.date);
  const dayNames=["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];

  // Ders yapıları farklı iki oturumu yanlışlıkla karşılaştırma.
  function compare(type){
    const types=[...new Set(S.denemeler.map(e=>e.type))].filter(t=>listOf(t).length>=2);
    if(!types.length)return openModal(`${head("Deneme karşılaştır")}<p>Aynı türden iki deneme kaydettiğinde derslerini karşılaştırabilirsin.</p>`);
    type=types.includes(type)?type:types[0];
    const exams=listOf(type);
    const options=idx=>exams.map((x,i)=>`<option value="${i}" ${i===idx?"selected":""}>${titleOf(x)} ${x.date.slice(0,4)}</option>`).reverse().join("");
    openModal(`${head("Deneme karşılaştır")}
      <select id="lp-kind" aria-label="Deneme türü">${types.map(t=>`<option ${t===type?"selected":""}>${esc(t)}</option>`).join("")}</select>
      <div class="lp-pair">${["İlk deneme","İkinci deneme"].map((label,i)=>`<label>${label}<select id="lp-c${i}">${options(exams.length-2+i)}</select></label>`).join("")}</div>
      <div id="lp-vs" aria-live="polite"></div>`);
    $("lp-kind").onchange=e=>compare(e.target.value);
    function update(){
      const a=exams[$("lp-c0").value],b=exams[$("lp-c1").value];
      $("lp-vs").innerHTML=a===b?'<p>İki farklı deneme seç.</p>':contrast(a,b);
    }
    $("lp-c0").onchange=$("lp-c1").onchange=update;
    update();
  }
  function contrast(a,b){
    const row=(title,x,y)=>`<div><span>${esc(title)}</span><span>${x==null?"—":number(x)}</span><span>${y==null?"—":number(y)}</span><b>${x==null||y==null?"—":signed(y-x)}</b></div>`;
    const get=(e,k)=>e.sc[k]?net(e.sc[k].d,e.sc[k].y):null;
    const subjects=[...new Set([...Object.keys(a.sc),...Object.keys(b.sc)])];
    const delta=totNet(b)-totNet(a);
    return `<div class="lp-total"><span>Net değişimi</span><strong>${signed(delta)}</strong></div>
      <div class="lp-table"><div><b>Ders</b><b>İlk</b><b>İkinci</b><b>Fark</b></div>
      ${subjects.map(k=>row(k,get(a,k),get(b,k))).join("")}
      ${row("Toplam",totNet(a),totNet(b))}</div>
      <small>Fark, ikinci denemenin netinden ilk denemenin neti çıkarılarak hesaplanır.</small>`;
  }

  // Süre tutanlar ve elle süre girenler aynı günlük toplamı paylaşır.
  function insights(range){
    const inside=d=>d>=range.from&&d<=range.to&&d<=T;
    const logs=S.logs.filter(l=>inside(l.date)&&l.sec>0);
    if(!logs.length)return "";
    const totals=new Map(),hours=new Map(),linked=new Map();
    const add=(m,k,n)=>m.set(k,(m.get(k)||0)+n);
    for(const l of logs){
      add(totals,l.date,+l.sec);
      if(l.rk)add(linked,l.rk,+l.sec);
      if(Number.isFinite(l.a)&&l.a>0)add(hours,new Date(l.a).getHours(),+l.sec);
    }
    const peak=m=>[...m.entries()].sort((a,b)=>b[1]-a[1])[0];
    const [date,secs]=peak(totals),parts=[];
    const metric=(key,val)=>`<div><small>${key}</small><b>${val}</b></div>`;
    if(totals.size>1)parts.push(metric("En yoğun gün",stamp(date)+" · "+fmtMin(secs/60)));
    if(hours.size){
      const [hr]=peak(hours);
      parts.push(metric("En çok süre biriken başlangıç saati",String(hr).padStart(2,"0")+".00 – "+String(hr).padStart(2,"0")+".59"));
    }
    let count=0,seconds=0;
    for(const q of S.sorular){
      if(inside(q.date)&&q.n>0&&linked.has(q.rk)){
        count+=Number(q.n);seconds+=linked.get(q.rk);linked.delete(q.rk);
      }
    }
    if(count)parts.push(metric("Soru başına · süreli ödevler",number(seconds/count)+" sn"));
    const exams=S.denemeler.filter(e=>inside(e.date)).sort((a,b)=>a.date.localeCompare(b.date));
    const indicators=[];
    for(const type of new Set(exams.map(e=>e.type))){
      const same=exams.filter(e=>e.type===type);
      const a=same[0],b=same[same.length-1];
      if(a.date===b.date)continue;
      const seconds=[...totals].reduce((n,[d,s])=>n+(d>=a.date&&d<b.date?s:0),0);
      if(seconds>=3600)indicators.push(`<div><b>${esc(type)} · ${signed((totNet(b)-totNet(a))*3600/seconds)} net/sa</b>
        <small>${stamp(a.date)} – ${stamp(b.date)} · ${fmtMin(seconds/60)} çalışma · ${signed(totNet(b)-totNet(a))} net</small></div>`);
    }
    if(!parts.length&&!indicators.length&&totals.size<2)return "";
    const month=day([...totals.keys()].sort().pop());
    const grid=totals.size>1?`<div id="lp-heat" data-date="${iso(month)}">${calendar(month,totals)}</div>`:"";
    return `<section class="lp-insights"><h3>Çalışma düzenin</h3>
      <div class="lp-stats">${parts.join("")}</div>${grid}
      ${indicators.length?`<details><summary>Çalışma süresi ve net değişimi</summary>${indicators.join("")}
      <small>İlk ve son deneme arasındaki net farkı, o aralıktaki toplam çalışma saatine bölünür. Son deneme günü dahil edilmez. Bu oran bir tahmin veya neden-sonuç ölçüsü değildir.</small></details>`:""}</section>`;
  }
  function calendar(date,totals){
    const y=date.getFullYear(),m=date.getMonth(),first=new Date(y,m,1,12),last=new Date(y,m+1,0,12);
    const dates=Array.from({length:last.getDate()},(_,i)=>iso(new Date(y,m,i+1,12)));
    const max=Math.max(...dates.map(d=>totals.get(d)||0),1);
    const goPrev=[...totals.keys()].some(d=>d<dates[0]),goNext=[...totals.keys()].some(d=>d>dates[dates.length-1]);
    return `<div class="lp-month">${act("month-prev","‹",`aria-label="Önceki ay" ${goPrev?"":"disabled"}`)}
      <b>${date.toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}</b>
      ${act("month-next","›",`aria-label="Sonraki ay" ${goNext?"":"disabled"}`)}</div>
      <div class="lp-calendar">${[1,2,3,4,5,6,0].map(i=>`<small>${dayNames[i]}</small>`).join("")}
      ${dates.map((d,i)=>{
        const sec=totals.get(d)||0;
        return `<button data-learn="heat" data-label="${stamp(d)} · ${fmtMin(sec/60)}" aria-label="${stamp(d)} · ${fmtMin(sec/60)}" ${sec?"":"disabled"}
          style="${i===0?"grid-column:"+((first.getDay()+6)%7+1)+";":""}--shade:${Math.round(12+85*sec/max)}%;${sec/max>.5?"color:var(--card)":""}">${i+1}</button>`;
      }).join("")}</div><small id="lp-reading" aria-live="polite">Açık tonlar daha uzun çalışmayı gösterir. Bir güne dokun.</small>`;
  }
  function shiftMonth(dir){
    const el=$("lp-heat"),range=prange(OZ.p),totals=new Map();
    for(const l of S.logs)if(l.date>=range.from&&l.date<=range.to&&l.date<=T&&l.sec>0)totals.set(l.date,(totals.get(l.date)||0)+Number(l.sec));
    const month=el.dataset.date.slice(0,7);
    const choices=[...totals.keys()].filter(k=>dir>0?k.slice(0,7)>month:k.slice(0,7)<month).sort();
    const next=dir>0?choices[0]:choices.pop();
    if(next){el.dataset.date=next;el.innerHTML=calendar(day(next),totals)}
  }


  // Deneme saati yalnızca kendi oturumunu ve kendi ders sürelerini yönetir.
  const sessionKey=()=>"yks-practice-1:"+encodeURIComponent(ME||"local");
  const session=()=>{try{return JSON.parse(lsGet(sessionKey())||"null")}catch{return null}};
  const keep=s=>lsSet(sessionKey(),JSON.stringify(s));
  const clockLimit=type=>type==="TYT"?165:type.startsWith("AYT")?180:type.startsWith("YDT")?120:45;
  const seconds=(s,now)=>Math.min(s.limit,s.elapsed+(s.start?Math.max(0,now-s.start):0));
  function settle(s,now){
    const used=seconds(s,now);
    s.parts[s.current]+=used-s.elapsed;
    s.elapsed=used;s.start=0;
  }
  function examSetup(){
    const types=Object.keys(EXAMS);
    const type=$("dType").value||"TYT";
    openModal(`${head("Deneme sınavı")}
      <p class="lp-note">Bu sayaç ayrı çalışır. Deneme süresi normal sayaca veya çalışma toplamına eklenmez.</p>
      <div class="lp-inputs"><label>Sınav<select id="lp-type">${types.map(t=>`<option ${t===type?"selected":""}>${esc(t)}</option>`).join("")}</select></label>
      <label>Dakika<input id="lp-limit" type="number" min="1" max="600" value="${clockLimit(type)}"></label></div>
      <label class="lp-label">Deneme adı<input type="text" maxlength="90" id="lp-name" placeholder="Örn. Türkiye geneli 3"></label>
      <button class="lp-wide" data-learn="start">Denemeyi başlat</button>`);
    $("lp-type").onchange=()=>{$("lp-limit").value=clockLimit($("lp-type").value)};
  }
  function startExam(){
    if(session())return examPanel();
    const limit=Number($("lp-limit").value),type=$("lp-type").value;
    if(!Number.isInteger(limit)||limit<1||limit>600)return toast("1 ile 600 dakika arasında bir süre gir.");
    const now=Date.now();
    keep({type,date:T,name:$("lp-name").value.trim()||type+" denemesi",id:now,limit:limit*60000,
      elapsed:0,start:now,current:0,parts:EXAMS[type].map(()=>0)});
    examPanel();refreshExam();
  }
  const duration=ms=>fmt(Math.floor(ms/1000));
  function examPanel(){
    const s=session();
    if(!s)return examSetup();
    if(s.ended)return examReport(s);
    openModal(`<div id="lp-exam">${head("Deneme sınavı")}
      <div class="lp-center"><small>${esc(s.name)} · ${s.limit/60000} dk</small>
        <div id="lp-clock"></div><span>${s.start?"Kalan süre":"Duraklatıldı"}</span></div>
      <p class="lp-note">Ders değiştirdiğinde aşağıdan seç. Geçen süre seçili derse yazılır.</p>
      ${EXAMS[s.type].map(([name],i)=>`<button data-learn="subject" data-index="${i}" aria-pressed="${s.current===i}" class="lp-sub">
        ${esc(name)}<b id="lp-s${i}">${duration(s.parts[i])}</b></button>`).join("")}
      <div class="lp-actions">${act("pause",s.start?"Duraklat":"Devam et")}<button data-learn="finish">Sınavı bitir</button></div>
      <small>Kapatınca sayaç çalışmayı sürdürür. Denemeler’den geri dönebilirsin.</small></div>`);
    tickExam();
  }
  function changeExam(action,index){
    const s=session();
    if(!s||s.ended)return;
    const now=Date.now(),running=!!s.start;
    if(action==="finish"&&!confirm("Denemeyi bitirip ders sürelerini görmek istiyor musun?"))return;
    settle(s,now);
    if(s.elapsed>=s.limit||action==="finish")return endExam(s);
    if(action==="subject")s.current=index;
    if(action==="pause"?!running:running)s.start=now;
    keep(s);examPanel();refreshExam();
  }
  function endExam(s){
    s.ended=true;
    keep(s);refreshExam();
    if($("lp-exam"))examReport(s);
    else toast("Deneme süresi doldu. Raporun Denemeler’de.");
  }
  function tickExam(){
    const s=session();
    if(!s||s.ended)return;
    const now=Date.now(),used=seconds(s,now);
    if(used>=s.limit){settle(s,now);return endExam(s)}
    const label=fmt(Math.ceil((s.limit-used)/1000));
    if($("lp-clock")){
      $("lp-clock").textContent=label;
      $("lp-s"+s.current).textContent=duration(s.parts[s.current]+used-s.elapsed);
    }
    if($("lp-resume"))$("lp-resume").textContent=(s.start?"Deneme · ":"Durdu · ")+label;
  }
  function examReport(s,stored=false){
    const score=S.denemeler.find(x=>x.id===s.id);
    openModal(`<div class="lp-report">${head("Deneme raporu")}
      <b>${esc(s.name)}</b><div class="lp-total"><span>${stamp(s.date)} · ${s.elapsed>=s.limit?"Süre doldu":"Toplam süre"}</span><strong>${duration(s.elapsed)}</strong></div>
      <small>Ders sürelerin${score?" ve netlerin":". Sonuçların hazırsa doğru ve yanlış sayılarını gir. Boş kalan alanlar sıfır sayılır."}</small>
      ${EXAMS[s.type].map(([name,n],i)=>`<div class="lp-result"><div><b>${esc(name)}</b><span>${duration(s.parts[i])}</span></div>
        <div class="bar"><i style="width:${100*s.parts[i]/Math.max(s.elapsed,1)}%"></i></div>
        ${score?"":`<div class="lp-inputs">${["Doğru","Yanlış"].map((label,j)=>`<input type="number" min="0" max="${n}" id="lp-value${i}-${j}" placeholder="${label}" aria-label="${esc(name)} ${label}">`).join("")}</div>`}
        <small id="lp-eval${i}"></small></div>`).join("")}
      <div id="lp-report-total"></div>
      ${score?"":`<button class="lp-wide" data-learn="save-score" data-id="${s.id}">Sonucu Denemeler’e kaydet</button>`}
      ${stored?"":`<div class="lp-actions">${act("cancel-exam","Vazgeç")}${act("archive","Süreleri sakla")}</div>`}</div>`);
    const report=$("mdl").querySelector(".lp-report");
    const preview=()=>readScore(s,score?.sc);
    report.oninput=preview;
    preview();
  }
  function readScore(s,existing){
    const sc={};let errors=false,filled=!!existing,total=0;
    EXAMS[s.type].forEach(([name,max],i)=>{
      const value=j=>$("lp-value"+i+"-"+j).value;
      if(!existing&&(value(0)!==""||value(1)!==""))filled=true;
      const d=existing?existing[name]?.d||0:Number(value(0)),y=existing?existing[name]?.y||0:Number(value(1));
      const invalid=![d,y].every(v=>Number.isInteger(v)&&v>=0)||d+y>max;
      const result=net(d,y);
      $("lp-eval"+i).textContent=invalid?`En fazla ${max} soru`:
        `${number(result)} net · ${max-d-y} boş`+(s.parts[i]>=60000?` · ${number(result*60000/s.parts[i])} net/dk`:"");
      errors=errors||invalid;sc[name]={d,y,max};total+=result;
    });
    $("lp-report-total").textContent=errors?"Derslerdeki soru sayılarını düzelt.":filled?`Toplam ${number(total)} net`:"";
    return !errors&&filled?sc:null;
  }
  function archive(s){
    S.examSessions=S.examSessions||[];
    if(!S.examSessions.some(x=>x.id===s.id))S.examSessions.push(s);
    save();
    if(session()?.id===s.id)keep(null);
    refreshExam();
  }
  function recordExam(id){
    const active=session(),s=active?.id===id?active:S.examSessions?.find(x=>x.id===id);
    if(!s?.ended||S.denemeler.some(x=>x.id===id))return;
    const sc=readScore(s);
    if(!sc)return toast("Doğru ve yanlış sayılarını kontrol et.");
    S.denemeler.push({id,type:s.type,date:s.date,name:s.name,sc,konular:[]});
    archive(s);renderDList();renderHome();renderAnaliz();examReport(s,true);
    toast("Deneme kaydedildi");
  }
  function refreshExam(){
    const area=$("lp-tools");
    if(!area)return;
    const s=session(),records=S.examSessions||[];
    area.innerHTML=`<div class="lp-controls"><button data-learn="exam" id="lp-resume">${ic("timer",17)} ${s?.ended?"Raporu aç":s?"Denemeye dön":"Deneme sınavı"}</button>
      <button data-learn="compare" class="ghost">${ic("bars",16)} Karşılaştır</button></div>
      ${records.length?`<details><summary>Sınav sürelerim · ${records.length}</summary>
        ${records.slice().reverse().map(x=>`<button class="lp-record" data-learn="record" data-id="${x.id}"><span>${esc(x.name)} · ${stamp(x.date)}</span>${duration(x.elapsed)}</button>`).join("")}</details>`:""}`;
  }


  // Taşımadan önce kişi, gün ve güncel ödev durumunu tekrar kontrol et.
  let pendingMove=null,lastMove=null;
  function planMoves(tasks,spread,start=T){
    const slots=Array.from({length:7},(_,i)=>plus(start,i+1));
    const weight=t=>Number(t.n)||20;
    const load=slots.map(d=>S.tasks.filter(t=>!t.done&&t.due===d&&!tasks.includes(t)).reduce((n,t)=>n+weight(t),0)+
      S.rutin.filter(r=>rutDay(r,d)&&!S.rdone[r.id+"|"+d]).reduce((n,r)=>n+weight(r),0));
    return [...tasks].sort((a,b)=>weight(b)-weight(a)).map(t=>{
      const i=spread?load.indexOf(Math.min(...load)):0;
      load[i]+=weight(t);
      return {id:t.id,from:t.due,to:slots[i],task:t};
    });
  }
  function moveSetup(date,spread=true){
    const items=S.tasks.filter(t=>!t.done&&t.due<=date);
    if(!items.length)return toast("Bekleyen ödev yok.");
    pendingMove={date,owner:ME,spread,items,plan:[]};
    openModal(`${head("Ödevleri ertele")}
      <p class="lp-note">${stamp(date)} ve öncesinden kalan ödevleri seç. Rutinlerin tarihleri değişmez.</p>
      ${switches(["Yarına taşı","7 güne dağıt"],Number(spread),"strategy")}
      <div id="lp-shift">${items.map((t,i)=>`<label><input type="checkbox" data-position="${i}" checked>
        <span>${esc(t.title)}<small>${stamp(t.due)}${t.n?" · "+t.n+" soru":""}</small></span><b id="lp-to${i}"></b></label>`).join("")}</div>
      <small id="lp-reason"></small>
      <button class="lp-wide" id="lp-apply" data-learn="apply"></button>`);
    $("lp-shift").onchange=previewMoves;
    previewMoves();
  }
  function previewMoves(){
    const p=pendingMove;
    const selected=[...$("lp-shift").querySelectorAll("input:checked")].map(el=>p.items[el.dataset.position]);
    p.plan=planMoves(selected,p.spread);
    p.items.forEach((t,i)=>{
      const move=p.plan.find(m=>m.task===t);
      $("lp-to"+i).textContent=move?"→ "+stamp(move.to):"";
    });
    $("lp-reason").textContent=p.spread?"Yarından itibaren, soru sayısı ve rutinlere göre daha boş günleri seçer.":"Seçilen ödevlerin hepsi yarına taşınır.";
    $("lp-apply").disabled=!selected.length;
    $("lp-apply").textContent=selected.length+" ödevi taşı";
  }
  function applyMoves(undo){
    const bundle=undo?lastMove:pendingMove;
    if(!bundle||bundle.owner!==ME||!bundle.plan.length)return;
    const from=undo?"to":"from",to=undo?"from":"to";
    const rows=bundle.plan.map(change=>S.tasks.find(t=>t.id===change.id));
    if(rows.some((t,i)=>!t||t.done||t.due!==bundle.plan[i][from])){
      closeModal();lastMove=null;rr();return toast("Ödevler değişti. Lütfen yeniden seç.");
    }
    rows.forEach((t,i)=>{t.due=bundle.plan[i][to]});
    lastMove=undo?null:bundle;
    pendingMove=null;save();closeModal();rr();toast(undo?"Erteleme geri alındı":"Ödevler taşındı");
  }
  function postpone(d){
    const due=d<=T&&S.tasks.some(t=>!t.done&&t.due<=d);
    const canUndo=lastMove&&lastMove.owner===ME;
    if(!due&&!canUndo)return "";
    return `<div class="lp-later">${due?act("move",ic("cal2",15)+" Ödevleri ertele",`data-date="${d}"`):""}
      ${canUndo?act("undo","Geri al"):""}</div>`;
  }
  const getTaskKey=input=>input.hasAttribute("data-c")?"t"+input.dataset.c:input.dataset.rk;
  function previous(){
    const prior=new Map();
    document.querySelectorAll(".wkcard .ky-day-list .task input[data-c],.wkcard .ky-day-list .task input[data-rk]").forEach(el=>{
      const row=el.closest(".task");
      prior.set(getTaskKey(el),{done:row.classList.contains("done"),y:row.getBoundingClientRect().top});
    });
    return prior;
  }
  function animate(prior,full){
    if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    document.querySelectorAll("#home2 .ringw").forEach((ring,i)=>{
      const hit=ring.querySelector(".ringt")?.textContent.trim()==="100%";
      if(hit&&!full[i])ring.classList.add("lp-flash");
    });
    const changes=[];
    for(const el of document.querySelectorAll(".wkcard .ky-day-list input[data-c],.wkcard .ky-day-list input[data-rk]")){
      const row=el.closest(".task"),old=prior.get(getTaskKey(el));
      if(!old||!row.offsetHeight)continue;
      const done=row.classList.contains("done");
      if(done!==old.done&&done){row.classList.add("lp-strike");changes.push(row)}
    }
    if(!changes.length)return;
    document.querySelectorAll(".wkcard .ky-day-list .task input").forEach(el=>{
      const row=el.closest(".task"),old=prior.get(getTaskKey(el));
      const delta=old&&old.y-row.getBoundingClientRect().top;
      if(delta&&Math.abs(delta)<1500)row.animate([{transform:`translateY(${delta}px)`},{transform:"none"}],{duration:360,delay:230,fill:"backwards",easing:"cubic-bezier(.2,.7,.2,1)"});
    });
  }


  let offset=0, seasonUser=null;
  const months=new Map();
  function period(n){
    const d=day(T);
    d.setDate(1);d.setMonth(d.getMonth()+n);
    const from=iso(d);
    const name=d.toLocaleDateString("tr-TR",{month:"long",year:"numeric"});
    d.setMonth(d.getMonth()+1);
    return {from,to:n===0?T:plus(iso(d),-1),name};
  }
  function dataFor(n){
    const p=period(n);
    return months.get(p.from);
  }
  function rankMonth(users){
    return users.filter(x=>x.min>0||x.q>0).slice().sort((a,b)=>b.min-a.min||b.q-a.q||a.u.localeCompare(b.u,"tr"));
  }
  const tied=(a,b)=>a&&b&&a.min===b.min&&a.q===b.q;
  function champions(n){
    const rows=dataFor(n)?.rows||[];
    return rows.filter(r=>tied(rows[0],r));
  }
  function winner(user){
    return seasonUser===ME&&champions(-1).some(x=>x.u===user);
  }
  async function loadMonth(n,force=false){
    if(!ME)return;
    if(seasonUser!==ME){months.clear();seasonUser=ME;offset=0}
    const {from,to}=period(n),previous=months.get(from),user=ME;
    if(previous?.busy||(!force&&previous&&Date.now()-previous.at<60000))return;
    const entry={busy:true,at:Date.now()};
    months.set(from,entry);
    try{
      const res=await api("board",{from,to});
      if(!res.ok||!Array.isArray(res.users))throw Error();
      entry.rows=rankMonth(res.users);
    }catch{entry.error=true}
    entry.busy=false;
    if(user===ME&&months.get(from)===entry&&document.body.dataset.tab==="sira")renderBoard();
  }
  function seasonStart(){
    loadMonth(0);loadMonth(-1);loadMonth(-2);loadMonth(-3);
  }
  function seasonHtml(){
    const p=period(offset),data=dataFor(offset),rows=data?.rows||[];
    const trophy=[...months.entries()].filter(([key,s])=>key<period(0).from&&s.rows?.length).sort(([a],[b])=>b.localeCompare(a));
    let rank=0;
    return `<section class="lp-season">
      <div class="lp-month">${act("older","‹",'aria-label="Önceki sezon"')}<b>${p.name}</b>
      ${act("newer","›",`aria-label="Sonraki sezon" ${offset===0?"disabled":""}`)}</div>
      <small>${offset?"Tamamlanan sezon":"Her ay yeni sezon başlar"}. Çalışma süresine, eşitlikte soru sayısına göre sıralanır.</small>
      ${!data||data.busy?'<p>Sezon yükleniyor…</p>':data.error?`<p>Sıralama alınamadı. ${act("retry","Tekrar dene")}</p>`:rows.length?
        rows.map((x,i)=>{
          if(!tied(rows[i-1],x))rank=i+1;
          return `<div class="lp-player ${x.u===ME?"lp-me":""}"><b>${rank}</b>${Study.frame(x.u,x.av,46,undefined,offset<0&&rank===1)}
          <span>${esc(x.u)}${x.u===ME?" (sen)":""}</span><div><b>${fmtMin(x.min)}</b><small>${x.q} soru</small></div></div>`;
        }).join(""):'<p>Bu ay için henüz kayıt yok.</p>'}
      <h3>${ic("trophy",18)} Kupa vitrini</h3>
      <small>Ayın birincileri, sonraki sezon boyunca taçlı şampiyon çerçevesi taşır.</small>
      ${trophy.map(([date,s])=>`<div class="lp-winner">${ic("trophy",20)}<div>
        <small>${day(date).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}</small>
        <b>${s.rows.filter(x=>tied(x,s.rows[0])).map(x=>esc(x.u)).join(", ")}</b>
        </div><b>${fmtMin(s.rows[0].min)}</b></div>`).join("")||"<p>Geçmiş aylarda kayıt bulunduğunda şampiyonlar burada görünür.</p>"}
      ${act("history","Daha eski ayları göster")}
    </section>`;
  }

  function decoration(level,user,champion){
    const won=champion||winner(user);
    if(level<3&&!won)return "";
    const wings=level>=6||won;
    const crown=level>=10||won;
    const star='<path d="M50 -5 53 2 61 3 55 9 57 17 50 13 43 17 45 9 39 3 47 2Z"/>';
    const wing='<path d="M11 41Q1 42 -9 32L-5 46 6 52 -3 51 2 61 12 64 7 65 15 73 14 58Z"/>';
    return `<g class="lp-ornaments${won?" lp-gold":""}" fill="currentColor" stroke="var(--card)" stroke-width="2" stroke-linejoin="round">
      ${wings?wing+`<g transform="translate(100 0) scale(-1 1)">${wing}</g>`:""}
      ${crown?'<path d="M35 9 30 -10 43 -2 50 -16 57 -2 70 -10 65 9Z"/><path d="M36 10H64" stroke="currentColor" stroke-width="4"/>':star}
      ${won?`<g transform="translate(1 6) scale(.46)">${star}</g><g transform="translate(53 6) scale(.46)">${star}</g>`:""}</g>`;
  }


  function init(){
    const home=renderHome;
    renderHome=function(){
      const prior=previous(),full=Array.from(document.querySelectorAll("#home2 .ringw"),r=>r.classList.contains("full"));
      home();animate(prior,full);
    };
    const summary=renderOzet;
    renderOzet=function(){
      summary();
      const grid=$("ozOut").querySelector(".grid.stats");
      if(grid)grid.insertAdjacentHTML("afterend",insights(prange(OZ.p)));
    };
    const load=loadBoard;
    loadBoard=function(){
      if(BD.view==="season")seasonStart();
      else loadMonth(-1);
      return load();
    };
    $("tabs").addEventListener("click",e=>{
      if(e.target.closest('[data-t="deneme"]'))refreshExam();
    });
    refreshExam();tickExam();
    setInterval(tickExam,1000);
    window.addEventListener("storage",e=>{if(e.key===sessionKey())refreshExam()});
    document.addEventListener("click",event=>{
      const el=event.target.closest("[data-learn]");
      if(!el)return;
      const {learn:action,index,id,date}=el.dataset;
      switch(action){
        case "compare":compare($("aType").value);break;
        case "exam":examPanel();break;
        case "start":startExam();break;
        case "subject":case "pause":case "finish":changeExam(action,Number(index));break;
        case "record":{
          const s=S.examSessions?.find(x=>x.id===Number(id));
          if(s)examReport(s,true);
          break;
        }
        case "save-score":recordExam(Number(id));break;
        case "archive":{
          const s=session();
          if(s?.ended){archive(s);closeModal();toast("Ders sürelerin kaydedildi")}
          break;
        }
        case "cancel-exam":
          if(confirm("Bu denemenin kaydedilmemiş süreleri silinsin mi?")){
            keep(null);closeModal();refreshExam();
          }
          break;
        case "move":moveSetup(date);break;
        case "strategy":
          pendingMove.spread=index==="1";
          for(const b of el.parentElement.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b===el));
          previewMoves();break;
        case "apply":applyMoves(false);break;
        case "undo":applyMoves(true);break;
        case "heat":$("lp-reading").textContent=el.dataset.label;break;
        case "month-prev":case "month-next":shiftMonth(action==="month-next"?1:-1);break;
        case "retry":loadMonth(offset,true);renderBoard();break;
        case "older":case "newer":
          offset=Math.min(0,offset+(action==="older"?-1:1));loadMonth(offset);renderBoard();break;
        case "history":{
          const earliest=[...months.keys()].sort()[0];
          if(!earliest)break;
          const d=day(earliest),base=day(T);
          const delta=12*(d.getFullYear()-base.getFullYear())+d.getMonth()-base.getMonth();
          for(let i=1;i<=3;i++)loadMonth(delta-i);
          el.disabled=true;el.textContent="Yükleniyor…";break;
        }
      }
    });
  }
  return {init,decoration,postpone,seasonStart,seasonHtml,insights,planMoves,seconds,settle,contrast,period,rankMonth};

})();
