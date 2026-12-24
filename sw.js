const PREFIX='daily-checklist-shell:'+self.registration.scope+':';
const CACHE=PREFIX+'0.6.0';
const SHELL=['./','./index.html','./styles.css','./js/app.js','./js/dates.js','./js/tasks.js','./js/storage.js','./js/i18n.js','./js/undo.js','./js/pwa.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET')return;const url=new URL(request.url);if(!url.href.startsWith(self.registration.scope))return;const known=SHELL.some(path=>new URL(path,self.registration.scope).href===url.href);if(!known&&request.mode!=='navigate')return;event.respondWith((async()=>{const cache=await caches.open(CACHE);if(request.mode==='navigate')return await cache.match(new URL('./index.html',self.registration.scope))||fetch(request);return await cache.match(request)||fetch(request);})());});
