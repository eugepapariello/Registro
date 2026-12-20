// Guarda la app para que funcione sin internet. Tus registros NO pasan por acá: viven en el almacenamiento del navegador.
const CACHE='mi-registro-v7';
const FILES=['./','index.html','manifest.json','icon.svg','icon-180.png','icon-192.png','icon-512.png','sc-algo.png','sc-calle.png','sc-animo.png','sc-sos.png','fonts/pixelify-sans-latin-400-normal.woff2','fonts/pixelify-sans-latin-700-normal.woff2','fonts/press-start-2p-latin-400-normal.woff2','fonts/nunito-latin-500-normal.woff2','fonts/nunito-latin-700-normal.woff2','fonts/nunito-latin-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // red primero (para recibir actualizaciones), caché si no hay conexión
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
