// KASKO sunucu modülü 2: şu an çalışanlar (kimin sayacı açık). Gizli bilgi içermez.
function extraAction_(req) {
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
