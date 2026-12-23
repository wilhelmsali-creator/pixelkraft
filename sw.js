const C='pixelkraft-v13';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Sofort aus dem Speicher starten, im Hintergrund aktualisieren
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!/^https?:/.test(r.url))return;e.respondWith(caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(c=>{const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const k=x.clone();caches.open(C).then(s=>s.put(r,k)).catch(()=>{})}return x});if(c){e.waitUntil(n.then(()=>{},()=>{}));return c}return n.catch(()=>caches.match('./index.html'))}))});
