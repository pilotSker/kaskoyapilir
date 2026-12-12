// KASKO sunucu modülü 2: şu an çalışanlar (kimin sayacı açık) ve sürpriz. Gizli bilgi içermez.
function extraAction_(req) {
  if (req.action === 'pres') return presSet_(req);
  if (req.action === 'live') return presLive_(req);
  if (req.action === 'jest_get') return jestGet_(req);
  if (req.action === 'jest_set') return jestSet_(req);
  if (req.action === 'jest_seen') return jestSeen_(req);
  if (req.action === 'jest_log') return jestLog_(req);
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

// Sürpriz (jest): yönetici hazırlar, alıcı hesap görür. Fotoğraflar gizli _Jest sayfasında parçalı saklanır.
function jestSheet_() { return sheetOf_('_Jest', ['kullanici', 'sira', 'parca']); }

function jestGet_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const target = (isAdminUser_(u) && req.user) ? normUser_(req.user) : u;
  const rows = rows_(jestSheet_(), 3).filter(r => String(r[0]) === target).sort((a, b) => Number(a[1]) - Number(b[1]));
  if (!rows.length) return { ok: true, jest: null };
  let j = null;
  try { j = JSON.parse(rows.map(r => String(r[2])).join('')); } catch (e) {}
  if (j && req.ts && String(j.ts) === String(req.ts)) return { ok: true, same: true };
  return { ok: true, jest: j };
}

function jestSet_(req) {
  const g = adminGate_(req);
  if (g) return g;
  const to = normUser_(req.to);
  if (!to) return { ok: false, error: 'Alıcı yok' };
  const sh = jestSheet_();
  delRows_(sh, 0, to, 3);
  if (req.jest) {
    const raw = JSON.stringify(req.jest);
    if (raw.length > 900000) return { ok: false, error: 'Fotoğraflar çok büyük' };
    for (let i = 0, k = 0; i < raw.length; i += 40000, k++) sh.appendRow([t_(to), t_(k), t_(raw.substr(i, 40000))]);
  }
  return { ok: true };
}

// Alıcı sürprizi açtığında hangi adıma geldiğini kaydeder (son 30 kayıt)
function jestSeen_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const p = PropertiesService.getScriptProperties(), k = 'jestseen_' + u;
  let l = [];
  try { l = JSON.parse(p.getProperty(k) || '[]'); } catch (e) {}
  l.push({ t: Date.now(), s: Math.max(0, Math.min(5, Number(req.step) || 0)), p: Math.max(0, Number(req.photo) || 0) });
  p.setProperty(k, JSON.stringify(l.slice(-30)));
  return { ok: true };
}

function jestLog_(req) {
  const g = adminGate_(req);
  if (g) return g;
  let l = [];
  try { l = JSON.parse(PropertiesService.getScriptProperties().getProperty('jestseen_' + normUser_(req.to)) || '[]'); } catch (e) {}
  return { ok: true, log: l };
}
