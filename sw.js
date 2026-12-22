/* Offline copy of this site. Network first: a visitor online always gets the newest files, and the copy is only used when the network fails.
   It keeps GET answers from this site's own folder and nothing else: no API answers, no Gist, no sign-in. */
const HERE=new URL("./",self.location).pathname, NAME="rihitos-journal:", CACHE=NAME+"5607de56ee06";   // tools/build.py writes the number from the files' contents, so every release is fetched whole and old and new files never mix
const CORE=["./","css/main.css","css/books.css","css/daily.css","css/journey.css","css/more.css","ds/rihito.css","js/safe.js","js/custom.js","js/app.js","js/journey.js","data/journal.js","data/book-art.js","js/more/logic.js","js/more/kit.js",
  "js/more/plot.js","js/more/bench.js","js/more/builds.js","js/more/wiring.js","js/more/concepts.js","js/more/contribute.js","js/more/field.js","js/more/map.js","js/more/notes.js","js/more/public.js","js/more/qr-live.js","js/more/record.js",
  "data/public.js","data/builds/list.js",...["a1","a2","a3"].flatMap(b=>[`data/builds/${b}.js`,`data/builds/${b}.program.js`]),"fonts/chakra-petch-400.woff2","fonts/chakra-petch-600.woff2","fonts/chakra-petch-700.woff2","vendor/avr.js","vendor/parts.js","ds/fonts/jetbrains-mono.woff2","assets/flight-night.webp","assets/flight-day.webp","assets/icon.svg","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting())));   // one missing file doesn't stop the rest
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(NAME)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));   // other sites share this address: only this site's old copies go
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==self.location.origin||!u.pathname.startsWith(HERE)) return;
  const key=u.origin+(u.pathname.endsWith("/index.html")?u.pathname.slice(0,-10):u.pathname);   // without the ?query, so links with one don't fill the copy
  e.respondWith((async()=>{ const c=await caches.open(CACHE);
    try{ const r=await fetch(e.request); if(r.ok&&r.status===200&&r.type==="basic") e.waitUntil(c.put(key,r.clone())); return r; }
    catch(err){ const kept=await c.match(key)||(e.request.mode==="navigate"?await c.match(HERE):null); if(kept) return kept; throw err; } })());
});
