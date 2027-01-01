/* App shell cache — change V on every update so phones get the new version
   v52: SLOW DATA FIX — app ab phone ki memory (cache) se foran khulti hai, naya version peeche se download hota hai.
   Pehle har dafa poori app (≈700KB) internet se mangwai jati thi, is liye data par der lagti thi. */
const V='kk-v56',Q='?v=56',FONTS='kk-fonts',MEDIA='kk-media';
const SHELL=['./','./index.html','./style.css'+Q,'./app.js'+Q,'./kkparse.js'+Q,'./config.js'+Q,'./supabase.min.js'+Q,'./manifest.json?v=2','./icon-192.png?v=2','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png?v=2','./jakarta.woff2','./barlow-600.woff2','./barlow-700.woff2','./logo-black.png','./logo-white.png','./logo-base.png','./logo-red.png','./prod/k1.webp','./prod/k2.webp','./prod/k3.webp','./prod/k4.webp','./prod/k5.webp','./prod/k6.webp','./prod/k7.webp','./prod/k8.webp','./prod/k9.webp','./prod/k10.webp','./prod/k11.webp','./prod/k12.webp','./prod/k13.webp','./prod/k14.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==FONTS&&x!==MEDIA).map(x=>caches.delete(x)))));self.clients.claim()});
const put=(name,req,res)=>{if(res&&(res.ok||res.type==='opaque'))caches.open(name).then(c=>c.put(req,res)).catch(()=>{});return res};
const net=(req,name)=>fetch(req).then(r=>put(name,req,r.clone())&&r);
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  /* Google fonts: ek dafa aaye to phone par hi rahein */
  if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(caches.match(r).then(c=>c||net(r,FONTS).catch(()=>new Response('',{status:504}))));return}
  /* ad ki tasveerein (Supabase storage) — dobara download na hon */
  if(/\/storage\/v1\/object\/public\//.test(u.pathname)&&r.destination==='image'){e.respondWith(caches.match(r).then(c=>c||net(r,MEDIA)));return}
  if(u.origin!==location.origin)return;   // Supabase data always live
  if(u.searchParams.has('r'))return;      // "Dobara kholo" — seedha internet se
  /* app ki files: pehle phone ki copy (foran), saath saath internet se nayi copy cache mein */
  const isNav=r.mode==='navigate', key=isNav?'./index.html':r;
  e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:isNav}).then(hit=>{
    const upd=fetch(isNav?new Request('./index.html',{cache:'no-cache'}):new Request(r,{cache:'no-cache'})).then(res=>{if(res.ok)c.put(key,res.clone());return res});
    if(hit){e.waitUntil(upd.catch(()=>{}));return hit}
    return upd.catch(()=>c.match('./index.html'));
  })));
});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'KK Weights',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'KK Weights',{body:d.body||'',icon:'./icon-192.png',badge:'./icon-192.png',tag:d.tag||d.conv||'kk',renotify:true,vibrate:[120,60,120],data:{url:d.url||'./',conv:d.conv}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const u=new URL(String(d.url||'./').replace(/^\//,''),self.registration.scope),vw=u.searchParams.get('view'),nf=u.searchParams.get('ntf');for(const c of cs){if(c.url.startsWith(self.registration.scope)){c.focus();if(d.conv)c.postMessage({chat:d.conv});if(vw)c.postMessage({view:vw});if(nf)c.postMessage({ntf:nf});return}}return clients.openWindow(u.href)}))});
