/* Questions & réponses (forum + questions privées) : Firestore REST + Firebase Auth REST */
(function(){
const KEY="AIzaSyCe36rtEDuUask-h62MviJ2PkCwRKPEeA0",PROF="tYWGHFlFGdehN0wIQCKv4iOiAq53";
const ROOT="https://firestore.googleapis.com/v1/projects/qcm-bowba/databases/(default)/documents";
const $=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const rid=()=>{const a="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";let s="";for(const x of crypto.getRandomValues(new Uint8Array(22)))s+=a[x%a.length];return s};
const S=v=>({stringValue:String(v)}),I=v=>({integerValue:String(Math.round(v))}),B=v=>({booleanValue:!!v});
const val=f=>f==null?"":"stringValue" in f?f.stringValue:"integerValue" in f?+f.integerValue:"booleanValue" in f?f.booleanValue:"";
const obj=d=>{const f=d.fields||{},o={id:(d.name||"").split("/").pop()};for(const k in f)o[k]=val(f[k]);return o};
const fmt=t=>{if(!t)return"";const d=new Date(+t);return d.toLocaleDateString("fr-FR")+" "+d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})};
const LIM={img:520000,aud:420000};
/* ---------- auth professeur ---------- */
let tok=null,tokExp=0;
async function token(){if(tok&&Date.now()<tokExp)return tok;const rt=ls.get("prt","");if(!rt)return null;
 try{const r=await fetch(`https://securetoken.googleapis.com/v1/token?key=${KEY}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(rt)});if(!r.ok)throw 0;const j=await r.json();tok=j.id_token;tokExp=Date.now()+(+j.expires_in-120)*1000;ls.set("prt",j.refresh_token);return tok}catch(e){return null}}
async function api(path,opt={},auth){const h=Object.assign({},opt.headers||{});if(opt.body)h["Content-Type"]="application/json";if(auth){const t=await token();if(t)h.Authorization="Bearer "+t}
 const r=await fetch(ROOT+path+(path.includes("?")?"&":"?")+"key="+KEY,Object.assign({},opt,{headers:h}));if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}return r.status===204?{}:r.json().catch(()=>({}))}
/* ---------- médias : photo, vocal, vidéo ---------- */
function shrink(file,max){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{let w=im.naturalWidth,h=im.naturalHeight;const M=1400;if(Math.max(w,h)>M){const k=M/Math.max(w,h);w=Math.round(w*k);h=Math.round(h*k)}
 let c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);
 let q=.75,d=c.toDataURL("image/jpeg",q);while(d.length>max&&q>.35){q-=.1;d=c.toDataURL("image/jpeg",q)}
 while(d.length>max&&c.width>400){const c2=document.createElement("canvas");c2.width=Math.round(c.width*.75);c2.height=Math.round(c.height*.75);c2.getContext("2d").drawImage(c,0,0,c2.width,c2.height);c=c2;d=c.toDataURL("image/jpeg",.6)}
 ok(d)};im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error("image"))};im.src=u})}
const blob2url=b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});
/* Composeur réutilisable : texte + photo + vocal (+ vidéo pour le professeur) */
function composer(root,{video=false,label="Envoyer",ph="Écris ici…"}){
 const st={img:"",aud:"",vid:null,rec:null};
 root.innerHTML=`<textarea class="ctx" maxlength="3000" placeholder="${esc(ph)}"></textarea>
 <div class="cbar">
  <label class="btn sm">🖼️ Galerie<input type="file" accept="image/*" hidden data-k="img"></label>
  <label class="btn sm">📷 Caméra<input type="file" accept="image/*" capture="environment" hidden data-k="img"></label>
  <button class="btn sm" type="button" data-k="rec">🎤 Vocal</button>
  ${video?'<label class="btn sm">🎬 Vidéo<input type="file" accept="video/*" hidden data-k="vid"></label><label class="btn sm">📄 PDF<input type="file" accept="application/pdf,.pdf" hidden data-k="pdf"></label>':""}
 </div><div class="cprev"></div><p class="note cmsg" role="status"></p>
 <button class="btn main csend" type="button">${esc(label)}</button>`;
 const pv=root.querySelector(".cprev"),msg=root.querySelector(".cmsg"),rb=root.querySelector('[data-k="rec"]');
 const draw=()=>{pv.innerHTML=(st.img?`<div class="pv"><img src="${st.img}" alt=""><button type="button" class="btn sm" data-x="img">Retirer</button></div>`:"")+(st.aud?`<div class="pv"><audio controls src="${st.aud}"></audio><button type="button" class="btn sm" data-x="aud">Retirer</button></div>`:"")+(st.vid?`<div class="pv"><span>${isPdf(st.vid)?"📄":"🎬"} ${esc(st.vid.name)} (${(st.vid.size/1048576).toFixed(1)} Mo)</span><button type="button" class="btn sm" data-x="vid">Retirer</button></div>`:"")};
 pv.addEventListener("click",e=>{const x=e.target.dataset.x;if(x){st[x]=x==="vid"?null:"";draw()}});
 root.querySelectorAll('[data-k="img"]').forEach(inp=>inp.addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;msg.textContent="Préparation de la photo…";try{st.img=await shrink(f,LIM.img);msg.textContent="";draw()}catch(_){msg.textContent="Image illisible."}}));
 if(video)root.querySelector('[data-k="pdf"]').addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  if(f.size>10*1048576){msg.textContent="PDF trop lourd (10 Mo au maximum).";return}
  if(!(await f.slice(0,1024).text()).includes("%PDF")){msg.textContent="Ce fichier n'est pas un PDF.";return}st.vid=f;msg.textContent="";draw()});
 if(video)root.querySelector('[data-k="vid"]').addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";if(!f)return;if(f.size>25*1048576){msg.textContent="Vidéo trop lourde (25 Mo au maximum). Raccourcis-la ou envoie un lien YouTube.";return}st.vid=f;msg.textContent="";draw()});
 rb.addEventListener("click",async()=>{
  if(st.rec){st.rec.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){msg.textContent="L'enregistrement vocal n'est pas disponible sur ce navigateur.";return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true});const types=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus","audio/webm"];const mt=types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||"";
   const mr=new MediaRecorder(s,mt?{mimeType:mt,audioBitsPerSecond:16000}:{audioBitsPerSecond:16000});const ch=[];let t0=Date.now(),tm;
   mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
   mr.onstop=async()=>{clearInterval(tm);s.getTracks().forEach(t=>t.stop());st.rec=null;rb.textContent="🎤 Vocal";rb.classList.remove("recing");const d=await blob2url(new Blob(ch,{type:mr.mimeType||mt||"audio/webm"}));
    if(d.length>LIM.aud){msg.textContent="Message vocal trop long : 2 minutes au maximum.";return}st.aud=d;msg.textContent="";draw()};
   mr.start(1000);st.rec=mr;rb.classList.add("recing");tm=setInterval(()=>{const sec=Math.floor((Date.now()-t0)/1000);rb.textContent=`⏹ Arrêter ${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`;if(sec>=120)mr.stop()},300)
  }catch(e){msg.textContent="Micro refusé : autorise le micro pour enregistrer un vocal."}});
 return{st,msg,btn:root.querySelector(".csend"),text:()=>root.querySelector(".ctx").value.trim(),reset(){root.querySelector(".ctx").value="";st.img="";st.aud="";st.vid=null;draw()}}}
/* vidéo ou PDF en morceaux (vm : type MIME, suivi du nom du fichier pour un PDF) */
const isPdf=f=>f.type==="application/pdf"||/\.pdf$/i.test(f.name);
const pdfNom=m=>(String(m).split(";name=")[1]||"Document").replace(/\.pdf$/i,"").replace(/[\\/:*?"<>|\u0000-\u001f]/g," ").trim()||"Document";
async function upVideo(aid,file,msg){const d=await blob2url(file),b64=d.slice(d.indexOf(",")+1),CH=700000,n=Math.ceil(b64.length/CH);
 for(let i=0;i<n;i++){msg.textContent=`Envoi ${isPdf(file)?"du PDF":"de la vidéo"}… ${Math.round(100*i/n)} %`;await api(`/vc?documentId=${aid}-${i}`,{method:"POST",body:JSON.stringify({fields:{d:S(b64.slice(i*CH,(i+1)*CH))}})},1)}
 return{n,mime:isPdf(file)?"application/pdf;name="+file.name.slice(0,70):file.type||"video/mp4"}}
async function playVideo(btn){const aid=btn.dataset.v,n=+btn.dataset.n,mime=btn.dataset.m;btn.disabled=true;let parts=[];
 try{for(let i=0;i<n;i++){btn.textContent=`Chargement ${Math.round(100*i/n)} %`;const j=await api(`/vc/${aid}-${i}`);parts.push(val(j.fields.d))}
  const bin=atob(parts.join("")),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  if(mime.startsWith("application/pdf")){await showPdf(btn,u8,pdfNom(mime));return}
  const v=document.createElement("video");v.controls=true;v.playsInline=true;v.src=URL.createObjectURL(new Blob([u8],{type:mime}));v.className="vid";btn.replaceWith(v);v.play().catch(()=>{})}
 catch(e){btn.disabled=false;btn.textContent=mime.startsWith("application/pdf")?"📄 PDF (réessayer)":"▶ Vidéo (réessayer)"}}
/* PDF : téléchargement + pages affichées dans l'application */
async function showPdf(btn,u8,nom){const box=document.createElement("div");box.className="pdfb";box.dataset.v=btn.dataset.v;box.dataset.n=btn.dataset.n;
 const url=URL.createObjectURL(new Blob([u8],{type:"application/pdf"}));
 box.innerHTML=`<a class="btn sm main" href="${url}" download="${esc(nom)}.pdf">⬇ Télécharger le PDF · تحميل</a><p class="note"></p><div class="pdfp"></div>`;btn.replaceWith(box);
 const m=box.querySelector(".note"),pp=box.querySelector(".pdfp");
 try{const base=new URL("lib/",location.href).href,L=await import(base+"pdf.js");L.GlobalWorkerOptions.workerSrc=base+"pdf.worker.js";
  const doc=await L.getDocument({data:u8.slice(),standardFontDataUrl:base,wasmUrl:base}).promise,N=Math.min(doc.numPages,30);
  for(let i=1;i<=N&&box.isConnected;i++){m.textContent=`Affichage de la page ${i} sur ${doc.numPages}…`;const p=await doc.getPage(i),v=p.getViewport({scale:1}),vp=p.getViewport({scale:1300/v.width}),c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);
   await p.render({canvas:c,canvasContext:c.getContext("2d"),viewport:vp,background:"#fff"}).promise;
   const b=await new Promise(k=>c.toBlob(k,"image/jpeg",.85)),im=document.createElement("img");im.alt="Page "+i;im.src=URL.createObjectURL(b);pp.append(im);c.width=c.height=0}
  m.textContent=doc.numPages>N?`Les ${N} premières pages sont affichées : télécharge le PDF pour voir la suite.`:"";doc.loadingTask.destroy()}
 catch(e){m.textContent="Télécharge le PDF pour l'ouvrir. حمّل الملف لفتحه."}}
document.addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b)playVideo(b)});
/* ---------- affichage ---------- */
const media=o=>(o.texte?`<p>${esc(o.texte)}</p>`:"")+(o.img?`<a href="${o.img}" target="_blank" rel="noopener"><img class="aqi" src="${o.img}" alt="Photo"></a>`:"")+(o.aud?`<audio class="aud" controls preload="none" src="${o.aud}"></audio>`:"")+(o.vn?`<button class="btn sm vbtn" type="button" data-v="${o.id}" data-n="${o.vn}" data-m="${esc(o.vm)}">${String(o.vm).startsWith("application/pdf")?`📄 ${esc(pdfNom(o.vm))}.pdf · فتح`:"▶ Voir la vidéo"}</button>`:"");
const qcard=(q,col,extra="")=>`<div class="aq${q.pr?" ok":""}" data-q="${q.id}" data-c="${col}">
 <div class="aqh"><b>${esc(q.nom||"Élève")} · ${esc(q.classe)}${q.chap?" · "+esc(q.chap):""}</b><span>${fmt(q.ts)}</span></div>
 ${media(q)}
 <div class="aqf"><span class="tag0">${col==="fq"?"🌐 Question ouverte":"🔒 Au professeur"}</span>${q.pr?'<span class="tag1">✓ Le professeur a répondu</span>':""}${q.pp&&ls.get("mesq",[]).some(m=>m.id===q.id)?'<span class="tag1">🔒 Réponse privée du professeur pour toi</span>':""}<span class="note">${q.nr||0} réponse(s)</span></div>
 <div class="acts2"><button class="btn sm" type="button" data-open>💬 Voir les réponses / Répondre</button>${extra}</div><div class="thr" hidden></div></div>`;
const acard=(a,isProf)=>`<div class="ans${a.role==="prof"?" prof":""}${a.priv?" priv":""}" data-a="${a.id}"${a.priv?' data-priv="1"':""}><div class="aqh"><b>${a.role==="prof"?"👨‍🏫 Pr Bowba Yousseve":esc(a.nom||"Élève")}</b><span>${fmt(a.ts)}</span></div>${a.priv?'<span class="tag0">🔒 Réponse privée : visible seulement par l\'auteur de la question</span>':""}${media(a)}${isProf?'<button class="btn sm" type="button" data-dela>Supprimer</button>':""}</div>`;
async function openThread(card,isProf){const thr=card.querySelector(".thr");if(!thr.hidden&&thr.dataset.ld){thr.hidden=true;return}thr.hidden=false;thr.dataset.ld=1;
 const qid=card.dataset.q,col=card.dataset.c;thr.innerHTML='<p class="note">Chargement…</p>';
 let L=[],sec="";try{const j=await api(`/${col}/${qid}/a?pageSize=200&orderBy=ts`);L=(j.documents||[]).map(obj)}catch(e){thr.innerHTML='<p class="note">Lecture impossible (connexion ?).</p>';return}
 if(col==="fq"){if(isProf){try{sec=val((await api(`/sec/${qid}`,{},1)).fields.s)}catch(e){}}else{const mm=ls.get("mesq",[]).find(m=>m.id===qid);sec=mm&&mm.s||""}
  if(sec){try{const j=await api(`/fq/${qid}/x/${sec}/a?pageSize=100&orderBy=ts`);const P=(j.documents||[]).map(d=>Object.assign(obj(d),{priv:1}));card.dataset.pp=P.length;L=L.concat(P).sort((a,b)=>a.ts-b.ts)}catch(e){}}}
 card.dataset.nr=L.filter(a=>!a.priv).length;thr.innerHTML=`<div class="alist">${L.length?L.map(a=>acard(a,isProf)).join(""):'<p class="note">Pas encore de réponse.</p>'}</div><div class="cmp"></div>`;
 if(!isProf&&col==="pq"&&!ls.get("mesq",[]).some(m=>m.id===qid)){thr.querySelector(".cmp").remove();return}
 const vis=isProf&&col==="fq";if(vis)thr.querySelector(".cmp").insertAdjacentHTML("beforebegin",sec?`<div class="aopt vis"><label><input type="radio" name="v${qid}" value="all" checked> 🌐 Réponse visible par <b>tous</b></label><label><input type="radio" name="v${qid}" value="me"> 🔒 Réponse visible <b>seulement par l'auteur</b> de la question</label></div>`:'<p class="note">Cette question date d\'avant l\'option « réponse privée » : votre réponse sera visible par tous.</p>');
 const c=composer(thr.querySelector(".cmp"),{video:isProf,label:isProf?"Répondre (professeur)":"Envoyer ma réponse",ph:isProf?"Votre réponse… ردك":"Ta réponse… جوابك"});
 c.btn.addEventListener("click",async()=>{const tx=c.text();if(!tx&&!c.st.img&&!c.st.aud&&!c.st.vid){c.msg.textContent=isProf?"Écrivez, ou ajoutez une photo, un vocal, une vidéo ou un PDF.":"Écris, ajoute une photo ou un vocal.";return}
  if(c.st.rec){c.msg.textContent="Arrête d'abord l'enregistrement.";return}
  c.btn.disabled=true;c.msg.textContent="Envoi…";const aid=rid(),ts=Date.now();
  const f={nom:S(isProf?"Pr Bowba Yousseve":(($("anom")&&$("anom").value.trim())||ls.get("anom","")).slice(0,80)),role:S(isProf?"prof":"eleve"),texte:S(tx.slice(0,3000)),ts:I(ts)};
  if(c.st.img)f.img=S(c.st.img);if(c.st.aud)f.aud=S(c.st.aud);
  try{if(isProf&&c.st.vid){const v=await upVideo(aid,c.st.vid,c.msg);f.vn=I(v.n);f.vm=S(v.mime)}
   const priv=vis&&sec&&(thr.querySelector(`input[name="v${qid}"]:checked`)||{}).value==="me";
   const env=()=>api(priv?`/fq/${qid}/x/${sec}/a?documentId=${aid}`:`/${col}/${qid}/a?documentId=${aid}`,{method:"POST",body:JSON.stringify({fields:f})},isProf);
   try{await env()}catch(e){if(e.status!==403||!f.vm||!val(f.vm).includes(";name="))throw e;f.vm=S("application/pdf");await env()}
   let nr=+card.dataset.nr||0,pp=+card.dataset.pp||0;if(priv){pp++;card.dataset.pp=pp}else{nr++;card.dataset.nr=nr}
   const upd=isProf?(priv?{pp:I(pp),lt:I(ts)}:{nr:I(nr),lt:I(ts),pr:B(true)}):{nr:I(nr),lt:I(ts)};
   await api(`/${col}/${qid}?${Object.keys(upd).map(k=>"updateMask.fieldPaths="+k).join("&")}`,{method:"PATCH",body:JSON.stringify({fields:upd})},isProf).catch(()=>{});
   if(!isProf){const al=ls.get("mesq",[]),me=al.find(x=>x.id===qid);if(me){me.seen=me.nt=nr+pp;ls.set("mesq",al);syncSW()}}
   const o=obj({name:aid,fields:f});o.id=aid;if(priv)o.priv=1;L.push(o);thr.querySelector(".alist").innerHTML=L.map(a=>acard(a,isProf)).join("");
   const ns=card.querySelector(".aqf .note");if(ns)ns.textContent=nr+" réponse(s)";c.reset();c.msg.textContent="Réponse envoyée ✓"}
  catch(e){c.msg.textContent="Échec de l'envoi ("+e.message+"). Vérifie ta connexion."}
  c.btn.disabled=false})}
/* ---------- élève : poser une question ---------- */
let ask=null;
async function sendQ(){const tx=ask.text(),m=ask.msg;if(!tx&&!ask.st.img&&!ask.st.aud){m.textContent="Écris ta question, ajoute une photo ou un vocal. اكتب سؤالك أو أضف صورة أو تسجيلًا صوتيًا.";return}
 if(ask.st.rec){m.textContent="Arrête d'abord l'enregistrement.";return}
 const col=$("aopen").checked?"fq":"pq",id=rid(),ts=Date.now(),nom=$("anom").value.trim();
 const f={nom:S(nom.slice(0,80)),classe:S($("acls").value),chap:S($("achap").value.trim().slice(0,120)),texte:S(tx.slice(0,3000)),ts:I(ts),nr:I(0),lt:I(ts)};
 if(ask.st.img)f.img=S(ask.st.img);if(ask.st.aud)f.aud=S(ask.st.aud);
 ask.btn.disabled=true;m.textContent="Envoi en cours… جارٍ الإرسال";
 try{await api(`/${col}?documentId=${id}`,{method:"POST",body:JSON.stringify({fields:f})});
  let sk="";if(col==="fq"){sk=rid();await api(`/sec?documentId=${id}`,{method:"POST",body:JSON.stringify({fields:{s:S(sk)}})}).catch(()=>{sk=""})}
  const mine=ls.get("mesq",[]);mine.unshift({id,col,ts,seen:0,s:sk});ls.set("mesq",mine.slice(0,60));if(nom)ls.set("anom",nom);
  ask.reset();$("achap").value="";syncSW();m.textContent=col==="fq"?"Question publiée ✓ Le professeur et tes camarades peuvent répondre. تم النشر ✓":"Question envoyée au professeur ✓ تم الإرسال ✓";tab("mine")}
 catch(e){m.textContent="Échec de l'envoi : vérifie ta connexion internet. فشل الإرسال."}
 ask.btn.disabled=false}
async function forum(){const box=$("aforum");box.innerHTML='<p class="note">Chargement…</p>';
 try{const j=await api(`/fq?pageSize=150&orderBy=ts%20desc`);let L=(j.documents||[]).map(obj);const f=$("afcls").value;if(f)L=L.filter(q=>q.classe===f);
  box.innerHTML=L.length?L.map(q=>qcard(q,"fq")).join(""):'<p class="note">Aucune question ouverte pour cette classe. Sois le premier à en poser une !</p>'}
 catch(e){box.innerHTML='<p class="note">Lecture impossible : vérifie ta connexion.</p>'}}
async function mine_(){const box=$("amine"),L=ls.get("mesq",[]).filter(m=>m.col);if(!L.length){box.innerHTML='<p class="note">Aucune question envoyée pour le moment. لم ترسل أي سؤال بعد.</p>';return}
 box.innerHTML='<p class="note">Chargement…</p>';
 const out=await Promise.all(L.map(async m=>{try{const j=await api(`/${m.col}/${m.id}`);return{m,q:obj(j)}}catch(e){return{m,err:e.status===404?"Supprimée":"Hors ligne"}}}));
 const all=ls.get("mesq",[]);
 box.innerHTML=out.map(({m,q,err})=>{if(err)return `<div class="aq"><div class="aqh"><b>${fmt(m.ts)}</b><span class="tag0">${err}</span></div></div>`;const it=all.find(x=>x.id===m.id);if(it){it.seen=it.nt=(q.nr||0)+(q.pp||0);it.ps=(q.pr?1:0)+(q.pp||0)}return qcard(q,m.col)}).join("");
 ls.set("mesq",all);badge()}
/* ---------- notifications de réponse ---------- */
let NB=0;
const MASK="?mask.fieldPaths=nr&mask.fieldPaths=pp&mask.fieldPaths=pr";
function paint(){document.querySelectorAll("[data-badge]").forEach(b=>{b.textContent=NB;b.hidden=!NB})}
/* copie de la liste pour le service worker (vérification en arrière-plan) */
async function syncSW(){try{const c=await caches.open("rep-data");await c.put("./__mesq",new Response(JSON.stringify(ls.get("mesq",[]).filter(m=>m.col).slice(0,10).map(m=>({id:m.id,col:m.col,ts:m.ts,n:Math.max(m.seen||0,m.nt||0)})))))}catch(e){}}
let busy=false;
async function badge(){if(busy)return;busy=true;try{
 const L=ls.get("mesq",[]).filter(m=>m.col&&Date.now()-m.ts<45*864e5).slice(0,10);let n=0,fresh=0,byProf=false;const up={};
 await Promise.all(L.map(async m=>{try{const q=obj(await api(`/${m.col}/${m.id}${MASK}`)),k=(q.nr||0)+(q.pp||0),ps=(q.pr?1:0)+(q.pp||0);if(k>(m.seen||0))n+=k-(m.seen||0);if(k>Math.max(m.seen||0,m.nt||0)){fresh+=k-Math.max(m.seen||0,m.nt||0);if(ps>(m.ps||0))byProf=true}up[m.id]={nt:k,ps}}catch(e){}}));
 const all=ls.get("mesq",[]);for(const m of all)if(up[m.id])Object.assign(m,up[m.id]);ls.set("mesq",all);syncSW();NB=n;paint();
 if(fresh){notify(byProf);if(!$("ap-mine").hidden&&$("aide").classList.contains("on")&&!document.querySelector("#amine .thr:not([hidden])"))mine_()}
 }finally{busy=false}}
async function notify(byProf){const fr=byProf?"Le professeur a répondu à ta question":"Quelqu'un a répondu à ta question",ar=byProf?"أجاب الأستاذ على سؤالك":"أجاب أحدهم على سؤالك";
 $("toasta").innerHTML=`🔔 ${fr}<span class="ar">${ar}</span>`;$("toast").hidden=false;
 if(document.hidden&&"Notification" in window&&Notification.permission==="granted")try{const r=await navigator.serviceWorker.ready;await r.showNotification("Pr Bowba PC",{body:fr+"\n"+ar,icon:"img/icon-192.png",badge:"img/icon-192.png",tag:"reponse",renotify:true,data:"#reponses"})}catch(e){}}
async function bgSync(){try{const r=await navigator.serviceWorker.ready;if(r.periodicSync)await r.periodicSync.register("reponses",{minInterval:3*36e5})}catch(e){}}
function naskDraw(){const ok="Notification" in window&&"serviceWorker" in navigator;$("nask").hidden=!ok||Notification.permission==="granted";if(ok&&Notification.permission==="denied"){$("naskt").textContent="Les notifications sont bloquées : autorise-les dans les réglages du navigateur. الإشعارات محظورة، فعّلها من إعدادات المتصفح.";$("nbtn").hidden=true}}
let pollT=0;
function poll(){clearInterval(pollT);pollT=setInterval(()=>{if(ls.get("mesq",[]).length)badge()},120000)}
function tab(t){document.querySelectorAll("#atabs button").forEach(b=>b.classList.toggle("main",b.dataset.t===t));["ask","forum","mine"].forEach(k=>$("ap-"+k).hidden=k!==t);if(t==="forum")forum();if(t==="mine"){$("toast").hidden=true;naskDraw();mine_()}}
/* ---------- professeur ---------- */
async function login(){const m=$("plmsg");m.textContent="Connexion…";
 try{const r=await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:$("pem").value.trim(),password:$("ppw").value,returnSecureToken:true})});
  const j=await r.json();if(!r.ok)throw 0;tok=j.idToken;tokExp=Date.now()+(+j.expiresIn-120)*1000;ls.set("prt",j.refreshToken);$("ppw").value="";m.textContent="";prof()}
 catch(e){m.textContent="Connexion refusée : vérifiez l'e-mail et le mot de passe."}}
