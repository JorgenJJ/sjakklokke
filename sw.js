// Keeps a copy of the clock on the device, so it opens without a network.
//
// The page is fetched fresh whenever there is a connection and the saved copy
// is only the fallback, so a new version of index.html shows up on the next
// visit with nothing to bump here. Icons and fonts are answered from the saved
// copy at once and refreshed in the background.

const CACHE = 'sjakklokke-1';
const PAGE = './';
const FILES = [
  PAGE,
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png',
  'fonts/big-shoulders-display-latin.woff2',
  'fonts/schibsted-grotesk-latin.woff2'
];
const PAGE_TIMEOUT_MS = 4000; // on a connection slower than this, open the saved copy

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('sjakklokke-') && key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

async function page(request) {
  const cache = await caches.open(CACHE);
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), PAGE_TIMEOUT_MS);
  try {
    const response = await fetch(request.url, { signal: abort.signal });
    if (response.ok) await cache.put(PAGE, response.clone());
    return response;
  } catch (error) {
    return (await cache.match(PAGE)) || Response.error();
  } finally {
    clearTimeout(timer);
  }
}

async function asset(event) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(event.request, { ignoreSearch: true });
  const fresh = fetch(event.request).then(async (response) => {
    if (response.ok) await cache.put(event.request, response.clone());
    return response;
  });
  if (!saved) return fresh;
  event.waitUntil(fresh.catch(() => { /* offline: the saved copy is enough */ }));
  return saved;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === 'navigate' ? page(request) : asset(event));
});
