// Service worker: membuat web bisa dipasang sebagai aplikasi dan tetap terbuka saat sinyal lemah.
// Halaman & skrip: ambil dari jaringan dulu (selalu versi terbaru), cadangan dari cache.
// Gambar & ikon: dari cache dulu. Google Sheet / Apps Script tidak disimpan di cache.
const CACHE = 'cat-skd-v1';
const INTI = ['./', 'index.html', 'config.js', 'soal-bawaan.js', 'soal-tambahan-twk.js', 'soal-tambahan-tiu.js',
  'soal-tambahan-tkp.js', 'soal-figural.js', 'logo.svg', 'manifest.webmanifest', 'ikon/icon-192.png', 'ikon/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const fonta = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !fonta) return; // Sheet, Apps Script, dll. langsung ke jaringan
  const gambar = fonta || /\.(png|svg|jpe?g|webp|gif|woff2?)$/i.test(url.pathname);
  if (gambar) {
    e.respondWith(caches.match(req).then(c => c || fetch(req).then(r => simpan(req, r))));
  } else {
    e.respondWith(fetch(req).then(r => simpan(req, r))
      .catch(() => caches.match(req, { ignoreSearch: true }).then(c => c || caches.match('index.html'))));
  }
});
function simpan(req, res) {
  if (res && (res.ok || res.type === 'opaque')) { const salin = res.clone(); caches.open(CACHE).then(c => c.put(req, salin)); }
  return res;
}