let PQ=[],pf="att";
const plink=()=>{if(!window.PZIP)$("plink").hidden=!ls.get("prt","")};
async function prof(){const t=await token();$("plog").hidden=!!t;$("pbox").hidden=!t;$("pres").hidden=!t;plink();window.DEVO&&DEVO.prof();window.VIS&&VIS.voir();if(!t)return;$("plist").innerHTML='<p class="note">Chargement…</p>';
 try{const [a,b]=await Promise.all(["pq","fq"].map(c=>api(`/${c}?pageSize=300&orderBy=ts%20desc`,{},1)));
  PQ=[...(a.documents||[]).map(d=>Object.assign(obj(d),{col:"pq"})),...(b.documents||[]).map(d=>Object.assign(obj(d),{col:"fq"}))].sort((x,y)=>y.ts-x.ts);pdraw()}
 catch(e){$("plist").innerHTML=`<p class="note">Lecture impossible (${esc(e.message)}). Vérifiez les règles Firestore.</p>`}}
function pdraw(){const att=PQ.filter(q=>!q.pr&&!q.pp).length;$("pcount").textContent=`${PQ.length} question(s) · ${att} sans réponse du professeur`;
 const L=PQ.filter(q=>pf==="all"||(pf==="att"?(!q.pr&&!q.pp):pf==="pq"?q.col==="pq":q.col==="fq"));
 $("plist").innerHTML=L.length?L.map(q=>qcard(q,q.col,'<button class="btn sm" type="button" data-delq>Supprimer la question</button>')).join(""):'<p class="note">Aucune question dans cette liste.</p>'}
