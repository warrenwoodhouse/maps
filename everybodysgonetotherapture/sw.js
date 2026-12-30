const CACHE_NAME = `interactive-map-v3-${new URL(self.registration.scope).pathname}`;
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await cache.add(self.registration.scope);
        const assets = [
            'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
            'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
            'https://warrenwoodhouse.github.io/maps/plugins/header/plugin.js',
            'https://warrenwoodhouse.github.io/maps/plugins/offlinefunctionalityandcheckbox/plugin.js',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/map.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/plugin.js',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/favicon.ico',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-area.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-backtrack.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-book.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-caravan.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-chad.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-church.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-completionist.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-lookout.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-marker.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-memory.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-observatory.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-perceptualmotion.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-phone.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-pub.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-radio.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-readymeal.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-surgery.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-trainset.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-trainspotter.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-water.png',
            'https://warrenwoodhouse.github.io/maps/everybodysgonetotherapture/icon-youarehere.png'
        ];
        await Promise.all(assets.map(async url => {
            try {
                const request = new Request(url, { mode: 'no-cors' });
                const response = await fetch(request);
                await cache.put(request, response);
            } catch (error) {
                console.error(`Unable to precache map asset: ${url}`, error);
            }
        }));
        await self.skipWaiting();
    })());
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames
            .filter(name => name.startsWith('interactive-map-') && name !== CACHE_NAME)
            .map(name => caches.delete(name)));
        await self.clients.claim();
    })());
});
self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') {
        return;
    }
    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
            const response = await fetch(event.request);
            if (response.ok || response.type === 'opaque') {
                await cache.put(event.request, response.clone());
            }
            return response;
        } catch (error) {
            const cached = await cache.match(event.request);
            if (cached) {
                return cached;
            }
            if (event.request.mode === 'navigate') {
                const appShell = await cache.match(self.registration.scope);
                if (appShell) {
                    return appShell;
                }
            }
            throw error;
        }
    })());
});
