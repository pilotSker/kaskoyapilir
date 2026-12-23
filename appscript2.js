// KASKO sunucu modülü 2: şu an çalışanlar (kimin sayacı açık). Gizli bilgi içermez.
function extraAction_(req) {
  if(req.action==='photo34')return photo34_(req);
  if(req.action==='timer34')return timer34_(req);
  if (req.action === 'pres') return presSet_(req);
  if (req.action === 'live') return presLive_(req);
  if (req.action === 'jest_get') return jestGet_(req);
  if (req.action === 'jest_set') return jestSet_(req);
  if (req.action === 'jest_seen') return jestSeen_(req);
  if (req.action === 'jest_log') return jestLog_(req);
  if (req.action === 'jest_del') return jestDel_(req);
  return { ok: false, error: 'Bilinmeyen işlem' };
}

function presSet_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const c = CacheService.getScriptCache(), k = 'pr_' + String(u).toLowerCase();
  let idx = [];
  try { idx = JSON.parse(c.get('pr_index') || '[]'); } catch (e) {}
  if (req.on) {
    c.put(k, JSON.stringify({ u: u, s: Number(req.since) || Date.now() }), 21600);
    if (idx.indexOf(k) < 0) idx.push(k);
  } else c.remove(k);
  c.put('pr_index', JSON.stringify(idx.slice(-200)), 21600);
  return { ok: true };
}

function presLive_(req) {
  if (!auth_(req.token)) return { ok: false, auth: false, error: 'Oturum yok' };
  const c = CacheService.getScriptCache();
  let idx = [];
  try { idx = JSON.parse(c.get('pr_index') || '[]'); } catch (e) {}
  const all = idx.length ? c.getAll(idx) : {}, live = [], keep = [];
  idx.forEach(k => { if (all[k]) { keep.push(k); try { live.push(JSON.parse(all[k])); } catch (e) {} } });
  c.put('pr_index', JSON.stringify(keep), 21600);
  return { ok: true, live: live };
}

// Sürpriz (jest): herkes hazırlayabilir. Anahtar "alıcı>gönderen". Fotoğraflar gizli _Jest sayfasında parçalı saklanır.
function jestSheet_() { return sheetOf_('_Jest', ['kullanici', 'sira', 'parca']); }

function jestAllFor_(to) {
  const rows = rows_(jestSheet_(), 3), keys = {};
  rows.forEach(r => { const k = String(r[0]); if (k === to || k.indexOf(to + '>') === 0) (keys[k] = keys[k] || []).push(r); });
  const out = [];
  Object.keys(keys).forEach(k => {
    const rs = keys[k].sort((a, b) => Number(a[1]) - Number(b[1]));
    try { const j = JSON.parse(rs.map(r => String(r[2])).join('')); j.from = j.from || (k.indexOf('>') > 0 ? k.split('>')[1] : ''); out.push(j); } catch (e) {}
  });
  return out.sort((a, b) => Number(b.ts) - Number(a.ts));
}

function jestGet_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const target = (isAdminUser_(u) && req.user) ? normUser_(req.user) : u;
  const all = jestAllFor_(target);
  if (!all.length) return { ok: true, jest: null };
  const j = all[0];
  if (req.ts && String(j.ts) === String(req.ts)) return { ok: true, same: true };
  return { ok: true, jest: j };
}

function jestSet_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const to = normUser_(req.to);
  if (!to) return { ok: false, error: 'Alıcı yok' };
  const users = rows_(sheetOf_('_Kullanicilar', ['kullanici', 'salt', 'hash', 'olusturma']), 4).map(r => String(r[0]));
  if (users.indexOf(to) < 0) return { ok: false, error: 'Bu kullanıcı adı bulunamadı' };
  const from = (isAdminUser_(u) && req.from) ? normUser_(req.from) : u, key = to + '>' + from, sh = jestSheet_();
  if (isAdminUser_(u) && from === u) delRows_(sh, 0, to, 3);
  if (!req.jest) { delRows_(sh, 0, key, 3); return { ok: true }; }
  const c = CacheService.getScriptCache(), day = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyyMMdd'), ck = 'js_' + u + '_' + day, n = Number(c.get(ck) || 0);
  if (!isAdminUser_(u) && n >= 5) return { ok: false, error: 'Bugün en fazla 5 sürpriz kaydedebilirsin.' };
  const j = req.jest;
  if (!j || typeof j !== 'object') return { ok: false, error: 'Geçersiz sürpriz' };
  j.from = from;
  j.photos = Array.isArray(j.photos) ? j.photos.slice(0, 10) : [];
  const raw = JSON.stringify(j);
  if (raw.length > 600000) return { ok: false, error: 'Fotoğraflar çok büyük' };
  delRows_(sh, 0, key, 3);
  for (let i = 0, k = 0; i < raw.length; i += 40000, k++) sh.appendRow([t_(key), t_(k), t_(raw.substr(i, 40000))]);
  c.put(ck, String(n + 1), 86400);
  return { ok: true };
}

// Alıcı sürprizi açtığında hangi adıma geldiğini kaydeder (son 30 kayıt)
function jestSeen_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const all = jestAllFor_(u), from = all.length ? (all[0].from || '') : '';
  const p = PropertiesService.getScriptProperties(), k = 'jestseen_' + u + '_' + from;
  let l = [];
  try { l = JSON.parse(p.getProperty(k) || '[]'); } catch (e) {}
  l.push({ t: Date.now(), s: Math.max(0, Math.min(5, Number(req.step) || 0)), p: Math.max(0, Number(req.photo) || 0) });
  p.setProperty(k, JSON.stringify(l.slice(-30)));
  return { ok: true };
}

