/* Compteur anonyme : seulement des nombres (téléphones, installations, classes), jamais de nom ni d'adresse */
(function(){
const A=window.AIDE&&AIDE.x;if(!A)return;const {token,ls,esc}=A;
const HOTE="prbowba.github.io",DOC="projects/qcm-bowba/databases/(default)/documents/stats/",URL0="https://firestore.googleapis.com/v1/",KEY="AIzaSyCe36rtEDuUask-h62MviJ2PkCwRKPEeA0";
const CL=["2as","3as","4as","5d","5c","6d","6c","7d","7c"],NOM={"2as":"2e AS","3as":"3e AS","4as":"4e AS","5d":"5e D","5c":"5e C","6d":"6e D","6c":"6e C","7d":"7e D","7c":"7e C"};
const jour=t=>new Date(t||Date.now()).toISOString().slice(0,10);
const actif=location.hostname===HOTE&&!/[?&]test\b/.test(location.search)&&!navigator.webdriver;
async function plus(W){ /* W : [[document,[champs]],…] */
 const r=await fetch(`${URL0}projects/qcm-bowba/databases/(default)/documents:commit?key=${KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({writes:W.map(([d,f])=>({update:{name:DOC+d,fields:{}},updateMask:{fieldPaths:[]},updateTransforms:f.map(k=>({fieldPath:k,increment:{integerValue:"1"}}))}))})});
 if(!r.ok)throw new Error(r.status)}
const vieux=/\.netlify\.app$/.test((()=>{try{return new URL(document.referrer).hostname}catch(e){return""}})());
let occ=false;
async function compter(){
 if(!actif||occ||ls.get("prt",""))return;occ=true;
 try{
  const T=[],J=[],s=ls.get("vis",{})||{},j=jour();
  if(!s.v)T.push("v");
  if(vieux&&!s.n&&!s.o){s.o=1;ls.set("vis",s)}
  if(s.o&&!s.n)T.push("n");
  if(!s.i&&(matchMedia("(display-mode: standalone)").matches||navigator.standalone))T.push("i");
  const k=location.hash.slice(1).split("-")[0].replace(/^(bac|prop)([dc])$/,"7$2");if(CL.includes(k)&&!(s.k||[]).includes(k))T.push("k"+k);
  if(s.j!==j)J.push("v");
  const W=[];if(T.length)W.push(["total",T]);if(J.length)W.push([j,J]);
  if(W.length){await plus(W);const z=ls.get("vis",{})||{};for(const f of T)if(f[0]==="k")z.k=(z.k||[]).concat(f.slice(1));else z[f]=1;if(J.length)z.j=j;ls.set("vis",z)}
 }catch(e){}finally{occ=false}}
if(actif){setTimeout(compter,4000);addEventListener("hashchange",()=>setTimeout(compter,1500));document.addEventListener("visibilitychange",()=>{if(!document.hidden)compter()})}
/* ---------- affichage dans la page du professeur ---------- */
async function lire(d,t){const r=await fetch(URL0+DOC+d+"?key="+KEY,{headers:{Authorization:"Bearer "+t}});if(r.status===404)return{};if(!r.ok)throw new Error(r.status);const f=(await r.json()).fields||{},o={};for(const k in f)o[k]=+(f[k].integerValue||0);return o}
async function voir(){const b=document.getElementById("visb"),t=await token();document.getElementById("visc").hidden=!t;if(!t)return;b.innerHTML='<p class="note">Chargement…</p>';
 try{const D=[...Array(7)].map((_,i)=>jour(Date.now()-i*864e5)),[T,...L]=await Promise.all(["total",...D].map(d=>lire(d,t)));
  const c=(n,fr,ar)=>`<div><b>${n||0}</b><small>${fr}<span class="ar">${ar}</span></small></div>`,M=Math.max(1,...L.map(x=>x.v||0)),K=CL.map(k=>[NOM[k],T["k"+k]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  b.innerHTML=`<div class="vis4">${c(T.v,"téléphones au total","مجموع الهواتف")}${c(L[0].v,"aujourd'hui","اليوم")}${c(T.n,"venus de l'ancien site","من الموقع القديم")}${c(T.i,"installations","ثبّتوا التطبيق")}</div>
  <h3>7 derniers jours <span class="ar">آخر 7 أيام</span></h3>${D.map((d,i)=>`<div class="visl"><span>${d.slice(8)}/${d.slice(5,7)}</span><i style="width:${70*(L[i].v||0)/M}%"></i><b>${L[i].v||0}</b></div>`).join("")}
  ${K.length?`<h3>Classes ouvertes <span class="ar">الأقسام</span></h3><p class="visk">${K.map(x=>`<span>${esc(x[0])} : <b>${x[1]}</b></span>`).join("")}</p>`:""}`}
 catch(e){b.innerHTML=e.message==="403"?'<p class="note">Le compteur attend l\'autorisation dans Firebase (Règles). <span class="ar">العدّاد ينتظر إضافة القاعدة في Firebase.</span></p>':'<p class="note">Lecture impossible pour le moment. <span class="ar">تعذّرت القراءة الآن.</span></p>'}}
window.VIS={voir};
const r=document.getElementById("visr");if(r)r.onclick=voir;
})();
