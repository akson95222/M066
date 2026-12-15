const C='mind066-v048';
const A=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mind066-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const u=new URL(e.request.url);
 const nav=e.request.mode==='navigate';
 const index=new URL('./index.html',self.registration.scope).href;
 const isIndex=u.pathname===new URL(index).pathname;
 if(!nav&&!isIndex&&!A.some(a=>new URL(a,self.registration.scope).href===u.href))return;
 e.respondWith((async()=>{
 const c=await caches.open(C);
 try{const r=await fetch(e.request,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);if(nav||isIndex){await c.put(index,r.clone());}else await c.put(e.request,r.clone());return r;}
 catch(err){if(u.searchParams.has('update')&&!nav)return Response.error();return (await c.match(nav||isIndex?index:e.request))||Response.error();}
 })());
});
