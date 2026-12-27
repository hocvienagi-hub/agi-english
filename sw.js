/* AGI English: lưu ứng dụng để mở được khi mất mạng */
const V = 'agi-english-v1', CORE = V + '-core', MEDIA = 'agi-english-media-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'css/fonts.css', 'css/app.css', 'js/art.js', 'js/core.js', 'js/gen.js', 'js/views.js', 'js/player.js', 'js/docs.js', 'js/app.js', 'data/index.js', 'img/p/ui.js', 'data/extra.js', ...Array.from({ length: 12 }, (_, i) => `data/g${i + 1}.js`), 'vendor/fflate.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CORE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('agi-english-') && k !== CORE && k !== MEDIA) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/(img\/p\/g|audio\/|fonts\/)/.test(u.pathname)) { // hình, tiếng, phông chữ: dùng bản đã lưu trước
    e.respondWith(caches.open(MEDIA).then(async c => (await c.match(r.url)) || fetch(r).then(x => { if (x.status === 200) c.put(r.url, x.clone()); return x; })));
    return;
  }
  // mã và dữ liệu: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
  const key = r.mode === 'navigate' ? 'index.html' : r.url;
  e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(CORE).then(c => c.put(key, y)); } return x; }).catch(async () => (await caches.match(key, { ignoreSearch: true })) || Response.error()));
});
