/* Live : le professeur diffuse (WebRTC, Cloudflare Realtime via un Worker) ; tout le monde regarde et commente (Firestore). */
(function(){
const {api,token,S,I,obj,esc,ls,rid}=window.AIDE.x,B=v=>({booleanValue:!!v}),$=i=>document.getElementById(i);
const DOC="projects/qcm-bowba/databases/(default)/documents",SDK="https://www.gstatic.com/firebasejs/12.7.0/";
const ICE={iceServers:[{urls:"stun:stun.cloudflare.com:3478"}],bundlePolicy:"max-bundle"};
const STALE=6*60000,wait=t=>new Promise(r=>setTimeout(r,t)),isProf=()=>!!ls.get("prt","");
const ar=t=>` <span class="ar">${t}</span>`;
let N=null,on=false;                       // N : document live/now ; on : la page Live est ouverte
const active=n=>!!(n&&n.on&&n.sid&&Date.now()-n.hb<STALE);
async function read(){try{N=obj(await api("/live/now"))}catch(e){if(e.status===404)N={vide:1};else if(e.status===403)N=null}tile();return N}
async function save(f){const m=Object.keys(f).map(k=>"updateMask.fieldPaths="+k).join("&");await api("/live/now?"+m,{method:"PATCH",body:JSON.stringify({fields:f})},1);const o=obj({fields:f});delete o.id;N=Object.assign({},N,o);tile()}
function tile(){const t=$("livet");if(!t)return;const a=active(N);t.hidden=!(a||(N&&N.url)||(isProf()&&N));t.classList.toggle("lon",a);
 t.innerHTML=a?`<b>🔴 EN DIRECT</b><small>${esc(N.titre||"Cours en direct")}</small><span class="ar">مباشر الآن · ادخل للمشاهدة</span>`:`<b>📡 Live</b><span class="ar">البث المباشر</span>`}
/* ---------- Worker ---------- */
async function call(op,b,auth){const h={"Content-Type":"application/json"};if(auth)h.Authorization="Bearer "+(await token()||"");
 const r=await fetch(N.url+"/"+op,{method:"POST",headers:h,body:JSON.stringify(b)}),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.err||r.status);return j}
const iced=pc=>pc.iceGatheringState==="complete"?0:new Promise(r=>{const t=setTimeout(r,2500);pc.addEventListener("icegatheringstatechange",()=>{if(pc.iceGatheringState==="complete"){clearTimeout(t);r()}})});
/* ---------- diffusion (professeur) ---------- */
let P=null;                                // {st,pc,cam,mute,share,lock,hbt}
async function camera(face){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:{facingMode:face,width:{ideal:960},height:{ideal:540},frameRate:{ideal:20,max:24}}})}
async function publish(){const old=P.pc,pc=P.pc=new RTCPeerConnection(ICE),v=P.st.getVideoTracks()[0],a=P.st.getAudioTracks()[0];
 try{v.contentHint="detail"}catch(e){}
 const ta=pc.addTransceiver(a,{direction:"sendonly"}),tv=pc.addTransceiver(v,{direction:"sendonly",sendEncodings:[{maxBitrate:550000}]});
 await pc.setLocalDescription(await pc.createOffer());await iced(pc);
 const j=await call("diffuser",{sdp:pc.localDescription.sdp,tracks:[{mid:ta.mid,name:"a"},{mid:tv.mid,name:"v"}]},1);
 if(!P||P.pc!==pc){pc.close();return null}
 await pc.setRemoteDescription({type:"answer",sdp:j.sdp});P.sa=ta.sender;P.sv=tv.sender;if(old)old.close();
 await new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error("connexion")),15000),f=()=>{if(pc.connectionState==="connected"){clearTimeout(t);ok()}else if(pc.connectionState==="failed"){clearTimeout(t);ko(new Error("connexion"))}};pc.addEventListener("connectionstatechange",f);f()});
 pc.addEventListener("connectionstatechange",()=>{if(P&&P.pc===pc&&["failed","disconnected"].includes(pc.connectionState))setTimeout(()=>{if(P&&P.pc===pc&&pc.connectionState!=="connected")again()},pc.connectionState==="failed"?0:5000)});
 return j.s}
