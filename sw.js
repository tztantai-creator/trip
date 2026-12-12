// เก็บตัวแอป + ทริปที่ล็อกไว้ในมือถือ: ไม่มีเน็ตก็เปิดดูแผนได้
const CACHE = 'trip-v2';
const SHELL = ['./', 'index.html', 'manifest.json', 'i18n.js', 'apps.js', 'phrases.js', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'data.enc.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(SHELL.map(u => fetch(u).then(r => r.ok && c.put(u, r)).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// โหลดใหม่ก่อน ไม่ได้ค่อยใช้ของที่เก็บไว้ (เฉพาะไฟล์ของแอปเอง)
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
