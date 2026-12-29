// KASKO ana kod (appscript.js). Gizli bilgi içermez. Apps Script yükleyicisi bunu Vercel adresinden çeker.
/**
 * YKS Planlayıcı: hesaplı bulut kaydı (Google E-Tablo)
 *
 * KURULUM
 * 1) E-Tablo > Uzantılar > Apps Script: buradaki her şeyi sil, bu kodu yapıştır, Kaydet.
 * 2) INVITE_CODE satırına bir davet kodu yaz (boş bırakırsan URL'yi bilen herkes hesap açabilir).
 * 3) Dağıt > Dağıtımları yönet > kalem simgesi > Sürüm: "Yeni sürüm" > Dağıt.
 *    (Web uygulaması: "Şu kullanıcı olarak çalıştır: Ben", "Erişim: Herkes". URL aynı kalır.)
 * 4) Google yeniden izin isterse izin ver.
 *
 * Kullanıcılar, oturumlar ve ham veriler gizli "_" sekmelerinde tutulur.
 * Şifreler düz yazı olarak değil, tuzlanmış özet (hash) olarak saklanır.
 * E-Tablonun sahibi (sen) tüm kullanıcıların verilerini görebilir.
 */


// Yönetici paneli şifresi (sadece sunucuda durur, sayfa kodunda yoktur). İstediğin zaman değiştir.

// Herkesin ortak kullandığı yapay zekâ için kişi başı günlük istek sınırı

// Bu hesaplar yönetici şifresi sormadan tam yetkilidir (ve sınırsız duyuru yapar)

// Akşam bildirimini tetikleyen ayarlar (PUSH_KEY, Vercel'deki CRON_SECRET ile aynı olmalı)

// Bildirim gönderici (Vercel) ile paylaşılan gizli anahtar. Vercel'deki PUSH_SECRET ile aynı olmalı.

const GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

/* ---------- Menü: eski yöntemle elle yedek aktarma ---------- */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('📚 YKS Yedek')
    .addItem('Yedeği içe aktar', 'showImport')
    .addItem('Yedeği dışa aktar', 'showExport')
    .addToUi();
}

function showImport() {
  const html = HtmlService.createHtmlOutput(
    '<div style="font-family:sans-serif">' +
    '<p>Sitedeki <b>Yedek</b> sekmesinden indirdiğin .json dosyasını seç ya da içeriğini yapıştır.</p>' +
    '<input type="file" id="f" accept=".json,application/json"><br><br>' +
    '<textarea id="t" style="width:100%;height:200px"></textarea><br><br>' +
    '<button onclick="go()">Aktar</button> <span id="m"></span>' +
    '<script>' +
    'document.getElementById("f").onchange=function(){var r=new FileReader();' +
    'r.onload=function(){document.getElementById("t").value=r.result};r.readAsText(this.files[0])};' +
    'function go(){var m=document.getElementById("m");m.textContent="Aktarılıyor...";' +
    'google.script.run.withSuccessHandler(function(s){m.textContent=s})' +
    '.withFailureHandler(function(e){m.textContent="Hata: "+e.message})' +
    '.importJson(document.getElementById("t").value)}' +
    '</script></div>'
  ).setWidth(520).setHeight(430);
  SpreadsheetApp.getUi().showModalDialog(html, 'YKS yedeğini içe aktar');
}

function importJson(text) {
  const data = JSON.parse(text);
  if (!data || !Array.isArray(data.tasks)) throw new Error('Geçersiz yedek dosyası');
  writeAll_(data, false, '');
  return 'Tamam ✅ ' + data.tasks.length + ' ödev, ' + (data.denemeler || []).length + ' deneme aktarıldı.';
}

function showExport() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('_HamYedek');
  if (!sh || sh.getLastRow() === 0) {
    SpreadsheetApp.getUi().alert('Henüz elle içe aktarılmış bir yedek yok.');
    return;
  }
  const raw = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => r[0]).join('');
  const tpl = HtmlService.createTemplate(
    '<div style="font-family:sans-serif">' +
    '<textarea id="t" style="width:100%;height:300px"><?= raw ?></textarea>' +
    '<p>Kopyala, bir <b>yedek.json</b> dosyasına kaydet.</p>' +
    '<button onclick="var t=document.getElementById(\'t\');t.select();document.execCommand(\'copy\')">Kopyala</button></div>'
  );
  tpl.raw = raw;
  SpreadsheetApp.getUi().showModalDialog(tpl.evaluate().setWidth(560).setHeight(470), 'Yedek (JSON)');
}

/* ---------- Web uygulaması: hesap + veri ---------- */
// Test için: web uygulaması URL'sini tarayıcıda açınca {"ok":true,...} görmelisin.
function mainGet_(e) {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, msg: 'KASKO API çalışıyor', sonBildirim: PropertiesService.getScriptProperties().getProperty('lastPush') || 'henüz yok', sonSabah: PropertiesService.getScriptProperties().getProperty('lastMorning') || 'henüz yok' })).setMimeType(ContentService.MimeType.JSON);
}

