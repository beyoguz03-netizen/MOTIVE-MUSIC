const CACHE="motive-music-v14";
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","./index.html","./manifest.json","./assets/motive-profile.jpg","./assets/motive-live.jpg","./assets/motive-poster.jpg","./assets/motive-closeup.jpg"]))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));