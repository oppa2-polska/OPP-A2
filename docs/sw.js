const CACHE = 'opp-a2-web-shell-v2';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./logo.png','./icon-192.png','./icon-512.png','./prywatnosc.html','./routes.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path => new Request(path, {cache: "reload"})))));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('opp-a2-web-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request)||await caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