async function delAll(col,qid){const j=await api(`/${col}/${qid}/a?pageSize=300`,{},1);for(const d of j.documents||[]){const a=obj(d);if(a.vn)for(let i=0;i<a.vn;i++)await api(`/vc/${a.id}-${i}`,{method:"DELETE"},1).catch(()=>{});await api(`/${col}/${qid}/a/${a.id}`,{method:"DELETE"},1)}if(col==="fq"){try{const sp=val((await api(`/sec/${qid}`,{},1)).fields.s);const k=await api(`/fq/${qid}/x/${sp}/a?pageSize=300`,{},1);for(const d of k.documents||[]){const a=obj(d);if(a.vn)for(let i=0;i<a.vn;i++)await api(`/vc/${a.id}-${i}`,{method:"DELETE"},1).catch(()=>{});await api(`/fq/${qid}/x/${sp}/a/${a.id}`,{method:"DELETE"},1)}await api(`/sec/${qid}`,{method:"DELETE"},1)}catch(_){}}
 await api(`/${col}/${qid}`,{method:"DELETE"},1)}
async function clicks(e,isProf){const card=e.target.closest(".aq");if(!card)return;
 if(e.target.closest("[data-open]")){openThread(card,isProf);return}
 if(!isProf)return;const qid=card.dataset.q,col=card.dataset.c;
 const dq=e.target.closest("[data-delq]");if(dq){if(dq.dataset.ok!=="1"){dq.dataset.ok="1";dq.textContent="Confirmer la suppression";return}dq.disabled=true;dq.textContent="Suppression…";try{await delAll(col,qid);PQ=PQ.filter(q=>q.id!==qid);pdraw()}catch(_){dq.textContent="Échec"}return}
 const da=e.target.closest("[data-dela]");if(da){if(da.dataset.ok!=="1"){da.dataset.ok="1";da.textContent="Confirmer";return}const an=da.closest(".ans"),aid=an.dataset.a;
  try{const vb=an.querySelector("[data-v]");if(vb)for(let i=0;i<+vb.dataset.n;i++)await api(`/vc/${aid}-${i}`,{method:"DELETE"},1).catch(()=>{});let sp="";if(an.dataset.priv){try{sp=val((await api(`/sec/${qid}`,{},1)).fields.s)}catch(_){}}await api(sp?`/fq/${qid}/x/${sp}/a/${aid}`:`/${col}/${qid}/a/${aid}`,{method:"DELETE"},1);an.remove();if(an.dataset.priv)return;
   const q=PQ.find(x=>x.id===qid),nr=Math.max(0,(q&&q.nr||1)-1);if(q)q.nr=nr;await api(`/${col}/${qid}?updateMask.fieldPaths=nr`,{method:"PATCH",body:JSON.stringify({fields:{nr:I(nr)}})},1).catch(()=>{})}catch(_){da.textContent="Échec"}}}
