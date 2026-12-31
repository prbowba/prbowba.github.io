/* Devoirs : tout le monde peut proposer un devoir (et son corrigé) ; le professeur publie. Firestore REST. */
(function(){
const {api,token,S,I,obj,esc,ls,rid,fmt}=window.AIDE.x,$=i=>document.getElementById(i);
const MAXP=12,MAXC=450000,LONG=1700,OKIMG=/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/;
const day=t=>t?new Date(+t).toLocaleDateString("fr-FR"):"";
const cors=d=>{try{const a=JSON.parse(d.cor||"[]");return Array.isArray(a)?a.filter(c=>/^\w{20,30}$/.test(c.i)&&c.n>0):[]}catch(e){return[]}};
const isProf=()=>!!ls.get("prt","");
const why=e=>e.status===403?'Cette rubrique n\'est pas encore activée. <span class="ar">هذه الخانة لم تُفعَّل بعد.</span>':'Lecture impossible : vérifie ta connexion. <span class="ar">تحقق من الاتصال بالإنترنت.</span>';
let C=null,seq=0;
/* ---------- préparation des pages ---------- */
function enc(cv){const f=(t,q)=>cv.toDataURL(t,q);let t="image/webp",q=.78,d=f(t,q);if(!d.startsWith("data:image/webp")){t="image/jpeg";d=f(t,q)}
 while(d.length>MAXC&&q>.4){q-=.12;d=f(t,q)}
 while(d.length>MAXC&&cv.width>500){const c=document.createElement("canvas");c.width=Math.round(cv.width*.8);c.height=Math.round(cv.height*.8);c.getContext("2d").drawImage(cv,0,0,c.width,c.height);cv=c;d=f(t,.6)}
 return d}
function fromImg(file){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{const k=Math.min(1,LONG/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(enc(c))};
 im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error("Image illisible."))};im.src=u})}
async function fromPdf(file,room,step){
 if(file.size>25*1048576)throw new Error("PDF trop lourd (25 Mo au maximum).");
 const base=new URL("lib/",location.href).href;let L;
 try{L=await import(base+"pdf.js")}catch(e){throw new Error("Ce téléphone ne peut pas lire le PDF : ajoute plutôt des photos des pages.")}
 L.GlobalWorkerOptions.workerSrc=base+"pdf.worker.js";let doc;
 try{doc=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),standardFontDataUrl:base,wasmUrl:base}).promise}catch(e){throw new Error(e&&e.name==="PasswordException"?"Ce PDF est protégé par un mot de passe.":"PDF illisible : ajoute plutôt des photos des pages.")}
 if(doc.numPages>room){const n=doc.numPages;doc.loadingTask.destroy();throw new Error(`Ce PDF a ${n} pages : il reste ${room} place(s) sur ${MAXP}.`)}
 const out=[];for(let i=1;i<=doc.numPages;i++){step(i,doc.numPages);const p=await doc.getPage(i),v=p.getViewport({scale:1}),vp=p.getViewport({scale:LONG/Math.max(v.width,v.height)}),c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);
  await p.render({canvas:c,canvasContext:c.getContext("2d"),viewport:vp,background:"#fff"}).promise;out.push(enc(c))}
 doc.loadingTask.destroy();return out}