function mainPost_(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'Geçersiz istek' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    switch (req.action) {
      case 'register': return out_(register_(req));
      case 'login': return out_(login_(req));
      case 'logout': return out_(logout_(req));
      case 'load': return out_(load_(req));
      case 'save': return out_(save_(req));
      case 'board': return out_(board_(req));
      case 'admin': return out_(admin_(req));
      case 'whoami': return out_(whoami_(req));
      case 'setavatar': return out_(setAvatar_(req));
      case 'ann_list': return out_(annList_(req));
      case 'ver': return out_(ver_(req));
      case 'poke_go': return out_(pokeGo_(req));
      case 'push_claim': return out_(pushClaim_(req));
      case 'push_claim_morning': return out_(pushClaimMorning_(req));
      case 'admin_cfg_set': return out_(adminCfgSet_(req));
      case 'push_sub': return out_(pushSub_(req));
      case 'push_unsub': return out_(pushUnsub_(req));
      case 'push_targets': return out_(pushTargets_(req));
      case 'push_clean': return out_(pushClean_(req));
      case 'ann_post': return out_(annPost_(req));
      case 'ann_del': return out_(annDel_(req));
      case 'admin_avatar': return out_(adminAvatar_(req));
      case 'admin_status': case 'admin_setpw': case 'admin_kick': case 'admin_wipe': case 'admin_del': case 'admin_create': return out_(adminAct_(req));
      default: if (typeof extraAction_ === 'function') return out_(extraAction_(req)); return out_({ ok: false, error: 'Bilinmeyen işlem' });
    }
  } catch (err) {
    return out_({ ok: false, error: 'Sunucu hatası' });
  } finally {
    lock.releaseLock();
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function normUser_(x) { return String(x || '').trim().toLowerCase(); }
function t_(s) { return "'" + String(s); } // Sheets sayıya çevirmesin diye metin olarak yaz

function toHex_(b) { return b.map(x => ('0' + (x & 0xff).toString(16)).slice(-2)).join(''); }
function sha_(s) { return toHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s)); }
function hash_(salt, pw) {
  let b = Utilities.newBlob(salt + ':' + pw).getBytes();
  for (let i = 0; i < 1000; i++) b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, b);
  return toHex_(b);
}

function sheetOf_(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(header);
    sh.hideSheet();
  }
  return sh;
}
function rows_(sh, n) {
  const last = sh.getLastRow();
  return last > 1 ? sh.getRange(2, 1, last - 1, n).getValues() : [];
}

function register_(req) {
  const u = normUser_(req.username), p = String(req.password || '');
  if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return { ok: false, error: 'Kullanıcı adı 3-20 karakter olmalı (harf, rakam, _ . -)' };
  if (p.length < 6) return { ok: false, error: 'Şifre en az 6 karakter olmalı' };
  if (INVITE_CODE && String(req.invite || '').trim().toLowerCase() !== INVITE_CODE.toLowerCase()) return { ok: false, error: 'Davet kodu yanlış' };
  const sh = sheetOf_('_Kullanicilar', ['kullanici', 'salt', 'hash', 'olusturma']);
  if (rows_(sh, 4).some(r => String(r[0]) === u)) return { ok: false, error: 'Bu kullanıcı adı alınmış' };
  const salt = Utilities.getUuid();
  sh.appendRow([t_(u), t_(salt), t_(hash_(salt, p)), t_(new Date().toISOString())]);
  return withData_(newSession_(u, req.remember));
}

function login_(req) {
  const u = normUser_(req.username), p = String(req.password || '');
  const cache = CacheService.getScriptCache();
  const fk = 'f_' + u;
  if (Number(cache.get(fk) || 0) >= 5) return { ok: false, error: 'Çok fazla yanlış deneme. 15 dakika bekle.' };
  const sh = sheetOf_('_Kullanicilar', ['kullanici', 'salt', 'hash', 'olusturma']);
  const row = rows_(sh, 4).filter(r => String(r[0]) === u)[0];
  if (!row || hash_(String(row[1]), p) !== String(row[2])) {
    cache.put(fk, String(Number(cache.get(fk) || 0) + 1), 900);
    return { ok: false, error: 'Kullanıcı adı ya da şifre yanlış' };
  }
  cache.remove(fk);
  return withData_(newSession_(u, req.remember));
}

function withData_(s) {
  const l = load_({ token: s.token });
  s.status42 = l.status42;
  s.data = l.data;
  s.t = l.t;
  return s;
}

function newSession_(u, remember) {
  const token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  const sh = sheetOf_('_Oturumlar', ['tokenHash', 'kullanici', 'bitis']);
  const now = Date.now();
  const v = rows_(sh, 3);
  for (let i = v.length - 1; i >= 0; i--) if (Number(v[i][2]) < now) sh.deleteRow(i + 2);
  const days = remember ? 90 : 1;
  const th = sha_(token);
  sh.appendRow([t_(th), t_(u), t_(now + days * 864e5)]);
  CacheService.getScriptCache().put('s_' + th, u, 300);
  return { ok: true, token: token, username: u };
}

function auth_(token) {
  if (!token) return null;
  const h = sha_(String(token));
  const cache = CacheService.getScriptCache();
  const c = cache.get('s_' + h);
  if (c) return c;
  const sh = sheetOf_('_Oturumlar', ['tokenHash', 'kullanici', 'bitis']);
  const now = Date.now();
  const row = rows_(sh, 3).filter(x => String(x[0]) === h && Number(x[2]) > now)[0];
  if (!row) return null;
  cache.put('s_' + h, String(row[1]), 300);
  return String(row[1]);
}

function logout_(req) {
  if (!req.token) return { ok: true };
  CacheService.getScriptCache().remove('s_' + sha_(String(req.token)));
  const sh = sheetOf_('_Oturumlar', ['tokenHash', 'kullanici', 'bitis']);
  const h = sha_(String(req.token));
  const v = rows_(sh, 3);
  for (let i = v.length - 1; i >= 0; i--) if (String(v[i][0]) === h) sh.deleteRow(i + 2);
  return { ok: true };
}

function dataSheet_() { return sheetOf_('_Veri', ['kullanici', 'guncelleme', 'sira', 'parca']); }

