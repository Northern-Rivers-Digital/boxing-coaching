// A unique name for the cache
const CACHE_NAME = 'boxing-coach-pwa-v2';

// All the assets the app needs to function offline
// This includes local files and external resources from CDNs
const ASSETS_TO_CACHE = [
    // Local assets
    '/',
    '/index.html',
    '/manifest.json',
    '/icons/icon-192.png',
    '/icons/icon-512.png',
    
    // External assets (fonts and scripts)
    'https://cdn.tailwindcss.com',
    'https://cdn.jsdelivr.net/npm/chart.js',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
    'https://fonts.gstatic.com/s/inter/v13/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7W0Q5nw.woff2',
    
    // Firebase SDKs
    'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js',
    'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js',
    'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js'
];

/**
 * Install event: triggered when the service worker is first installed.
 * It opens the cache and adds all specified assets to it.
 */
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache. Caching all assets.');
                return cache.addAll(ASSETS_TO_CACHE);
            })
            .catch(err => {
                console.error('Failed to cache assets during install:', err);
            })
    );
});

/**
 * Activate event: triggered when the service worker is activated.
 * This is a good place to clean up old, unused caches.
 */
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

/**
 * Fetch event: triggered for every network request made by the page.
 * It follows a "cache-first" strategy:
 * 1. Try to find the request in the cache.
 * 2. If it's in the cache, serve it from there.
 * 3. If it's not in the cache, make a network request.
 * 4. If the network request is successful, serve it to the page.
 */
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(cachedResponse => {
                // If the response is in the cache, return it.
                if (cachedResponse) {
                    return cachedResponse;
                }
                // Otherwise, fetch it from the network.
                return fetch(event.request);
            })
    );
});