/* bloc « pages » réutilisable */
function picker(root,busy){const P=[];
 root.innerHTML=`<div class="cbar"><label class="btn sm">🖼️ Galerie<input type="file" accept="image/*" multiple hidden></label><label class="btn sm">📷 Caméra<input type="file" accept="image/*" capture="environment" hidden></label><label class="btn sm">📄 PDF<input type="file" accept="application/pdf,.pdf" hidden></label></div><div class="dth"></div><p class="note dms" role="status"></p>`;
 const th=root.querySelector(".dth"),m=root.querySelector(".dms");
 const draw=()=>{th.innerHTML=P.map((p,i)=>`<div class="dpg"><img src="${p}" alt="Page ${i+1}"><span>Page ${i+1}</span><button type="button" data-rm="${i}" aria-label="Retirer la page ${i+1}">✕</button></div>`).join("")};
 th.addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(b&&!busy.on){P.splice(+b.dataset.rm,1);draw();busy.ch()}});
 root.querySelectorAll("input").forEach(inp=>inp.addEventListener("change",async()=>{const F=[...inp.files];inp.value="";if(!F.length||busy.on)return;busy.set(1);m.textContent="";
  try{for(let i=0;i<F.length;i++){const f=F[i],pdf=f.type==="application/pdf"||/\.pdf$/i.test(f.name);
    if(P.length>=MAXP)throw new Error(`${MAXP} pages au maximum.`);
    if(pdf){m.textContent="Lecture du PDF…";P.push(...await fromPdf(f,MAXP-P.length,(a,b)=>{m.textContent=`Préparation de la page ${a} sur ${b}…`}))}
    else{m.textContent=`Préparation de la photo ${i+1} sur ${F.length}…`;P.push(await fromImg(f))}draw()}
   m.textContent=""}catch(e){m.textContent=e.message;draw()}
  busy.set(0);busy.ch()}));
 return P}
/* ---------- pages : chargement ---------- */
const mem=new Map();
async function page(id){if(mem.has(id))return mem.get(id);const d=obj(await api("/dvp/"+id)).d;if(!OKIMG.test(d))throw new Error("page");if(mem.size>40)mem.clear();mem.set(id,d);return d}
async function pages(box,id,k,n,my){n=Math.min(n,MAXP);box.innerHTML=Array.from({length:n},(_,i)=>`<div class="paper" data-i="${i}"><p class="note" style="padding:26px 8px;text-align:center;color:#5a5478">Page ${i+1}…</p></div>`).join("");
 const D=[...box.children];let i=0;const run=async()=>{while(i<n){const j=i++;if(my&&my!==seq)return;try{const d=await page(`${id}-${k}${j}`);D[j].innerHTML=`<img src="${d}" alt="Page ${j+1}">`}catch(e){D[j].innerHTML=`<p class="note" style="padding:26px 8px;text-align:center;color:#5a5478">Page ${j+1} : chargement impossible.</p>`}}};
 await Promise.all([run(),run()])}
