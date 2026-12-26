// Ilova fayllarini telefonda saqlab qo'yadi: internet yo'q bo'lsa ham ochiladi.
const C='saten-v10';
const FILES=['./','index.html','fb.js','config.js','icon-192.png','icon-512.png','icon-180.png','manifest.webmanifest','img/qop.webp','img/qopcha.webp','img/devor2.webp','img/surtma.webp','img/saten.webp','img/shpatel2.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('saten-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  const sdk=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');
  const img=u.origin===location.origin&&u.pathname.includes('/saten/img/'); // rasmlar avval telefondan: ochilish tez bo'ladi
  const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(sdk||font||img){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