// Gönderen kendi sürprizinin kaydını görür (yönetici istediğini görebilir)
function jestLog_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const to = normUser_(req.to), from = (isAdminUser_(u) && req.from) ? normUser_(req.from) : u, p = PropertiesService.getScriptProperties();
  let l = [];
  try { l = JSON.parse(p.getProperty('jestseen_' + to + '_' + from) || '[]'); } catch (e) {}
  if (!l.length && isAdminUser_(u)) { try { l = JSON.parse(p.getProperty('jestseen_' + to) || '[]'); } catch (e) {} }
  return { ok: true, log: l };
}

// Alıcı kendisine bırakılan sürprizleri kaldırabilir
function jestDel_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const sh = jestSheet_(), keys = {};
  rows_(sh, 3).forEach(r => { const k = String(r[0]); if (k === u || k.indexOf(u + '>') === 0) keys[k] = 1; });
  Object.keys(keys).forEach(k => delRows_(sh, 0, k, 3));
  return { ok: true };
}


function photo34_(r){
 const u=auth_(r.token);
 if(!u)return {ok:false,auth:false};
 const id=String(r.id||'');
 if(!/^[dh]\d{10,18}$/.test(id))return {ok:false};
 const sh=sheetOf_('_SoruResim',['sahip','soru','sira','jpeg']);
 const all=rows_(sh,2),ix=[];
 let count=0;
 all.forEach((a,i)=>{if(String(a[0])===u){count++;if(String(a[1])===id)ix.push(i+2)}});
 if(r.mode==='get'){
  if(!ix.length)return {ok:false,missing:true};
  const data=ix.map(i=>String(sh.getRange(i,4).getValue()).slice(1)).join('');
  return {ok:true,data}
 }
 if(r.mode==='put'){
  const s=r.data;
  if(typeof s!=='string'||s.length>360000||!/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/=]+$/.test(s))return {ok:false};
  const parts=s.match(/.{1,39000}/g);
  if(count-ix.length+parts.length>1350)return {ok:false,error:'Fotoğraf alanı dolu.'};
  const fresh=parts.map((v,i)=>[t_(u),t_(id),i,':'+v]);
  const end=sh.getLastRow()+fresh.length;
  if(end>sh.getMaxRows())sh.insertRowsAfter(sh.getMaxRows(),end-sh.getMaxRows());
  sh.getRange(sh.getLastRow()+1,1,fresh.length,4).setValues(fresh);
 }else if(r.mode!=='del')return {ok:false};
 for(const n of ix.reverse())sh.deleteRow(n);
 return {ok:true}
}
function timer34_(r){
 if(!PUSH_SECRET||r.secret!==PUSH_SECRET)return {ok:false};
 const p=PropertiesService.getScriptProperties(),now=Date.now();
 if(r.mode==='note'){
  const u=auth_(r.token);if(!u||!/^[dh]\d{1,18}$/.test(r.note))return {ok:false};
  const key='note35_'+sha_(u+'_'+r.note),due=r.due;
  if(due===0){p.deleteProperty(key);return {ok:true}}
  if(!Number.isSafeInteger(due)||due<=now||due>now+366*86400000)return {ok:false};
  if(!rows_(pushSheet_(),1).some(v=>String(v[0])===u))return {ok:false,disabled:true};
  const id=Utilities.getUuid(),n=1;
  p.setProperty(key,JSON.stringify({id,u,n,due}));
  return {ok:true,job:{key,id,n,due}}
 }
 if(r.mode==='set'){
  const u=auth_(r.token);if(!u)return {ok:false,auth:false};
  if(!/^\d{13}$/.test(String(r.start))||!Number.isSafeInteger(r.revision)||Math.abs(r.revision-now)>86400000)return {ok:false};
  const key='clock34_'+sha_(u),old=JSON.parse(p.getProperty(key)||'null');
  if(old&&old.rev>r.revision)return {ok:true,skip:true};
  if(!r.running){
   p.setProperty(key,JSON.stringify({rev:r.revision,paused:true}));return {ok:true,skip:true}
  }
  if(!Number.isFinite(r.elapsed)||r.elapsed<0||r.elapsed>604800)return {ok:false};
  const n=Math.floor(r.elapsed/7200)+1,due=now+Math.ceil((7200*n-r.elapsed)*1000);
  if(old&&old.start===r.start&&old.n===n&&Math.abs(old.due-due)<20000)return {ok:true,job:{key,id:old.id,n,due:old.due}};
  const subs=rows_(pushSheet_(),1).some(v=>String(v[0])===u);
  if(!subs)return {ok:false,disabled:true};
  const id=Utilities.getUuid();
  p.setProperty(key,JSON.stringify({id,u,start:r.start,n,due,rev:r.revision}));
  return {ok:true,job:{key,id,n,due}}
 }
 if(!/^(?:clock34_|note35_)[\w+\/=-]{16,128}$/.test(r.key||'')||!r.id)return {ok:false};
 const cur=JSON.parse(p.getProperty(r.key)||'null');
 if(!cur||cur.id!==r.id||cur.n!==r.n||cur.due!==r.due)return {ok:true,skip:true};
 if(now<cur.due-1500)return {ok:true,early:true};
 if(r.mode==='check'){
  const subs=[];
  for(const a of rows_(pushSheet_(),3))if(String(a[0])===cur.u)try{subs.push(JSON.parse(String(a[2])))}catch(_){}
  return {ok:true,subs}
 }
 if(r.mode==='done'){
  if(r.stop){p.deleteProperty(r.key);return {ok:true}}
  cur.n++;cur.due+=7200000;
  p.setProperty(r.key,JSON.stringify(cur));return {ok:true}
 }
 return {ok:false}
}