/* ---------- initialisation ---------- */
function init(){if(!$("aide"))return;plink();
 $("anom").value=ls.get("anom","");ask=composer($("acomp"),{label:"Envoyer la question · إرسال السؤال",ph:"Explique ce que tu ne comprends pas… اشرح ما لم تفهمه"});ask.btn.classList.add("big");ask.btn.addEventListener("click",sendQ);
 document.querySelectorAll("#atabs button").forEach(b=>b.addEventListener("click",()=>tab(b.dataset.t)));
 $("nbtn").addEventListener("click",async()=>{try{await Notification.requestPermission()}catch(e){}naskDraw();if(Notification.permission==="granted")bgSync()});
 $("toastx").addEventListener("click",()=>{$("toast").hidden=true});$("toasta").addEventListener("click",()=>{$("toast").hidden=true;if(location.hash==="#reponses")tab("mine")});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)badge()});
 if("Notification" in window&&Notification.permission==="granted")bgSync();poll();
 $("afcls").addEventListener("change",forum);
 $("aide").addEventListener("click",e=>clicks(e,false));$("plist").addEventListener("click",e=>clicks(e,true));
 $("plogin").addEventListener("click",login);$("ppw").addEventListener("keydown",e=>{if(e.key==="Enter")login()});
 $("plogout").addEventListener("click",()=>{tok=null;ls.set("prt","");prof()});$("preload").addEventListener("click",prof);
 document.querySelectorAll("#pflt button").forEach(b=>b.addEventListener("click",()=>{pf=b.dataset.f;document.querySelectorAll("#pflt button").forEach(x=>x.classList.toggle("main",x===b));pdraw()}));
 badge()}
window.AIDE={x:{api,token,S,I,obj,esc,ls,rid,fmt},paint,student(c,mine){if(c){for(const s of [$("acls"),$("afcls")])if(s.querySelector(`option[value="${c}"]`))s.value=c}tab(mine||NB?"mine":"ask")},prof};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
