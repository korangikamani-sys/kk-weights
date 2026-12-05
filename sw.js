/* App shell cache — change V on every update so phones get the new version */
const V='kk-v50',SHELL=['./','./index.html','./style.css','./app.js','./kkparse.js','./config.js','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png','./logo-black.png','./logo-white.png','./logo-base.png','./logo-red.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;   // Supabase data always live
  const fresh=e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):new Request(e.request,{cache:'no-cache'});
  e.respondWith(fetch(fresh).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'KK Weights',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'KK Weights',{body:d.body||'',icon:'./icon-192.png',badge:'./icon-192.png',tag:d.tag||d.conv||'kk',renotify:true,vibrate:[120,60,120],data:{url:d.url||'./',conv:d.conv}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const u=new URL(String(d.url||'./').replace(/^\//,''),self.registration.scope),vw=u.searchParams.get('view'),nf=u.searchParams.get('ntf');for(const c of cs){if(c.url.startsWith(self.registration.scope)){c.focus();if(d.conv)c.postMessage({chat:d.conv});if(vw)c.postMessage({view:vw});if(nf)c.postMessage({ntf:nf});return}}return clients.openWindow(u.href)}))});
