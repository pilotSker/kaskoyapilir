/* KASKO ek modülü 10 (ek10.js): sürprizi herkes hazırlar, alıcı gizleyebilir, gönderen adı görünür. */
try{(function(){
if(window.__EK10)return;window.__EK10=1;
var st=document.createElement("style");st.textContent=".nojest .jestcard,.nojest .jhide{display:none!important}.jhide{text-align:right;margin:-6px 4px 12px}.jhide button{background:transparent;border:0;color:var(--mut);font-size:.8rem;padding:2px 6px;text-decoration:underline}";document.head.appendChild(st);
/* yönetici olmayanlar da hazırlayabilsin */
var _mm=mMore;mMore=function(){_mm();if(isAdm())return;var at=[].slice.call(document.querySelectorAll("#mdl .mi")).filter(function(b){return(b.textContent||"").indexOf("Ayarlar")>=0})[0],b=document.createElement("button");b.className="mi";b.setAttribute("data-act","jPrep");b.innerHTML=ic("note",22)+"<span>Sürpriz hazırla</span>"+ic("chev",18);if(at)at.parentNode.insertBefore(b,at)};
/* yönetici olmayanlar için boş başlangıç */
new MutationObserver(function(){var t=$("jTo");if(t&&!t.getAttribute("data-ini")){t.setAttribute("data-ini","1");if(!isAdm()&&!lsGet("yks-jest-draft")){["jTo","jFull","jA","jB"].forEach(function(i){var e=$(i);if(e)e.value=""})}}
 var l=$("jLt");if(l&&!l.getAttribute("data-ini")){l.setAttribute("data-ini","1");if(!isAdm()&&lsGet("yks-jest-letter-user")==null){l.value="Merhaba,\n\nSana küçük bir sürprizim var. Hazırsan başlayalım.\n\n— "+ME;lsSet("yks-jest-letter",l.value);lsSet("yks-jest-letter-user","1")}}}).observe(document.body,{childList:true,subtree:true});
/* alıcı kartı: gönderen adı + gizle */
function decCard(){var c=document.querySelector(".jestcard");if(!c||c.getAttribute("data-x"))return;c.setAttribute("data-x","1");var j=null;try{j=JSON.parse(lsGet("yks-jest"))}catch(e){}
 if(j&&j.from){var s=c.querySelector("small");if(s)s.textContent=j.from+" bıraktı · Dokun"}
 c.insertAdjacentHTML("afterend",'<div class="jhide wide"><button data-act="jestHide">Bu sürprizi gizle</button></div>')}
var _rh10=renderHome;renderHome=function(){_rh10();try{[].forEach.call(document.querySelectorAll(".jhide"),function(n){n.remove()});decCard()}catch(e){}};
document.addEventListener("click",function(e){if(!e.target.closest('[data-act="jestHide"]'))return;if(!confirm("Bu sürpriz gizlensin mi? Sunucudan da silinir."))return;
 api("jest_del",{}).then(function(){lsSet("yks-jest","null");lsSet("yks-jest-ts","");document.documentElement.classList.add("nojest");toast("Gizlendi")}).catch(function(){toast("Gizlenemedi")})});
try{renderHome()}catch(e){}
})()}catch(err){console.warn("ek10.js",err)}