function load_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const r = rows_(dataSheet_(), 4).filter(x => String(x[0]) === u).sort((a, b) => Number(a[2]) - Number(b[2]));
  const status42 = personalStatus42_(u);
  if (!r.length) return { ok: true, status42: status42, data: null, t: 0, username: u };
  return { ok: true, status42: status42, data: r.map(x => String(x[3])).join(''), t: Number(r[0][1]), username: u };
}

function save_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const raw = String(req.data || '');
  if (!raw || raw.length > 2000000) return { ok: false, error: 'Veri boş ya da çok büyük' };
  let d;
  try { d = JSON.parse(raw); } catch (e) { return { ok: false, error: 'Geçersiz veri' }; }
  if (!d || !Array.isArray(d.tasks)) return { ok: false, error: 'Geçersiz veri' };

  const sh = dataSheet_();
  const base = Number(req.base) || 0;
  if (base) {
    const cur = rows_(sh, 4).filter(r => String(r[0]) === u).sort((a, b) => Number(a[2]) - Number(b[2]));
    if (cur.length && Number(cur[0][1]) !== base) return { ok: false, conflict: true, data: cur.map(r => String(r[3])).join(''), t: Number(cur[0][1]) };
  }
  const v = rows_(sh, 1);
  for (let i = v.length - 1; i >= 0; i--) if (String(v[i][0]) === u) sh.deleteRow(i + 2);
  const t = Date.now();
  for (let i = 0, k = 0; i < raw.length; i += 40000, k++) {
    sh.appendRow([t_(u), t_(t), t_(k), t_(raw.substr(i, 40000))]);
  }
  putStat_(u, d);
  CacheService.getScriptCache().put('v_' + u, String(t), 21600);
  CacheService.getScriptCache().put('bv', String(Date.now()), 21600);

  // Okunabilir sekmeler: yavaş olduğu için en fazla 10 dakikada bir (ya da "Şimdi eşitle" ile)
  const cache = CacheService.getScriptCache();
  const ck = 'x_' + u;
  if (req.export) {
    writeAll_(d, true, ' - ' + u);
    cache.put(ck, '1', 600);
  }
  return { ok: true, t: t };
}

function userData_() {
  const by = {};
  rows_(dataSheet_(), 4).forEach(r => { const u = String(r[0]); (by[u] = by[u] || []).push(r); });
  return u => {
    if (!by[u]) return null;
    try { return JSON.parse(by[u].sort((a, b) => Number(a[2]) - Number(b[2])).map(r => String(r[3])).join('')); } catch (e) { return null; }
  };
}

function statOf_(d) {
  const days = {};
  (d.logs || []).forEach(l => { const x = days[l.date] || (days[l.date] = { m: 0, q: 0 }); x.m += l.sec / 60; });
  (d.sorular || []).forEach(s => { const x = days[s.date] || (days[s.date] = { m: 0, q: 0 }); x.q += s.n; });
  // Aynı toplam XP ve seviye hesabı index.html içindeki xpOf / lvOf ile kullanılır.
  const minutes = (d.logs || []).reduce((n, l) => n + l.sec / 60, 0);
  const questions = (d.sorular || []).reduce((n, s) => n + Number(s.n), 0);
  const xp = Math.floor(minutes + questions * .5 + (d.tasks || []).filter(t => t.done).length * 10);
  const ach=(d.cfg&&d.cfg.ach)||{};
  const selected=d.cfg&&Array.isArray(d.cfg.showcase)?d.cfg.showcase:[];
  const showcase=selected.filter(k=>typeof k==='string'&&/^[a-z0-9]{1,12}$/.test(k)&&Object.prototype.hasOwnProperty.call(ach,k)&&ach[k]).slice(0,4);
  return { showcase: showcase, level: Math.floor(Math.sqrt(xp / 50)) + 1, days: days, c31: (d.sayac && d.sayac.a) || 0 };
}

function putStat_(u, d) {
  const sh = sheetOf_('_Istatistik', ['kullanici', 'json']);
  delRows_(sh, 0, u, 2);
  sh.appendRow([t_(u), t_(JSON.stringify(statOf_(d)))]);
}

function board_(req) {
  if (!auth_(req.token)) return { ok: false, auth: false, error: 'Oturum yok' };
  const from = String(req.from || '0000-00-00'), to = String(req.to || '9999-99-99');
  const cache = CacheService.getScriptCache();
  const ck = 'board_sv_' + (cache.get('bv') || '0') + '_' + from + '_' + to;
  const c = cache.get(ck);
  if (c) return JSON.parse(c);
  const names = rows_(sheetOf_('_Kullanicilar', ['kullanici', 'salt', 'hash', 'olusturma']), 4).map(r => String(r[0]));
  const st = {};
  rows_(sheetOf_('_Istatistik', ['kullanici', 'json']), 2).forEach(r => { try { st[String(r[0])] = JSON.parse(String(r[1])); } catch (e) {} });
  let get = null;
  const pm = profMap_();
  const users = names.map(u => {
    let s = st[u];
    if (!s || !s.level) {
      if (!get) get = userData_();
      const d = get(u);
      if (d) { s = statOf_(d); putStat_(u, d); }
      else if (!s) s = { days: {}, c31: 0, level: 1 };
    }
    let min = 0, q = 0;
    Object.keys(s.days).forEach(day => { if (day >= from && day <= to) { min += s.days[day].m; q += s.days[day].q; } });
    return { u: u, min: Math.round(min), q: q, c31: s.c31 || 0, av: Object.assign({}, pm[u], {level: s.level || 1, showcase: s.showcase || []}) };
  });

  const out = { ok: true, users: users };
  try { cache.put(ck, JSON.stringify(out), 60); } catch (e) {}
  return out;
}

