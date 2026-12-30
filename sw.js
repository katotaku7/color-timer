// 全部のファイルをスマホに覚えさせ、いつも覚えた方から出す。新しい版は、届いたら次に開いた時から
const V="tsugi-ed13cc4fca",FILES=["./index.html","./manifest.webmanifest","./icon-180.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("tsugi-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r.mode==="navigate"?"./index.html":r,{ignoreSearch:true});return hit||fetch(r)})())});
