/* Guarda el itinerario en el móvil. Con red, siempre la versión nueva; sin red o con red muy lenta, la guardada. */
var C='viaje-paris-c9f09a47d9',PAGE=new URL('./',self.registration.scope).href,FILES=[PAGE,'manifest.webmanifest','icono-192.png','icono-180.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('viaje-paris-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin)return;
 var page=r.mode==='navigate',isHome=u.pathname===new URL(PAGE).pathname||u.pathname===new URL('index.html',PAGE).pathname;
 if(page&&!isHome)return;
 if(!page){e.respondWith(fetch(r).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}));return}
 var net=fetch(PAGE,{cache:'no-cache'}).then(function(x){if(x.ok){var y=x.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(PAGE,y)}))}return x});
 e.respondWith(caches.match(PAGE).then(function(m){
  if(!m)return net;
  return new Promise(function(ok){var t=setTimeout(function(){ok(m)},3500);net.then(function(x){clearTimeout(t);ok(x.ok?x:m)},function(){clearTimeout(t);ok(m)})})
 }));
});