async function again(){if(!P||P.re)return;P.re=1;msg("Connexion perdue : reprise du live…");while(P){try{const s=await publish();if(!P)break;await save({sid:S(s),hb:I(Date.now())});msg("");break}catch(e){await wait(3000)}}if(P)P.re=0}
const msg=t=>{const m=$("lvs");if(m)m.innerHTML=t};
async function go(){const b=$("lvgo"),titre=$("lvti").value.trim();b.disabled=true;
 try{if(!await token())throw new Error("reconnecte-toi dans l'Espace professeur");
  P.lid=rid();msg("Connexion au serveur…");const s=await publish();
  await save({on:B(true),sid:S(s),lid:S(P.lid),titre:S(titre.slice(0,100)),ch:B(true),ts:I(Date.now()),hb:I(Date.now())});
  P.live=1;P.hbt=setInterval(()=>save({hb:I(Date.now())}).catch(()=>{}),120000);try{P.lock=await navigator.wakeLock.request("screen")}catch(e){}
  profUI();talk()}
 catch(e){if(P&&P.pc){P.pc.close();P.pc=null}msg("Le live n'a pas démarré : "+esc(e.message)+"."+ar("لم يبدأ البث، حاول مرة أخرى."));b.disabled=false}}
async function stop(){const l=P;P=null;if(l){clearInterval(l.hbt);l.st.getTracks().forEach(t=>t.stop());if(l.cam)l.cam.getTracks().forEach(t=>t.stop());if(l.pc)l.pc.close();if(l.lock)l.lock.release().catch(()=>{})}
 for(let i=0;i<4;i++){try{await save({on:B(false)});break}catch(e){await wait(1500)}}if(on)open()}
async function flip(){const f=P.face==="user"?"environment":"user";try{const old=P.st.getVideoTracks()[0];old.stop();const n=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:f},width:{ideal:960},height:{ideal:540},frameRate:{ideal:20,max:24}}});swap(n.getVideoTracks()[0]);P.face=f}catch(e){msg("Changement de caméra impossible.")}}
function swap(t){try{t.contentHint="detail"}catch(e){}const a=P.st.getAudioTracks();P.st=new MediaStream([...a,t]);if(P.sv)P.sv.replaceTrack(t);$("lvv").srcObject=P.st;$("lvv").classList.toggle("mir",P.face==="user"&&!P.share)}
async function share(){if(P.share){const t=P.st.getVideoTracks()[0];t.onended=null;t.stop();P.share=0;const n=await navigator.mediaDevices.getUserMedia({video:{facingMode:P.face,width:{ideal:960},height:{ideal:540}}});swap(n.getVideoTracks()[0]);profBar();return}
 try{const d=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:10}});P.st.getVideoTracks()[0].stop();P.share=1;const t=d.getVideoTracks()[0];swap(t);t.onended=()=>{if(P&&P.share)share()};profBar()}catch(e){}}
function profBar(){const b=$("lvbar");if(!b)return;b.innerHTML=`<button class="btn sm" type="button" data-l="mic">${P.mute?"🔇 Micro coupé":"🎤 Micro"}</button>${P.share?"":'<button class="btn sm" type="button" data-l="flip">🔄 Caméra</button>'}${navigator.mediaDevices.getDisplayMedia?`<button class="btn sm" type="button" data-l="share">🖥️ ${P.share?"Arrêter le partage":"Écran"}</button>`:""}${P.live?`<button class="btn sm" type="button" data-l="ch">${N.ch?"💬 Bloquer les commentaires":"💬 Autoriser les commentaires"}</button><button class="btn sm lred" type="button" data-l="end">⏹ Terminer le live</button>`:""}`}
function profUI(){$("lvb").innerHTML=`<div class="lvw"><video id="lvv" autoplay playsinline muted></video>${P.live?'<span class="lbad">🔴 EN DIRECT</span>':""}</div><div class="cbar" id="lvbar"></div>${P.live?`<b>${esc(N.titre)}</b>`:`<div class="agrid"><label>Titre du live${ar("عنوان البث")}<input id="lvti" maxlength="100" placeholder="Ex. : Révision chimie 7D"></label></div><button class="btn big lred" id="lvgo" type="button">🔴 Commencer le live${ar("ابدأ البث")}</button>`}<p class="note" id="lvs" role="status"></p><div id="lvc"></div>`;
 $("lvv").srcObject=P.st;$("lvv").classList.toggle("mir",P.face==="user"&&!P.share);profBar();if(!P.live)$("lvgo").onclick=go}
