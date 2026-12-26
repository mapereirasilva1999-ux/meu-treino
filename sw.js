// Guarda o app no aparelho para abrir sem internet. Com internet, busca sempre a versão nova.
const C="meu-treino-1",A=["./","index.html","plano.js","boneco.js","lembretes.js","app.webmanifest","icone-180.png","icone-192.png","icone-512.png","fontes/b4.woff2","fontes/b5.woff2","fontes/b6.woff2","fontes/c7.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("meu-treino-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith(".ics"))return;
  const rede=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  const espera=new Promise(r=>setTimeout(r,2500));
  e.respondWith((async()=>{const g=()=>caches.match(e.request,{ignoreSearch:true});try{return await Promise.race([rede,espera.then(async()=>await g()||rede)])}catch{return await g()||Response.error()}})())});
