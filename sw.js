// 離線快取：第一次載入後，之後沒有網路也能玩。改版時把 VERSION 數字加 1 即可強制更新
const VERSION = 'town-v183';
const PRECACHE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "photos/q01.webp", "photos/q02.webp", "photos/q03.webp", "photos/q04.webp", "photos/q05.webp", "photos/q06.webp", "photos/q07.webp", "photos/q08.webp", "photos/q09.webp", "photos/q10.webp", "photos/q11.webp", "photos/q12.webp", "photos/q13.webp", "photos/q14.webp", "photos/q15.webp", "photos/q16.webp", "photos/q17.webp", "photos/q18.webp", "photos/q19.webp", "photos/q20.webp", "photos/q21.webp", "photos/q22.webp", "photos/q23.webp", "photos/q24.webp", "photos/q25.webp", "photos/q26.webp", "photos/q27.webp", "photos/q28.webp", "photos/q29.webp", "photos/q30.webp"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.headers.has('range') || /\.(mp4|mov)$/i.test(new URL(e.request.url).pathname)) return;   // 影片交給瀏覽器直接串流（快取回應不支援 Range，iPhone 會播不出來）
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    // 同時快取 Tailwind、Google 字型等外部資源（第一次連線時存起來）
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
