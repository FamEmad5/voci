/* Voci service worker — offline app shell, with updates that actually arrive */
const VERSION = 'voci-v6';
const ASSETS = [
  './',
  'index.html',
  'styles.css?v=6',
  'app.js?v=6',
  'data.js?v=6',
  'course.js?v=6',
  'correct.js?v=6',
  'images-a.js?v=6',
  'images-b.js?v=6',
  'images-c.js?v=6',
  'images-d.js?v=6',
  'manifest.webmanifest',
  'icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  /* never cache the correction API or anything that is not ours */
  if (url.origin !== self.location.origin) return;

  const isDoc = e.request.mode === 'navigate';

  if (isDoc) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(e.request).then((hit) => hit || caches.match('index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((hit) => {
      const network = fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy)).catch(() => {});
          return res;
        })
        .catch(() => hit);
      return hit || network;
    })
  );
});
