var V="toko-kelontong-v1",CORE=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
 var u=new URL(r.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!font&&u.origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(x){var y=x.clone();caches.open(V).then(function(c){c.put("index.html",y)});return x}).catch(function(){return caches.match("index.html")}));return}
 e.respondWith(caches.match(r).then(function(h){var n=fetch(r).then(function(x){if(x&&(x.ok||x.type==="opaque")){var y=x.clone();caches.open(V).then(function(c){c.put(r,y)})}return x}).catch(function(){return h});return h||n}))});