function profMap_() {
  const m = {};
  rows_(sheetOf_('_Profil', ['kullanici', 'json']), 2).forEach(r => { try { m[String(r[0])] = JSON.parse(String(r[1])); } catch (e) {} });
  return m;
}

function setProf_(u, obj) {
  const sh = sheetOf_('_Profil', ['kullanici', 'json']);
  delRows_(sh, 0, u, 2);
  sh.appendRow([t_(u), t_(JSON.stringify(obj))]);
  CacheService.getScriptCache().put('bv', String(Date.now()), 21600);
}

function setAvatar_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const cur = profMap_()[u] || {};
  if (req.shuffle) { cur.seed = Math.floor(Math.random() * 1e6); delete cur.img; }
  else if ('img' in req) {
    if (req.img === null) delete cur.img;
    else {
      const s = String(req.img);
      if (!/^data:image\/(jpeg|png);base64,/.test(s) || s.length > 30000) return { ok: false, error: 'Fotoğraf geçersiz ya da çok büyük' };
      cur.img = s;
    }
  }
  setProf_(u, cur);
  return { ok: true };
}

function adminAvatar_(req) {
  const g = adminGate_(req);
  if (g) return g;
  const u = normUser_(req.user), cur = profMap_()[u] || {};
  if (req.mode === 'shuffle') { cur.seed = Math.floor(Math.random() * 1e6); delete cur.img; }
  else if (req.mode === 'clear') delete cur.img;
  else return { ok: false, error: 'Bilinmeyen işlem' };
  setProf_(u, cur);
  return { ok: true };
}

function annSheet_() { return sheetOf_('_Duyuru', ['id', 'kullanici', 'metin', 'olusturma', 'bitis']); }

function annList_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const now = Date.now();
  const items = rows_(annSheet_(), 5).filter(r => Number(r[4]) > now)
    .map(r => ({ id: String(r[0]), u: String(r[1]), t: String(r[2]), exp: Number(r[4]) }))
    .sort((a, b) => b.exp - a.exp).slice(0, 5);
  return { ok: true, username: u, status42: personalStatus42_(u), items: items, ach: JSON.parse(PropertiesService.getScriptProperties().getProperty('ach') || '{}'), morning: getMorning_() };
}

function annPost_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const text = String(req.text || '').trim().slice(0, 140);
  if (!text) return { ok: false, error: 'Duyuru boş olamaz' };
  const h = Math.max(1, Math.min(24, Math.round(Number(req.hours) || 1)));
  const sh = annSheet_(), now = Date.now(), tz = 'Europe/Istanbul';
  const day = d => Utilities.formatDate(new Date(d), tz, 'yyyy-MM-dd');
  const rows = rows_(sh, 5);
  if (!isAdminUser_(u) && rows.some(r => String(r[1]) === u && day(Number(r[3])) === day(now))) {
    return { ok: false, error: 'Bugün zaten bir duyuru yaptın (günde 1 hak).' };
  }
  if (rows.some(r => String(r[1]) === u && String(r[2]) === text && now - Number(r[3]) < 60000)) return { ok: false, error: 'Bu duyuru az önce gönderildi.' };
  for (let i = rows.length - 1; i >= 0; i--) if (Number(rows[i][4]) < now - 86400000) sh.deleteRow(i + 2);
  sh.appendRow([t_(Utilities.getUuid().slice(0, 8)), t_(u), t_(text), t_(now), t_(now + h * 3600000)]);
  return { ok: true };
}

function annDel_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const sh = annSheet_(), id = String(req.id || '');
  const v = rows_(sh, 5);
  for (let i = v.length - 1; i >= 0; i--) {
    if (String(v[i][0]) === id && (String(v[i][1]) === u || isAdminUser_(u))) sh.deleteRow(i + 2);
  }
  return { ok: true };
}

function ver_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const c = CacheService.getScriptCache().get('v_' + u);
  if (c) return { ok: true, t: Number(c) };
  const r = rows_(dataSheet_(), 4).filter(x => String(x[0]) === u)[0];
  return { ok: true, t: r ? Number(r[1]) : 0 };
}

function pushSheet_() { return sheetOf_('_Push', ['kullanici', 'endpoint', 'sub']); }

function pushSub_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const s = req.sub;
  if (!s || !s.endpoint || !s.keys) return { ok: false, error: 'Geçersiz abonelik' };
  const sh = pushSheet_();
  delRows_(sh, 1, String(s.endpoint), 3);
  const v = rows_(sh, 3);
  if (v.filter(r => String(r[0]) === u).length >= 5) {
    for (let i = 0; i < v.length; i++) if (String(v[i][0]) === u) { sh.deleteRow(i + 2); break; }
  }
  sh.appendRow([t_(u), t_(s.endpoint), t_(JSON.stringify(s))]);
  return { ok: true };
}

function pushUnsub_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  delRows_(pushSheet_(), 1, String(req.endpoint || ''), 3);
  return { ok: true };
}

function dayStr_(s, n) { const d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }

