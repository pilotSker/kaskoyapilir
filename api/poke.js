// Dürtme / test / yönetici duyurusu: tek Apps Script çağrısı + paralel gönderim
const webpush = require('web-push');
const APPS_URL = process.env.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbwSn0Fg6c5crShQLu48u78oREJLMtycYhrQy62_-Rpzbe1ZBZWWUCxlkuXrXynnXzQ-/exec';

async function apps(payload) {
  const r = await fetch(APPS_URL, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'content-type,x-token');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });
  const token = String(req.headers['x-token'] || '');
  const body = req.body || {};
  const to = String(body.to || '').toLowerCase();
  const msg = String(body.msg || '').slice(0, 120);
  if (!token || !to) return res.status(400).json({ ok: false, error: 'Eksik bilgi' });
  if (!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
    return res.status(500).json({ ok: false, error: 'Sunucu ayarları eksik (VAPID değişkenleri)' });
  }
  try {
    const c = await apps({ action: 'poke_go', token, to });
    if (!c.ok) return res.status(200).json({ ok: false, error: c.error === 'Bilinmeyen işlem' ? 'Apps Script kodunu güncelleyip yeniden dağıtman gerekiyor.' : (c.error || 'Hata') });
    webpush.setVapidDetails('mailto:admin@kasko.app', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
    const title = to === '*' || to === 'self' ? 'KASKO YKS' : c.from + ' seni dürttü';
    const text = to === 'self' ? (body.kind === 'timer' && msg ? msg : 'Test bildirimi: bildirimler çalışıyor.') : (msg || 'Kalk, çalış!');
    let sent = 0;
    await Promise.all(c.subs.map((s) => webpush.sendNotification(s, JSON.stringify({ title, body: text, url: './' })).then(() => { sent++; }).catch(() => {})));
    if (!sent) return res.status(200).json({ ok: false, error: 'Bildirim cihaza ulaşmadı (abonelik geçersiz olabilir, Ayarlar’dan kapatıp tekrar aç).' });
    return res.status(200).json({ ok: true, gonderilen: sent });
  } catch (e) {
    return res.status(200).json({ ok: false, error: 'Sunucu hatası: ' + String((e && e.message) || e).slice(0, 100) });
  }
};