/* ---------- PDF d'un devoir (A4, nom du professeur sur chaque page) ---------- */
function mkpdf(J,W,H){const te=new TextEncoder(),P=[],O=[];let n=0;const add=x=>{const b=typeof x==="string"?te.encode(x):x;P.push(b);n+=b.length},ob=(i,f)=>{O[i]=n;add(i+" 0 obj\n");f();add("\nendobj\n")};
 add("%PDF-1.4\n");ob(1,()=>add("<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</DisplayDocTitle true>>>>"));ob(2,()=>add(`<</Type/Pages/Count ${J.length}/Kids[${J.map((_,i)=>4+3*i+" 0 R").join(" ")}]>>`));ob(3,()=>add("<</Author(Pr Bowba Yousseve)/Title(Devoir - Pr Bowba Yousseve)>>"));
 J.forEach((b,i)=>{const p=4+3*i,s="q BT 3 Tr /F 5 Tf "+Array.from({length:9},(_,k)=>`1 0 0 1 100 ${783-90*k} Tm (Pr Bowba Yousseve - prbowba.github.io) Tj`).join(" ")+" ET Q q 595 0 0 842 0 0 cm /I Do Q";ob(p,()=>add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>/XObject<</I ${p+2} 0 R>>>>/Annots[<</Type/Annot/Subtype/Link/Rect[150 4 445 34]/Border[0 0 0]/A<</S/URI/URI(https://prbowba.github.io/)>>>>]/Contents ${p+1} 0 R>>`));ob(p+1,()=>add(`<</Length ${s.length}>>stream\n${s}\nendstream`));
  ob(p+2,()=>{add(`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>stream\n`);add(b);add("\nendstream")})});
 const x=n,N=4+3*J.length;add(`xref\n0 ${N}\n0000000000 65535 f \n`);for(let i=1;i<N;i++)add(String(O[i]).padStart(10,"0")+" 00000 n \n");add(`trailer<</Size ${N}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(P,{type:"application/pdf"})}
async function dlPdf(id,n,c,t){const W=1488,H=2106,M=100,J=[];n=Math.min(n,MAXP);
 for(let i=0;i<n;i++){const im=new Image();im.src=await page(`${id}-e${i}`);await im.decode();const v=document.createElement("canvas");v.width=W;v.height=H;const g=v.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,W,H);
  const k=Math.min((W-80)/im.naturalWidth,(H-2*M-20)/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;g.imageSmoothingQuality="high";g.drawImage(im,(W-w)/2,M+10+(H-2*M-20-h)/2,w,h);
  g.fillStyle="#000";g.fillRect(70,M-14,W-140,3);g.fillRect(70,H-M+12,W-140,3);g.textBaseline="alphabetic";g.font="bold 38px sans-serif";g.fillText("Pr Bowba Yousseve",70,M-30);g.textAlign="right";g.font="bold 25px sans-serif";g.fillText("Physique-Chimie · "+c.q,W-70,M-30);g.fillText(`${i+1} sur ${n}`,W-70,H-M+50);g.textAlign="left";g.fillText("Pr Bowba Yousseve · prbowba.github.io",70,H-M+50);
  const s=atob(v.toDataURL("image/jpeg",.85).split(",")[1]),b=new Uint8Array(s.length);for(let j=0;j<s.length;j++)b[j]=s.charCodeAt(j);J.push(b)}
 const u=URL.createObjectURL(mkpdf(J,W,H)),a=document.createElement("a");a.href=u;a.download=`Pr_Bowba_Yousseve_${c.q}_${t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"").slice(0,60)||"Devoir"}.pdf`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
/* ---------- liste d'une classe ---------- */
const card=(d,c)=>`<li><a class="dvc" href="#${c.k}-dev-${esc(d.id)}"><b>${esc(d.titre)}</b><span class="note">${esc(d.nom)} · ${day(d.ts)} · ${+d.ne} page${d.ne>1?"s":""}</span>${cors(d).length?'<span class="tag1">✓ Avec corrigé</span>':'<span class="tag0">Sans corrigé</span>'}</a></li>`;
async function list(c){const my=++seq,box=$("dvbody");
 box.innerHTML=`<a class="btn main big" href="#${c.k}-dev-add" style="margin:0 0 14px">➕ Ajouter un devoir <span class="ar">أضف فرضًا</span></a><div id="dvmine"></div><div id="dvl"><p class="note">Chargement…</p></div>`;
 mine(c,my);let tk="",n=0;
 const more=async()=>{const j=await api(`/dv/${c.q}/l?pageSize=40&orderBy=ts%20desc${tk?"&pageToken="+encodeURIComponent(tk):""}`);if(my!==seq)return;const L=(j.documents||[]).map(obj);tk=j.nextPageToken||"";
  if(!n)$("dvl").innerHTML=L.length?'<ul class="bl" id="dvu"></ul><button class="btn" id="dvm" type="button">Voir plus</button>':'<p class="note" style="font-size:15px">Aucun devoir pour cette classe. Sois le premier à en ajouter un ! <span class="ar">لا يوجد أي فرض بعد، كن أول من يضيف.</span></p>';
  n+=L.length;if(L.length)$("dvu").insertAdjacentHTML("beforeend",L.map(d=>card(d,c)).join(""));const b=$("dvm");if(b){b.hidden=!tk;b.onclick=()=>{b.disabled=true;more().catch(()=>{}).then(()=>{b.disabled=false})}}};
 try{await more()}catch(e){if(my===seq)$("dvl").innerHTML=`<p class="note" style="font-size:15px">${why(e)}</p>`}}
/* suivi des envois faits depuis ce téléphone */
async function mine(c,my){const A=ls.get("mesdev",[]),L=A.filter(x=>x.c===c.q).slice(0,8);if(!L.length)return;
 const get=async p=>{try{return obj(await api(p))}catch(e){if(e.status===404)return null;throw e}};
 const R=await Promise.all(L.map(async x=>{try{if(await get("/dva/"+x.id))return[x,"att"];const d=await get(`/dv/${c.q}/l/${x.r||x.id}`);return[x,d&&(!x.r||cors(d).some(k=>k.i===x.id))?"pub":"non"]}catch(e){return[x,""]}}));
 if(my!==seq)return;const T={att:["tag0","⏳ En attente de l'accord du professeur","في انتظار موافقة الأستاذ"],pub:["tag1","✓ Publié","تم النشر"],non:["tag0","Non publié","لم يُنشر"]};
 const V=R.filter(r=>r[1]);if(V.length)$("dvmine").innerHTML=`<div class="acard"><b>Mes envois · <span class="ar">ما أرسلته</span></b>${V.map(([x,s])=>`<p style="margin:8px 0 0">${x.r?"Corrigé : ":""}${esc(x.t)}<br><span class="${T[s][0]}">${T[s][1]} · <span class="ar">${T[s][2]}</span></span></p>`).join("")}</div>`;
 const done=new Set(V.filter(r=>r[1]!=="att").map(r=>r[0].id));if(done.size)ls.set("mesdev",ls.get("mesdev",[]).filter(x=>!done.has(x.id)))}
/* ---------- un devoir ---------- */
async function view(c,id){const my=++seq,box=$("dvbody");box.innerHTML='<p class="note">Chargement…</p>';let d;
 try{d=obj(await api(`/dv/${c.q}/l/${id}`))}catch(e){if(my===seq)box.innerHTML=`<p class="note" style="font-size:15px">${e.status===404?'Ce devoir n\'existe plus. <span class="ar">هذا الفرض لم يعد موجودًا.</span>':why(e)}</p>`;return}
 if(my!==seq)return;const K=cors(d),pf=isProf();
 box.innerHTML=`<div class="acard"><h2>${esc(d.titre)}</h2><p class="note" style="margin:0">Ajouté par ${esc(d.nom)} · ${day(d.ts)}</p><div class="exa"><button class="btn sm" type="button" id="dvz">🔍 Agrandir</button><button class="dlp" type="button" id="dvp" title="Télécharger le devoir en PDF">⬇ PDF</button><a class="btn sm" href="#${c.k}-dev-cor-${esc(id)}">➕ Ajouter un corrigé <span class="ar">أضف تصحيحًا</span></a>${pf?'<button class="btn sm" type="button" id="dvd">Supprimer le devoir</button>':""}</div><p class="note" id="dvs" role="status"></p></div>
 <div id="dve"></div>${K.map((k,i)=>`<div class="exa" style="margin:0 0 14px"><button class="btn main" type="button" data-k="${i}">Voir le corrigé${K.length>1?" "+(i+1):""} · ${esc(k.a)}</button>${pf?`<button class="btn sm" type="button" data-kd="${i}">Supprimer ce corrigé</button>`:""}</div><div data-kb="${i}" hidden></div>`).join("")}`;
 $("dvz").onclick=()=>{const z=box.classList.toggle("dzoom");$("dvz").textContent=z?"Taille normale":"🔍 Agrandir"};
 $("dvp").onclick=async()=>{const b=$("dvp");b.disabled=true;b.textContent="…";try{await dlPdf(id,+d.ne||0,c,d.titre||"");$("dvs").textContent=""}catch(e){$("dvs").textContent="Téléchargement impossible : vérifie ta connexion."}b.disabled=false;b.textContent="⬇ PDF"};
 const sure=(b,f)=>async()=>{if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer la suppression";return}b.disabled=true;b.textContent="Suppression…";try{await f()}catch(e){b.disabled=false;b.textContent="Échec, réessayer"}};
 if(pf){$("dvd").onclick=sure($("dvd"),async()=>{await api(`/dv/${c.q}/l/${id}`,{method:"DELETE"},1);location.hash=c.k+"-dev";await wipe(id,"e",d.ne);for(const k of K)await wipe(k.i,"c",k.n)});
  box.querySelectorAll("[data-kd]").forEach(b=>{b.onclick=sure(b,async()=>{const k=K[+b.dataset.kd];await setCor(c.q,id,a=>a.filter(x=>x.i!==k.i));await wipe(k.i,"c",k.n);view(c,id)})})}
 box.querySelectorAll("[data-k]").forEach(b=>{b.onclick=()=>{const t=box.querySelector(`[data-kb="${b.dataset.k}"]`),k=K[+b.dataset.k];t.hidden=!t.hidden;b.textContent=(t.hidden?"Voir":"Masquer")+" le corrigé"+(K.length>1?" "+(+b.dataset.k+1):"")+" · "+k.a;if(!t.hidden&&!t.dataset.l){t.dataset.l=1;pages(t,k.i,"c",k.n,my)}}});
 pages($("dve"),id,"e",d.ne,my)}
const wipe=async(id,k,n)=>{for(let i=0;i<Math.min(n||0,MAXP);i++)await api(`/dvp/${id}-${k}${i}`,{method:"DELETE"},1).catch(()=>{})};
async function setCor(q,id,f){const d=obj(await api(`/dv/${q}/l/${id}`,{},1));await api(`/dv/${q}/l/${id}?updateMask.fieldPaths=cor&currentDocument.exists=true`,{method:"PATCH",body:JSON.stringify({fields:{cor:S(JSON.stringify(f(cors(d))))}})},1)}
/* ---------- formulaire ---------- */
async function form(c,ref){const my=++seq,box=$("dvbody");let par=null;
 if(ref){box.innerHTML='<p class="note">Chargement…</p>';try{par=obj(await api(`/dv/${c.q}/l/${ref}`))}catch(e){if(my===seq)box.innerHTML=`<p class="note">${e.status===404?"Ce devoir n'existe plus.":why(e)}</p>`;return}if(my!==seq)return}
 const pf=isProf();
 box.innerHTML=`<div class="acard"><h2>${ref?'Ajouter un corrigé <span class="ar">أضف تصحيحًا</span>':'Ajouter un devoir <span class="ar">أضف فرضًا</span>'}</h2>${ref?`<p style="margin:0">Devoir : <b>${esc(par.titre)}</b></p>`:""}
 <p class="note">${pf?"Connecté comme professeur : la publication est immédiate.":'Le professeur vérifie, puis publie pour toute la classe. <span class="ar">يتحقق الأستاذ ثم ينشره لكل القسم.</span>'}</p>
 <div class="agrid"><label>Ton nom <span class="ar">اسمك</span><input id="dvn" maxlength="80" autocomplete="name"></label>${ref?"":'<label>Titre du devoir <span class="ar">عنوان الفرض</span><input id="dvt" maxlength="120" placeholder="Ex. : Devoir N°1 de chimie"></label>'}</div>
 ${ref?"":'<h3 class="dh">Le devoir <span class="ar">الفرض</span></h3><div id="dvpe"></div>'}
 <h3 class="dh">Le corrigé${ref?"":" (facultatif)"} <span class="ar">التصحيح${ref?"":" (اختياري)"}</span></h3><div id="dvpc"></div>
 <button class="btn main big" type="button" id="dvsend">Envoyer · <span class="ar">إرسال</span></button><p class="note" id="dvs" role="status"></p></div>`;
 $("dvn").value=ls.get("anom","")||(pf?"Pr Bowba Yousseve":"");
 let id=rid(),sent=new Set();const btn=$("dvsend"),m=$("dvs"),busy={on:0,set(v){this.on=v;btn.disabled=!!v},ch(){id=rid();sent=new Set();m.textContent=""}};
 const E=ref?[]:picker($("dvpe"),busy),K=picker($("dvpc"),busy);
 btn.onclick=async()=>{const nom=$("dvn").value.trim(),t=ref?par.titre:$("dvt").value.trim();
  if(!nom){m.innerHTML='Écris ton nom. <span class="ar">اكتب اسمك.</span>';$("dvn").focus();return}
  if(!t){m.innerHTML='Écris le titre du devoir. <span class="ar">اكتب عنوان الفرض.</span>';$("dvt").focus();return}
  if(ref?!K.length:!E.length){m.innerHTML=ref?'Ajoute au moins une page du corrigé. <span class="ar">أضف صفحة من التصحيح.</span>':'Ajoute au moins une page du devoir. <span class="ar">أضف صفحة من الفرض.</span>';return}
  busy.set(1);const all=[...E.map((d,i)=>["e"+i,d]),...K.map((d,i)=>["c"+i,d])];let k=0;
  const mk=(p,f,au)=>api(p,{method:"POST",body:JSON.stringify({fields:f})},au).catch(e=>{if(e.status!==409)throw e});
  try{for(const[s,d]of all){k++;if(sent.has(s))continue;m.textContent=`Envoi de la page ${k} sur ${all.length}…`;await mk(`/dvp?documentId=${id}-${s}`,{d:S(d)});sent.add(s)}
   const ts=Date.now(),direct=pf&&await token();
   if(direct){if(ref)await setCor(c.q,ref,a=>[...a.filter(x=>x.i!==id),{i:id,n:K.length,a:nom.slice(0,80)}]);
    else await mk(`/dv/${c.q}/l?documentId=${id}`,{titre:S(t),nom:S(nom),classe:S(c.q),ts:I(ts),ne:I(E.length),cor:S(K.length?JSON.stringify([{i:id,n:K.length,a:nom.slice(0,80)}]):"[]")},1)}
   else{await mk(`/dva?documentId=${id}`,{k:S(ref?"cor":"dev"),titre:S(t),nom:S(nom),classe:S(c.q),ts:I(ts),ne:I(E.length),nc:I(K.length),ref:S(ref||"")});
    const A=ls.get("mesdev",[]);A.unshift({id,c:c.q,t,r:ref||"",ts});ls.set("mesdev",A.slice(0,30))}
   if(!pf)ls.set("anom",nom);if(my!==seq)return;
   box.innerHTML=`<div class="acard"><h2>${direct?"Publié ✓":"Envoyé ✓ Merci !"} <span class="ar">${direct?"تم النشر":"تم الإرسال، شكرًا لك"}</span></h2><p>${direct?"Toute la classe peut le voir maintenant.":'Il apparaîtra dans la liste dès que le professeur l\'aura accepté. <span class="ar">سيظهر في القائمة بعد موافقة الأستاذ.</span>'}</p><a class="btn main" href="#${c.k}-dev${ref?"-"+ref:""}">Retour</a></div>`;
  }catch(e){if(my!==seq)return;m.innerHTML=e.status===403?why(e):'Échec de l\'envoi. Vérifie ta connexion puis touche encore « Envoyer » : l\'envoi reprendra où il s\'est arrêté. <span class="ar">فشل الإرسال، حاول مرة أخرى.</span>';busy.set(0)}}}
/* ---------- professeur : devoirs en attente ---------- */
let Q=[];
async function pend(){if(!isProf()){Q=[];return}const j=await api("/dva?pageSize=100",{},1);Q=(j.documents||[]).map(obj).sort((a,b)=>a.ts-b.ts);const b=$("plnb");b.textContent=Q.length;b.hidden=!Q.length}
async function prof(){const box=$("pdev"),on=isProf()&&await token();$("pdv").hidden=!on;if(!on)return;box.innerHTML='<p class="note">Chargement…</p>';
 try{await pend();draw()}catch(e){box.innerHTML=e.status===403?'<p class="note">Rubrique pas encore activée : ajoutez les règles « Devoirs » dans Firebase. <span class="ar">أضف قواعد Devoirs في Firebase.</span></p>':'<p class="note">Lecture impossible (connexion ?).</p>'}}
function draw(){$("pdev").innerHTML=Q.length?Q.map(d=>`<div class="aq" data-d="${esc(d.id)}"><div class="aqh"><b>${d.k==="cor"?"Corrigé de : ":""}${esc(d.titre)}</b><span>${fmt(d.ts)}</span></div><p>${esc(d.nom)} · ${esc(d.classe)} · ${d.ne?d.ne+" page(s) de devoir":""}${d.ne&&d.nc?" + ":""}${d.nc?d.nc+" page(s) de corrigé":""}</p><div class="acts2" style="margin:0"><button class="btn sm" type="button" data-w="v">👁 Voir les pages</button><button class="btn sm main" type="button" data-w="p">✓ Publier</button><button class="btn sm" type="button" data-w="x">Refuser</button></div><div class="dvpv" hidden></div></div>`).join(""):'<p class="note">Aucun devoir en attente. <span class="ar">لا يوجد فرض في الانتظار.</span></p>'}
async function act(e){const b=e.target.closest("[data-w]");if(!b)return;const el=b.closest("[data-d]"),d=Q.find(x=>x.id===el.dataset.d),w=b.dataset.w;if(!d)return;
 if(w==="v"){const v=el.querySelector(".dvpv");v.hidden=!v.hidden;b.textContent=v.hidden?"👁 Voir les pages":"Masquer les pages";if(!v.hidden&&!v.dataset.l){v.dataset.l=1;v.innerHTML=(d.ne?'<h3 class="dh">Devoir</h3><div data-z="e"></div>':"")+(d.nc?'<h3 class="dh">Corrigé</h3><div data-z="c"></div>':"");if(d.ne)await pages(v.querySelector('[data-z="e"]'),d.id,"e",d.ne);if(d.nc)await pages(v.querySelector('[data-z="c"]'),d.id,"c",d.nc)}return}
 if(w==="x"&&b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer le refus";return}
 el.querySelectorAll("[data-w]").forEach(x=>x.disabled=true);const lab=b.textContent;b.textContent="…";
 try{const cl=/^[2-7](AS|C|D)$/.test(d.classe)?d.classe:null;if(!cl)throw new Error("classe");
  if(w==="p"){const k={i:d.id,n:d.nc,a:d.nom};
   if(d.k==="cor")await setCor(cl,d.ref,a=>[...a.filter(x=>x.i!==d.id),k]);
   else await api(`/dv/${cl}/l?documentId=${d.id}`,{method:"POST",body:JSON.stringify({fields:{titre:S(d.titre),nom:S(d.nom),classe:S(cl),ts:I(Date.now()),ne:I(d.ne),cor:S(d.nc?JSON.stringify([k]):"[]")}})},1).catch(e=>{if(e.status!==409)throw e})}
  await api("/dva/"+d.id,{method:"DELETE"},1);if(w==="x"){await wipe(d.id,"e",d.ne);await wipe(d.id,"c",d.nc)}
  Q=Q.filter(x=>x!==d);const n=$("plnb");n.textContent=Q.length;n.hidden=!Q.length;draw()}
 catch(e){el.querySelectorAll("[data-w]").forEach(x=>x.disabled=false);b.textContent=e.status===404?"Devoir supprimé : refusez ce corrigé":w==="p"?"Échec, réessayer":lab}}
$("pdev").addEventListener("click",act);$("pdvr").addEventListener("click",prof);
if(isProf())pend().catch(()=>{});
window.DEVO={open(c,a){C=c;$("dvbody").classList.remove("dzoom");if(!a)list(c);else if(a==="add")form(c);else if(a.startsWith("cor-"))form(c,a.slice(4));else view(c,a)},prof,leave(){seq++}};
})();