async function prep(){const b=$("lvp");b.disabled=true;try{if(!navigator.mediaDevices||!window.RTCPeerConnection)throw 0;const st=await camera("user");if(!on){st.getTracks().forEach(t=>t.stop());return}P={st,face:"user"};profUI()}catch(e){b.disabled=false;msg("Caméra ou micro refusé : autorise-les dans le navigateur, puis recommence."+ar("اسمح باستعمال الكاميرا والميكروفون ثم أعد المحاولة."))}}
/* ---------- spectateur ---------- */
let V=null;
async function view(){const v=V={sid:N.sid};try{const pc=v.pc=new RTCPeerConnection(ICE),ms=new MediaStream();
  pc.ontrack=e=>{ms.addTrack(e.track);const x=$("lvv");if(x&&x.srcObject!==ms){x.srcObject=ms;x.play().catch(()=>{x.muted=true;x.play().catch(()=>{});msg('<button class="btn main" type="button" id="lvson">🔊 Activer le son</button>');$("lvson").onclick=()=>{x.muted=false;msg("")}})}};
  pc.onconnectionstatechange=()=>{if(V!==v)return;if(pc.connectionState==="connected")msg("");if(pc.connectionState==="failed")retry(v);if(pc.connectionState==="disconnected")setTimeout(()=>{if(V===v&&pc.connectionState!=="connected")retry(v)},4000)};
  const j=await call("regarder",{de:v.sid});if(V!==v){pc.close();return}
  await pc.setRemoteDescription({type:"offer",sdp:j.sdp});await pc.setLocalDescription(await pc.createAnswer());await iced(pc);await call("repondre",{s:j.s,sdp:pc.localDescription.sdp});
  setTimeout(()=>{if(V===v&&pc.connectionState!=="connected")retry(v)},15000)}
 catch(e){retry(v)}}
async function retry(v){if(V!==v||v.dead)return;v.dead=1;if(v.pc)v.pc.close();msg("Connexion au live…"+ar("جارٍ الاتصال بالبث…"));await wait(3000);if(V===v){V=null;if(on&&active(N))view()}}
function quit(){const v=V;V=null;if(v&&v.pc)v.pc.close()}
/* ---------- commentaires ---------- */
let un=null,L=[],cid="";
async function sdk(){const [a,f]=await Promise.all([import(SDK+"firebase-app.js"),import(SDK+"firebase-firestore.js")]);if(!sdk.db)sdk.db=f.getFirestore(a.initializeApp({apiKey:"AIzaSyCe36rtEDuUask-h62MviJ2PkCwRKPEeA0",projectId:"qcm-bowba"},"live"));return{f,db:sdk.db}}
/* suit live/now et les commentaires en temps réel ; sans le SDK : lecture toutes les 10 s */
let unN=null;
async function follow(){const my=follow.k=(follow.k||0)+1;try{const{f,db}=await sdk();if(!on||my!==follow.k)return;unN=f.onSnapshot(f.doc(db,"live/now"),d=>{const x=d.data();if(x&&!P){N=Object.assign({id:"now"},x);tile();change()}},()=>{})}
 catch(e){if(!on||my!==follow.k)return;const t=setInterval(async()=>{if(P)return;await read();change()},10000);unN=()=>clearInterval(t)}}
async function listen(lid){if(un){un();un=null}cid=lid;L=[];const ok=()=>on&&cid===lid;
 try{const{f,db}=await sdk();if(!ok())return;un=f.onSnapshot(f.query(f.collection(db,`livec/${lid}/m`),f.orderBy("t","desc"),f.limit(40)),s=>{L=s.docs.map(d=>Object.assign({id:d.id},d.data())).reverse();cdraw()},()=>{})}
 catch(e){if(!ok())return;const g=async()=>{try{const j=await api(`/livec/${lid}/m?pageSize=40&orderBy=t%20desc`);if(ok()){L=(j.documents||[]).map(obj).reverse();cdraw()}}catch(e){}};g();const t=setInterval(g,10000);un=()=>clearInterval(t)}}
