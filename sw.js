const CACHE_NAME = 'formphoto-v11';
const STATIC_ASSETS = [
    '/',
    '/favicon.svg',
    '/manifest.json',
    '/pica.min.js',
    '/mozjpeg-encoder.js',
    '/image-adjust.js',
    '/zip-pdf-utils.js',
    '/pro-mode.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // Network-first for all same-origin files so mobile & desktop always get newest tools cleanly;
    // falls back to cache only when offline.
    event.respondWith(
        fetch(req, { cache: 'no-cache' }).then((res) => {
            if (res && res.ok) {
                const copy = res.clone();
                caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
            return res;
        }).catch(() => caches.match(req))
    );
});
