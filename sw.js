/* English Practice Tool — Service Worker
   Caches all app assets so the app works offline on iPhone.
*/

const CACHE = 'eng-practice-v1';

// Use relative paths so the SW works whether hosted at root (Netlify)
// or in a subfolder (GitHub Pages /pronunciation-app/)
const PRECACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg'
];

/* ── Install: pre-cache all assets ── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

/* ── Activate: remove old caches ── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

/* ── Fetch: network-first for API calls, cache-first for assets ── */
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Always fetch API calls from network (no caching for dictionary lookups)
  if (url.hostname === 'api.dictionaryapi.dev') {
    event.respondWith(
      fetch(event.request).catch(() =>
        new Response(
          JSON.stringify([{ message: 'You are offline. Please reconnect to look up words.' }]),
          { headers: { 'Content-Type': 'application/json' } }
        )
      )
    );
    return;
  }

  // Audio CDN — network-only (too large to cache)
  if (url.hostname.includes('dictionaryapi') || url.pathname.endsWith('.mp3') || url.pathname.endsWith('.ogg')) {
    event.respondWith(fetch(event.request).catch(() => new Response('', { status: 503 })));
    return;
  }

  // App shell assets — cache-first, fall back to network
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // Cache successful GET responses for app assets
        if (response.ok && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Offline fallback for navigation
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