function pushTargets_(req) {
  if (!PUSH_SECRET || req.secret !== PUSH_SECRET) return { ok: false, error: 'yetkisiz' };
  const tz = 'Europe/Istanbul', now = new Date();
  const today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  const dow = Number(Utilities.formatDate(now, tz, 'u')) % 7;
  const get = userData_(), by = {};
  rows_(pushSheet_(), 3).forEach(r => { try { (by[String(r[0])] = by[String(r[0])] || []).push(JSON.parse(String(r[2]))); } catch (e) {} });
  const targets = [];
  Object.keys(by).forEach(u => {
    if (req.only && u !== req.only) return;
    const d = get(u) || {}, cfg = d.cfg || {}, ws = cfg.ws != null ? cfg.ws : 1;
    const w0 = dayStr_(today, -((dow - ws + 7) % 7));
    const rd = d.rdone || {};
    const open = (d.tasks || []).filter(t => !t.done && t.due >= w0 && t.due <= today).length +
      (d.rutin || []).filter(r => (r.days || []).indexOf(dow) >= 0 && (!r.from || today >= r.from) && !rd[r.id + '|' + today]).length;
    let min = 0;
    (d.logs || []).forEach(l => { if (l.date === today) min += l.sec / 60; });
    const q = (d.sorular || []).filter(s => s.date === today).reduce((a, s) => a + s.n, 0);
    const none = min === 0 && q === 0;
    const hata = (d.hata || []).filter(e => !e.done && e.next <= today).length;
    if (req.kind === 'morning') { if (!cfg.morningOff) targets.push({ u: u, subs: by[u], hata: hata, pick: 0 }); return; }
    if (req.all || open > 0 || none) targets.push({ u: u, subs: by[u], open: open, none: none, hata: hata, pick: bagPick_(u, Number(req.n) || 1, !!req.peek) });
  });
  return { ok: true, targets: targets };
}

function shuffle_(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

// Her kullanıcı için karışık torba: tüm mesajlar bir kez çıkmadan hiçbiri tekrarlanmaz
function bagPick_(u, n, peek) {
  const p = PropertiesService.getScriptProperties(), k = 'bag_' + u;
  let b = null;
  try { b = JSON.parse(p.getProperty(k)); } catch (e) {}
  if (!b || !Array.isArray(b.l) || b.n !== n) {
    const l = (b && Array.isArray(b.l)) ? b.l.filter(i => i < n) : [];
    const start = b ? (b.n < n ? b.n : n) : 0;
    for (let i = start; i < n; i++) l.push(i);
    b = { n: n, l: shuffle_(l) };
  }
  if (!b.l.length) { const l = []; for (let i = 0; i < n; i++) l.push(i); b.l = shuffle_(l); }
  const idx = b.l[b.l.length - 1];
  if (!peek) { b.l.pop(); p.setProperty(k, JSON.stringify(b)); }
  return idx;
}

// Zamanlayıcı: kurulum() bir kez çalıştırılınca her 10 dakikada bir buraya gelir, 23:30'dan sonra günde bir kez bildirim tetikler
function mainTick_() {
  const tz = 'Europe/Istanbul', now = new Date();
  const h = Number(Utilities.formatDate(now, tz, 'H')), m = Number(Utilities.formatDate(now, tz, 'm'));
  const today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  const p = PropertiesService.getScriptProperties();
  // Sabah bildirimi
  const mc = getMorning_(), nowMin = h * 60 + m, tgt = mc.hour * 60 + mc.min;
  if (mc.on && nowMin >= tgt && nowMin < tgt + 360 && p.getProperty('lastMorningDay') !== today) {
    try {
      const r = UrlFetchApp.fetch(PUSH_BASE + '/api/push?morning=1&key=' + PUSH_KEY, { muteHttpExceptions: true });
      p.setProperty('lastMorning', today + ' ' + h + ':' + m + ' -> ' + r.getResponseCode() + ' ' + String(r.getContentText()).slice(0, 200));
    } catch (e) { p.setProperty('lastMorning', 'hata: ' + e); }
  }
  // Akşam bildirimi
  if (p.getProperty('lastPushDay') === today) return;
  if (h < PUSH_HOUR || (h === PUSH_HOUR && m < PUSH_MIN)) return;
  try {
    const r = UrlFetchApp.fetch(PUSH_BASE + '/api/push?key=' + PUSH_KEY, { muteHttpExceptions: true });
    p.setProperty('lastPush', today + ' ' + h + ':' + m + ' -> ' + r.getResponseCode() + ' ' + String(r.getContentText()).slice(0, 200));
  } catch (e) { p.setProperty('lastPush', 'hata: ' + e); }
}


function pokeGo_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  let to = normUser_(req.to);
  const admin = isAdminUser_(u), self = (to === 'self' || to === u);
  const rows = rows_(pushSheet_(), 3), subs = [];
  if (to === '*') {
    if (!admin) return { ok: false, error: 'Bunun için yetkin yok.' };
    rows.forEach(r => { try { subs.push(JSON.parse(String(r[2]))); } catch (e) {} });
    return subs.length ? { ok: true, from: u, subs: subs } : { ok: false, error: 'Bildirimi açmış kimse yok.' };
  }
  if (self) to = u;
  rows.forEach(r => { if (String(r[0]) === to) { try { subs.push(JSON.parse(String(r[2]))); } catch (e) {} } });
  if (!subs.length) return { ok: false, error: self ? 'Sende bildirim açık değil. Ayarlar → Telefon bildirimi → Aç.' : to + ' bildirimleri açmamış.' };
  if (!self && !admin) {
    const c = CacheService.getScriptCache(), day = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyyMMdd');
    const kd = 'pk_' + u + '_' + day, n = Number(c.get(kd) || 0), kt = 'pt_' + u + '_' + to;
    if (n >= 5) return { ok: false, error: 'Bugün en fazla 5 kez dürtebilirsin.' };
    if (c.get(kt)) return { ok: false, error: 'Bu kişiyi az önce dürttün, biraz bekle.' };
    c.put(kd, String(n + 1), 21600);
    c.put(kt, '1', 1800);
  }
  return { ok: true, from: u, subs: subs };
}

