const C='pixelkraft-v37',SHELL=['./index.html','./rad/index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./sc-rauch.png','./sc-kraft.png','./sc-kardio.png','./sc-fokus.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pixelkraft-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Seite: neueste Fassung aus dem Netz, nach 2,5 s oder ohne Netz sofort aus dem Speicher
async function page(e){const f=/\/rad\/(index\.html)?$/.test(new URL(e.request.url).pathname)?'./rad/index.html':'./index.html',c=await caches.open(C),old=await c.match(f);
 const net=fetch(f,{cache:'no-cache'}).then(async x=>{if(!x.ok)throw 0;await c.put(f,x.clone());return x});
 e.waitUntil(net.then(()=>{},()=>{}));if(!old)return net;
 return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),2500))])}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(page(e));return}
 e.respondWith(caches.match(r).then(c=>{const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const k=x.clone();caches.open(C).then(s=>s.put(r,k)).catch(()=>{})}return x});if(c){e.waitUntil(n.then(()=>{},()=>{}));return c}return n}))});
// Satz an der Uhr oder im Hinweis bestätigen: an die offene App weitergeben
self.addEventListener('notificationclick',e=>{e.notification.close();const a=e.action;e.waitUntil(self.clients.matchAll({type:'window'}).then(L=>{const c=L.find(x=>!/\/rad\//.test(new URL(x.url).pathname));if(!c)return a?undefined:self.clients.openWindow('./');if(a)c.postMessage({hl:a});else return c.focus()}))});