function cdraw(){const b=$("lvl");if(!b)return;const low=b.scrollHeight-b.scrollTop-b.clientHeight<60,p=isProf();
 b.innerHTML=L.length?L.map(m=>`<div class="lm${m.prof?" lp":""}" dir="auto"><b>${m.prof?"👨‍🏫 Pr Bowba":esc(m.nom)}</b> ${esc(m.texte)}${p?`<button type="button" data-dm="${esc(m.id)}" aria-label="Supprimer">✕</button>`:""}</div>`).join(""):`<p class="note">Aucun commentaire pour le moment.${ar("لا توجد تعليقات بعد.")}</p>`;if(low)b.scrollTop=b.scrollHeight}
function talk(){const c=$("lvc");if(!c)return;const p=isProf(),open_=p||N.ch;
 c.innerHTML=`<div class="lvl" id="lvl" aria-live="polite"></div>${open_?`<form class="lvf" id="lvf">${p?"":`<input id="lvn" maxlength="40" autocomplete="name" placeholder="Ton nom · اسمك" value="${esc(ls.get("anom","")).slice(0,60)}">`}<div><input id="lvt" maxlength="300" autocomplete="off" placeholder="Écris un commentaire · اكتب تعليقًا"><button class="btn main" type="submit">➤</button></div></form>`:`<p class="note">Les commentaires sont fermés par le professeur.${ar("أغلق الأستاذ التعليقات.")}</p>`}<p class="note" id="lvm" role="status"></p>`;
 if(cid!==N.lid||!un)listen(N.lid);cdraw();$("lvl").scrollTop=1e6;
 if(open_)$("lvf").onsubmit=async e=>{e.preventDefault();const t=$("lvt").value.trim(),n=p?"Pr Bowba Yousseve":$("lvn").value.trim(),m=$("lvm");if(!t)return;
  if(!n){m.innerHTML="Écris ton nom."+ar("اكتب اسمك.");$("lvn").focus();return}
  if(!p&&Date.now()-(talk.t||0)<3000){m.innerHTML="Attends quelques secondes."+ar("انتظر بضع ثوان.");return}
  const b=$("lvf").querySelector("button");b.disabled=true;m.textContent="";
  try{const f={nom:S(n.slice(0,40)),texte:S(t.slice(0,300))};if(p)f.prof=B(true);
   await api(":commit",{method:"POST",body:JSON.stringify({writes:[{update:{name:`${DOC}/livec/${N.lid}/m/${rid()}`,fields:f},currentDocument:{exists:false},updateTransforms:[{fieldPath:"t",setToServerValue:"REQUEST_TIME"}]}]})},p);
   $("lvt").value="";talk.t=Date.now();if(!p)ls.set("anom",n)}
  catch(e){m.innerHTML="Commentaire non envoyé."+ar("لم يُرسل التعليق.")}b.disabled=false}}
/* ---------- page ---------- */
let shown="";
function change(){if(!on||P)return;const k=active(N)?"on|"+N.lid+"|"+N.ch:"off";if(k!==shown){const same=shown.startsWith("on|"+N.lid)&&k!=="off";shown=k;if(same)talk();else draw()}else if(active(N)&&V&&V.sid!==N.sid){quit();view()}}
function draw(){const b=$("lvb");quit();
 if(active(N)){b.innerHTML=`<div class="lvw"><video id="lvv" playsinline></video><span class="lbad">🔴 EN DIRECT</span><button class="btn main" id="lvw" type="button">▶ Regarder${ar("شاهد")}</button><button class="lfs" id="lvfs" type="button" aria-label="Plein écran">⛶</button></div><b>${esc(N.titre||"Cours en direct")}</b><p class="note" id="lvs" role="status"></p><div id="lvc"></div>`;
  $("lvw").onclick=()=>{$("lvw").remove();msg("Connexion au live…"+ar("جارٍ الاتصال بالبث…"));view()};$("lvfs").onclick=()=>{const x=$("lvv"),w=x.parentNode;(w.requestFullscreen?w.requestFullscreen():Promise.reject()).catch(()=>{x.webkitEnterFullscreen&&x.webkitEnterFullscreen()})};talk()}
 else{if(un){un();un=null}cid="";b.innerHTML=`<div class="acard" style="text-align:center"><h2>Pas de live pour le moment${ar("لا يوجد بث مباشر الآن")}</h2><p class="note">Quand le professeur commence, la vidéo apparaît ici toute seule.${ar("عندما يبدأ الأستاذ البث سيظهر هنا تلقائيًا.")}</p></div>`}
 if(isProf()&&!active(N))setup()}
