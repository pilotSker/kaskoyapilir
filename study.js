const Study = (() => {
  let reviewDraft=[],trendType="";

  function topics(exams){
    const groups=new Map();
    for(const exam of exams){
      for(const entry of exam.konular||[]){
        const subject=String(entry.ders||exam.type).trim();
        const topic=String(entry.konu||"").trim();
        if(!topic)continue;
        const key=JSON.stringify([subject,topic]).toLocaleLowerCase("tr-TR");
        if(!groups.has(key))groups.set(key,{subject,topic,wrong:0,blank:0});
        const item=groups.get(key);
        if(entry.t==="b") item.blank++;
        else item.wrong++;
      }
    }
    return [...groups.values()].sort((a,b)=>(b.wrong+b.blank)-(a.wrong+a.blank)||b.wrong-a.wrong);
  }

  function errors(item){
    return [item.wrong && item.wrong+" yanlış",item.blank && item.blank+" boş"].filter(Boolean).join(", ");
  }

  function missingTopics(){
    return topics(pick()).filter(item=>!(S.hata||[]).some(h=>!h.done && h.topic===item.topic && h.subj===item.subject));
  }

  function reviewButton(){
    if(!topics(pick()).length)return;
    const count=missingTopics().length;
    $("aKonu").insertAdjacentHTML("beforeend",count?
      `<button class="ky-block" data-study="review">${ic("note",17)} Hata defterine aktar (${count})</button>`:
      '<button class="ky-block ghost" data-act="ekHata">Konular hata defterinde · Aç</button>');
  }

  function review(){
    reviewDraft=missingTopics();
    openModal(`<h2>Tekrar edilecek konular</h2><p class="ky-note">Seçtiğin konuların ilk tekrarı yarın.</p>
      ${reviewDraft.map((item,i)=>`<label class="task ky-choice"><input type="checkbox" checked data-review="${i}"><span>${esc(item.topic)}<small>${esc(item.subject)} · ${errors(item)}</small></span></label>`).join("")}
      <div class="row ky-actions"><button class="ghost" data-m="close">Vazgeç</button><button data-study="add-review">Seçilenleri aktar</button></div>`);
  }

  function addReview(){
    const indices=[...document.querySelectorAll("#mdl [data-review]:checked")];
    if(!indices.length)return toast("Bir konu seç.");
    const selected=indices.map(el=>reviewDraft[Number(el.dataset.review)]);
    const remaining=missingTopics();
    S.hata=S.hata||[];
    let count=0;
    for(const item of selected){
      if(!remaining.some(x=>x.subject===item.subject&&x.topic===item.topic))continue;
      S.hata.push({id:"h"+Date.now()+"_"+count++,date:T,subj:item.subject,topic:item.topic,note:$("aType").value+" · "+errors(item),img:"",step:0,next:plus(T,1),done:false});
    }
    save();closeModal();renderKonuAn();
    toast(count+" konu hata defterine eklendi");
  }

const landscape=matchMedia("(orientation:landscape)");
  const abbrev=["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];
  const dateOf=d=>new Date(d+"T12:00:00");
  const dayName=d=>GUN[dateOf(d).getDay()];
  const shortDate=d=>dateOf(d).toLocaleDateString("tr-TR",{day:"numeric",month:"short"});
  let chosen=null;const today27=()=>iso(now6());

  function weekOf(d){
    const first=plus(d,-((dateOf(d).getDay()-(S.cfg.ws??1)+7)%7));
    return Array.from({length:7},(_,i)=>plus(first,i));
  }

  function weekTitle([first,,,,,,last]){
    const year=first.slice(0,4)!==last.slice(0,4);
    const left=year?shortDate(first)+" "+first.slice(0,4):
      first.slice(5,7)!==last.slice(5,7)?shortDate(first):dateOf(first).getDate();
    return left+" – "+shortDate(last)+" "+last.slice(0,4);
  }

  function dayInfo(d){
    const tasks=S.tasks.filter(t=>t.due===d);
    const routines=S.rutin.filter(r=>rutDay(r,d));
    const count=tasks.length+routines.length;
    const done=tasks.filter(t=>t.done).length+routines.filter(r=>S.rdone[r.id+"|"+d]).length;
    return {d,tasks,routines,count,done,manual:manualSum(d),time:dayMinTxt(d)};
  }

  function dayTab({d,count,done,manual,time}){
    const today=d===today27();
    const activity=count||manual||time;
    const mark=count&&count===done?"finished":activity?"active":"";
    return `<button class="ky-day ${mark}" data-study="day" data-date="${d}" aria-pressed="${d===(chosen||today27())}"
      ${today?'aria-current="date"':""} aria-label="${shortDate(d)} ${dayName(d)}${today?", bugün":""}, ${done}/${count} tamamlandı">
      <span>${abbrev[dateOf(d).getDay()]}</span><strong>${dateOf(d).getDate()}</strong><i></i></button>`;
  }

  function dayRows({d,tasks,routines,count,done,manual,time}){
    const selected=d===(chosen||today27());
    const heading=dayName(d)+" · "+shortDate(d)+(d===today27()?" · Bugün":"");
    return `<section class="ky-day-list${selected?" selected":""}" id="tasks-${d}">
      <div class="ky-day-heading"><div>${heading}${time}</div>
        ${count?`<small>${done}/${count}</small>`:""}
        ${landscape.matches?`<button class="ghost" aria-label="${shortDate(d)} için ödev ekle" data-act="pdd:${d}">${ic("plus",15)}</button>`:""}</div>
      ${tasks.filter(t=>!t.done).map(trow2).join("")}${routines.filter(r=>!S.rdone[r.id+"|"+d]).map(r=>rrow(r,d)).join("")}
      ${tasks.filter(t=>t.done).map(trow2).join("")}${routines.filter(r=>S.rdone[r.id+"|"+d]).map(r=>rrow(r,d)).join("")}${manual}
      ${count||manual?"":'<div class="ky-no-task">Seçtiğin gün için ödev yok.</div>'}</section>`;
  }

  function weekCard(){
    const sel=chosen||today27();
    const week=weekOf(sel);
    const days=[sel,...week.filter(d=>d!==sel)].map(dayInfo);
    const prev=S.tasks.filter(t=>!t.done&&t.due<week[0]&&t.due<T);
    const pending=week.includes(T)&&prev.length?`<details class="ky-pending">
      <summary>Önceki haftalardan kalanlar (${prev.length})</summary>
      ${prev.sort((a,b)=>b.due.localeCompare(a.due)).map(t=>`<div class="ky-delay">${shortDate(t.due)}
        <button class="ghost sm" data-act="lext:${t.id}">Tarihi değiştir</button></div>`+trow2(t)).join("")}</details>`:"";
    const arrow=(back,label)=>`<button data-study="${back?"prev":"next"}" class="ghost ky-arrow" aria-label="${label} hafta">${ic("chev",17)}</button>`;
    return `<div class="card wkcard">
      <div class="ky-cal-header"><b>Ödevlerim</b><button class="ghost sm" data-study="today" ${sel===today27()?"disabled":""}>Bugün</button></div>
      <div class="ky-switch">${arrow(true,"Önceki")}<strong aria-live="polite">${weekTitle(week)}</strong>${arrow(false,"Sonraki")}</div>
      <div class="ky-days">${days.map(dayTab).join("")}</div>
      <div class="ky-day-actions"><button class="ghost sm" data-act="sg:${sel}">Soru gir</button>
        <button class="ghost sm" data-act="sd:${sel}">Süre gir</button>
        <button class="sm" aria-label="${shortDate(sel)} için yeni ödev" data-act="pdd:${sel}">${ic("plus",15)} Ödev</button></div>
      ${Learn.postpone(sel)}
      ${days.filter(x=>landscape.matches||x.d===sel).map(dayRows).join("")}
      ${pending}</div>`;
  }

  // Haftayı değiştirirken sayacı ve diğer kartları yeniden kurma.
  function selectDay(date,action){
    chosen=date===today27()?null:date;window.P25?.select(date);
    const card=document.querySelector("#home2 .wkcard");
    if(!card)return;
    card.outerHTML=weekCard();
    const focus=action==="prev"||action==="next"?`[data-study="${action}"]`:".ky-day[aria-pressed=true]";
    document.querySelector(".wkcard "+focus)?.focus({preventScroll:true});
    if(landscape.matches&&action==="day")$("tasks-"+date)?.scrollIntoView({block:"nearest"});
  }


  const netText=n=>r2(n).toLocaleString("tr-TR",{maximumFractionDigits:2});
let trendSkip=0;
  function selectTrend(type){
    trendType=type;
    trendSkip=0;
  }
  function trendData(){
    const all=S.denemeler.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
    const type=trendType||all[0]?.type||"TYT";
    const records=all.filter(e=>e.type===type);
    const end=Math.max(0,records.length-7);
    trendSkip=Math.min(end,Math.max(0,trendSkip));
    const choices=[...new Set(["TYT",...all.map(e=>e.type).filter(t=>t.startsWith("AYT")), ...Object.keys(S.hedef||{}).filter(t=>t.startsWith("AYT")&&S.hedef[t]>0), ...all.map(e=>e.type),type])];
    if(!choices.some(t=>t.startsWith("AYT")))choices.splice(1,0,"AYT Sayısal");
    return {type,choices,records,end};
  }
  function recent(){
    const {records}=trendData();
    return records.slice(trendSkip,trendSkip+7);
  }
  function addFromTrend(){
    const {type}=trendData();
    go("deneme");navSync("deneme");
    const field=$("dType");
    const draft=dEditId||$("dName").value.trim()||kdList.length||Array.from($("dForm").querySelectorAll("input")).some(input=>input.value);
    if(!draft&&EXAMS[type]&&field.value!==type){field.value=type;field.dispatchEvent(new Event("change",{bubbles:true}))}
    field.closest(".card")?.scrollIntoView({block:"start"});
    if(!draft)$("dName").focus({preventScroll:true});
  }
// One x unit is one exam. The same Hermite curve drives the stroke, derivative and integral.
  function examCurve(points,nets){
    const diff=nets.slice(1).map((v,i)=>v-nets[i]), ref=nets.findIndex(v=>v!==nets[0]);
    const scale=ref>0?(points[ref].y-points[0].y)/(nets[ref]-nets[0]):0;
    let path="";
    points.forEach((p,i)=>{
      const a=diff[i-1],b=diff[i];
      p.slope=i===0?b||0:b==null?a:a*b>0?2*a*b/(a+b):0;
      p.area=0;p.angle=0;
      if(!i){path=`M${p.x} ${p.y}`;return}
      const prior=points[i-1],dx=p.x-prior.x;
      prior.angle=prior.slope*scale/dx;p.angle=p.slope*scale/dx;
      p.area=prior.area+(nets[i-1]+nets[i])/2+(prior.slope-p.slope)/12;
      path+=` C${prior.x+dx/3} ${prior.y+prior.slope*scale/3} ${p.x-dx/3} ${p.y-p.slope*scale/3} ${p.x} ${p.y}`;
    });
    return path;
  }
  function chartTouch(){
    const style=document.createElement('style');
    style.textContent=`
    .ky-chart[data-curve],.ky-chart[data-curve] *{-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-user-drag:none;-webkit-tap-highlight-color:transparent}
    #home2 .ky-chart[data-curve],#home2 .ky-chart[data-curve] .ky-point{touch-action:pan-y pinch-zoom}
    .ky-chart[data-curve] .ky-point{min-height:44px}
    .ky-chart[data-curve] .ky-point[data-hold]:before{width:12px;height:12px;background:var(--plot,var(--ink));box-shadow:0 0 0 5px var(--line)}
    .ky-chart .net31{position:absolute;z-index:6;display:grid;gap:3px;pointer-events:none;bottom:calc(100% + 5px);
     max-width:100%;min-width:min(190px,100%);font-size:.78rem;line-height:1.3;color:var(--ink);background:var(--card2);border:1px solid var(--line);border-radius:13px;
     text-align:left;padding:9px 12px;box-shadow:0 6px 15px #0002;font-variant-numeric:tabular-nums}
    .ky-chart .net31 strong{color:var(--plot,var(--ink));font-size:.8rem}
    .ky-chart .net31 div{display:flex;gap:12px;justify-content:space-between}
    .ky-chart .net31 small{color:var(--mut);font-size:.7rem}
    .ky-chart .net31-mark{pointer-events:none}
    .ky-trend .hold31{display:block;color:var(--mut);font-size:.69rem;line-height:1.35;margin:4px 0 0}
    `;
    document.head.append(style);
    const chartOf=el=>el?.closest?.(".ky-chart[data-curve]");
    const dots=el=>Array.from(el.querySelectorAll(".ky-point"));
    function nearest(el,x){
      const r=el.getBoundingClientRect(),t=(x-r.left)*100/(r.width||1);
      return dots(el).reduce((a,b)=>Math.abs(parseFloat(b.style.left)-t)<Math.abs(parseFloat(a.style.left)-t)?b:a);
    }
    let state,wait,blockClick,pinned;
    function lockDrag(e){
      if(state?.held&&e.touches.length===1&&e.cancelable)e.preventDefault()
    }
    function release(){
      state?.el.removeEventListener("touchmove",lockDrag);
      state=null;clearTimeout(wait);
    }
    function clear(){
      clearTimeout(wait);pinned=null;
      document.querySelectorAll('.net31,.net31-mark').forEach(n=>n.remove());
      document.querySelectorAll('.ky-point[data-hold]').forEach(n=>n.removeAttribute("data-hold"));
    }
    function show(el,dot){
      if(!el.isConnected)return;
      clear();pinned=el;
      const p=dot.dataset,idx=Number(p.index),count=dots(el).length;
      const x=parseFloat(dot.style.left),y=parseFloat(dot.style.top),m=Number(p.angle),dx=Math.min(10,18/(Math.abs(m)||1));
      const from=+el.dataset.curve,until=from+idx;
      const box=document.createElement("aside");box.className="net31";box.setAttribute("role","status");
      box.style[x<50?"right":"left"]="0";
      const slope=Number(p.slope),sign=slope>0?"+":"";
      box.innerHTML=`<strong>${until}. deneme · ${netText(+p.net)} net</strong>`+(count<2?
        "<small>İntegral ve türev için iki deneme gerekli.</small>":
        `<div>∫ İntegral <b>${netText(+p.area)} net·deneme</b></div><div>f′ Türev <b>${sign}${netText(slope)} net/deneme</b></div><small>${idx?`${from}. denemeden ${until}. denemeye kadar`:"Görünen eğrinin başlangıcı"}</small>`);
      const line=document.createElementNS('http://www.w3.org/2000/svg','path');line.setAttribute('class','net31-mark');
      const start=Math.max(0,x-dx),end=Math.min(100,x+dx);
      line.setAttribute("d",`M${x} 100V${y}`+(count>1?` M${start} ${y+(start-x)*m} L${end} ${y+(end-x)*m}`:""));
      line.setAttribute("stroke","currentColor");line.setAttribute("stroke-dasharray","4 3");line.setAttribute("fill","none");
      el.querySelector("svg").append(line);dot.setAttribute("data-hold","");el.append(box);
      if(box.getBoundingClientRect().top<8){box.style.bottom="auto";box.style.top="0"}
    }
    function cancel(){release();clear()}
    function interrupt(){if(state?.held){release();return}if(state)cancel()}
    function begin(e){
      if(state){cancel();return}
      if(pinned&&chartOf(e.target))clear();
      const el=chartOf(e.target),pos=e.touches?.[0]||e;
      if(!el||e.button>0||e.isPrimary===false||e.touches?.length>1)return;
      // Own the chart gesture before the older drag-only handler runs.
      e.stopPropagation();blockClick=null;
      const s=state={el,dot:nearest(el,pos.clientX),x:pos.clientX,y:pos.clientY,id:e.pointerId,drag:false,held:false};
      el.addEventListener("touchmove",lockDrag,{passive:false});
      if(s.id!=null)try{el.setPointerCapture(s.id)}catch{}
      wait=setTimeout(()=>{if(state===s&&el.isConnected){s.held=true;show(el,s.dot)}},430);
    }
    function move(e){
      const s=state;if(!s||s.id!==e.pointerId)return;
      const pos=e.touches?.[0]||e,dx=Math.abs(s.x-pos.clientX),dy=Math.abs(s.y-pos.clientY);
      if(!s.drag&&dx<10&&dy<10)return;
      if(!s.held&&!s.drag&&dy>dx){cancel();return}
      clearTimeout(wait);s.drag=true;
      const dot=nearest(s.el,pos.clientX);
      if(s.held){if(s.dot!==dot)show(s.el,dot)}
      else if(dot.getAttribute('aria-pressed')!=='true')dot.click();
      s.dot=dot;
    }
    function end(e){
      const s=state;if(!s||s.id!==e.pointerId)return;
      release();
      if(!s.drag&&!s.held&&s.el.isConnected)s.dot.click();
      blockClick={el:s.el,until:Date.now()+650};

    }
    for(const name of ['selectstart','contextmenu','dragstart'])document.addEventListener(name,e=>{
      if(chartOf(e.target))e.preventDefault()
    },true);
    document.addEventListener('click',e=>{
      if(pinned&&chartOf(e.target)!==pinned)clear();
      if(blockClick&&blockClick.el===chartOf(e.target)&&e.detail&&Date.now()<blockClick.until){
        e.stopImmediatePropagation();e.preventDefault()
      }
    },true);
    const pointer="PointerEvent" in window;
    for(const [name,fn] of [[pointer?'pointerdown':'touchstart',begin],[pointer?'pointermove':'touchmove',move],[pointer?'pointerup':'touchend',end],[pointer?'pointercancel':'touchcancel',interrupt]]){
      document.addEventListener(name,fn,{capture:true,passive:true});
    }
    if(!pointer){
      document.addEventListener('mousedown',begin,true);document.addEventListener('mousemove',move,true);document.addEventListener('mouseup',end,true);
    }
    window.addEventListener("blur",cancel);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)cancel()});
    document.addEventListener("keydown",e=>{
      if(e.key==="Escape")cancel();
      if(e.target.matches?.(".ky-point")&&e.key===" "&&!e.repeat){e.preventDefault();show(chartOf(e.target),e.target)}
    });
  }

  chartTouch();
  function trend(){
    const {type,choices,records,end}=trendData();
    const exams=records.slice(trendSkip,trendSkip+7).reverse();
    const nets=exams.map(totNet);
    const n=nets.length, has=n>0, last=nets[n-1];
    const delta=n>1?r2(last-nets[n-2]):0;
    const few=nets.slice(-3);
    const avg=has?few.reduce((a,b)=>a+b,0)/few.length:null;
    const goal=Number(S.hedef?.[type])||0;
    const summary=value=>goal?(value>=goal?"Hedefe ulaştın":`Hedefe ${netText(goal-value)} net kaldı`):"";
    const switcher=`<div class="lp-tabs lp-chart-types">${choices.map(t=>`<button data-study="type" data-type="${esc(t)}" aria-pressed="${type===t}">${esc(t==="AYT Sayısal"?"AYT Say":t==="AYT Eşit Ağırlık"?"AYT EA":t)}</button>`).join("")}</div>`;
    const range=goal?[...nets,goal]:nets;
    const lo=has?Math.min(...range):0,hi=has?Math.max(...range):1;
    const height=v=>!has?14:hi===lo?43:76-(v-lo)*62/(hi-lo);
    const points=nets.map((v,i)=>({x:n===1?50:6+i*88/(n-1), y:height(v)}));
    const path=examCurve(points,nets);
    return `<div class="card ky-trend" data-last41="${esc(String(exams.at(-1)?.id||''))}">
      <div class="ky-trend-head"><b>Deneme gelişimi</b><small>${esc(type)}</small>
        ${n>1?`<span class="ky-delta">${delta>0?"+":""}${netText(delta)} net</span>`:""}</div>
      ${switcher}
      <div class="ky-metrics">
        <div>${trendSkip?"Dönem sonu":"Son net"}<strong>${has?netText(last):"—"}</strong></div>
        <div>Ort. net ${has?`<small>(son ${few.length})</small>`:""}<strong>${has?netText(avg):"—"}</strong></div>
        <div>${goal?'<i class="lp-goal-mark"></i>':""}Hedef<strong>${goal?netText(goal):"—"}</strong></div>
      </div>
      <div class="ky-chart${has?"":" ky-chart-empty"}" ${has?`data-curve="${records.length-trendSkip-n+1}"`:""}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
        <defs><linearGradient id="kyNetLight" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="currentColor" stop-opacity=".33"/>
          <stop offset=".65" stop-color="currentColor" stop-opacity=".09"/>
          <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
        </linearGradient></defs>
        <path class="ky-grid" d="M0 14H100M0 45H100M0 76H100"/>
        ${goal?`<path class="lp-goal-line" d="M0 ${height(goal)}H100"/>`:""}
        ${n>1?`<path d="${path} V100 H6 Z" fill="url(#kyNetLight)"/>
          <path d="${path}" class="ky-glow"/><path d="${path}" class="ky-line"/>`:n===1?`<path d="M50 ${points[0].y}V100" class="trend-stem"/>`:""}
      </svg>
      ${points.map(({x,y},i)=>{
        const title=`${shortDate(exams[i].date)} · ${netText(nets[i])} net`;
        return `<button class="ky-point" style="left:${x}%;top:${y}%" data-study="net" data-index="${i}" data-net="${nets[i]}" data-angle="${points[i].angle}" data-slope="${points[i].slope}" data-area="${points[i].area}" data-summary="${summary(nets[i])}" aria-label="${title}" aria-pressed="${i===n-1}"></button>
          <span style="left:${x}%">${fd(exams[i].date)}</span>`;
      }).join("")}
      ${has?"":`<button class="trend-add" data-study="addExam">+ İlk denemeni ekle</button>`}
      </div>
      ${end?`<div class="trend-browse"><button class="ghost sm" data-study="older" ${trendSkip===end?"disabled":""}>‹ Eski</button><small>${records.length-trendSkip-n+1}–${records.length-trendSkip} / ${records.length} deneme</small><button class="ghost sm" data-study="newer" ${trendSkip===0?"disabled":""}>Yeni ›</button></div>`:""}
      ${has?`<div class="ky-chart-caption"><span aria-live="polite">${shortDate(exams[n-1].date)} · ${netText(last)} net</span>
        <span>${summary(last)}</span></div>
      ${n>1?'<small class="hold31">İntegral ve türev için bir noktaya basılı tut.</small>':""}
      <button class="ky-loss-link" ${Object.keys(exams[n-1].sc||{}).length?"":"hidden"} data-study="loss" data-index="${n-1}">${ic("bars",16)}<span>Ders bazlı net kaybı</span>${ic("chev",15)}</button>`:`<div class="ky-chart-caption">Henüz ${esc(type)} sonucu yok. İlk netin burada görünecek.</div>`}
    </div>`;
  }

  function frame(user,av,size,previewLevel,champion=false){
    const level=previewLevel||(user===ME?lvOf(xpOf()).l:Number(av?.level));
    const avatar=av?.img?avHtml(user,av,size):`<span class="ky-initial">${esc(String(user).charAt(0).toLocaleUpperCase("tr-TR"))}</span>`;
    if(!Number.isSafeInteger(level)||level<1)return `<span class="ky-frame" style="--sz:${size}px">${avatar}<svg viewBox="0 0 100 100" aria-hidden="true">${Learn.decoration(0,user,champion)}</svg></span>`;
    // Her seviyede dış halka değişir. Daha yüksek seviyelerde taşlar da eklenir.
    const style=(level-1)%5;
    const dash=["none","21 4","2 3","9 1.5 2 1.5 9 2","none"][style];
    const facets=level<4?0:level<7?2:level<12?4:6;
    const diamonds=Array.from({length:facets},(_,i)=>`<path transform="rotate(${i*360/facets+90} 50 50)" d="M50 0 56 8 50 15 44 8Z" fill="currentColor" stroke="var(--card)" stroke-width="1.5"/>`).join("");
    const rim=style===4
      ? '<path d="M50 3 78 13 94 38 93 65 73 89 50 96 27 89 7 65 6 38 22 13Z" stroke-linejoin="round"/>'
      : `<circle cx="50" cy="50" r="43" pathLength="100" transform="rotate(-90 50 50)" stroke-dasharray="${dash}"/>`;
    return `<span class="ky-frame" style="--sz:${size}px" title="Seviye ${level}" aria-label="${esc(user)} · Seviye ${level}">
      ${avatar}
      <svg viewBox="0 0 100 100" aria-hidden="true">
        ${level>=3?'<circle cx="50" cy="50" r="38.5" fill="none" stroke="currentColor" opacity=".6" stroke-width="1.5"/>':""}
        <g fill="none" stroke="currentColor" stroke-width="${level<3?2.5:style===2?7:style===4?3.5:5}">${rim}</g>
        ${diamonds}${Learn.decoration(level,user,champion)}
      </svg>
      <span class="ky-level">${level}</span>
    </span>`;
  }

  function badgePreview(){
    const {l,cur,need}=lvOf(xpOf());
    const av=(BD.u||[]).find(x=>x.u===ME)?.av;
    return `<div class="ky-unlock">${frame(ME,av,48,l)}
      <div><b>Sıralama çerçeven</b><small>Seviye ${l+1} için ${need-cur} XP kaldı</small>
      <div class="bar"><i style="width:${Math.round(cur/need*100)}%"></i></div></div>
      ${frame(ME,av,48,l+1)}</div>`;
  }


  function streakInfo(){
    const map=dayMap(),cfg=S.cfg;
    const met=d=>!!map[d]&&(map[d].m>=(cfg.goalMin||120)||map[d].q>=(cfg.goalQ||50));
    const frozen=new Set((Array.isArray(cfg.freezeDays)?cfg.freezeDays:[])
      .filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&d<=T&&!met(d)));
    // Bir mola seriyi sürdürür, sayaca gün eklemez.
    const dates=[...new Set([...Object.keys(map).filter(met),...frozen])].filter(d=>d<=T).sort();
    let best=0,run=0,last=null;
    for(const d of dates){
      if(!last||plus(last,1)!==d)run=0;
      if(met(d))run++;
      best=Math.max(best,run);
      last=d;
    }
    const yesterday=plus(T,-1);
    const cur=last===T||last===yesterday?run:0;
    const recover=!met(yesterday)&&!frozen.has(yesterday)&&met(plus(T,-2));
    const date=recover?yesterday:T;
    const latest=[...frozen].sort().pop();
    const next=latest?plus(latest,7):null;
    const canFreeze=(!next||date>=next)&&(recover||(!met(T)&&met(yesterday)));
    const days=Array.from({length:7},(_,i)=>{
      const d=plus(T,i-6);
      return {d,ok:met(d),frozen:frozen.has(d)};
    });
    return {cur,best,today:met(T),days,canFreeze,recover,date,next,latest,frozen};
  }

  const snow=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">
    ${[0,60,120,180,240,300].map(r=>`<path transform="rotate(${r} 12 12)" d="M12 12V2M9 4l3 3 3-3"/>`).join("")}</svg>`;
  function freezeButton(st){
    const label=st.frozen.has(T)?"Serin korumada":st.canFreeze&&st.recover?"Dünkü seriyi kurtar":"Seriyi dondur";
    const note=st.next&&T<st.next?`Yeni hak · ${shortDate(st.next)}`:"1 hak";
    return `<button class="ky-freeze-link ${st.frozen.has(T)?"active":""}" aria-label="${label} · ${note}" title="${label} · ${note}" data-study="freeze">${snow}</button>`;
  }

  function showFreeze(){
    const st=streakInfo();
    const active=st.frozen.has(T);
    const locked=st.next&&st.next>T;
    const info=active?"Bugünü dondurdun. Yarın kaldığın yerden devam edebilirsin.":
      st.canFreeze&&st.recover?"Dünkü hedefi kaçırdın. Dünü dondurarak önceki serini geri alabilirsin.":
      st.canFreeze?"Bugün mola vermek istersen serini koruyabilirsin.":
      locked?`Son hakkını ${shortDate(st.latest)} günü kullandın. Yeni hakkın ${shortDate(st.next)} günü açılacak.`:
      st.today?"Bugünkü hedefin tamam. Serin güvende.":"İlk günlük hedefini tamamladıktan sonra serini dondurabilirsin.";
    const strip=st.days.map(({d,ok,frozen})=>`<div class="${ok?"ok":frozen?"frozen":""}" title="${shortDate(d)}">
      <small>${abbrev[dateOf(d).getDay()]}</small><span aria-label="${shortDate(d)} ${ok?"tamamlandı":frozen?"donduruldu":"hedef bekliyor"}">${ok?"✓":frozen?snow:dateOf(d).getDate()}</span></div>`).join("");
    openModal(`<div class="ky-freeze-sheet">
      <div class="ky-sheet-head"><h2>Seri dondurma</h2><button class="ghost sm" data-m="close">Kapat</button></div>
      <div class="ky-guard">${snow}<strong>${st.cur} gün</strong><span>${active?"Bugün korumada":locked?"0 hak":"1 hak"}</span></div>
      <div class="ky-streak-days">${strip}</div><p>${info}</p>
      <small>Her 7 günde bir gün dondurabilirsin. O gün seri sayacın artmaz. Günlük hedefini tamamlarsan hakkın geri gelir.</small>
      ${active?'<button class="ghost" data-study="thaw">Bugünkü dondurmayı geri al</button>':
        st.canFreeze?`<button data-study="protect" data-date="${st.date}">${st.recover?"Dünü":"Bugünü"} dondur · ${shortDate(st.date)}</button>`:""}
    </div>`);
  }

  function protect(date,undo=false){
    const st=streakInfo();
    if(undo)st.frozen.delete(T);
    else if(st.canFreeze&&date===st.date)st.frozen.add(date);
    else return showFreeze();
    S.cfg.freezeDays=[...st.frozen].sort();
    save();
    renderHome();
    showFreeze();
  }


  function subjectLoss(exams){
    const values=new Map();
    for(const exam of exams){
      for(const [name,score] of Object.entries(exam.sc||{})){
        const d=Number(score?.d), y=Number(score?.y);
        const max=Number(score?.max||EXAMS[exam.type]?.find(([key])=>key===name)?.[1]);
        if(![d,y,max].every(Number.isFinite)||max<=0||d<0||y<0||d+y>max)continue;
        const row=values.get(name)||{name,count:0,wrong:0,blank:0,maximum:0};
        row.count++;
        row.maximum+=max;
        row.wrong+=y;
        row.blank+=max-d-y;
        values.set(name,row);
      }
    }
    return [...values.values()].map(({name,count,maximum,wrong,blank})=>{
      const lost=(wrong*1.25+blank)/count;
      return {name,count,lost,wrong:wrong/count,blank:blank/count,max:maximum/count,score:maximum/count-lost};
    }).sort((a,b)=>b.lost-a.lost);
  }

  function lossBody(list,mean){
    const exams=mean?list:list.slice(-1);
    const rows=subjectLoss(exams);
    if(!rows.length)return '<p class="ky-note">Ders puanları için doğru, yanlış ve soru sayısı gerekli.</p>';
    const total=key=>rows.reduce((sum,r)=>sum+r[key]*r.count,0)/exams.length;
    const wrong=total("wrong")*1.25, blank=total("blank");
    const focus=rows[0];
    const biggest=Math.max(1,focus.lost);
    const last=list[list.length-1],prev=list[list.length-2];
    const before=!mean&&prev?subjectLoss([prev]):[];
    const context=mean?`${exams.length} denemenin ortalaması`:`${esc(last.name||last.type)} · ${shortDate(last.date)}`;
    const note=focus.lost===0?"Tüm sorular doğru.":`En büyük kayıp <b>${esc(focus.name)}</b> dersinde. ${
      focus.wrong*1.25>=focus.blank?"Bir yanlışı doğruya çevirirsen 1,25 net kazanırsın.":"Bir boşu doğru cevaplarsan 1 net kazanırsın."}`;
    return `<div class="ky-loss-sub">${context}</div>
      <div class="sum34"><div><small>${mean?"Ortalama net":"Netim"}</small><strong>${netText(exams.reduce((a,v)=>a+totNet(v),0)/exams.length)}</strong></div><div><small>${mean?"Ort. net kaybı":"Net kaybı"}</small><strong>${netText(total("lost"))}</strong></div></div>
      <div class="ky-legend"><span>Yanlışlardan <b>${netText(wrong)}</b></span><span>Boşlardan <b>${netText(blank)}</b></span></div>
      ${rows.map(r=>{
        const old=before.find(x=>x.name===r.name&&x.max===r.max);
        const diff=old?r2(r.score-old.score):null;
        const delta=old?`<span title="Önceki denemeye göre net değişimi">${diff>0?"+":""}${netText(diff)} net</span>`:"";
        return `<div class="ky-loss-row"><div><b>${esc(r.name)}</b><strong>${netText(r.score)} net <em>· ${netText(r.lost)} kayıp</em></strong></div>
          <div class="ky-loss-track"><i style="width:${r.wrong*125/biggest}%"></i><i style="width:${r.blank*100/biggest}%"></i></div>
          <div><span>${netText(r.wrong)} yanlış · ${netText(r.blank)} boş</span>${delta}</div></div>`;
      }).join("")}
      <div class="ky-loss-tip">${note}</div>
      <details><summary>Net kaybı nasıl hesaplanır?</summary>
        <p>Tam netten aldığın neti çıkarıyoruz. Bir yanlış, doğru cevaba göre 1,25 net kaybettirir. Bunun 0,25’i yanlış cezasıdır. Boş soru 1 net kaybettirir.</p>
        ${before.length?'<p>Sağdaki artı ve eksi değerler önceki denemeye göre net değişimini gösterir.</p>':""}
        ${mean?"<p>Her dersin ortalaması, o dersin bulunduğu denemelerden hesaplanır.</p>":""}</details>`;
  }

  function lossCard(list,mean=false){if(!list.length||!Object.keys(list[list.length-1].sc||{}).length)return "";list=list.filter(e=>Object.keys(e.sc||{}).length);
    if(!list.length)return "";
    return `<section class="ky-loss ky-analysis">
      <div class="ky-sheet-head"><b>Ders bazlı net kaybı</b>
      ${list.length>1?`<div class="ky-segment"><button aria-pressed="${!mean}" data-study="loss-last">Son deneme</button><button aria-pressed="${mean}" data-study="loss-avg">Ortalama</button></div>`:""}</div>
      ${lossBody(list,mean)}</section>`;
  }

  function showLoss(index){
    const exams=recent().reverse();
    if(!exams[index])return;
    openModal(`<div class="ky-loss"><div class="ky-sheet-head"><h2>Ders bazlı net kaybı</h2>
      <button class="ghost sm" data-m="close">Kapat</button></div>${lossBody(exams.slice(0,index+1),false)}</div>`);
  }

  function init(){
    // WIDE handles both layout changes in one pass.
    document.addEventListener("click",event=>{
      const el=event.target.closest("[data-study]");
      if(!el)return;
      const action=el.dataset.study;
      switch(action){
        case "prev":selectDay(plus(chosen||today27(),-7),action);break;
        case "next":selectDay(plus(chosen||today27(),7),action);break;
        case "today":selectDay(today27(),action);break;
        case "day":selectDay(el.dataset.date,action);break;
        case "addExam":addFromTrend();break;
        case "older":case "newer":case "type":
          if(action==="type")selectTrend(el.dataset.type);
          else trendSkip+=action==="older"?7:-7;
          el.closest(".ky-trend").outerHTML=trend();break;
        case "net":{
          const card=el.closest(".ky-trend");
          for(const dot of card.querySelectorAll(".ky-point"))dot.setAttribute("aria-pressed",String(dot===el));
          card.querySelector(".ky-chart-caption span").textContent=el.getAttribute("aria-label");
          card.querySelector(".ky-chart-caption span:last-child").textContent=el.dataset.summary;
          card.querySelector(".ky-loss-link").dataset.index=el.dataset.index;card.querySelector(".ky-loss-link").hidden=!Object.keys(recent().reverse()[+el.dataset.index]?.sc||{}).length;
          break;
        }
        case "freeze":showFreeze();break;
        case "thaw":protect(T,true);break;
        case "protect":protect(el.dataset.date);break;
        case "loss":showLoss(Number(el.dataset.index));break;
        case "loss-last":
        case "loss-avg":el.closest(".ky-analysis").outerHTML=lossCard(pick(),action==="loss-avg");break;
        case "review":review();break;
        case "add-review":addReview();break;
      }
    });
  }

  return {init,streakInfo,freezeButton,subjectLoss,lossCard,reviewButton,weekCard,weekOf,selectDay,dayName,trend,selectTrend,frame,badgePreview};

})();
