const CACHE = 'voltcampus-shell-v1';
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['/favicon.svg','/manifest.webmanifest']))); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => { const url = new URL(event.request.url); if (event.request.method !== 'GET' || url.origin !== location.origin || !['/favicon.svg','/manifest.webmanifest'].includes(url.pathname)) return; event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request))); });
