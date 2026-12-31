// 全部のファイルをスマホに覚えさせ、いつも覚えた方から出す。新しい版は、届いたら次に開いた時から
// 曲(song/)は大きいので別にしまう。1回読んだらしまい、曲が変わった時だけ入れ替える
const V="tsugi-43229be249",S="tsugi-song-864d3f1d8a",FILES=["./index.html","./manifest.webmanifest","./icon-180.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("tsugi-")&&x!==V&&x!==S).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==self.location.origin)return;
 if(/\/song\/[a-z0-9]+\.(json|mp3)$/.test(u.pathname))return e.respondWith((async()=>{const c=await caches.open(S),hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;const n=await fetch(new Request(r.url,{cache:"reload"}));if(n.status===200)await c.put(r.url,n.clone());return n})());
 e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r.mode==="navigate"?"./index.html":r,{ignoreSearch:true});return hit||fetch(r)})())});
