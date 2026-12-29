const C='7v7-10';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','ikon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.baslik||'7v7',{body:d.metin||'Yeni bir haber var',icon:'ikon-192.png',badge:'ikon-192.png',data:{mac:d.mac||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const m=e.notification.data?.mac;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l[0]){l[0].postMessage({mac:m});return l[0].focus()}return clients.openWindow('./'+(m?'#mac-'+m:'#bil'))}))});