function setup(){const u=(N&&N.url)||"";$("lvb").innerHTML=`<div class="acard"><h2>Démarrer un live${ar("ابدأ بثًا مباشرًا")}</h2>${u?`<p class="note">Vérifie d'abord ta caméra, puis commence. Les élèves ne te voient qu'après « Commencer ».${ar("لن يراك التلاميذ إلا بعد الضغط على «ابدأ».")}</p><button class="btn main big" id="lvp" type="button">📷 Préparer la caméra</button>`:""}<p class="note" id="lvs" role="status"></p><details${u?"":" open"}><summary>Réglage du serveur${ar("إعداد الخادم")}</summary><div class="agrid"><label>Adresse du Worker Cloudflare<input id="lvu" type="url" value="${esc(u)}" placeholder="https://live-bowba.….workers.dev"></label></div><button class="btn" id="lvus" type="button">Vérifier et enregistrer</button></details></div>`;
 if(u)$("lvp").onclick=prep;
 $("lvus").onclick=async()=>{const x=$("lvu").value.trim().replace(/\/+$/,"");if(!/^https:\/\/[\w.-]+$/.test(x)){msg("Adresse incorrecte : elle commence par https:// et finit par workers.dev");return}
  msg("Vérification…");try{const j=await(await fetch(x)).json();if(!j.ok)throw 0;if(!j.pret){msg("Le Worker répond, mais il manque APP_ID ou APP_SECRET.");return}}catch(e){msg("Ce Worker ne répond pas."+ar("الخادم لا يستجيب."));return}
  try{await save({url:S(x),on:B(false)});setup();msg("Enregistré ✓"+ar("تم الحفظ"))}catch(e){msg(e.status===403?"Firebase refuse : ajoute d'abord les règles « Live »."+ar("أضف قواعد Live في Firebase أولًا."):"Enregistrement impossible.")}}}
async function open(){on=true;shown="";if(P){if(P.live){profUI();talk()}else profUI();return}
 $("lvb").innerHTML='<p class="note">Chargement…</p>';await read();if(!on)return;
 if(!N&&!isProf()){$("lvb").innerHTML=`<p class="note">Le live n'est pas encore activé.${ar("البث غير مفعّل بعد.")}</p>`;return}
 shown=active(N)?"on|"+N.lid+"|"+N.ch:"off";draw();if(!unN)follow()}
function leave(){if(!on)return;on=false;follow.k=(follow.k||0)+1;quit();if(un){un();un=null}cid="";if(unN){unN();unN=null}if(P&&!P.live){P.st.getTracks().forEach(t=>t.stop());P=null}}
$("lvb").addEventListener("click",async e=>{const d=e.target.closest("[data-dm]");if(d){d.disabled=true;await api(`/livec/${cid}/m/${d.dataset.dm}`,{method:"DELETE"},1).then(()=>{L=L.filter(m=>m.id!==d.dataset.dm);cdraw()}).catch(()=>{d.disabled=false});return}
 const b=e.target.closest("[data-l]");if(!b||!P)return;const w=b.dataset.l;
 if(w==="mic"){P.mute=!P.mute;P.st.getAudioTracks().forEach(t=>t.enabled=!P.mute);profBar()}
 if(w==="flip"){b.disabled=true;await flip();if(P)profBar()}if(w==="share")share();
 if(w==="ch"){b.disabled=true;await save({ch:B(!N.ch)}).catch(()=>{});profBar()}
 if(w==="end"){if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer : terminer";return}b.disabled=true;stop()}});
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;if(P&&P.live)navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>{if(P)P.lock=l}).catch(()=>{});else if(!on)read()});
addEventListener("beforeunload",e=>{if(P&&P.live)e.preventDefault()});
setInterval(()=>{if(!document.hidden&&!on&&!P&&$("home").classList.contains("on"))read()},90000);
read();
window.LIVE={open,leave};
})();
