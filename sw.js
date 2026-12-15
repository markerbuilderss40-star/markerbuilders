const BASE=new URL('./',self.location.href);
const PREFIX='marker-'+BASE.pathname+'-';
const CACHE=PREFIX+'v33', MEDIA=CACHE+'-media';
const CORE=['index.html','site.webmanifest?v=33','assets/style.css?v=33','assets/app.js?v=33','assets/data.js?v=33','assets/logo.png','assets/logo-white.png','assets/icon-192.png','assets/icon-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith(PREFIX)||k==='marker-v1'&&BASE.pathname==='/')&&k!==CACHE&&k!==MEDIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function storeMedia(cache,req,result){await cache.put(req,result);const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-60)))await cache.delete(key)}
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(/\/(?:api|admin|developer)(?:\/|$)/.test(url.pathname)||/\/assets\/admin(?:[-.]|$)/.test(url.pathname))return;
 const media=/\/assets\/(?:thumbs\/|responsive\/|home\/)/.test(url.pathname)&&req.destination==='image';
 const versioned=/\/assets\/(?:style\.css|app\.js)$/.test(url.pathname)&&url.searchParams.has('v');
 e.respondWith((async()=>{
  const cache=await caches.open(media?MEDIA:CACHE);
  if(media||versioned){const cached=await cache.match(req);if(cached)return cached}
  try{const result=await fetch(req,req.mode==='navigate'?{cache:'no-cache'}:undefined);if(result.ok&&result.type==='basic'&&(media||versioned||req.mode==='navigate'||CORE.includes(url.href))){const copy=result.clone();e.waitUntil((media?storeMedia(cache,req,copy):cache.put(req,copy)).catch(()=>{}))}return result}
  catch{const exact=await cache.match(req);if(exact)return exact;const path=new URL(req.url);path.search='';path.hash='';if(req.mode==='navigate'){if(path.pathname.endsWith('/'))path.pathname+='index.html';return (await cache.match(path.href))||(await cache.match(new URL('index.html',BASE).href))||Response.error()}return (await cache.match(path.href))||Response.error()}
 })());
});