function pushClaim_(req) {
  if (!PUSH_SECRET || req.secret !== PUSH_SECRET) return { ok: false, error: 'yetkisiz' };
  const today = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyy-MM-dd'), p = PropertiesService.getScriptProperties();
  if (p.getProperty('lastPushDay') === today) return { ok: true, go: false };
  p.setProperty('lastPushDay', today);
  return { ok: true, go: true };
}

function getMorning_() {
  let m = {};
  try { m = JSON.parse(PropertiesService.getScriptProperties().getProperty('morning') || '{}'); } catch (e) {}
  return { on: m.on !== false, hour: m.hour != null ? m.hour : 10, min: m.min != null ? m.min : 0, text: m.text || '' };
}

function pushClaimMorning_(req) {
  if (!PUSH_SECRET || req.secret !== PUSH_SECRET) return { ok: false, error: 'yetkisiz' };
  const m = getMorning_(), tz = 'Europe/Istanbul', now = new Date();
  const today = Utilities.formatDate(now, tz, 'yyyy-MM-dd'), p = PropertiesService.getScriptProperties();
  const nowMin = Number(Utilities.formatDate(now, tz, 'H')) * 60 + Number(Utilities.formatDate(now, tz, 'm'));
  if (!m.on || nowMin < m.hour * 60 + m.min || p.getProperty('lastMorningDay') === today) return { ok: true, go: false };
  p.setProperty('lastMorningDay', today);
  return { ok: true, go: true, text: m.text };
}

function adminCfgSet_(req) {
  const g = adminGate_(req);
  if (g) return g;
  const p = PropertiesService.getScriptProperties();
  if (req.ach && typeof req.ach === 'object') {
    const out = {};
    Object.keys(req.ach).slice(0, 40).forEach(k => {
      const o = req.ach[k] || {};
      out[String(k).slice(0, 20)] = { n: String(o.n || '').slice(0, 40), d: String(o.d || '').slice(0, 80) };
    });
    p.setProperty('ach', JSON.stringify(out));
  }
  if (req.morning && typeof req.morning === 'object') {
    const m = req.morning, clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || 0));
    p.setProperty('morning', JSON.stringify({ on: m.on !== false, hour: clamp(m.hour, 0, 23), min: clamp(m.min, 0, 59), text: String(m.text || '').slice(0, 120) }));
  }
  return { ok: true };
}

function pokeCheck_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const to = normUser_(req.to);
  if (!to || to === u) return { ok: false, error: 'Geçersiz kişi' };
  const c = CacheService.getScriptCache(), day = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyyMMdd');
  if (Number(c.get('pk_' + u + '_' + day) || 0) >= 5) return { ok: false, error: 'Bugün en fazla 5 kez dürtebilirsin.' };
  if (c.get('pt_' + u + '_' + to)) return { ok: false, error: 'Bu kişiyi az önce dürttün, biraz bekle.' };
  return { ok: true, from: u };
}

function pokeDone_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  const to = normUser_(req.to), c = CacheService.getScriptCache(), day = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyyMMdd');
  const kd = 'pk_' + u + '_' + day;
  c.put(kd, String(Number(c.get(kd) || 0) + 1), 21600);
  c.put('pt_' + u + '_' + to, '1', 1800);
  return { ok: true };
}

function pushClean_(req) {
  if (!PUSH_SECRET || req.secret !== PUSH_SECRET) return { ok: false, error: 'yetkisiz' };
  const sh = pushSheet_();
  (req.endpoints || []).forEach(e => delRows_(sh, 1, String(e), 3));
  return { ok: true };
}

function whoami_(req) {
  const u = auth_(req.token);
  if (!u) return { ok: false, auth: false, error: 'Oturum yok' };
  if (req.count) {
    const cache = CacheService.getScriptCache();
    const k = 'ai_' + u + '_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd');
    const n = Number(cache.get(k) || 0);
    if (n >= AI_DAILY_LIMIT) return { ok: false, limit: true, error: 'Günlük limit doldu' };
    cache.put(k, String(n + 1), 21600);
  }
  return { ok: true, username: u };
}

function isAdminUser_(u) { return ADMIN_USERS.indexOf(String(u).toLowerCase()) >= 0; }

function adminGate_(req) {
  const au = auth_(req.token);
  if (!au) return { ok: false, auth: false, error: 'Oturum yok' };
  if (isAdminUser_(au)) return null;
  const cache = CacheService.getScriptCache();
  const fk = 'fa_admin';
  if (Number(cache.get(fk) || 0) >= 5) return { ok: false, error: 'Çok fazla yanlış deneme. 15 dakika bekle.' };
  if (!ADMIN_PASSWORD || String(req.pw || '') !== ADMIN_PASSWORD) {
    cache.put(fk, String(Number(cache.get(fk) || 0) + 1), 900);
    return { ok: false, error: 'Yönetici şifresi yanlış' };
  }
  cache.remove(fk);
  return null;
}

function delRows_(sh, col, val, n) {
  const v = rows_(sh, n);
  for (let i = v.length - 1; i >= 0; i--) if (String(v[i][col]) === val) sh.deleteRow(i + 2);
}

function wipeUser_(u) {
  delRows_(dataSheet_(), 0, u, 4);
  delRows_(sheetOf_('_Istatistik', ['kullanici', 'json']), 0, u, 2);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ['Ödevler', 'Çalışma', 'Denemeler', 'Deneme özeti', 'Yanlış defteri', 'Biten konular', 'Program', 'Günlük hedefler'].forEach(n => {
    const sh = ss.getSheetByName(n + ' - ' + u);
    if (sh) ss.deleteSheet(sh);
  });
}

