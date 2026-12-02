// KASKO sunucu modülü 2: şu an çalışanlar (kimin sayacı açık). Gizli bilgi içermez.
function extraAction_(req) {
  if (req.action === 'pres') return presSet_(req);
  if (req.action === 'live') return presLive_(req);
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
