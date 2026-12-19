/* KASKO ek modülü 8 (ek8.js): sürpriz izleme. Alıcı neler yaptı, yönetici görür. */
try{(function(){
if(window.__EK8)return;window.__EK8=1;
var real=false,was=false,lastKey="",STEPS=["İlk cümleyi gördü","İkinci cümleyi gördü","Maskeli ismi gördü","İsimleri gördü","Fotoğraflara baktı"];
document.addEventListener("click",function(e){if(e.target.closest('[data-act="jestOpen"]'))real=true},true);
function prog(ov){var n=ov.querySelectorAll(".jdots i.on").length-1,p=0;[].forEach.call(ov.querySelectorAll(".jg img"),function(x,i){if(x.classList.contains("on"))p=i});return{step:Math.max(0,n),photo:p}}
function fmtT(t){return new Date(t).toLocaleString("tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}
async function loadLog(){var o=$("jLogOut"),to=(($("jTo")||{}).value||"").trim().toLowerCase();if(!o||!to)return;o.textContent="Yükleniyor…";
 var r=await api("jest_log",{pw:"hesap",to:to}).catch(function(){return null});if(!r||!r.ok){o.textContent=(r&&r.error==="Bilinmeyen işlem")?"Sunucu modülü güncelleniyor, birkaç dakika sonra tekrar dene.":"Alınamadı.";return}
 var l=(r.log||[]).slice(-8).reverse();o.innerHTML=l.length?l.map(function(x){return'<div class="task"><div class="t"><div>'+esc(fmtT(x.t))+'</div><small>'+esc(STEPS[x.s]||"")+(x.s===4?" ("+(x.p+1)+". fotoğraf)":"")+'</small></div></div>'}).join(""):'<div class="empty">Henüz açılmadı.</div>'}
new MutationObserver(function(){var ov=$("jestOv");
 if(ov){was=true;if(real){var g=prog(ov),k=g.step+":"+g.photo;if(k!==lastKey){lastKey=k;try{api("jest_seen",{step:g.step,photo:g.photo}).catch(function(){})}catch(e){}}}}
 else if(was){was=false;real=false;lastKey=""}
 var m=$("jMsg");if(m&&!$("jLogOut")){m.insertAdjacentHTML("beforebegin",'<div class="row"><button class="ghost sm" data-act="jLog">Alıcı ne yaptı? (göster)</button></div><div id="jLogOut"></div>')}
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
document.addEventListener("click",function(e){if(e.target.closest('[data-act="jLog"]'))loadLog()});
})()}catch(err){console.warn("ek8.js",err)}