function personalStatus42_(user,props) {
  const key='status42_'+user;
  return (props ? props[key] : PropertiesService.getScriptProperties().getProperty(key)) || '';
}

function adminAct_(req) {
  const g = adminGate_(req);
  if (g) return g;
  const u = normUser_(req.user);
  const us = sheetOf_('_Kullanicilar', ['kullanici', 'salt', 'hash', 'olusturma']);
  const idx = rows_(us, 4).findIndex(r => String(r[0]) === u);
  const sessions = () => delRows_(sheetOf_('_Oturumlar', ['tokenHash', 'kullanici', 'bitis']), 1, u, 3);
  if (req.action === 'admin_create') {
    const p = String(req.newpw || '');
    if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return { ok: false, error: 'Kullanıcı adı 3-20 karakter olmalı (harf, rakam, _ . -)' };
    if (p.length < 6) return { ok: false, error: 'Şifre en az 6 karakter olmalı' };
    if (idx >= 0) return { ok: false, error: 'Bu kullanıcı adı alınmış' };
    const salt = Utilities.getUuid();
    us.appendRow([t_(u), t_(salt), t_(hash_(salt, p)), t_(new Date().toISOString())]);
    return { ok: true };
  }
  if (idx < 0) return { ok: false, error: 'Kullanıcı bulunamadı' };
  if (req.action === 'admin_status') {
    if (typeof req.value !== 'string' || req.value.length > 80) return { ok: false, error: 'En fazla 80 karakter yazabilirsin.' };
    const value=req.value.replace(/[\u0000-\u001f\u007f]+/g,' ').trim();
    const p=PropertiesService.getScriptProperties(), key='status42_'+u;
    if(value) p.setProperty(key,value); else p.deleteProperty(key);
    return {ok:true, status42:value};
  }
  if (req.action === 'admin_setpw') {
    const p = String(req.newpw || '');
    if (p.length < 6) return { ok: false, error: 'Şifre en az 6 karakter olmalı' };
    const salt = Utilities.getUuid();
    us.getRange(idx + 2, 2, 1, 2).setValues([[t_(salt), t_(hash_(salt, p))]]);
    sessions();
    return { ok: true };
  }
  if (req.action === 'admin_kick') { sessions(); return { ok: true }; }
  if (req.action === 'admin_wipe') { wipeUser_(u); return { ok: true }; }
  if (req.action === 'admin_del') { sessions(); wipeUser_(u); PropertiesService.getScriptProperties().deleteProperty('status42_'+u); us.deleteRow(idx + 2); return { ok: true }; }
  return { ok: false, error: 'Bilinmeyen işlem' };
}

function admin_(req) {
  const g = adminGate_(req);
  if (g) return g;
  const from = String(req.from || '0000-00-00'), to = String(req.to || '9999-99-99');
  const inR = d => String(d) >= from && String(d) <= to;
  const get = userData_();
  const pm = profMap_();
  const urows = rows_(sheetOf_('_Kullanicilar', ['kullanici', 'salt', 'hash', 'olusturma']), 4);
  const users = urows.map(r => {
    const u = String(r[0]), created = String(r[3] || '').slice(0, 10);
    const d = get(u);
    if (!d) return { u: u, empty: true, olusturma: created };
    const dersMin = {}, dersQ = {}, logDay = {};
    let min = 0, q = 0, qk = 0, qd = 0, qb = 0, son = '';
    const bump = dt => { if (dt && String(dt) > son) son = String(dt); };
    (d.logs || []).forEach(l => {
      bump(l.date);
      if (inR(l.date)) { const m = l.sec / 60; min += m; dersMin[l.subj] = (dersMin[l.subj] || 0) + m; const k = l.date + '|' + l.subj; logDay[k] = (logDay[k] || 0) + m; }
    });
    const sorular = [];
    (d.sorular || []).forEach(s => {
      bump(s.date);
      if (inR(s.date)) {
        q += s.n; qb += (s.b || 0); dersQ[s.ders] = (dersQ[s.ders] || 0) + s.n;
        const dg = (s.d === null || s.d === undefined) ? null : s.d;
        if (dg !== null) { qk += s.n; qd += dg; }
        sorular.push({ date: s.date, ders: s.ders, n: s.n, d: dg, b: s.b || 0 });
      }
    });
    Object.keys(dersMin).forEach(k => { dersMin[k] = Math.round(dersMin[k]); });
    sorular.sort((a, b) => (a.date < b.date ? 1 : -1));
    const sureler = Object.keys(logDay).map(k => { const p = k.split('|'); return { date: p[0], subj: p[1], dk: Math.round(logDay[k]) }; }).sort((a, b) => (a.date < b.date ? 1 : -1));
    const res = d.res || {};
    const tasks = (d.tasks || []).filter(t => inR(t.due)).map(t => ({ t: t.title, s: t.subj || '', due: t.due, n: t.n || 0, done: !!t.done, res: res['t' + t.id] || null }));
    (d.denemeler || []).forEach(x => bump(x.date));
    const deneme = (d.denemeler || []).filter(x => inR(x.date)).map(x => {
      let n = 0;
      Object.keys(x.sc || {}).forEach(k => { n += x.sc[k].d - x.sc[k].y / 4; });
      return { name: x.name, type: x.type, date: x.date, net: x.totalNet!=null?Number(x.totalNet):Math.round(n * 100) / 100, sc: x.sc || {}, konular: x.konular || [] };
    });
    const rut = (d.rutin || []).map(r => ({ t: r.title, n: r.n, days: r.days }));
    return { u: u, olusturma: created, son: son, avSeed: (pm[u] || {}).seed || 0, avImg: !!(pm[u] && pm[u].img), min: Math.round(min), dersMin: dersMin, q: q, qd: qd, qy: qk - qd, qb: qb, dersQ: dersQ,
      tasks: tasks.slice(0, 300), sorular: sorular.slice(0, 300), sureler: sureler.slice(0, 300), deneme: deneme, rut: rut,
      c31: (d.sayac && d.sayac.a) || 0, c2: (d.sayac && d.sayac.b) || 0 };
  });
  const props42=PropertiesService.getScriptProperties().getProperties();
  users.forEach(row=>{ row.status42=personalStatus42_(row.u,props42); });
  return { ok: true, users: users };
}

