// Service worker : l'application fonctionne aussi sans connexion après la première visite.
const V="qcm-bowba-v122";
const CORE=["./","./index.html","./manifest.webmanifest","./chap.js?v=122","./exos.js?v=122","./engine.js?v=122","./aide.js?v=122","./devoir.js?v=122","./vis.js?v=122","./bac.js?v=122","./qbac.js?v=122","./qb_2as.js?v=122","./qb_3as.js?v=122","./qb_4as.js?v=122","./qb_5e.js?v=122","./qb_6e.js?v=122","./qb_7d.js?v=122","./qb_fc.js?v=122","./img/prof.jpg","./img/icon-192.png","./img/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="rep-data"&&k!=="qcm-vid"&&k!=="qcm-cours").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  // vidéos : lues en ligne ou depuis « qcm-vid », jamais copiées automatiquement
  if(u.pathname.endsWith(".mp4")||u.pathname.endsWith(".pdf"))return;
  // réseau d'abord pour la page (mises à jour), cache d'abord pour le reste
  if(e.request.mode==="navigate"){const page=u.pathname.endsWith("/")||u.pathname.endsWith("/index.html");e.respondWith((page?fetch(e.request.url,{cache:"no-cache"}):fetch(e.request)).then(r=>{if(page&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put("./index.html",c))}return r}).catch(()=>caches.match("./index.html")));return}
  // cours : gardés sur le téléphone d'une version à l'autre
  const N=/\/(rs\/\w+\/k\d\db?|ex\/\w+\/c\d\dx\d\d)\.webp$/.test(u.pathname)?"qcm-cours":V;
  e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(N).then(x=>x.put(e.request,c))}return r})));
});

/* Réponses aux questions : vérification en arrière-plan (application installée, Android/Chrome) */
const FS="https://firestore.googleapis.com/v1/projects/qcm-bowba/databases/(default)/documents",FK="AIzaSyCe36rtEDuUask-h62MviJ2PkCwRKPEeA0";
async function checkReplies(){
  const c=await caches.open("rep-data"),r=await c.match("./__mesq");if(!r)return;
  const L=await r.json();let fresh=false;
  for(const m of L){try{const j=await(await fetch(`${FS}/${m.col}/${m.id}?mask.fieldPaths=nr&mask.fieldPaths=pp&key=${FK}`)).json(),f=j.fields||{},n=+((f.nr||{}).integerValue||0)+ +((f.pp||{}).integerValue||0);if(n>m.n){fresh=true;m.n=n}}catch(e){}}
  if(!fresh)return;
  await c.put("./__mesq",new Response(JSON.stringify(L)));
  await self.registration.showNotification("Pr Bowba PC",{body:"Tu as une nouvelle réponse à ta question\nلديك إجابة جديدة على سؤالك",icon:"img/icon-192.png",badge:"img/icon-192.png",tag:"reponse",renotify:true,data:"#reponses"});
}
self.addEventListener("periodicsync",e=>{if(e.tag==="reponses")e.waitUntil(checkReplies())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async cs=>{const u=new URL("./index.html#reponses",self.registration.scope).href;for(const w of cs){try{await w.navigate(u);return w.focus()}catch(_){}}return self.clients.openWindow(u)}))});
