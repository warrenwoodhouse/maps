const C='cyberpunk2077-v8';const F=['./','index.html','map.webp','logo.png','favicon.png','favicon.ico','manifest.json','markers.json','assets/leaflet.css','assets/leaflet.js','icon-fixer.png','icon-mainjob.png','icon-joytoy.png','icon-food.png','icon-weaponshop.png','icon-cyberpsychosighting.png','icon-agentsaboteur.png','icon-undiscovered.png','icon-tarotcard.png','icon-fasttravel.png','icon-easteregg.png','icon-courierstash.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