/* ---------- Okunabilir sekmeler ---------- */
function writeAll_(d, daily, sfx) {
  sfx = sfx || '';
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tz = Session.getScriptTimeZone();
  const now = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');

  put_('Ödevler' + sfx, ['Teslim', 'Ders', 'Ödev', 'Bitti'],
    (d.tasks || []).map(t => [t.due, t.subj || '', t.title, t.done ? '✓' : '']));

  put_('Çalışma' + sfx, ['Tarih', 'Ders', 'Dakika'],
    (d.logs || []).map(l => [l.date, l.subj, Math.round(l.sec / 6) / 10]));

  const detay = [], ozet = [];
  (d.denemeler || []).forEach(x => {
    let toplam = 0;
    Object.keys(x.sc || {}).forEach(k => {
      const s = x.sc[k];
      const net = s.d - s.y / 4;
      toplam += net;
      detay.push([x.date, x.type, x.name, k, s.d, s.y, net, s.max]);
    });
    ozet.push([x.date, x.type, x.name, x.totalNet!=null?Number(x.totalNet):toplam]);
  });
  put_('Denemeler' + sfx, ['Tarih', 'Tür', 'Deneme', 'Ders', 'Doğru', 'Yanlış', 'Net', 'Soru sayısı'], detay);
  put_('Deneme özeti' + sfx, ['Tarih', 'Tür', 'Deneme', 'Toplam net'], ozet);

  put_('Yanlış defteri' + sfx, ['Tarih', 'Ders', 'Konu', 'Not', 'Bitti', 'Sonraki tekrar', 'Tekrar sayısı'],
    (d.yanlis || []).map(y => [y.date, y.ders, y.konu, y.not, y.done ? '✓' : '', y.next || '', y.rev || 0]));

  put_('Biten konular' + sfx, ['Ders', 'Konu'], Object.keys(d.konu || {}).map(k => k.split('|')));

  const prog = [];
  Object.keys(d.program || {}).forEach(g => {
    (d.program[g] || []).forEach(x => prog.push([GUN[Number(g)], x.time || '', x.subj, x.note, x.date || '']));
  });
  put_('Program' + sfx, ['Gün', 'Saat', 'Ders', 'Not', 'Tarih (tek seferlik)'], prog);

  const hedef = [];
  Object.keys(d.gunluk || {}).forEach(date => {
    (d.gunluk[date] || []).forEach(g => hedef.push([date, g.t, g.done ? '✓' : '']));
  });
  put_('Günlük hedefler' + sfx, ['Tarih', 'Hedef', 'Yapıldı'], hedef);

  if (!sfx) {
    const raw = JSON.stringify(d);
    const parcalar = [];
    for (let i = 0; i < raw.length; i += 40000) parcalar.push([raw.substr(i, 40000)]);
    const hs = ss.getSheetByName('_HamYedek') || ss.insertSheet('_HamYedek');
    hs.clearContents();
    hs.getRange(1, 1, parcalar.length, 1).setValues(parcalar);
  }

  const gec = ss.getSheetByName('Yedek geçmişi') || ss.insertSheet('Yedek geçmişi');
  if (gec.getLastRow() === 0) {
    gec.appendRow(['Tarih', 'Ödev', 'Deneme', 'Yanlış', 'Çalışma kaydı']);
    gec.setFrozenRows(1);
  }
  gec.getRange(1, 6).setValue('Kullanıcı');
  const satir = [now, (d.tasks || []).length, (d.denemeler || []).length, (d.yanlis || []).length, (d.logs || []).length, sfx.replace(' - ', '')];
  const bugun = now.slice(0, 10);
  const props = PropertiesService.getScriptProperties();
  const pk = 'sonGecmis' + sfx;
  if (daily && props.getProperty(pk) === bugun && gec.getLastRow() > 1) {
    gec.getRange(gec.getLastRow(), 1, 1, satir.length).setValues([satir]);
  } else {
    gec.appendRow(satir);
    props.setProperty(pk, bugun);
  }
}

function put_(name, header, rows) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clearContents();
  sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
  if (rows.length) sh.getRange(2, 1, rows.length, header.length).setValues(rows);
  sh.setFrozenRows(1);
}

// Ek sunucu modülü (appscript2.js) her istekte önbellekle yüklenir
(function () {
  const c = CacheService.getScriptCache();
  let src = c.get('mod2');
  if (!src) {
    try {
      const r = UrlFetchApp.fetch(PUSH_BASE + '/appscript2.js?t=' + Date.now(), { muteHttpExceptions: true });
      if (r.getResponseCode() === 200) { src = r.getContentText(); c.put('mod2', src, 300); }
    } catch (e) {}
  }
  if (src) { try { (0, eval)(src); } catch (e) {} }
})();
