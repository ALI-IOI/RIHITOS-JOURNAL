/* Journal app: all logic. Content lives in data/*.js */
"use strict";
(() => {
const TOUCH=matchMedia("(hover: none) and (pointer: coarse)").matches||(navigator.maxTouchPoints>0&&innerWidth<1100);
const LITE=TOUCH&&((navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4));
document.documentElement.classList.toggle("touch",TOUCH); document.documentElement.classList.toggle("lite",LITE);
const PH=Object.fromEntries(PHASES.map(p=>[p.k,p]));
const BY=Object.fromEntries(ITEMS.map(i=>[i.id,i]));

function renderSkills(){
  const proto=[["Stuck 30–45 min?","Check the official docs and search the forum archive first; most questions were asked before."],["Then ask","Use the question template on the Community page, in the one community that fits."],["Learn just enough","Finish the project; note what you skipped in the README's Lessons section."],["Make it stick","Write 3 Anki cards and set the K item to Done in the tracker."]];
  document.getElementById("skills").innerHTML=`<div class="proto">${proto.map(([a,b])=>`<div class="glass"><b>${a}</b><span>${b}</span></div>`).join("")}</div>`+
  DOMAINS.map(dm=>`<div class="dom ph-${esc(dm.k)}"><h2>${esc(dm.name)}</h2><p>${esc(dm.lead)}</p><div class="sk-grid">${SKILLS.filter(s=>s.d===dm.k).map(s=>`<article class="sk glass ph-${esc(dm.k)}"><div class="top-line"><span class="kid">${esc(s.id)}</span>${pillSelect("s",s.id,st(s.id))}</div><h3>${esc(s.t)}</h3><div class="trig"><b>Learn when</b>${esc(s.when)}. ${esc(s.why)}</div><ul>${s.learn.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="links">${s.res.map(r=>`<a href="${safeUrl(r.u)}" target="_blank" rel="noopener">${r.best?'<span class="tag best">★</span>':""}<span class="tag ${r.c==="Free"?"free":"paid"}">${r.c}</span><span class="t">${esc(r.t)}</span></a>`).join("")}</div><div class="ask"><b>Ask at</b>${esc(s.ask)}</div></article>`).join("")}</div></div>`).join("");
}
function renderCommunity(){
  const tpl=`Title: [What you're doing] fails with [symptom] on [hardware/software + version]

Goal: what you're trying to make happen.
What happens instead: exact error text, or what you observe (with numbers).
Setup: board, firmware/ROS/PX4 version, OS, wiring photo or diagram.
Minimal example: the smallest code or config that still shows the problem.
What I tried: each attempt and what changed.
Logs: attach the flight log / terminal output / scope capture.`;
  const rules=[["Search first","Search the forum and docs; link what you found so people see you tried."],["One problem per post","Small, specific questions get answered within hours; vague ones get ignored."],["Close the loop","Post the fix when you find it, and mark the answer. People remember who does."],["Give back","Answer beginner questions in your strongest area. It cements your own learning and builds a public reputation."]];
  document.getElementById("community").innerHTML=`<div class="sec-h" style="margin-top:20px"><h2>How to ask so experts answer</h2><small>Works on every forum, Reddit and Discord</small></div>
  <div class="cols"><pre class="ask-tpl glass" tabindex="0">${esc(tpl)}</pre><div class="proto" style="margin:0">${rules.map(([a,b])=>`<div class="glass"><b>${a}</b><span>${b}</span></div>`).join("")}</div></div>
  ${COMM.map(g=>`<div class="dom ph-${esc(g.ph)}"><h2>${esc(g.k)}</h2><div class="cm-grid">${g.list.map(([n,p,u,f])=>`<a class="cm glass ph-${esc(g.ph)}" href="${safeUrl(u)}" target="_blank" rel="noopener"><span class="pf">${esc(p)}</span><span class="nm">${esc(n)}</span><span class="fo">${esc(f)}</span></a>`).join("")}</div></div>`).join("")}
  ${TEXT.communityNote?`<div class="note glass">${safeHtml(TEXT.communityNote)}</div>`:""}`;
}

/* ---------- learning links per item ---------- */
const linksOf=id=>LINKS[id]||(BY[id]&&BY[id].links)||[];
const linkList=(id,cls="lk")=>linksOf(id).map(([t,u])=>`<a class="${cls}" href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("");

let prog={}, store=null, canWrite=true, mode="local";
const st=id=>prog[id]?.status??0, rv=id=>prog[id]?.review??0;
const LKEY=PROFILE.key+"-progress";
try{const s=localStorage.getItem(LKEY); if(s) prog=cleanBundle({progress:JSON.parse(s)}).progress||{};}catch(e){}
const saveLocal=()=>{try{localStorage.setItem(LKEY,JSON.stringify(prog));}catch(e){}};
const pending={};
// tells the drone (scene/src/moves.js) that something was finished
const sayDone=()=>dispatchEvent(new Event("journal:done"));
function write(id,patch){
  if(patch.status!=null&&patch.status!==(prog[id]?.status??0)) patch=Object.assign({d:patch.status===2?iso(new Date()):""},patch); // the day it was finished, for plan against reality
  if(patch.status===2&&prog[id]?.status!==2) sayDone();
  prog[id]=Object.assign({status:0,review:0,notes:""},prog[id],patch,{u:Date.now()}); renderAll(); markDirty();
  if(mode==="db"&&store){
    const body={status:prog[id].status,review:prog[id].review,notes:prog[id].notes||"",updated:new Date().toISOString()};
    pending[id]=(pending[id]||Promise.resolve()).then(()=>store.doc("progress/"+id).set(body)).catch(e=>{ if(e&&e.code==="invalid_argument"){canWrite=false;applyReadOnly();} setSync(false,"Save failed");});
  } else saveLocal();
}

let today=new Date(); today.setHours(0,0,0,0);
const d=s=>new Date(s+"T00:00:00");
const daysTo=s=>Math.max(0,Math.ceil((d(s)-today)/864e5));
const isLate=it=>st(it.id)<2&&d(it.due)<today;
// esc, safeUrl and safeHtml: js/safe.js
const phaseItems=k=>ITEMS.filter(i=>i.phase===k);
const countable=it=>st(it.id)!==3;
function pillSelect(kind,id,val){const opts=(kind==="s"?STATUS:REVIEW).map((o,i)=>`<option value="${i}" ${i===val?"selected":""}>${o}</option>`).join("");
  return `<select class="pill ${kind==="s"?"s":"r"}-${val}" data-kind="${kind}" data-id="${esc(id)}" id="${kind}-${esc(id)}" aria-label="${kind==="s"?"Status":"Review"} for ${esc(id)}" ${canWrite?"":"disabled"}>${opts}</select>`;}
document.addEventListener("change",e=>{const el=e.target; if(el.matches("select.pill[data-id]")) write(el.dataset.id, el.dataset.kind==="s"?{status:+el.value}:{review:+el.value});});

/* ---------- the extra pages: their code loads the first time one is opened (js/more/) ---------- */
const MORE={builds:["data/builds/list.js","js/more/builds.js"],bench:["js/more/plot.js","js/more/bench.js"],field:["js/more/field.js"],record:["js/more/record.js"],concepts:["js/more/plot.js","js/more/concepts.js"],map:["js/more/map.js"],notes:["js/more/notes.js"],contribute:["js/more/contribute.js"],public:["data/public.js","js/more/public.js"]};
const JMORE=window.JMORE={}, asked={};
const need=src=>asked[src]||(asked[src]=window.J_INLINE?new Promise(ok=>document.readyState==="complete"?ok():addEventListener("load",ok)):new Promise((ok,no)=>{const s=document.createElement("script"); s.src=src; s.onload=ok; s.onerror=()=>{delete asked[src]; s.remove(); no(new Error("Couldn't load "+src));}; document.head.appendChild(s);}));
const needAll=async list=>{for(const f of list) await need(f);};
function openMore(v){
  const host=document.getElementById("m-"+v), m=JMORE[v];
  if(host.dataset.open){ const a=document.activeElement; if(!(host.contains(a)&&a.matches("input,select,textarea"))) m.refresh?.(); return; } // never redraw under someone who is typing
  if(!window.J_INLINE&&!document.getElementById("css-more")){const l=document.createElement("link"); l.id="css-more"; l.rel="stylesheet"; l.href="css/more.css"; document.head.appendChild(l);}
  needAll(["js/more/logic.js","js/more/kit.js",...MORE[v]]).then(()=>{if(host.dataset.open) return; host.dataset.open="1"; host.textContent=""; JMORE[v].open(host);}).catch(e=>{console.warn(e); host.textContent="This page couldn't load. Check the connection, then open it again."; VDIRTY.add(v);});
}
// what those pages save: {kind:{id:{…,u}}}; it travels with the backup and the Gist, item by item like the rest
const MKEY=PROFILE.key+"-more"; let more={}; try{more=cleanBundle({more:JSON.parse(localStorage.getItem(MKEY)||"{}")}).more||{};}catch(e){}
const keepMore=()=>{try{localStorage.setItem(MKEY,JSON.stringify(more)); return true;}catch(e){return false;}};
function saveMore(kind,id,patch){ const k=more[kind]||(more[kind]={}); k[id]=patch===null?{del:true,u:Date.now()}:Object.assign({},k[id],{del:false},patch,{u:Date.now()}); const ok=keepMore(); markDirty(); return ok; }

let scene={};
const VIEWS=[["home","Home"],["mission","Mission"],["tracker","Tracker"],["daily","Daily"],["inbox","Inbox"],["board","Board"],["plan","Plan"],["learn","Learn"],["books","Books"],["parts","Parts"],["cred","Credentials"],["skills","Skills"],["community","Community"],["port","Portfolio"],["apply","Apply"],["console","Console"],["builds","Builds"],["bench","Bench"],["field","Field"],["record","Record"],["concepts","Concepts"],["map","Map"],["notes","Notes"],["contribute","Contribute"],["public","Public"]];
if(typeof WIZARD!=="undefined") VIEWS.splice(1,0,["start","Start"]);
const nav=document.getElementById("nav"), onav=document.getElementById("overlay-nav"), overlay=document.getElementById("overlay");
// the pages, by what you are doing when you need them
const NAVG=[["Fly","Run the plan, day by day.",["mission","tracker","board","daily","record","inbox"]],["Build","What to make, with which parts.",["builds","plan","parts","skills","bench","field"]],["Learn","Where to study, and who to ask.",["learn","concepts","books","map","notes","community","contribute"]],["Launch","Turn the work into a place.",["cred","port","apply"]],["System","Make this journal yours.",["start","public","console"]]];
const NAVD={builds:"One page per build: parts, wiring, a program you can run, what broke",bench:"Plot a serial port or a log file, and measure a step response",field:"Weather limits, checklists, batteries, crashes and safety standards",record:"Weekly log, gates, hours, and the plan against what happened",concepts:"Debounce, PWM, I2C, sensor fusion and PID, each with a drawing to move",map:"Which build needs which skill and which book",notes:"Courses, chapters and papers in your own words",contribute:"Beginner issues and open questions to answer, and a log of what you gave",public:"What visitors can see of this journal",home:"The live screen and every page at a glance",start:"Answer 7 questions and the journal rebuilds around you",mission:"The whole roadmap on one page: phases, countdowns, deadlines",plan:"How the hours work, and each phase explained",tracker:"Every project and milestone with its status and notes",board:"The same items as cards: to do, doing, done",daily:"Tick the time blocks you worked; see your % per day",inbox:"Pinned links, plus mail and notifications if you connect them",parts:"What you own and what to buy, in the order you need it",learn:"Courses and docs for each stage, free first",books:"Books worth reading, with the chapters you need",skills:"Side skills learned just before the project needs them",community:"Forums and groups where experts answer questions",cred:"Certificates that test real skill, and when to take them",port:"Turn each project into a repo, video and CV line",apply:"Grad school, jobs or your own product: routes and dates",console:"Edit your profile, dates, items, sync and backups"};
const VNAME=Object.fromEntries(VIEWS);
const groupOf=v=>NAVG.find(g=>g[2].includes(v)), lastIn={}, sub=document.getElementById("sub");
NAVG.forEach(g=>{g[2]=g[2].filter(k=>VNAME[k]);});
nav.innerHTML=NAVG.map(([g,,ks])=>`<button type="button" data-group="${g}" aria-current="false">${g}</button>`).join("");
onav.innerHTML=`<div class="onav-g"><button type="button" data-view="home"><b>Home</b><small>${NAVD.home}</small></button></div>`+NAVG.map(([g,,ks])=>`<div class="onav-g"><div class="onav-h">${g}</div>${ks.map(k=>`<button type="button" data-view="${k}"><b>${VNAME[k]}</b><small>${NAVD[k]||""}</small></button>`).join("")}</div>`).join("");
function paintNav(v){
  const g=groupOf(v); if(g) lastIn[g[0]]=v;
  nav.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",!!g&&b.dataset.group===g[0]));
  sub.hidden=!g; sub.innerHTML=g?g[2].map(k=>`<button type="button" data-go="${k}" aria-current="${k===v}">${VNAME[k]}</button>`).join(""):"";
  const on=sub.querySelector('[aria-current="true"]'); if(on) sub.scrollLeft=on.offsetLeft-60;
  onav.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.view===v));
}
const REDUCE=matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentView=null;
const replay=(el,cls)=>{el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);};
function swap(v){
  VIEWS.forEach(([k])=>{document.getElementById("view-"+k).hidden=k!==v;});
  document.documentElement.classList.toggle("on-home",v==="home"); document.documentElement.classList.toggle("on-books",v==="books"); paintNav(v);
  window.scrollTo({top:0,behavior:"instant"});
  if(!REDUCE&&currentView) replay(document.getElementById("view-"+v),"enter");
  const left=currentView; currentView=v; if(left&&left!==v) JMORE[left]?.leave?.(); renderView(v);
}
function show(v){
  if(!VIEWS.some(([k])=>k===v)) v="mission";
  try{localStorage.setItem(PROFILE.key+"-view",v);}catch(e){}
  scene.setView&&scene.setView(v);
  if(v===currentView){window.scrollTo({top:0,behavior:REDUCE?"instant":"smooth"}); return;}
  swap(v);
}
nav.addEventListener("click",e=>{const b=e.target.closest("button"); if(b) show(lastIn[b.dataset.group]||NAVG.find(g=>g[0]===b.dataset.group)[2][0]);});
document.getElementById("menu-btn").addEventListener("click",()=>{overlay.hidden=false; onav.querySelector('[aria-current="true"]')?.focus();});
function hideAnimated(el,after){ if(REDUCE||el.hidden){el.hidden=true; after&&after(); return;} el.classList.add("closing"); setTimeout(()=>{el.hidden=true; el.classList.remove("closing"); after&&after();},260); }
document.getElementById("menu-close").addEventListener("click",()=>hideAnimated(overlay));
onav.addEventListener("click",e=>{const b=e.target.closest("button"); if(b){hideAnimated(overlay); show(b.dataset.view);}});
// a bar made of characters, for anything that is "so much of so much"
const asc=(pct,n=20)=>{const k=Math.round(Math.max(0,Math.min(100,pct))/100*n); return `<span class="asc" aria-hidden="true">[${"#".repeat(k)}<i>${".".repeat(n-k)}</i>]</span>`;};
const BOX=["[ ]","[>]","[x]","[-]"];
document.getElementById("home-link").addEventListener("click",e=>{e.preventDefault(); show("home");});

function renderMission(){
  const counted=ITEMS.filter(countable), done=counted.filter(i=>st(i.id)===2).length;
  document.getElementById("g-done").textContent=done; document.getElementById("g-total").textContent=counted.length;
  document.querySelectorAll("[data-cd]").forEach(g=>{const c=COUNTDOWNS[+g.dataset.cd]; if(!c){g.hidden=true; return;} g.hidden=false; g.querySelector("b").textContent=daysTo(c.date); g.querySelector(".cd-l").textContent=c.label; g.classList.toggle("hard",!!c.hard);});
  document.getElementById("legs").innerHTML=MAIN.map(p=>{const its=phaseItems(p.k).filter(countable), dn=its.filter(i=>st(i.id)===2).length, pct=its.length?Math.round(dn/its.length*100):0, now=d(p.start)<=today&&today<=d(p.end);
    return `<button class="leg ph-${esc(p.k)} ${now?"now":""}" data-phase="${esc(p.k)}" type="button"><span class="leg-c">${esc(p.code)}</span><span class="leg-n"><b>${esc(p.name)}</b><span>${esc(p.dates)}${now?" · now":""}</span></span><span class="leg-g">${p.hard?'<span class="hard-tag">Hard gate.</span> ':"Gate: "}${esc(p.gate)}</span><span class="leg-p">${asc(pct,16)}${dn} of ${its.length} done</span></button>`;}).join("");
  const cur=MAIN.find(p=>d(p.start)<=today&&today<=d(p.end)), nxt=MAIN.find(p=>d(p.start)>today);
  document.getElementById("todaytext").textContent=cur?`Now in ${cur.code} ${cur.name}. Gate: ${cur.gate}`:nxt?`Next: ${nxt.code} ${nxt.name}, from ${nxt.dates.split("–")[0].trim()}. Gate: ${nxt.gate}`:"All phases complete.";
  document.getElementById("tools").innerHTML=TOOLS.map(([n,ph,l,u])=>`<a class="tool ph-${esc(ph)}" href="${safeUrl(u)}" target="_blank" rel="noopener"><b>${esc(n)}</b><span>${esc(l)}</span></a>`).join("");
  document.getElementById("buildlog").innerHTML=FLAG.map(id=>{const i=BY[id]; return `<button class="shot ph-${esc(i.phase)}" data-open="${esc(id)}" type="button"><span class="mono" aria-hidden="true">${BOX[st(id)]}</span><span class="idb">${esc(id)}</span><span class="cap">${esc(i.title)}</span><span class="sub2">${esc(i.target)}</span><span class="st">${STATUS[st(id)]}</span></button>`;}).join("");
  const list=[...ITEMS.filter(i=>st(i.id)===1),...ITEMS.filter(i=>st(i.id)===0).sort((a,b)=>a.due.localeCompare(b.due))].slice(0,7);
  document.getElementById("upnext").innerHTML=list.length?list.map(i=>`<div class="list-row" data-open="${esc(i.id)}" tabindex="0" role="button"><span class="idb ph-${esc(i.phase)}">${esc(i.id)}</span><span class="t">${esc(i.title)}${i.star?'<span class="star">★</span>':""}</span><span class="when ${isLate(i)?"due late":""}">${st(i.id)===1?"In progress":esc(i.target)}</span></div>`).join(""):`<div class="empty">Everything is done or skipped.</div>`;
  document.getElementById("harddates").innerHTML=HARD.map(([w,t,iso,h,u])=>`<div class="kv">${u?`<a href="${safeUrl(u)}" target="_blank" rel="noopener"><span>${esc(t)}</span></a>`:`<span>${esc(t)}</span>`}<b class="${h?"crit":""}">${esc(w)} · ${daysTo(iso)} d</b></div>`).join("");
}

const fPhase=document.getElementById("f-phase"), fStatus=document.getElementById("f-status"), q=document.getElementById("q"), fStar=document.getElementById("f-star"), fLate=document.getElementById("f-late");
fPhase.innerHTML=`<option value="">All tracks</option>`+PHASES.map(p=>`<option value="${esc(p.k)}">${esc(p.code)} · ${esc(p.name)}</option>`).join("");
[fPhase,fStatus].forEach(el=>el.addEventListener("change",renderTracker)); q.addEventListener("input",renderTracker);
const toggle=b=>b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true"), on=b=>b.getAttribute("aria-pressed")==="true";
[fStar,fLate].forEach(b=>b.addEventListener("click",()=>{toggle(b);renderTracker();}));
document.getElementById("legs").addEventListener("click",e=>{const b=e.target.closest(".leg"); if(!b) return; fPhase.value=b.dataset.phase; renderTracker(); show("tracker");});
function renderTracker(){
  const term=q.value.trim().toLowerCase();
  const rows=ITEMS.filter(i=>(!fPhase.value||i.phase===fPhase.value)&&(fStatus.value===""||st(i.id)===+fStatus.value)&&(!on(fStar)||i.star)&&(!on(fLate)||isLate(i))&&(!term||(i.id+" "+i.title+" "+i.desc).toLowerCase().includes(term)));
  let html="";
  PHASES.forEach(p=>{const its=rows.filter(i=>i.phase===p.k); if(!its.length) return; const all=phaseItems(p.k).filter(countable);
    html+=`<tr class="group-row ph-${esc(p.k)}"><td colspan="6">${esc(p.name)}<small>${esc(p.dates)} · ${all.filter(x=>st(x.id)===2).length}/${all.length} done</small></td></tr>`;
    its.forEach(i=>{html+=`<tr class="row"><td class="idc"><span class="idb ph-${esc(i.phase)}">${esc(i.id)}</span></td><td class="title" data-open="${esc(i.id)}"><span class="nm">${esc(i.title)}</span>${i.star?'<span class="star" title="Never cut">★</span>':""}${linksOf(i.id).length?`<span class="link-count" title="Learning links">${linksOf(i.id).length} links</span>`:""}</td><td><span class="phase-tag ph-${esc(i.phase)}">${esc(PH[i.phase].code)}</span></td><td><span class="due ${isLate(i)?"late":""}">${esc(i.target)}</span></td><td>${pillSelect("s",i.id,st(i.id))}</td><td>${pillSelect("r",i.id,rv(i.id))}</td></tr>`;});});
  document.getElementById("tbody").innerHTML=html||`<tr><td colspan="6" class="empty">No items match these filters.</td></tr>`;
}

const bPhase=document.getElementById("b-phase");
bPhase.innerHTML=PHASES.map(p=>`<option value="${esc(p.k)}">${esc(p.code)} · ${esc(p.name)}</option>`).join("")+`<option value="">All tracks</option>`;
bPhase.addEventListener("change",renderBoard);
function renderBoard(){const its=ITEMS.filter(i=>!bPhase.value||i.phase===bPhase.value);
  document.getElementById("board").innerHTML=STATUS.map((s,si)=>{const col=its.filter(i=>st(i.id)===si), shown=col.slice(0,40);
    return `<div class="lane glass" data-status="${si}"><h2>${s}<span>${col.length}</span></h2>${shown.map(i=>`<div class="card ph-${esc(i.phase)}" draggable="${canWrite}" data-id="${esc(i.id)}" data-open="${esc(i.id)}" tabindex="0"><div class="nm">${esc(i.title)}${i.star?'<span class="star">★</span>':""}</div><div class="meta"><span class="mono">${esc(i.id)}</span><span class="${isLate(i)?"due late":""}">${esc(i.target)}</span></div></div>`).join("")}${col.length>shown.length?`<div class="more">+${col.length-shown.length} more</div>`:""}</div>`;}).join("");}
let dragId=null; const boardEl=document.getElementById("board");
boardEl.addEventListener("dragstart",e=>{const c=e.target.closest(".card"); if(!c) return; dragId=c.dataset.id; e.dataTransfer.setData("text/plain",dragId);});
boardEl.addEventListener("dragover",e=>{const l=e.target.closest(".lane"); if(!l||!dragId) return; e.preventDefault(); boardEl.querySelectorAll(".lane").forEach(x=>x.classList.toggle("over",x===l));});
boardEl.addEventListener("drop",e=>{const l=e.target.closest(".lane"); if(!l||!dragId) return; e.preventDefault(); const id=dragId; dragId=null; write(id,{status:+l.dataset.status});});
boardEl.addEventListener("dragend",()=>{dragId=null; boardEl.querySelectorAll(".lane").forEach(x=>x.classList.remove("over"));});

function renderPlan(){
  document.getElementById("toc").innerHTML=PLAN.map(s=>`<a href="#sec-${esc(s.id)}">${esc(s.h.split(":")[0])}</a>`).join("");
  document.getElementById("doc").innerHTML=PLAN.map(s=>{let extra=""; if(s.phase){extra=`<div class="proj">${phaseItems(s.phase).map(i=>`<span class="mono">${esc(i.id)}</span><span>${esc(i.title)}${i.star?' <span class="star">★</span>':""} <span style="color:var(--faint)">· ${esc(i.target)} · ${STATUS[st(i.id)]}</span>${linksOf(i.id).length?`<span class="lks">${linkList(i.id)}</span>`:""}</span>`).join("")}</div><div class="gate"><b>Gate</b>${esc(PH[s.phase].gate)}</div>`;}
    return `<section id="sec-${esc(s.id)}" class="glass ${s.phase?"ph-"+s.phase:""}"><h2>${esc(s.h)}</h2><span class="sub">${esc(s.sub)}</span>${safeHtml(s.body)}${extra}</section>`;}).join("");
}
document.getElementById("toc").addEventListener("click",e=>{const a=e.target.closest("a"); if(!a) return; e.preventDefault(); const el=document.querySelector(a.getAttribute("href")); if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-90,behavior:"smooth"});});

const lTrack=document.getElementById("l-track"), lFree=document.getElementById("l-free"), lPaid=document.getElementById("l-paid"), lBest=document.getElementById("l-best");
lTrack.innerHTML=`<option value="">All topics</option>`+TRACKS.map(t=>`<option value="${t.k}">${esc(t.name)}</option>`).join("");
lTrack.addEventListener("change",renderLearn);
[lFree,lPaid,lBest].forEach(b=>b.addEventListener("click",()=>{ if(b===lFree&&on(lPaid)) lPaid.setAttribute("aria-pressed","false"); if(b===lPaid&&on(lFree)) lFree.setAttribute("aria-pressed","false"); toggle(b); renderLearn();}));

/* The Books page. Every book is a real box in 3D (CSS transforms): cover, spine, page block and back. The covers are our
   own: one sheet, assets/covers.avif, and the same subjects in text characters, data/book-art.js; tools/covers/ draws both.
   COVERS in data/journal.js lists the titles in the sheet's order, each with its cloth, foil and text colour; a book that
   isn't in it gets the spare cover, the last one, with its title printed on. */
let bkEss=false, bkFree=false, bkHide=false, bkQ="", bkPick=null, bkLast=0, bkOpen=false;
const BK_SPARE=["","#20262C","#FF9A4D","#FFFFFF"];
const coverAt=b=>{ const i=COVERS.findIndex(c=>b.t.startsWith(c[0])); return i<0?COVERS.length:i; };
// a book: how it stands is up to the CSS (--h height, --ry turn); the page inside is only made for the ones on the big shelf
function book3d(b,inside=false){
  const i=coverAt(b), own=i<COVERS.length, name=own?"":`<em>${esc(b.t)}</em>`;
  return `<span class="b3${own?"":" b3-plain"}${st(b.id)===2?" b3-read":""}" lang="en" aria-hidden="true" style="--c:${i%6};--r:${Math.floor(i/6)}"><i class="b3-back"></i><i class="b3-edge"></i><i class="b3-top"></i><i class="b3-foot"></i>${inside?`<i class="b3-page"><b>Read</b><span>${esc(b.read)}</span><small>${esc(b.when)}</small></i>`:""}<i class="b3-spine">${name}</i><i class="b3-cover"><u>${name}</u>${inside?"<s></s>":""}</i></span>`;
}
const bkList=()=>SHELVES.flatMap(([k])=>BOOKS.filter(b=>b.sh===k&&(!bkEss||b.ess)&&(!bkFree||b.cost==="Free")&&(!bkHide||st(b.id)!==2)&&(!bkQ||(b.t+" "+b.by).toLowerCase().includes(bkQ.toLowerCase()))));
const bkNext=()=>BOOKS.find(b=>b.ess&&st(b.id)<2)||BOOKS[0];
// the chosen book; when a filter has just taken it off the shelf, the one that moved into its place
const bkAt=list=>{ const i=list.findIndex(b=>b.id===(bkPick||bkNext().id)); return i>=0?i:Math.min(bkPick?bkLast:0,Math.max(0,list.length-1)); };
const bkInfo=f=>`<h2>${f===bkNext()?"Read next: ":""}${esc(f.t)}</h2><div class="bk-by">${esc(f.by)} · ${esc(f.pub)} · ${esc(f.when)}</div><p>${esc(f.why)}</p><p><b>Read:</b> ${esc(f.read)}</p><div class="bk-act"><a class="btn-pill" href="${safeUrl(f.url)}" target="_blank" rel="noopener">${f.cost==="Free"?"Read it online":"Find the book"}</a>${pillSelect("s",f.id,st(f.id)).replace(` id="s-${esc(f.id)}"`,"")}</div>`;
function renderBooks(){
  const host=document.getElementById("books"); if(!host) return;
  const done=BOOKS.filter(b=>st(b.id)===2).length, essAll=BOOKS.filter(b=>b.ess), essDone=essAll.filter(b=>st(b.id)===2).length;
  const ae=document.activeElement, focusQ=ae&&ae.id==="bk-q", list=bkList();
  const back=host.contains(ae)&&!focusQ?(ae.closest(".bk-card")?".bk-card ":"")+ae.localName+(ae.id?"#"+CSS.escape(ae.id):["data-id","data-pick","data-bk"].filter(k=>ae.hasAttribute(k)).map(k=>`[${k}="${CSS.escape(ae.getAttribute(k))}"]`).join("")):null;
  const shelves=SHELVES.map(([k,n])=>{const bs=list.filter(b=>b.sh===k); if(!bs.length) return "";
    return `<div class="bk-shelf"><h2>${esc(n)}</h2><div class="bk-row">${bs.map(b=>`<article class="bk-card"><button type="button" class="bk-take" data-pick="${esc(b.id)}" aria-label="Show ${esc(b.t)} on the shelf">${book3d(b)}</button><div class="bk-info"><div class="bk-tags">${b.ess?'<span class="tag best">★ Essential</span>':""}<span class="tag ${b.cost==="Free"?"free":"paid"}">${b.cost}</span></div><h3>${esc(b.t)}</h3><div class="bk-by">${esc(b.by)} · ${esc(b.pub)}</div><div class="bk-when">${esc(b.when)}</div><p class="bk-read"><b>Read:</b> ${esc(b.read)}</p><div class="bk-act"><a class="lk" href="${safeUrl(b.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(b.t)}">Open</a>${pillSelect("s",b.id,st(b.id))}</div></div></article>`).join("")}</div></div>`;}).join("");
  host.innerHTML=`${list.length?`<section class="bk-room" id="bk-room" aria-label="Bookshelf"><canvas class="bk-wall" id="bk-wall" aria-hidden="true"></canvas>
    <p class="sr-only" id="bk-live" role="status"></p><div class="bk-say" id="bk-say"></div>
    <div class="bk-rail" id="bk-rail" aria-hidden="true">${list.map((b,i)=>`<div class="bk-slot" data-i="${i}">${book3d(b,true)}</div>`).join("")}</div>
    <div class="bk-edge" aria-hidden="true">${"+----------".repeat(48)}</div>
    <div class="bk-desk"><span class="bk-no" id="bk-no"></span><button type="button" class="bk-step" data-bk="prev" aria-label="Previous book"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="bk-step bk-lid" data-bk="open"></button><button type="button" class="bk-step" data-bk="next" aria-label="Next book"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><input type="range" id="bk-pos" min="1" max="${list.length}" step="1" aria-label="Book on the shelf"></div></section>`:""}
  <div class="toolbar bk-tools"><input id="bk-q" class="search" type="search" placeholder="Titles or authors" value="${esc(bkQ)}" aria-label="Search books"><button class="chip glass" data-bk="ess" aria-pressed="${bkEss}">★ Essential only</button><button class="chip glass" data-bk="free" aria-pressed="${bkFree}">Free only</button><button class="chip glass" data-bk="hide" aria-pressed="${bkHide}">Hide finished</button><span class="bk-done"><b>${done}</b> of ${BOOKS.length} done ${asc(essDone/essAll.length*100,14)} ${essDone} of ${essAll.length} essentials</span></div>
  ${shelves||'<div class="note glass">No books match these filters.</div>'}`;
  if(list.length){ bkPlace(list,true); bkWall.size(); }
  if(back) (host.querySelector(back)||host.querySelector('[data-bk="next"]')||document.getElementById("bk-q")).focus({preventScroll:true}); // the redraw replaced the control in use
  if(focusQ){const q=document.getElementById("bk-q"); q.focus(); q.setSelectionRange(q.value.length,q.value.length);}
}
/* the whole page takes the colours of the book in front: css/books.css hands --room, --ink and --counter to the site's own
   colours while Books is open. In the dark theme the cloth is deepened, so the page stays a dark one. Returns the colour of the art. */
const bkRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), bkLum=h=>bkRgb(h).reduce((s,v,i)=>s+[.2126,.7152,.0722][i]*Math.pow(v/255,2.2),0);
const bkMeta=document.querySelector('meta[name="theme-color"]');
let bkCols=BK_SPARE;
function bkPaint(cols=bkCols){
  bkCols=cols; const [,cloth,foil,ink]=cols, r=document.documentElement, dark=r.dataset.theme!=="light";
  const k=bkLum(cloth)>.4?.24:.42, room=dark?"#"+bkRgb(cloth).map((v,i)=>Math.round(v*k+[11,14,16][i]*(1-k)).toString(16).padStart(2,"0")).join(""):cloth, text=dark?"#FFFFFF":ink;
  r.style.setProperty("--room",room); r.style.setProperty("--ink",text); r.style.setProperty("--counter",text==="#FFFFFF"?"#000":"#fff"); r.classList.toggle("ink-dark",text!=="#FFFFFF");
  const art=dark&&bkLum(cloth)>bkLum(foil)?cloth:foil; r.style.setProperty("--foil",art); if(bkMeta) bkMeta.content=r.classList.contains("on-books")?room:getComputedStyle(document.body).backgroundColor; return art;
}
new MutationObserver(()=>{ bkWall.tint(bkPaint()); bkWall.fit(); }).observe(document.documentElement,{attributeFilter:["data-theme","class"]});
// stand the shelf around the chosen book: it steps forward and its neighbours turn towards it
function bkPlace(list,still=false){
  const at=bkAt(list), f=list[at], n=list.length, room=document.getElementById("bk-room"), i=coverAt(f); bkPick=f.id; bkLast=at; room.classList.toggle("is-open",bkOpen); const art=bkPaint(COVERS[i]||BK_SPARE);
  room.querySelectorAll(".bk-slot").forEach((s,k)=>{ let d=k-at; if(n>10){ if(d>n/2) d-=n; if(d<-n/2) d+=n; } const far=Math.abs(d); s.style.setProperty("--d",d); s.style.setProperty("--a",far); s.classList.toggle("is-on",!d); s.classList.toggle("is-far",far>5); const b=s.firstElementChild; b.style.removeProperty("--ry"); b.style.removeProperty("--rx"); });
  const say=document.getElementById("bk-say"); if(say.dataset.id!==f.id||still){ say.dataset.id=f.id; say.innerHTML=bkInfo(f); }
  document.getElementById("bk-no").textContent=`${String(at+1).padStart(2,"0")}/${String(n).padStart(2,"0")}`; room.querySelector(".bk-lid").textContent=bkOpen?"Close":"Open";
  const p=document.getElementById("bk-pos"); p.value=at+1; p.setAttribute("aria-valuetext",f.t); if(!still&&document.activeElement!==p) document.getElementById("bk-live").textContent=`${f.t}, ${at+1} of ${n}`; bkWall.show(i,art,still);
}
function bkGo(i){ const l=bkList(); if(!l.length) return; bkPick=l[(i+l.length)%l.length].id; bkOpen=false; bkPlace(l); }
const bkStep=d=>bkGo(bkAt(bkList())+d);
function bkLid(){ bkOpen=!bkOpen; bkPlace(bkList()); }
/* the wall: the subject of the cover in text characters, in the foil's colour. A new book sweeps across it from the middle:
   every character flickers through a few others before it settles. Characters are drawn once, on a sheet, and copied from
   there, and only the cells that change are touched. Nothing runs once the picture has settled. */
const bkWall=(()=>{
  const W=78, H=46, N=W*H, NOISE="01<>/[]{}=+*#%:;.-|", CH=Array.from({length:95},(_,i)=>String.fromCharCode(32+i)).join(""), STEP=45;
  let now=new Array(N).fill(" "), from=now, to=now, seen=[], t0=0, last=-1, raf=0, color="#fff", sheet=null, cw=0, ch=0;
  const wait=Array.from({length:N},(_,i)=>{ const x=i%W-W/2, y=(Math.floor(i/W)-H/2)*1.7; return Math.hypot(x,y)*7+((i*7919)%97)*1.8; });
  const grid=i=>{ const r=(BOOK_ART[i]||"").split("\n"); return Array.from({length:N},(_,k)=>(r[Math.floor(k/W)]||"")[k%W]||" "); };
  const wall=()=>{ const c=document.getElementById("bk-wall"); return c&&cw?c:null; };
  function ink(){ sheet=document.createElement("canvas"); sheet.width=cw*CH.length; sheet.height=ch; const x=sheet.getContext("2d"); x.fillStyle=color; x.textBaseline="middle"; x.textAlign="center"; x.font=`500 ${(cw/.6).toFixed(2)}px "JetBrains Mono", monospace`; [...CH].forEach((g,i)=>x.fillText(g,(i+.5)*cw,ch/2)); }
  function paint(all){ const c=wall(); if(!c) return; const x=c.getContext("2d"); if(all){ x.clearRect(0,0,c.width,c.height); seen=[]; }
    for(let k=0;k<N;k++){ const g=now[k]; if(g===(seen[k]||" ")) continue; const px=k%W*cw, py=Math.floor(k/W)*ch; if(!all) x.clearRect(px,py,cw,ch); if(g!==" ") x.drawImage(sheet,CH.indexOf(g)*cw,0,cw,ch,px,py,cw,ch); } seen=now; }
  function tick(t){ raf=0; const e=t-t0, n=Math.floor(e/STEP); let busy=true;
    if(n!==last){ last=n; busy=false; now=to.map((g,k)=>{ const d=e-wait[k]; if(d>190) return g; busy=true; if(d<0) return from[k]; return g===" "&&from[k]===" "?" ":NOISE[(k*31+n*17)%NOISE.length]; }); paint(); }
    if(busy) raf=requestAnimationFrame(tick); }
  return {
    size(){ const c=document.getElementById("bk-wall"), page=document.documentElement; if(!c) return; page.style.setProperty("--vw",page.clientWidth+"px"); /* 100vw would count the scrollbar */ if(!c.clientWidth) return; const d=Math.min(2,devicePixelRatio||1); cw=Math.max(4,Math.round(c.clientWidth*d/W)); ch=Math.round(c.clientHeight*d/H); c.width=cw*W; c.height=ch*H; ink(); paint(true); },
    fit(){ const w=document.getElementById("bk-wall")?.clientWidth; if(w&&Math.max(4,Math.round(w*Math.min(2,devicePixelRatio||1)/W))!==cw) this.size(); }, // the window changed while another page was open
    tint(col){ if(col===color) return; color=col; if(wall()){ ink(); paint(true); } },
    show(i,col,still){ const g=grid(i); if(still||REDUCE||document.documentElement.classList.contains("jr-paused")){ cancelAnimationFrame(raf); raf=0; now=to=g; color=col; if(wall()){ ink(); paint(true); } return; } this.tint(col); from=now; to=g; t0=performance.now(); last=-1; if(!raf) raf=requestAnimationFrame(tick); }
  };
})();
addEventListener("resize",()=>bkWall.size()); document.fonts?.load('500 12px "JetBrains Mono"').then(()=>bkWall.size());
document.addEventListener("click",e=>{
  const p=e.target.closest("[data-pick]"); if(p){ bkPick=p.dataset.pick; bkOpen=false; bkPlace(bkList()); document.getElementById("bk-room").scrollIntoView({block:"center",behavior:REDUCE?"auto":"smooth"}); return; }
  const b=e.target.closest("[data-bk]"); if(!b) return; const k=b.dataset.bk;
  if(k==="prev") return bkStep(-1); if(k==="next") return bkStep(1); if(k==="open") return bkLid();
  if(k==="ess") bkEss=!bkEss; if(k==="free") bkFree=!bkFree; if(k==="hide") bkHide=!bkHide; renderBooks(); document.querySelector(`[data-bk="${k}"]`)?.focus();
});
document.addEventListener("input",e=>{ if(e.target.id==="bk-q"){bkQ=e.target.value; renderBooks();} if(e.target.id==="bk-pos") bkGo(+e.target.value-1); });
document.addEventListener("keydown",e=>{ if(!e.target.closest?.("#bk-room")||e.target.matches("input,select")) return; const d={ArrowLeft:-1,ArrowRight:1}[e.key]; if(d){ e.preventDefault(); bkStep(d); } });
// on the shelf: drag sideways to move along it, tap a book to take it, tap the front one to open it; with a mouse, drag the front one to turn it
document.addEventListener("pointerdown",e=>{
  const rail=e.target.closest("#bk-rail"); if(!rail||e.button) return; const slot=e.target.closest(".bk-slot"), front=slot&&slot.classList.contains("is-on"), turn=front&&e.pointerType==="mouse", b=slot&&slot.firstElementChild, x0=e.clientX, y0=e.clientY; let moved=0, at=0; const drag=new AbortController();
  const cs=b&&getComputedStyle(b), ry=cs?parseFloat(cs.getPropertyValue("--ry")):0, rx=cs?parseFloat(cs.getPropertyValue("--rx")):0; rail.setPointerCapture(e.pointerId);
  const move=m=>{ const dx=m.clientX-x0; moved=Math.max(moved,Math.hypot(dx,m.clientY-y0)); if(moved<6) return;
    if(turn){ rail.classList.add("is-held"); b.style.setProperty("--ry",(ry+dx*.6).toFixed(1)+"deg"); b.style.setProperty("--rx",Math.max(-30,Math.min(30,rx-(m.clientY-y0)*.35)).toFixed(1)+"deg"); }
    else { const s=Math.round(-dx/110); if(s!==at){ bkStep(s-at); at=s; } } };
  const end=u=>{ rail.classList.remove("is-held"); drag.abort(); if(u.type==="pointerup"&&moved<6&&slot) front?bkLid():bkGo(+slot.dataset.i); };
  for(const [k,f] of [["pointermove",move],["pointerup",end],["pointercancel",end]]) rail.addEventListener(k,f,{signal:drag.signal});
});
document.addEventListener("wheel",e=>{ if(!e.target.closest?.("#bk-room")||Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return; e.preventDefault(); if(e.timeStamp-(bkGo.t||0)<160||Math.abs(e.deltaX)<8) return; bkGo.t=e.timeStamp; bkStep(Math.sign(e.deltaX)); },{passive:false});

const PKEY=PROFILE.key+"-parts";
const seedParts=()=>({inv:INV0.map((r,i)=>({id:"i"+i,name:r[0],qty:r[1],cat:r[2],note:r[3]})),buy:BUY0.map((r,i)=>({id:"b"+i,seq:i,name:r[0],qty:r[1],for:r[2],by:r[3],lo:r[4],hi:r[5],note:r[6],cat:r[7]}))});
let parts=null, partsLocalEdited=false;
try{const v=localStorage.getItem(PKEY); if(v){const o=JSON.parse(v); if(o&&Array.isArray(o.inv)&&Array.isArray(o.buy)){parts=o; partsLocalEdited=true;}}}catch(e){}
if(!parts) parts=seedParts();
let partsSaveTimer=null, partsSaving=Promise.resolve(), partsUndo=null, partsUndoTimer=null, ptEdit=null, ptQ="", ptResetArm=false, ptFormReset=false, ptKeep={};
const uidP=k=>k+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);
function savePartsSoon(){
  parts.u=Date.now(); markDirty(); partsLocalEdited=true; try{localStorage.setItem(PKEY,JSON.stringify(parts));}catch(e){}
  if(mode!=="db"||!store||!canWrite) return;
  clearTimeout(partsSaveTimer);
  partsSaveTimer=setTimeout(()=>{const body={inv:parts.inv,buy:parts.buy,u:parts.u,updated:new Date().toISOString()};
    partsSaving=partsSaving.then(()=>store.doc("parts/state").set(body)).catch(e=>{ if(e&&e.code==="invalid_argument"){canWrite=false;applyReadOnly();} setSync(false,"Save failed");});},500);
}
function changeParts(fn,undoLabel){ if(!canWrite) return; const before=JSON.stringify(parts); fn(); if(undoLabel){partsUndo={label:undoLabel,state:before}; clearTimeout(partsUndoTimer); partsUndoTimer=setTimeout(()=>{partsUndo=null; renderParts();},8000);} savePartsSoon(); renderParts(); }
const fmtMon=m=>{if(!m||!/^\d{4}-\d{2}/.test(m)) return "Any time"; const [y,mo]=m.split("-"); return ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+mo-1]+" "+y;};
const monPhase=m=>{if(!m) return null; const d=m+"-15"; return MAIN.find(p=>d>=p.start&&d<=p.end)||(d<MAIN[0].start?MAIN[0]:null)||MAIN.find(p=>d<p.start)||null;};
const money=n=>esc(PROFILE.currency||"")+Math.round(n).toLocaleString("en-US");
const estTxt=b=>(b.lo||b.hi)?(b.lo&&b.hi&&b.lo!==b.hi?money(b.lo)+"–"+Math.round(b.hi).toLocaleString("en-US"):money(b.hi||b.lo)):"—";
const parseEst=t=>{const n=String(t||"").replace(/[^\d.\-–to]/g,"").split(/[–\-to]+/).map(Number).filter(x=>!isNaN(x)&&x>0); if(!n.length) return [0,0]; return [Math.min(...n),Math.max(...n)];};
function forChips(t){return esc(t||"").replace(/\b(A\d{1,2}|E\d|P\d|R\d|D\d|X\d|M\d|K\d{1,2}|T\d|C\d|G\d|S\d|OD1|CS1|PF\d|CR\d|L\d|J\d)\b/g,id=>BY[id]?`<button type="button" class="pt-for" data-open="${esc(id)}" title="${esc(BY[id].title)}">${esc(id)}</button>`:id);}
const hl=t=>{const q=ptQ.trim(); const e=esc(t); if(!q) return e; const i=String(t).toLowerCase().indexOf(q.toLowerCase()); if(i<0) return e; return esc(String(t).slice(0,i))+"<mark>"+esc(String(t).slice(i,i+q.length))+"</mark>"+esc(String(t).slice(i+q.length));};
const sortedBuy=()=>parts.buy.slice().sort((a,b)=>(a.by||"9999-99").localeCompare(b.by||"9999-99")||((a.seq??0)-(b.seq??0)));
function catOpts(sel){return PCATS.map(c=>`<option${c===sel?" selected":""}>${esc(c)}</option>`).join("");}
function renderParts(){
  const host=document.getElementById("parts"); if(!host) return;
  const act=document.activeElement; if(act&&host.contains(act)&&act.matches("input,select,textarea")&&act.dataset.live!=="1"){host.dataset.stale="1"; return;}
  host.dataset.stale="";
  if(ptFormReset) ptKeep={}; else ["pt-buy-form","pt-inv-form"].forEach(fid=>{const f=document.getElementById(fid); if(f){ptKeep[fid]={}; [...f.elements].forEach(el=>{if(el.name) ptKeep[fid][el.name]=el.value;});}}); ptFormReset=false; const keep=ptKeep;
  const buy=sortedBuy(), now=new Date().toISOString().slice(0,7);
  const lo=buy.reduce((a,b)=>a+(+b.lo||0),0), hi=buy.reduce((a,b)=>a+(+b.hi||+b.lo||0),0);
  const pieces=parts.inv.reduce((a,b)=>a+(+b.qty||0),0), next=buy[0];
  const ro=!canWrite;
  const eb=ptEdit&&ptEdit.list==="buy"?parts.buy.find(x=>x.id===ptEdit.id):null, ei=ptEdit&&ptEdit.list==="inv"?parts.inv.find(x=>x.id===ptEdit.id):null;
  const q=ptQ.trim().toLowerCase();
  const hitB=b=>!q||[b.name,b.note,b.for,b.cat,fmtMon(b.by),estTxt(b)].join(" ").toLowerCase().includes(q);
  let lastPh="";
  const buyShown=buy.map((b,i)=>[b,i+1]).filter(([b])=>hitB(b));
  const buyRows=buyShown.map(([b,rank])=>{const ph=monPhase(b.by), due=b.by&&b.by<now;
    const head=ph&&ph.k!==lastPh?`<div class="pt-phase ph-${ph.k}"><span>${esc(ph.code)}</span>${esc(ph.name)}</div>`:""; if(ph) lastPh=ph.k;
    return head+`<div class="pt-row pt-buy ${ph?"ph-"+ph.k:""}${eb&&eb.id===b.id?" is-editing":""}"><span class="idb pt-rank">${rank}</span><div class="pt-main"><div class="pt-name">${hl(b.name)}${b.qty>1?` <span class="pt-x">× ${esc(b.qty)}</span>`:""}</div>${b.note?`<div class="pt-note">${esc(b.note)}</div>`:""}</div><div class="pt-for-cell">${b.for?`<span class="pt-lbl">For</span> ${forChips(b.for)}`:""}</div><div class="pt-when${due?" due":""}"><span class="pt-lbl">${due?"Overdue":"Buy by"}</span> ${esc(fmtMon(b.by))}</div><div class="pt-est">${estTxt(b)}</div>${ro?"":`<div class="pt-act"><button type="button" class="pt-btn good" data-pt="bought" data-id="${esc(b.id)}">Bought</button><button type="button" class="pt-ico" data-pt="edit-buy" data-id="${esc(b.id)}" aria-label="Edit ${esc(b.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button><button type="button" class="pt-ico del" data-pt="del-buy" data-id="${esc(b.id)}" aria-label="Delete ${esc(b.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`}</div>`;}).join("");
  const invList=parts.inv.filter(x=>!q||(x.name+" "+(x.note||"")+" "+x.cat).toLowerCase().includes(q));
  const cats=[...PCATS,...new Set(parts.inv.map(x=>x.cat).filter(c=>!PCATS.includes(c)))];
  const invRows=cats.map(c=>{const xs=invList.filter(x=>(x.cat||"Other")===c); if(!xs.length) return "";
    return `<div class="pt-cat"><h3>${esc(c)} <span>${xs.length}</span></h3><div class="pt-grid">${xs.map(x=>`<div class="pt-row pt-inv${(+x.qty||0)<=0?" is-out":""}${ei&&ei.id===x.id?" is-editing":""}"><div class="pt-main"><div class="pt-name">${hl(x.name)}</div>${x.note?`<div class="pt-note">${esc(x.note)}</div>`:""}</div><div class="pt-qty">${ro?"":`<button type="button" class="pt-ico" data-pt="dec" data-id="${esc(x.id)}" aria-label="One less ${esc(x.name)}">−</button>`}<b>${esc(x.qty)}</b>${ro?"":`<button type="button" class="pt-ico" data-pt="inc" data-id="${esc(x.id)}" aria-label="One more ${esc(x.name)}">+</button>`}</div>${ro?"":`<div class="pt-act"><button type="button" class="pt-ico" data-pt="edit-inv" data-id="${esc(x.id)}" aria-label="Edit ${esc(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button><button type="button" class="pt-ico del" data-pt="del-inv" data-id="${esc(x.id)}" aria-label="Delete ${esc(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`}</div>`).join("")}</div></div>`;}).join("");
  const fb=eb||{name:"",qty:1,for:"",by:"",lo:0,hi:0,note:"",cat:"Other"}, fi=ei||{name:"",qty:1,cat:"Other",note:""};
  const buyForm=ro?"":`<form class="pt-form glass" id="pt-buy-form" autocomplete="off"><div class="pt-ftitle">${eb?"Edit part to buy":"Add a part to buy"}</div>
    <label class="w2">Part<input name="name" required maxlength="120" placeholder="e.g. 5 mm LEDs" value="${esc(fb.name)}"></label>
    <label>Qty<input name="qty" type="number" min="0" step="1" value="${esc(fb.qty)}"></label>
    <label>For project<input name="for" maxlength="60" placeholder="e.g. A1 or E8" value="${esc(fb.for||"")}"></label>
    <label>Buy by<input name="by" type="month" value="${esc(fb.by||"")}"></label>
    <label>Est. ৳<input name="est" maxlength="30" placeholder="e.g. 800-1500" value="${fb.lo||fb.hi?esc(fb.lo&&fb.hi&&fb.lo!==fb.hi?fb.lo+"-"+fb.hi:(fb.hi||fb.lo)):""}"></label>
    <label>Category<select name="cat">${catOpts(fb.cat)}</select></label>
    <label class="w2">Note<input name="note" maxlength="200" placeholder="Optional" value="${esc(fb.note||"")}"></label>
    <div class="pt-fbtns"><button class="pt-btn solid" type="submit">${eb?"Save changes":"Add to buy list"}</button>${eb?`<button class="pt-btn" type="button" data-pt="cancel">Cancel</button>`:""}</div></form>`;
  const invForm=ro?"":`<form class="pt-form glass" id="pt-inv-form" autocomplete="off"><div class="pt-ftitle">${ei?"Edit inventory part":"Add a part you own"}</div>
    <label class="w2">Part<input name="name" required maxlength="120" placeholder="e.g. HC-05 Bluetooth module" value="${esc(fi.name)}"></label>
    <label>Qty<input name="qty" type="number" min="0" step="1" value="${esc(fi.qty)}"></label>
    <label>Category<select name="cat">${catOpts(fi.cat)}</select></label>
    <label class="w2">Note<input name="note" maxlength="200" placeholder="Optional" value="${esc(fi.note||"")}"></label>
    <div class="pt-fbtns"><button class="pt-btn solid" type="submit">${ei?"Save changes":"Add to inventory"}</button>${ei?`<button class="pt-btn" type="button" data-pt="cancel">Cancel</button>`:""}</div></form>`;
  host.innerHTML=`<div class="pt-stats">
    <div class="pt-stat glass"><span class="pt-lbl">Next to buy</span><b>${next?esc(next.name):"Nothing on the list"}</b><small>${next?`By ${esc(fmtMon(next.by))}${next.for?" · for "+esc(next.for):""}`:"Add parts below"}</small></div>
    <div class="pt-stat glass"><span class="pt-lbl">To buy</span><b>${buy.length} items</b><small>About ${money(lo)}–${Math.round(hi).toLocaleString("en-US")} in total${buy.some(x=>/optional/i.test(x.name))?` · ${money(buy.filter(x=>!/optional/i.test(x.name)).reduce((a,x)=>a+(+x.lo||0),0))}–${Math.round(buy.filter(x=>!/optional/i.test(x.name)).reduce((a,x)=>a+(+x.hi||+x.lo||0),0)).toLocaleString("en-US")} without optional items`:""}</small></div>
    <div class="pt-stat glass"><span class="pt-lbl">In inventory</span><b>${parts.inv.length} parts</b><small>${pieces} pieces in total</small></div></div>
  <div class="pt-searchbar glass"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="pt-q" type="search" data-live="1" placeholder="Search parts: name, project (E8), month (Feb 2027), category…" value="${esc(ptQ)}" aria-label="Search parts in both lists">${q?`<span class="pt-hits">${buyShown.length} to buy · ${invList.length} owned</span><button type="button" class="pt-ico" data-pt="clearq" aria-label="Clear search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`:""}</div>
  ${partsUndo?`<div class="pt-undo glass" role="status">${esc(partsUndo.label)} <button type="button" class="pt-btn" data-pt="undo">Undo</button></div>`:""}
  <section class="pt-sec"><div class="pt-sec-head"><h2>Need to buy</h2><p>Ranked by when a project needs it. Buy each part only when its month comes; prices fall and plans change.</p></div>${q&&!eb?"":buyForm}
    <div class="pt-list glass">${buyRows||`<div class="pt-empty">${q?"No parts to buy match “"+esc(ptQ)+"”.":"Nothing left to buy."}</div>`}</div></section>
  <section class="pt-sec"><div class="pt-sec-head"><h2>Inventory</h2><p>Everything from your handwritten parts list, grouped by type.</p></div>${q&&!ei?"":invForm}
    <div class="pt-list glass pt-invlist">${invRows||`<div class="pt-empty">${q?"Nothing you own matches “"+esc(ptQ)+"”.":"Your inventory is empty."}</div>`}</div></section>
  ${ro?"":`<div class="pt-reset"><button type="button" class="pt-btn" data-pt="reset">${ptResetArm?"Press again to restore both original lists":"Restore my original lists"}</button></div>`}`;
  Object.keys(keep).forEach(fid=>{const f=document.getElementById(fid); if(f) Object.entries(keep[fid]).forEach(([n,v])=>{if(f.elements[n]) f.elements[n].value=v;});});
  if(act&&act.id==="pt-q"){const qi=document.getElementById("pt-q"); qi.focus(); qi.setSelectionRange(qi.value.length,qi.value.length);}
}
document.addEventListener("focusout",e=>{const host=document.getElementById("parts"); if(host&&host.dataset.stale==="1"&&host.contains(e.target)) setTimeout(()=>{if(!host.contains(document.activeElement)) renderParts();},0);});
document.addEventListener("input",e=>{if(e.target.id==="pt-q"){ptQ=e.target.value; renderParts();}});
document.addEventListener("submit",e=>{const f=e.target; if(f.id!=="pt-buy-form"&&f.id!=="pt-inv-form") return; e.preventDefault(); if(!canWrite) return;
  ptFormReset=true; const g=n=>(f.elements[n]&&f.elements[n].value||"").trim(); const name=g("name"); if(!name) return; const qty=Math.max(0,parseInt(g("qty"),10)||0);
  if(f.id==="pt-buy-form"){const [lo,hi]=parseEst(g("est")); const rec={name,qty:qty||1,for:g("for"),by:g("by"),lo,hi,note:g("note"),cat:g("cat")||"Other"};
    changeParts(()=>{ if(ptEdit&&ptEdit.list==="buy"){const x=parts.buy.find(b=>b.id===ptEdit.id); if(x) Object.assign(x,rec);} else parts.buy.push(Object.assign({id:uidP("b"),seq:Date.now()},rec)); ptEdit=null; });
  } else { const rec={name,qty,cat:g("cat")||"Other",note:g("note")};
    changeParts(()=>{ if(ptEdit&&ptEdit.list==="inv"){const x=parts.inv.find(b=>b.id===ptEdit.id); if(x) Object.assign(x,rec);} else parts.inv.push(Object.assign({id:uidP("i")},rec)); ptEdit=null; });
  }
});
document.addEventListener("click",e=>{const b=e.target.closest("[data-pt]"); if(!b) return; const k=b.dataset.pt, id=b.dataset.id;
  if(k!=="reset") ptResetArm=false;
  if(k==="undo"&&partsUndo){const st=JSON.parse(partsUndo.state); partsUndo=null; changeParts(()=>{parts=st;}); return;}
  if(k==="clearq"){ptQ=""; renderParts(); const qi=document.getElementById("pt-q"); if(qi) qi.focus(); return;}
  if(k==="cancel"){ptEdit=null; ptFormReset=true; renderParts(); return;}
  if(k==="edit-buy"||k==="edit-inv"){ptEdit={list:k==="edit-buy"?"buy":"inv",id}; ptFormReset=true; renderParts(); const f=document.getElementById(k==="edit-buy"?"pt-buy-form":"pt-inv-form"); if(f){f.scrollIntoView({behavior:REDUCE?"auto":"smooth",block:"center"}); f.elements.name.focus();} return;}
  if(k==="reset"){ if(!ptResetArm){ptResetArm=true; renderParts(); return;} ptResetArm=false; ptFormReset=true; changeParts(()=>{parts=seedParts(); ptEdit=null;},"Original lists restored."); return;}
  if(k==="del-buy"){const x=parts.buy.find(p=>p.id===id); if(x) changeParts(()=>{parts.buy=parts.buy.filter(p=>p.id!==id); if(ptEdit&&ptEdit.id===id) ptEdit=null;},`Removed “${x.name}” from the buy list.`); return;}
  if(k==="del-inv"){const x=parts.inv.find(p=>p.id===id); if(x) changeParts(()=>{parts.inv=parts.inv.filter(p=>p.id!==id); if(ptEdit&&ptEdit.id===id) ptEdit=null;},`Removed “${x.name}” from inventory.`); return;}
  if(k==="inc"||k==="dec"){changeParts(()=>{const x=parts.inv.find(p=>p.id===id); if(x) x.qty=Math.max(0,(+x.qty||0)+(k==="inc"?1:-1));}); return;}
  if(k==="bought"){const x=parts.buy.find(p=>p.id===id); if(!x) return; sayDone(); changeParts(()=>{parts.buy=parts.buy.filter(p=>p.id!==id); const d=new Date(); parts.inv.push({id:uidP("i"),name:x.name,qty:x.qty||1,cat:PCATS.includes(x.cat)?x.cat:"Other",note:"Bought "+fmtMon(d.toISOString().slice(0,7))+(x.for?" for "+x.for:"")}); if(ptEdit&&ptEdit.id===id) ptEdit=null;},`Moved “${x.name}” to inventory.`); return;}
});
const curPhase=()=>MAIN.find(p=>d(p.start)<=today&&today<=d(p.end))||MAIN.find(p=>d(p.start)>today)||MAIN[MAIN.length-1];
const monthsTo=s=>{const e=d(s); return Math.max(0,(e.getFullYear()-today.getFullYear())*12+e.getMonth()-today.getMonth());};
const nextOpen=list=>list.filter(i=>st(i.id)<2).sort((a,b)=>a.due.localeCompare(b.due))[0];
function renderLx(){
  const el=id=>document.getElementById(id), done=its=>its.filter(i=>st(i.id)===2).length;
  el("lx-sub").innerHTML=LX.filter(([,k])=>PH[k]).map(([l,k])=>{const its=phaseItems(k).filter(countable); return `<span>${esc(l)}</span><span>${done(its)}/${its.length}</span>`;}).join("");
  const cur=curPhase(), ix=MAIN.indexOf(cur), soon=d(cur.start)>today, code=cur.code.replace("PH ","Phase ");
  const pc=its=>its.length?Math.round(done(its)/its.length*100):0, phPct=p=>pc(phaseItems(p.k).filter(countable)), tPct=p=>Math.max(0,Math.min(100,Math.round((today-d(p.start))/(d(p.end)-d(p.start))*100)));
  el("lx-seg").innerHTML=MAIN.map((p,k)=>{const f=phPct(p), t=tPct(p); return `<i class="${k===ix?"on":""}" title="${esc(p.code+" "+p.name)}: ${f}% done, ${t}% of the time used" style="--f:${f}%;--t:${t}%"><u></u><b></b></i>`;}).join("");
  el("lx-phase").textContent=`${code}, ${cur.name}: ${phPct(cur)}% done`;
  const nh=HARD.find(h=>h[2]&&d(h[2])>=today); el("lx-c1").parentElement.parentElement.hidden=!nh; if(nh){el("lx-c1").innerHTML=`${esc(nh[1])}<small>${daysTo(nh[2])} days · ${esc(nh[0])}</small>`;}
  const all=ITEMS.filter(countable); el("lx-c2").innerHTML=`${pc(all)}% ${asc(pc(all),12)}<small>${done(all)} of ${all.length} items</small>`;
  const n=daysTo(cur.start); el("hm-line").textContent=TEXT.homeLine+" "+(soon?`${code}, ${cur.name}, starts in ${n} day${n===1?"":"s"}.`:`Now in ${code}, ${cur.name}.`);
  scene.setPhase&&scene.setPhase(ix);
}
const H={inbox:()=>ibUnread(),streak:()=>dailyStreak(),todayPct:()=>pctOf(today)??0,weekPct:()=>weekPct(),daysTo:s=>daysTo(s),curPhase:()=>curPhase(),monthsTo:s=>monthsTo(s),nextOpen:l=>nextOpen(l),st:id=>st(id),rv:id=>rv(id),countable:it=>countable(it),parts:()=>parts,sortedBuy:()=>sortedBuy(),fmtMon:m=>fmtMon(m)};
function renderHome(){
  renderLx();
  const by=Object.fromEntries(BAYS.map(b=>[b.k,b])), read=(l,v,t="")=>`<span${t?` title="${esc(t)}"`:""}><b>${esc(v)}</b>${esc(l)}</span>`;
  document.getElementById("rack").innerHTML=NAVG.map(([g,lead,ks])=>`<section class="bay"><div><h2>${g}</h2><p>${lead}</p></div><ul>${ks.map(k=>{const b=by[k]; return `<li><button type="button" class="mod" data-go="${k}"><span class="mod-n">${VNAME[k]}</span><span class="mod-f">${esc(b?b.f:NAVD[k]+".")}</span>${b?`<span class="mod-r">${read(...b.st(H))}${b.m.map(m=>read(m[0],m[1](H),m[2])).join("")}</span>`:""}</button></li>`;}).join("")}</ul></section>`).join("");
}

function renderLearn(){
  const out=TRACKS.filter(t=>!lTrack.value||t.k===lTrack.value).map(t=>{const rs=RES.filter(r=>r.track===t.k&&(!on(lFree)||r.cost==="Free")&&(!on(lPaid)||r.cost==="Paid")&&(!on(lBest)||r.best)); if(!rs.length) return "";
    return `<div class="res-group ph-${t.ph}"><h2>${esc(t.name)}</h2><p>${esc(t.lead)}</p><div class="res-grid">${rs.map(r=>`<article class="res glass ph-${t.ph}"><div class="tags">${r.mine?'<span class="tag mine">For you</span>':""}${r.best?'<span class="tag best">★ Best pick</span>':""}<span class="tag ${r.cost==="Free"?"free":"paid"}">${r.cost}</span><span class="tag">${esc(r.kind)}</span></div><h3><a href="${safeUrl(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></h3><div class="by">${esc(r.by)}</div><p>${esc(r.why)}</p><div class="when">${esc(r.when)}</div></article>`).join("")}</div></div>`;}).join("");
  document.getElementById("learn").innerHTML=out||`<div class="note glass">No materials match these filters.</div>`;
}

function renderCred(){
  document.getElementById("cred").innerHTML=CREDS.map(t=>`<div class="tier"><div class="tier-h"><h2>${t.tier}</h2><span>${esc(t.lead)}</span></div><div class="cred-grid">${t.items.map(c=>`<article class="cred glass"><h3><a href="${safeUrl(c.url)}" target="_blank" rel="noopener" style="text-decoration:none">${esc(c.name)}</a></h3><dl><dt>By</dt><dd>${esc(c.by)}</dd><dt>Evaluated</dt><dd>${esc(c.how)}</dd><dt>When</dt><dd>${esc(c.when)}</dd><dt>Cost</dt><dd>${esc(c.cost)}</dd><dt>Value</dt><dd><span class="value" role="img" aria-label="Value ${c.val} of 5">${[1,2,3,4,5].map(n=>`<i class="${n<=c.val?"on":""}"></i>`).join("")}</span></dd></dl><p style="margin:0;font-size:14px;color:var(--muted)">${esc(c.why)}</p></article>`).join("")}</div></div>`).join("")+(TEXT.credNote?`<div class="note glass">${safeHtml(TEXT.credNote)}</div>`:"");
}

function renderPort(){
  const {links:CHL,channels:ch,readme:tpl,docs:cv}=PORT;
  document.getElementById("port").innerHTML=`<div class="chan-grid">${ch.map(c=>`<article class="chan glass"><span class="k">${c.k}</span><h2>${c.h}</h2><ul>${c.li.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="lks">${(CHL[c.h]||[]).map(([t,u])=>`<a class="lk" href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</div><div class="cad">${esc(c.cad)}</div></article>`).join("")}</div>
  <div class="sec-h"><h2>README template</h2><small>Copy into every project repo</small></div><pre class="tpl glass" tabindex="0">${esc(tpl)}</pre>
  <div class="sec-h"><h2>Application documents</h2><small>What turns the portfolio into an offer</small></div><div class="cv-grid">${cv.map(([a,b])=>`<div class="cv glass"><b>${a}</b><span>${esc(b)}</span></div>`).join("")}</div>`;
}

function renderApply(){
  const {countries:C,timeline:T}=APPLY;
  document.getElementById("apply").innerHTML=`<div class="country-grid">${C.map(c=>`<article class="country glass ph-${esc(c.ph)}"><div class="flagline"><h2>${esc(c.n)}</h2><span class="role">${esc(c.role)}</span></div><ul>${c.li.map(x=>`<li>${safeHtml(x)}</li>`).join("")}</ul><div class="uni">${esc(c.uni)}</div><div class="tags">${c.links.map(([a,u])=>`<a class="tag" href="${safeUrl(u)}" target="_blank" rel="noopener" style="text-decoration:none">${esc(a)}</a>`).join("")}</div></article>`).join("")}</div>
  <div class="sec-h"><h2>Application timeline</h2><small>Diamond markers are hard deadlines</small></div>
  <div class="timeline glass">${T.map(([w,t,id,ph,h])=>`<div class="tl ph-${esc(ph)} ${h?"hard":""}" data-open="${esc(id)}" style="cursor:pointer"><span class="d">${esc(w)}</span><span class="m"></span><span class="t"><b>${esc(t)}</b><span>${esc(id)} · ${STATUS[st(id)]}</span></span></div>`).join("")}</div>`;
}

const peek=document.getElementById("peek"), scrim=document.getElementById("scrim"), ta=document.getElementById("pk-notes");
let openId=null, noteTimer=null;
function openPeek(id){const i=BY[id]; if(!i) return; openId=id;
  document.getElementById("pk-id").textContent=i.id; document.getElementById("pk-title").textContent=i.title; document.getElementById("pk-links").innerHTML=linkList(id); document.getElementById("pk-learn").hidden=!linksOf(id).length;
  document.getElementById("pk-phase").textContent=PH[i.phase].code+" · "+PH[i.phase].name;
  const tg=document.getElementById("pk-target"); tg.textContent=i.target; tg.className=isLate(i)?"due late":"";
  document.getElementById("pk-star").textContent=i.star?"★ Never cut":"Can be cut if behind";
  document.getElementById("pk-desc").textContent=i.desc; fillPeek();
  ta.value=prog[id]?.notes||""; ta.readOnly=!canWrite; document.getElementById("pk-saved").textContent="";
  peek.hidden=false; scrim.hidden=false; document.getElementById("pk-close").focus();}
function fillPeek(){if(!openId) return; const s=document.getElementById("pk-status"), r=document.getElementById("pk-review");
  s.innerHTML=STATUS.map((o,i)=>`<option value="${i}">${o}</option>`).join(""); s.value=st(openId); s.className="pill s-"+st(openId); s.dataset.kind="s"; s.dataset.id=openId; s.disabled=!canWrite;
  r.innerHTML=REVIEW.map((o,i)=>`<option value="${i}">${o}</option>`).join(""); r.value=rv(openId); r.className="pill r-"+rv(openId); r.dataset.kind="r"; r.dataset.id=openId; r.disabled=!canWrite;}
function closePeek(){flushNotes(); openId=null; hideAnimated(peek); hideAnimated(scrim);}
document.getElementById("pk-close").addEventListener("click",closePeek); scrim.addEventListener("click",closePeek);
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ if(!peek.hidden) closePeek(); if(!overlay.hidden) hideAnimated(overlay); }
  if((e.key==="Enter"||e.key===" ")&&e.target.dataset&&e.target.dataset.open&&!e.target.matches("select")){e.preventDefault(); openPeek(e.target.dataset.open);} });
document.addEventListener("click",e=>{ if(e.target.closest("select,a")) return; const o=e.target.closest("[data-open]"); if(o&&!peek.contains(o)) openPeek(o.dataset.open);});
ta.addEventListener("input",()=>{document.getElementById("pk-saved").textContent="Typing…"; clearTimeout(noteTimer); noteTimer=setTimeout(flushNotes,900);});
function flushNotes(){clearTimeout(noteTimer); if(!openId||!canWrite) return; const v=ta.value; if((prog[openId]?.notes||"")===v) return; write(openId,{notes:v}); document.getElementById("pk-saved").textContent="Saved";}

const VR={mission:()=>renderMission(),tracker:()=>{renderTracker(); renderStats(); trackerHint();},board:()=>renderBoard(),plan:()=>renderPlan(),apply:()=>renderApply(),skills:()=>renderSkills(),books:()=>renderBooks(),parts:()=>renderParts(),learn:()=>renderLearn(),cred:()=>renderCred(),port:()=>renderPort(),community:()=>renderCommunity(),daily:()=>renderDaily()};
Object.keys(MORE).forEach(v=>{VR[v]=()=>openMore(v);});
const VDIRTY=new Set(Object.keys(VR));
function renderView(v){ if(VR[v]&&VDIRTY.has(v)){VDIRTY.delete(v); VR[v]();} }
function renderAll(){renderHome(); Object.keys(VR).forEach(v=>VDIRTY.add(v)); renderView(currentView); if(openId&&!peek.hidden) fillPeek();}
function setSync(onl,text){document.getElementById("syncdot").className="dot"+(onl?" on":""); document.getElementById("synctext").textContent=text;}
function applyReadOnly(){document.getElementById("readonly").hidden=canWrite; renderAll();}

const SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', MOON='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
const root=document.documentElement;
const currentTheme=()=>root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
function paintToggle(){const dark=currentTheme()==="dark"; document.getElementById("mode-icon").innerHTML=dark?SUN:MOON; document.getElementById("mode-text").textContent=dark?"Light":"Dark"; document.getElementById("mode").setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode"); scene.recolor&&scene.recolor();}
{let t=null; try{t=localStorage.getItem(PROFILE.key+"-theme");}catch(e){} root.setAttribute("data-theme",t==="light"?"light":"dark");}
document.getElementById("mode").addEventListener("click",()=>{const n=currentTheme()==="dark"?"light":"dark"; root.setAttribute("data-theme",n); try{localStorage.setItem(PROFILE.key+"-theme",n);}catch(e){} paintToggle();});
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",paintToggle);}catch(e){}

document.addEventListener("click",e=>{const g=e.target.closest("[data-go]"); if(g) show(g.dataset.go);});
document.getElementById("foot-nav").innerHTML=VIEWS.map(([k,n])=>`<button type="button" data-go="${k}">${n}</button>`).join("");
document.getElementById("to-top").addEventListener("click",()=>window.scrollTo({top:0,behavior:REDUCE?"auto":"smooth"}));
/* ---------- tracker statistic + goals ---------- */
function renderStats(){
  const g=document.getElementById("goals"); if(!g) return;
  const tracks=MAIN.filter(p=>{const n=today; return true;});
  const cur=MAIN.findIndex(p=>d(p.start)<=today&&today<=d(p.end)); const startIx=Math.max(0,cur<0?MAIN.findIndex(p=>d(p.start)>today):cur);
  const pick=MAIN.slice(startIx,startIx+4).length===4?MAIN.slice(startIx,startIx+4):MAIN.slice(-4);
  g.innerHTML=pick.map(p=>{const its=phaseItems(p.k).filter(countable), dn=its.filter(i=>st(i.id)===2).length, pct=its.length?Math.round(dn/its.length*100):0;
    return `<button type="button" class="goal glass ph-${esc(p.k)}" data-phase="${esc(p.k)}"><span>${esc(p.name)}</span><b>${pct}%</b>${asc(pct,30)}</button>`;}).join("");
  // monthly cumulative series
  const months=[]; for(let y=2026,m=9;y<2029||(y===2029&&m<=6);m++){if(m>11){m=0;y++;} months.push([y,m]); if(y===2029&&m===6) break;}
  const counted=ITEMS.filter(countable), N=Math.max(1,counted.length);
  const endOf=([y,m])=>new Date(y,m+1,0);
  const rows=months.map(ym=>{const e=endOf(ym); const plan=counted.filter(i=>d(i.due)<=e).length/N*100; const done=e<=new Date(today.getFullYear(),today.getMonth()+1,0)?counted.filter(i=>st(i.id)===2&&d(i.due)<=e).length/N*100:null; return {ym,plan,done};});
  const W=640,H=230,L=34,R=10,T=14,B=26, x=i=>L+i*(W-L-R)/(rows.length-1), yv=v=>T+(1-v/100)*(H-T-B);
  const smooth=pts=>{if(pts.length<2) return ""; let p=`M${pts[0][0]},${pts[0][1]}`; for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[Math.max(0,i-1)],[x1,y1]=pts[i],[x2,y2]=pts[i+1],[x3,y3]=pts[Math.min(pts.length-1,i+2)]; p+=` C${x1+(x2-x0)/6},${y1+(y2-y0)/6} ${x2-(x3-x1)/6},${y2-(y3-y1)/6} ${x2},${y2}`;} return p;};
  const P=rows.map((r,i)=>[x(i),yv(r.plan)]), D=rows.map((r,i)=>r.done==null?null:[x(i),yv(r.done)]).filter(Boolean);
  const MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const ticks=rows.map((r,i)=>r.ym[1]===0||i===0?`<text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="var(--faint)">${r.ym[1]===0?r.ym[0]:MN[r.ym[1]]+" '"+String(r.ym[0]).slice(2)}</text>`:"").join("");
  const grid=[0,50,100].map(v=>`<line x1="${L}" x2="${W-R}" y1="${yv(v)}" y2="${yv(v)}" stroke="var(--line)"/><text x="${L-8}" y="${yv(v)+4}" text-anchor="end" font-size="11" fill="var(--faint)">${v}%</text>`).join("");
  const ti=rows.findIndex(r=>r.ym[0]===today.getFullYear()&&r.ym[1]===today.getMonth());
  const nowLine=ti>=0?`<line x1="${x(ti)}" x2="${x(ti)}" y1="${T}" y2="${H-B}" stroke="var(--line-strong)" stroke-dasharray="3 4"/>`:"";
  const last=D.at(-1);
  document.getElementById("chart").innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Planned versus done, cumulative share of items by month">${grid}${nowLine}<path d="${smooth(P)}" fill="none" stroke="var(--faint)" stroke-width="2" stroke-dasharray="5 5"/><path d="${smooth(D)}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>${last?`<circle cx="${last[0]}" cy="${last[1]}" r="5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/>`:""}${ticks}<line id="xh" x1="0" x2="0" y1="${T}" y2="${H-B}" stroke="var(--fg)" stroke-opacity=".25" visibility="hidden"/><rect x="${L}" y="${T}" width="${W-L-R}" height="${H-T-B}" fill="transparent" id="hit"/></svg><div class="tip" id="tip"></div>`;
  const svg=document.querySelector("#chart svg"), tip=document.getElementById("tip"), xh=document.getElementById("xh");
  const hitMove=e=>{const r=svg.getBoundingClientRect(); const px=(e.clientX-r.left)/r.width*W; const i=Math.max(0,Math.min(rows.length-1,Math.round((px-L)/((W-L-R)/(rows.length-1))))); const row=rows[i];
    xh.setAttribute("x1",x(i)); xh.setAttribute("x2",x(i)); xh.setAttribute("visibility","visible");
    tip.innerHTML=`<b>${MN[row.ym[1]]} ${row.ym[0]}</b>Planned ${row.plan.toFixed(0)}%${row.done!=null?` · Done ${row.done.toFixed(0)}%`:""}`; tip.style.left=(x(i)/W*100)+"%"; tip.style.top=(yv(row.plan)/H*100)+"%"; tip.style.opacity=1;};
  document.getElementById("hit").addEventListener("pointermove",hitMove);
  document.getElementById("hit").addEventListener("pointerleave",()=>{tip.style.opacity=0; xh.setAttribute("visibility","hidden");});
}
document.addEventListener("click",e=>{const b=e.target.closest(".goal[data-phase]"); if(b){fPhase.value=b.dataset.phase; renderTracker();}});

/* ---------- the live screen: a drone in ASCII, one gate per phase (built from scene/) ---------- */
scene=(function(){
  const stage=document.getElementById("stage"), api={}; let flight=null, view="home", phase=0;
  api.setView=v=>{view=v; let bg="loop"; try{bg=localStorage.getItem(PROFILE.key+"-bg")||PROFILE.bg||bg;}catch(e){} stage.hidden=v!=="home"&&bg==="off"; flight&&flight.setView(v);};
  api.setPhase=i=>{phase=i; flight&&flight.setPhase(i);};
  api.recolor=()=>{flight&&flight.setDark(currentTheme()==="dark");};
  // Under reduced motion or Save-Data, or without WebGL 2, a still picture of the same scene stands in (css .stage::after).
  if(REDUCE||(navigator.connection&&navigator.connection.saveData)) return api;
  const init=()=>{ const probe=document.createElement("canvas").getContext("webgl2"); if(!probe||!window.FlightScene) return; const lose=probe.getExtension("WEBGL_lose_context"); if(lose) lose.loseContext();
    FlightScene.create({stage,phases:MAIN,now:phase,dark:currentTheme()==="dark",view,touch:TOUCH,font:'"JetBrains Mono", ui-monospace, monospace',onFirstFrame:()=>stage.classList.add("is-live"),onLost:()=>stage.classList.remove("is-live")})
      .then(f=>{flight=f; f.setView(view); f.setPhase(phase); f.setDark(currentTheme()==="dark");},e=>console.warn("The live screen could not start; the still picture stays.",e)); };
  // The scene (three.js and the model) isn't part of the first load: it comes once the page is drawn. The single file has it inline.
  const start=()=>{ if(window.FlightScene){init(); return;} const s=document.createElement("script"); s.src="vendor/scene.js"; s.onload=init; document.head.appendChild(s); };
  const idle=()=>(window.requestIdleCallback||(f=>setTimeout(f,200)))(start,{timeout:1500});
  if(document.readyState==="complete") idle(); else addEventListener("load",idle,{once:true});
  return api;
})();

/* =====================================================================
   DAILY TRACKER · CONSOLE · GIST SYNC · MIDNIGHT REFRESH
   ===================================================================== */
const DKEY=PROFILE.key+"-daily", CKEY=PROFILE.key+"-custom", GKEY=PROFILE.key+"-gist";
const iso=dt=>{const z=n=>String(n).padStart(2,"0"); return dt.getFullYear()+"-"+z(dt.getMonth()+1)+"-"+z(dt.getDate());};
const addDays=(dt,n)=>{const x=new Date(dt); x.setDate(x.getDate()+n); return x;};
const hm2m=s=>{const [h,m]=String(s||"0:0").split(":").map(Number); return (h||0)*60+(m||0);};
const m2hm=m=>String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0");

/* ---------- fill personal text from data ---------- */
document.querySelectorAll("[data-t]").forEach(el=>{const v=TEXT[el.dataset.t]; if(v!=null) el.innerHTML=safeHtml(v);});
document.getElementById("hm-name").innerHTML=(PROFILE.titleWords||[PROFILE.title]).filter(Boolean).map(w=>`<span>${esc(w)}</span>`).join(" ");

/* ---------- daily data: {"YYYY-MM-DD":{s:{slotIndex:activityIndex},u:timestamp}} ---------- */
let daily={};
try{const v=JSON.parse(localStorage.getItem(DKEY)||"null"); if(v&&typeof v==="object") daily=v;}catch(e){}
let dailyTimer=null;
const PINKEY=PROFILE.key+"-pins"; let pins={}; try{const v=JSON.parse(localStorage.getItem(PINKEY)||"null"); if(v&&typeof v==="object") pins=v;}catch(e){}

function saveDaily(){
  try{localStorage.setItem(DKEY,JSON.stringify(daily));}catch(e){}
  if(mode==="db"&&store&&canWrite){clearTimeout(dailyTimer); dailyTimer=setTimeout(()=>{store.doc("daily/state").set({days:daily,updated:new Date().toISOString()}).catch(()=>setSync(false,"Save failed"));},600);}
  markDirty();
}
const slotMin=()=>Math.max(5,+DAILY.slot||30);
const slotCount=()=>Math.max(1,Math.floor((hm2m(DAILY.to)-hm2m(DAILY.from))/slotMin()));
const slotsOf=k=>Object.keys((daily[k]||{}).s||{}).length;
const hoursOf=k=>slotsOf(k)*slotMin()/60;
const targetOf=dt=>+(DAILY.targets||[])[dt.getDay()]||0;
function pctOf(dt){const k=iso(dt), h=hoursOf(k), t=targetOf(dt); if(!t) return h>0?100:null; return Math.round(h/t*100);}
function planFor(dt){ // {slotIndex:activityIndex}
  const out={}, base=hm2m(DAILY.from), sm=slotMin(), acts=DAILY.acts||[];
  ((DAILY.plan||[])[dt.getDay()]||[]).forEach(line=>{const m=String(line).match(/^\s*(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})\s*(.*)$/); if(!m) return;
    let a=acts.findIndex(x=>x[0].toLowerCase()===m[3].trim().toLowerCase()); if(a<0) a=0;
    for(let t=hm2m(m[1]);t<hm2m(m[2]);t+=sm){const i=Math.floor((t-base)/sm); if(i>=0&&i<slotCount()) out[i]=a;}});
  return out;
}
const weekStartOf=dt=>{const ws=+PROFILE.weekStart||0; const x=new Date(dt); x.setHours(0,0,0,0); x.setDate(x.getDate()-((x.getDay()-ws+7)%7)); return x;};
let dlWeek=weekStartOf(today), dlBrush=0, dlRange="week", dlPaint=null;
const DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const isoWeek=dt=>{const x=new Date(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())); const n=x.getUTCDay()||7; x.setUTCDate(x.getUTCDate()+4-n); const y0=new Date(Date.UTC(x.getUTCFullYear(),0,1)); return Math.ceil(((x-y0)/864e5+1)/7);};
const actColor=a=>((DAILY.acts||[])[a]||["","var(--accent)"])[1];

function renderDaily(){
  const grid=document.getElementById("dl-grid"); if(!grid) return;
  const days=[...Array(7)].map((_,i)=>addDays(dlWeek,i)), n=slotCount(), base=hm2m(DAILY.from), sm=slotMin();
  document.getElementById("dl-wk").textContent="Week "+isoWeek(addDays(dlWeek,3));
  const e=days[6]; document.getElementById("dl-range").textContent=`${dlWeek.getDate()} ${MN[dlWeek.getMonth()]} – ${e.getDate()} ${MN[e.getMonth()]} ${e.getFullYear()}`;
  document.getElementById("dl-today").disabled=+dlWeek===+weekStartOf(today);
  document.getElementById("dl-brushes").innerHTML=(DAILY.acts||[]).map(([nm,c],i)=>`<button type="button" class="dl-brush" role="radio" aria-checked="${i===dlBrush}" data-b="${i}" style="--c:${esc(c)}"><i></i>${esc(nm)}</button>`).join("");
  const plans=days.map(planFor);
  let h=`<div class="dl-corner"></div>`+days.map(dt=>{const now=+dt===+today; return `<div class="dl-dh${now?" now":""}" ><b>${DN[dt.getDay()]}</b><span>${dt.getDate()}</span></div>`;}).join("");
  for(let r=0;r<n;r++){
    const t=base+r*sm, lbl=t%60===0?m2hm(t):"";
    h+=`<div class="dl-t${t%60===0?" hr":""}">${lbl}</div>`;
    days.forEach((dt,c)=>{const k=iso(dt), a=((daily[k]||{}).s||{})[r], p=plans[c][r], fut=dt>today;
      h+=`<button type="button" class="dl-c${a!=null?" on":""}${p!=null?" plan":""}${t%60===0?" hr":""}${+dt===+today?" now":""}" data-d="${k}" data-r="${r}" ${fut||!canWrite?"disabled":""} style="${a!=null?`--c:${esc(actColor(a))};`:""}${p!=null?`--p:${esc(actColor(p))}`:""}" aria-pressed="${a!=null}" aria-label="${DN[dt.getDay()]} ${dt.getDate()} ${MN[dt.getMonth()]}, ${m2hm(t)}${a!=null?", "+esc((DAILY.acts[a]||["Done"])[0]):""}${p!=null?" (planned)":""}"></button>`;});
  }
  grid.style.setProperty("--rows",n); grid.innerHTML=h;
  renderDailyScore(days); renderDailyChart(); renderDailyYear();
}
function renderDailyScore(days){
  let th=0,tt=0;
  document.getElementById("dl-score").innerHTML=`<table class="dl-tab"><thead><tr><th>Day</th><th>Hours</th><th>%</th></tr></thead><tbody>${days.map(dt=>{const k=iso(dt), hrs=hoursOf(k), t=targetOf(dt), p=pctOf(dt), fut=dt>today; th+=hrs; tt+=t;
    const cls=p==null?"":p>=100?"full":p>=50?"half":"low";
    return `<tr class="${+dt===+today?"now":""}${fut?" fut":""}"><td><b>${DN[dt.getDay()]}</b><small>${dt.getDate()} ${MN[dt.getMonth()]}</small></td><td class="mono">${hrs.toFixed(1)}<small>/${t}</small></td><td><span class="dl-pct ${cls}">${fut?"–":p==null?"rest":p+"%"}</span><span class="dl-mbar"><i style="height:${Math.min(100,p||0)}%"></i></span></td></tr>`;}).join("")}</tbody></table>`;
  const wp=tt?Math.round(th/tt*100):0;
  document.getElementById("dl-weektot").innerHTML=`<div class="dl-vbar" role="img" aria-label="Week ${wp}% of target"><i style="height:${Math.min(100,wp)}%"></i></div><div><small>This week</small><b>${wp}%</b><span>${th.toFixed(1)} of ${tt} h</span></div>`;
}
function seriesFor(range){
  const pts=[];
  if(range==="year"){ // weekly averages for the last 52 weeks
    let w=weekStartOf(addDays(today,-7*51));
    for(let i=0;i<52;i++,w=addDays(w,7)){let th=0,tt=0; for(let j=0;j<7;j++){const dt=addDays(w,j); if(dt>today) break; th+=hoursOf(iso(dt)); tt+=targetOf(dt);}
      pts.push({x:w,y:tt?Math.round(th/tt*100):(th?100:null),lab:`Week ${isoWeek(addDays(w,3))} · ${w.getDate()} ${MN[w.getMonth()]}`,h:th});}
  } else {
    const start=range==="week"?dlWeek:addDays(today,-29), len=range==="week"?7:30;
    for(let i=0;i<len;i++){const dt=addDays(start,i); pts.push({x:dt,y:dt>today?undefined:pctOf(dt),lab:`${DN[dt.getDay()]} ${dt.getDate()} ${MN[dt.getMonth()]}`,h:hoursOf(iso(dt))});}
  }
  return pts;
}
function renderDailyChart(){
  const host=document.getElementById("dl-plot"); if(!host) return;
  const pts=seriesFor(dlRange), W=Math.max(320,host.clientWidth||900), Hh=dlRange==="week"?260:240, P={l:44,r:16,t:16,b:30};
  const vals=pts.filter(p=>p.y!=null&&p.y!==undefined).map(p=>p.y), ymax=Math.max(100,Math.ceil(Math.max(0,...vals)/25)*25);
  const X=i=>P.l+(pts.length===1?0:i*(W-P.l-P.r)/(pts.length-1)), Y=v=>P.t+(1-v/ymax)*(Hh-P.t-P.b);
  const sub={week:"Daily score this week",month:"Daily score, last 30 days",year:"Weekly score, last 52 weeks"}[dlRange];
  const avg=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0;
  document.getElementById("dl-chart-sub").textContent=`${sub} · average ${avg}%`;
  let path="", seg=false; pts.forEach((p,i)=>{if(p.y==null){seg=false; return;} path+=(seg?"L":"M")+X(i).toFixed(1)+" "+Y(p.y).toFixed(1); seg=true;});
  const ticks=[]; for(let v=0;v<=ymax;v+=25) ticks.push(v);
  const every=dlRange==="week"?1:dlRange==="month"?5:8;
  host.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" width="100%" height="${Hh}" role="img" aria-label="${esc(sub)}, average ${avg}%">
    <defs><pattern id="gp-s" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" class="gp-minor"/></pattern>
    <pattern id="gp-l" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="url(#gp-s)"/><path d="M50 0H0V50" fill="none" class="gp-major"/></pattern></defs>
    <rect x="${P.l}" y="${P.t}" width="${W-P.l-P.r}" height="${Hh-P.t-P.b}" fill="url(#gp-l)" class="gp-bg"/>
    ${ticks.map(v=>`<line x1="${P.l}" x2="${W-P.r}" y1="${Y(v)}" y2="${Y(v)}" class="${v===100?"gp-goal":"gp-tick"}"/><text x="${P.l-8}" y="${Y(v)+4}" text-anchor="end" class="gp-lab">${v}%</text>`).join("")}
    ${pts.map((p,i)=>i%every===0||i===pts.length-1?`<text x="${X(i)}" y="${Hh-10}" text-anchor="middle" class="gp-lab">${dlRange==="year"?MN[p.x.getMonth()]:dlRange==="week"?DN[p.x.getDay()]:p.x.getDate()}</text>`:"").join("")}
    <path d="${path}" class="gp-line"/>
    ${pts.map((p,i)=>p.y==null?"":`<circle cx="${X(i)}" cy="${Y(p.y)}" r="${dlRange==="year"?3.5:5}" class="gp-dot${p.y>=100?" hit":""}"/>`).join("")}
    <line class="gp-cross" x1="0" x2="0" y1="${P.t}" y2="${Hh-P.b}" visibility="hidden"/>
    <rect x="${P.l}" y="0" width="${W-P.l-P.r}" height="${Hh}" fill="transparent" class="gp-hit"/></svg><div class="gp-tip" hidden></div>`;
  const svg=host.querySelector("svg"), tip=host.querySelector(".gp-tip"), cross=host.querySelector(".gp-cross");
  const move=ev=>{const r=svg.getBoundingClientRect(), x=(ev.clientX-r.left)*W/r.width; let i=Math.round((x-P.l)/((W-P.l-P.r)/Math.max(1,pts.length-1))); i=Math.max(0,Math.min(pts.length-1,i)); const p=pts[i];
    cross.setAttribute("x1",X(i)); cross.setAttribute("x2",X(i)); cross.setAttribute("visibility","visible");
    tip.hidden=false; tip.innerHTML=`<b>${esc(p.lab)}</b><span>${p.y==null?(p.x>today?"Not yet":"Rest day"):p.y+"%"} · ${p.h.toFixed(1)} h</span>`;
    const px=X(i)*r.width/W; tip.style.left=Math.min(r.width-150,Math.max(0,px+12))+"px";};
  svg.addEventListener("pointermove",move); svg.addEventListener("pointerleave",()=>{tip.hidden=true; cross.setAttribute("visibility","hidden");});
}
function renderDailyYear(){
  const host=document.getElementById("dl-year"); if(!host) return;
  const y=today.getFullYear(), first=weekStartOf(new Date(y,0,1)), last=new Date(y,11,31);
  let cells="", act=0, goal=0, hrs=0;
  for(let w=first;w<=last;w=addDays(w,7)){cells+=`<div class="dy-col">`; for(let j=0;j<7;j++){const dt=addDays(w,j), inY=dt.getFullYear()===y, k=iso(dt), p=inY&&dt<=today?pctOf(dt):null, hh=hoursOf(k);
      if(inY&&hh>0){act++; hrs+=hh;} if(inY&&p!=null&&p>=100&&targetOf(dt)) goal++;
      const lv=!inY||dt>today?"x":hh===0?"0":p>=100?"4":p>=66?"3":p>=33?"2":"1";
      cells+=`<i class="l${lv}${+dt===+today?" now":""}" title="${inY?`${DN[dt.getDay()]} ${dt.getDate()} ${MN[dt.getMonth()]}: ${hh.toFixed(1)} h${p!=null&&dt<=today?" · "+p+"%":""}`:""}" data-go-d="${inY&&dt<=today?k:""}"></i>`;}
    cells+=`</div>`;}
  host.innerHTML=cells;
  const streak=dailyStreak();
  let best=0,cur=0; Object.keys(daily).sort().forEach((k,i,arr)=>{if(!slotsOf(k)) return; const prev=i?arr[i-1]:null; cur=(prev&&slotsOf(prev)&&(d(k)-d(prev))/864e5===1)?cur+1:1; best=Math.max(best,cur);});
  document.getElementById("dl-year-h").textContent=y+" at a glance";
  document.getElementById("dl-year-sub").textContent="Each square is a day; darker means closer to your target.";
  document.getElementById("dl-stats").innerHTML=[["Streak",streak+" d"],["Best",Math.max(best,streak)+" d"],["Active days",act],["Goal days",goal],["Hours",hrs.toFixed(0)]].map(([a,b])=>`<span><small>${a}</small><b>${b}</b></span>`).join("");
}
function paintCell(btn,on){
  const k=btn.dataset.d, r=+btn.dataset.r; const day=daily[k]||(daily[k]={s:{},u:0});
  if(on) day.s[r]=dlBrush; else delete day.s[r]; day.u=Date.now();
  btn.classList.toggle("on",on); btn.setAttribute("aria-pressed",on); if(on) btn.style.setProperty("--c",actColor(dlBrush));
}
(function wireDaily(){
  const grid=document.getElementById("dl-grid"); if(!grid) return;
  grid.addEventListener("pointerdown",ev=>{const b=ev.target.closest(".dl-c"); if(!b||b.disabled) return; ev.preventDefault();
    const cur=((daily[b.dataset.d]||{}).s||{})[b.dataset.r]; dlPaint=!(cur!=null&&+cur===dlBrush); paintCell(b,dlPaint);
    try{grid.setPointerCapture(ev.pointerId);}catch(e){}});
  grid.addEventListener("pointermove",ev=>{if(dlPaint==null) return; const el=document.elementFromPoint(ev.clientX,ev.clientY), b=el&&el.closest&&el.closest(".dl-c"); if(!b||b.disabled) return; const cur=((daily[b.dataset.d]||{}).s||{})[b.dataset.r]; if(dlPaint?!(cur!=null&&+cur===dlBrush):cur!=null) paintCell(b,dlPaint);});
  const end=()=>{if(dlPaint==null) return; if(dlPaint) sayDone(); dlPaint=null; saveDaily(); renderDailyScore([...Array(7)].map((_,i)=>addDays(dlWeek,i))); renderDailyChart(); renderDailyYear(); renderHome();};
  grid.addEventListener("pointerup",end); grid.addEventListener("pointercancel",end);
  grid.addEventListener("keydown",ev=>{const b=ev.target.closest(".dl-c"); if(!b||b.disabled) return; if(ev.key===" "||ev.key==="Enter"){ev.preventDefault(); const cur=((daily[b.dataset.d]||{}).s||{})[b.dataset.r]; const lit=!(cur!=null&&+cur===dlBrush); paintCell(b,lit); if(lit) sayDone(); saveDaily(); renderDailyScore([...Array(7)].map((_,i)=>addDays(dlWeek,i))); renderDailyChart(); renderDailyYear();}});
  document.getElementById("dl-brushes").addEventListener("click",ev=>{const b=ev.target.closest(".dl-brush"); if(!b) return; dlBrush=+b.dataset.b; document.querySelectorAll(".dl-brush").forEach(x=>x.setAttribute("aria-checked",x===b));});
  document.getElementById("dl-prev").addEventListener("click",()=>{dlWeek=addDays(dlWeek,-7); renderDaily();});
  document.getElementById("dl-next").addEventListener("click",()=>{dlWeek=addDays(dlWeek,7); renderDaily();});
  document.getElementById("dl-today").addEventListener("click",()=>{dlWeek=weekStartOf(today); renderDaily();});
  document.getElementById("dl-ranges").addEventListener("click",ev=>{const b=ev.target.closest("[data-r]"); if(!b) return; dlRange=b.dataset.r; document.querySelectorAll("#dl-ranges [data-r]").forEach(x=>x.setAttribute("aria-pressed",x===b)); renderDailyChart();});
  document.getElementById("dl-year").addEventListener("click",ev=>{const c=ev.target.closest("[data-go-d]"); if(!c||!c.dataset.goD) return; dlWeek=weekStartOf(d(c.dataset.goD)); renderDaily(); document.getElementById("dl-grid").scrollIntoView({behavior:REDUCE?"auto":"smooth",block:"start"});});
  let rt=null; addEventListener("resize",()=>{clearTimeout(rt); rt=setTimeout(()=>{if(currentView==="daily") renderDailyChart();},150);});
})();

/* ---------- midnight refresh: dates, countdowns and "today" stay current ---------- */
setInterval(()=>{const n=new Date(); n.setHours(0,0,0,0); if(+n!==+today){const wasThis=+dlWeek===+weekStartOf(today); today=n; if(wasThis) dlWeek=weekStartOf(today); renderAll(); }},60000);

/* ---------- console ---------- */
let CUSTOM=window.CUSTOM||{};
function saveCustom(next,msg,view){
  next.u=Date.now(); CUSTOM=next;
  try{localStorage.setItem(CKEY,JSON.stringify(next));}catch(e){}
  if(mode==="db"&&store&&canWrite) store.doc("custom/state").set({json:JSON.stringify(next),updated:new Date().toISOString()}).catch(()=>{});
  const go=()=>{try{sessionStorage.setItem(PROFILE.key+"-msg",msg||"Saved"); sessionStorage.setItem(PROFILE.key+"-goto",view||"console");}catch(e){} location.reload();};
  if(gcfg().token&&gcfg().id) pushGist().finally(go); else go();
}
const clone=o=>JSON.parse(JSON.stringify(o||{}));
const fld=(id,label,val,type="text",extra="")=>`<label>${esc(label)}<input id="${esc(id)}" type="${type}" value="${esc(val??"")}" ${extra}></label>`;
function renderConsole(){
  const pf=document.getElementById("cs-profile-f"); if(!pf) return;
  pf.innerHTML=fld("cp-name","Full name",PROFILE.name)+fld("cp-first","Name in the greeting",PROFILE.first)+fld("cp-title","Page title",PROFILE.title)+
    fld("cp-w1","Big title, line 1",(PROFILE.titleWords||[])[0])+fld("cp-w2","Big title, line 2",(PROFILE.titleWords||[])[1])+fld("cp-w3","Big title, line 3 (optional)",(PROFILE.titleWords||[])[2]||"")+fld("cp-code","Short code",PROFILE.code)+
    fld("cp-cur","Currency symbol",PROFILE.currency)+fld("cp-start","Journey starts",PROFILE.start,"date")+fld("cp-end","Journey ends",PROFILE.end,"date")+
    `<label>Week starts on<select id="cp-ws">${DN.map((n,i)=>`<option value="${i}" ${+PROFILE.weekStart===i?"selected":""}>${n}</option>`).join("")}</select></label>`+
    `<details class="cs-more"><summary>Page text</summary>${Object.keys(TEXT).map(k=>`<label>${esc(k)}<textarea data-tk="${esc(k)}" rows="2">${esc(TEXT[k])}</textarea></label>`).join("")}</details>`;
  document.getElementById("cs-cd-f").innerHTML=[0,1,2].map(i=>{const c=COUNTDOWNS[i]||{}; return `<div class="cs-line">${fld("cd-l"+i,"Label",c.label)}${fld("cd-d"+i,"Date",c.date,"date")}<label class="cs-chk"><input type="checkbox" id="cd-h${i}" ${c.hard?"checked":""}>Hard</label></div>`;}).join("");
  const hardRows=HARD.map(h=>h.slice());
  const drawHard=()=>{document.getElementById("cs-hard-f").innerHTML=hardRows.map((h,i)=>`<div class="cs-line cs-hl" data-i="${i}">${fld("hw"+i,"When",h[0])}${fld("ht"+i,"What",h[1])}${fld("hd"+i,"Date",h[2],"date")}${fld("hu"+i,"Link",h[4]||"","url")}<label class="cs-chk"><input type="checkbox" id="hh${i}" ${h[3]?"checked":""}>Hard</label><button type="button" class="cs-x" data-del="${i}" aria-label="Delete ${esc(h[1])}">×</button></div>`).join("");};
  drawHard();
  document.getElementById("cs-hard-f").onclick=e=>{const b=e.target.closest("[data-del]"); if(!b) return; readHard(); hardRows.splice(+b.dataset.del,1); drawHard();};
  const readHard=()=>hardRows.forEach((h,i)=>{if(!document.getElementById("hw"+i)) return; h[0]=val("hw"+i); h[1]=val("ht"+i); h[2]=val("hd"+i); h[3]=document.getElementById("hh"+i).checked?1:0; h[4]=val("hu"+i);});
  document.getElementById("cs-hard-add").onclick=()=>{readHard(); hardRows.push(["","",iso(addDays(today,30)),0,""]); drawHard();};
  document.getElementById("cs-hard").onsubmit=e=>{e.preventDefault(); readHard(); const c=clone(CUSTOM); c.hard=hardRows.filter(h=>h[1]&&h[2]).sort((a,b)=>a[2].localeCompare(b[2])); saveCustom(c,"Hard dates saved");};
  const df=document.getElementById("cs-daily-f");
  df.innerHTML=fld("cdl-from","Day starts",DAILY.from,"time")+fld("cdl-to","Day ends",DAILY.to==="24:00"?"23:59":DAILY.to,"time")+
    `<label>Square length<select id="cdl-slot">${[15,20,30,60].map(m=>`<option ${+DAILY.slot===m?"selected":""} value="${m}">${m} min</option>`).join("")}</select></label>`+
    DN.map((n,i)=>fld("cdl-t"+i,`${n} target (h)`,(DAILY.targets||[])[i]??0,"number",'min="0" max="24" step="0.5"')).join("");
  const acts=(DAILY.acts||[]).map(a=>a.slice());
  const drawActs=()=>{document.getElementById("cs-acts").innerHTML=acts.map((a,i)=>`<div class="cs-line cs-ar">${fld("ca-n"+i,"Name",a[0])}<label>Colour<input type="color" id="ca-c${i}" value="${esc(/^#[0-9a-f]{6}$/i.test(a[1])?a[1]:"#888888")}"></label><button type="button" class="cs-x" data-adel="${i}" aria-label="Delete ${esc(a[0])}">×</button></div>`).join("")+`<button type="button" class="btn-ghost" id="ca-add">+ Activity</button>`;};
  const readActs=()=>acts.forEach((a,i)=>{if(document.getElementById("ca-n"+i)){a[0]=val("ca-n"+i); a[1]=val("ca-c"+i);}});
  drawActs();
  document.getElementById("cs-acts").onclick=e=>{const b=e.target.closest("[data-adel]"); if(b){readActs(); if(acts.length>1) acts.splice(+b.dataset.adel,1); drawActs();} if(e.target.id==="ca-add"){readActs(); acts.push(["New","#8888ff"]); drawActs();}};
  document.getElementById("cs-plan").innerHTML=DN.map((n,i)=>`<label>${n}<textarea id="cpl-${i}" rows="3" spellcheck="false">${esc(((DAILY.plan||[])[i]||[]).join("\n"))}</textarea></label>`).join("");
  document.getElementById("cs-daily").onsubmit=e=>{e.preventDefault(); readActs(); const c=clone(CUSTOM); let to=val("cdl-to"); if(to==="23:59"||to==="00:00") to="24:00";
    c.daily={from:val("cdl-from")||"06:00",to,slot:+val("cdl-slot"),targets:DN.map((_,i)=>Math.max(0,+val("cdl-t"+i)||0)),acts:acts.filter(a=>a[0]),plan:DN.map((_,i)=>val("cpl-"+i).split("\n").map(s=>s.trim()).filter(Boolean))};
    if(c.daily.slot!==+DAILY.slot||c.daily.from!==DAILY.from){if(!confirmSoft("cs-daily","Changing the start time or square length shifts squares you already ticked. Press save again to confirm.")) return;}
    saveCustom(c,"Daily tracker saved");};
  document.getElementById("cs-profile").onsubmit=e=>{e.preventDefault(); const c=clone(CUSTOM);
    c.profile=Object.assign({},c.profile,{name:val("cp-name"),first:val("cp-first"),title:val("cp-title"),titleWords:[val("cp-w1"),val("cp-w2"),val("cp-w3")].filter(Boolean),code:val("cp-code"),currency:val("cp-cur"),start:val("cp-start")||PROFILE.start,end:val("cp-end")||PROFILE.end,weekStart:+val("cp-ws")});
    const t={}; document.querySelectorAll("[data-tk]").forEach(x=>{if(x.value!==TEXT[x.dataset.tk]) t[x.dataset.tk]=x.value;}); c.text=Object.assign({},c.text,t);
    saveCustom(c,"Profile saved");};
  document.getElementById("cs-cd").onsubmit=e=>{e.preventDefault(); const c=clone(CUSTOM); c.countdowns=[0,1,2].map(i=>({label:val("cd-l"+i),date:val("cd-d"+i),hard:document.getElementById("cd-h"+i).checked?1:0})).filter(x=>x.date); saveCustom(c,"Countdowns saved");};
  // items
  const ph=document.getElementById("cs-ph");
  if(!ph.options.length){ph.innerHTML=PHASES.map(p=>`<option value="${esc(p.k)}">${esc(p.code+" · "+p.name)}</option>`).join(""); ph.onchange=drawItems; document.getElementById("cs-iq").oninput=drawItems;
    document.getElementById("cs-new").onclick=()=>{csEdit="__new"; drawItems();};
    document.getElementById("cs-ilist").onclick=itemClick; document.getElementById("cs-ilist").onsubmit=itemSave;}
  drawItems();
  document.getElementById("cs-rawtxt").value=JSON.stringify(CUSTOM,null,2);
  document.getElementById("cs-raw").onsubmit=e=>{e.preventDefault(); let o; try{o=JSON.parse(document.getElementById("cs-rawtxt").value||"{}");}catch(err){dstat("That isn't valid JSON: "+err.message,1); return;} if(!o||typeof o!=="object"||Array.isArray(o)){dstat("The top level must be an object.",1); return;} saveCustom(o,"Raw edits applied");};
  const g=gcfg(); document.getElementById("cs-tok").value=g.token||""; document.getElementById("cs-gid").value=g.id||"";
  try{document.getElementById("cs-gstay").checked=!sessionStorage.getItem(GKEY);}catch(e){} gstat();   // a token kept for this tab only stays that way when it is saved again
}
const val=id=>{const el=document.getElementById(id); return el?el.value.trim():"";};
const softArm={};
function confirmSoft(k,msg){if(softArm[k]) {softArm[k]=0; return true;} softArm[k]=1; dstat(msg,1); setTimeout(()=>softArm[k]=0,6000); return false;}
function dstat(t,bad){const el=document.getElementById("cs-dstat"); if(el){el.textContent=t; el.classList.toggle("bad",!!bad);} const s=document.getElementById("cs-gstat"); if(bad&&s&&t.includes("Changing")) s.textContent="";}
let csEdit=null;
function drawItems(){
  const k=val("cs-ph"), q=val("cs-iq").toLowerCase(), host=document.getElementById("cs-ilist");
  const its=ITEMS.filter(i=>i.phase===k&&(!q||(i.id+" "+i.title).toLowerCase().includes(q)));
  const form=(i)=>`<form class="cs-iform" data-id="${esc(i?i.id:"")}">${i?"":fld("ci-id","ID (short, unique)","","text",'required pattern="[A-Za-z0-9_-]{1,12}"')}${fld("ci-title","Title",i?i.title:"","text","required")}${fld("ci-target","Target (when, in words)",i?i.target:"")}${fld("ci-due","Due",i?i.due:iso(addDays(today,14)),"date","required")}<label class="cs-chk"><input type="checkbox" id="ci-star" ${i&&i.star?"checked":""}>★ Priority</label><label class="cs-full">Description (HTML allowed)<textarea id="ci-desc" rows="3">${esc(i?i.desc:"")}</textarea></label><label class="cs-full">Links, one per line: <code>Title | https://…</code><textarea id="ci-links" rows="3">${esc((i?linksOf(i.id):[]).map(([t,u])=>t+" | "+u).join("\n"))}</textarea></label><div class="cs-act">${i?`<button type="button" class="btn-ghost danger" data-idel="${esc(i.id)}">Delete</button>`:""}<button type="button" class="btn-ghost" data-icancel>Cancel</button><button class="btn-pill" type="submit">${i?"Save item":"Add item"}</button></div></form>`;
  host.innerHTML=(csEdit==="__new"?form(null):"")+(its.length?its.map(i=>csEdit===i.id?form(i):`<div class="cs-item"><span class="idb ph-${esc(i.phase)}">${esc(i.id)}</span><span class="t">${esc(i.title)}${i.star?' <span class="star">★</span>':""}</span><span class="when">${esc(i.due)}</span><button type="button" class="btn-ghost" data-iedit="${esc(i.id)}">Edit</button></div>`).join(""):`<div class="empty">No items in this phase${q?" match":""}.</div>`);
}
function itemClick(e){const b=e.target.closest("button"); if(!b) return;
  if(b.dataset.iedit){csEdit=b.dataset.iedit; drawItems(); return;}
  if(b.hasAttribute("data-icancel")){csEdit=null; drawItems(); return;}
  if(b.dataset.idel){const id=b.dataset.idel; if(!confirmSoft("del"+id,"Press Delete again to remove "+id+".")) return; const c=clone(CUSTOM); c.items=Object.assign({},c.items,{[id]:null}); saveCustom(c,id+" deleted");}}
function itemSave(e){e.preventDefault(); const f=e.target; const isNew=!f.dataset.id; const id=isNew?val("ci-id"):f.dataset.id;
  if(isNew&&(BY[id]||!/^[A-Za-z0-9_-]{1,12}$/.test(id))){dstat('ID "'+id+'" is taken or invalid.',1); return;}
  const links=val("ci-links").split("\n").map(l=>l.split("|").map(s=>s.trim())).filter(x=>x[0]&&/^https?:\/\//.test(x[1]||"")).map(x=>[x[0],x[1]]);
  const patch={title:val("ci-title"),target:val("ci-target"),due:val("ci-due"),star:document.getElementById("ci-star").checked,desc:document.getElementById("ci-desc").value,links};
  if(isNew) patch.phase=val("cs-ph");
  const c=clone(CUSTOM); c.items=Object.assign({},c.items,{[id]:Object.assign({},(c.items||{})[id]||{},patch)}); if(!isNew&&LINKS[id]) {/* keep shipped links unless changed */ if(JSON.stringify(links)===JSON.stringify(LINKS[id])) delete c.items[id].links; else LINKS[id]=links;}
  saveCustom(c,(isNew?"Added ":"Saved ")+id);}
document.getElementById("cs-export")?.addEventListener("click",async()=>{const blob=new Blob([JSON.stringify(bundle(),null,2)],{type:"application/json"}); if(window.artifactHost&&artifactHost.use){const dl=await artifactHost.use("downloads"); if(!dl){dstat("Downloads are not available in this view. Use Sync to keep a copy.",true); return;} try{await dl.save({filename:`${PROFILE.key}-backup-${iso(new Date())}.json`,data:blob}); dstat("Backup saved.");}catch(e){dstat(e&&e.code==="declined"?"Backup not saved.":"Could not save the backup here ("+((e&&e.code)||"error")+").",e&&e.code!=="declined");} return;} const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`${PROFILE.key}-backup-${iso(new Date())}.json`; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},500); dstat("Backup downloaded.");});
document.getElementById("cs-import")?.addEventListener("change",async e=>{const f=e.target.files[0]; if(!f) return; try{if(f.size>2e7) throw new Error("the file is over 20 MB"); const o=JSON.parse(await f.text()); if(!o||o.v!==1) throw new Error("not a journal backup"); mergeBundle(o,true); dstat("Imported. Reloading…"); setTimeout(()=>location.reload(),600);}catch(err){dstat("Import failed: "+err.message,1);} e.target.value="";});
document.getElementById("cs-reset")?.addEventListener("click",()=>{if(!confirmSoft("reset","Press Reset again to remove all console edits.")) return; saveCustom({},"Console edits removed");});
(function(){let m=null; try{m=sessionStorage.getItem(PROFILE.key+"-msg"); sessionStorage.removeItem(PROFILE.key+"-msg");}catch(e){} if(m) setTimeout(()=>dstat(m),50);})();

/* ---------- sync bundle (backup file and Gist share one format) ---------- */
// always in the same form and order, so two devices holding the same things also write the same file
function bundle(){return Object.assign({app:PROFILE.key,saved:new Date().toISOString()},cleanBundle({progress:prog,parts,daily,pins,more,custom:CUSTOM}));}
function mergeBundle(o,force){
  o=cleanBundle(o); let changed=false, customChanged=false;
  Object.entries(o.more||{}).forEach(([kind,xs])=>Object.entries(xs).forEach(([id,x])=>{const l=(more[kind]||{})[id]; if((force||!l||x.u>(l.u||0))&&JSON.stringify(l)!==JSON.stringify(x)){(more[kind]||(more[kind]={}))[id]=x; changed=true;}})); if(changed) keepMore();
  if(o.progress&&typeof o.progress==="object") Object.entries(o.progress).forEach(([id,x])=>{if(!x) return; const l=prog[id]; if(force||!l||(x.u||0)>(l.u||0)){if(JSON.stringify(l)!==JSON.stringify(x)){prog[id]=x; changed=true;}}});
  if(o.parts&&Array.isArray(o.parts.inv)&&Array.isArray(o.parts.buy)&&(force||(o.parts.u||0)>(parts.u||0))&&JSON.stringify(o.parts)!==JSON.stringify(parts)){parts=o.parts; try{localStorage.setItem(PKEY,JSON.stringify(parts));}catch(e){} changed=true;}
  if(o.daily&&typeof o.daily==="object") Object.entries(o.daily).forEach(([k,x])=>{if(!x||typeof x!=="object") return; const l=daily[k]; if(force||!l||(x.u||0)>(l.u||0)){if(JSON.stringify(l)!==JSON.stringify(x)){daily[k]=x; changed=true;}}});
  if(o.pins&&typeof o.pins==="object") Object.entries(o.pins).forEach(([k,x])=>{if(!x||typeof x!=="object") return; const l=pins[k]; if(force||!l||(x.u||0)>(l.u||0)){if(JSON.stringify(l)!==JSON.stringify(x)){pins[k]=x; changed=true; try{localStorage.setItem(PINKEY,JSON.stringify(pins));}catch(e){} window.__renderInbox&&__renderInbox();}}});
  if(o.custom&&typeof o.custom==="object"&&(force||(o.custom.u||0)>(CUSTOM.u||0))&&JSON.stringify(o.custom)!==JSON.stringify(CUSTOM)){try{localStorage.setItem(CKEY,JSON.stringify(o.custom));}catch(e){} customChanged=true;}
  if(changed){saveLocal(); try{localStorage.setItem(DKEY,JSON.stringify(daily));}catch(e){} renderAll(); renderParts();}
  return {changed,customChanged};
}
/* ---------- private Gist sync ---------- */
// the token stays on this device, or in this tab only when "Stay connected on this device" is unticked
const gcfg=()=>{for(const s of [()=>localStorage,()=>sessionStorage]) try{const g=JSON.parse(s().getItem(GKEY)||"null"); if(g&&g.token) return g;}catch(e){} return {};};
const gkeep=(g,stay)=>{try{localStorage.removeItem(GKEY); sessionStorage.removeItem(GKEY);}catch(e){} if(g) try{(stay?localStorage:sessionStorage).setItem(GKEY,JSON.stringify(g));}catch(e){}};
const GAPI="https://api.github.com/gists";
let gTimer=null, gBusy=false, gDirty=false, gLast=null, gRead=false; // gRead: the gist has been read since the page started, so writing it is safe
function gstat(t,bad){const el=document.getElementById("cs-gstat"); const g=gcfg(); if(!el) return; el.classList.toggle("bad",!!bad); el.textContent=t||(g.token&&g.id?`Connected to gist ${g.id.slice(0,8)}…${gLast?" · last sync "+gLast.toLocaleTimeString():""}`:"Not connected. Progress stays in this browser.");}
async function gfetch(url,opt={}){const g=gcfg(); const r=await fetch(url,Object.assign({cache:"no-store"},opt,{headers:Object.assign({"Accept":"application/vnd.github+json","Authorization":"Bearer "+g.token,"X-GitHub-Api-Version":"2022-11-28"},opt.headers||{})})); if(!r.ok){const e=new Error(r.status===401?"Token rejected (401)":r.status===404?"Gist not found (404)":"GitHub error "+r.status); e.status=r.status; throw e;} return r.json();}
function markDirty(){ if(syncing) return; gDirty=true; const g=gcfg(); if(!g.token||!g.id) return; clearTimeout(gTimer); gTimer=setTimeout(()=>gRead?pushGist():pullGist(),2500); } // not read yet: read first, which then sends this change too
let syncing=false;
async function pushGist(){const g=gcfg(); if(!g.token||!g.id||gBusy||!gRead) return; gBusy=true; gDirty=false; let sent=false;   // an edit made while this is on its way sets gDirty again
  try{await gfetch(GAPI+"/"+g.id,{method:"PATCH",body:JSON.stringify({files:{"journal.json":{content:JSON.stringify(bundle())}}})}); sent=true; gLast=new Date(); gstat(); if(mode!=="db") setSync(true,"Gist synced");}
  catch(e){gDirty=true; gstat("Push failed: "+e.message,1); if(mode!=="db") setSync(false,"Sync failed");} finally{gBusy=false; if(sent&&gDirty) markDirty();}}
async function pullGist(){const g=gcfg(); if(!g.token||!g.id||gBusy) return; gBusy=true; syncing=true;
  try{const j=await gfetch(GAPI+"/"+g.id); const f=j.files&&j.files["journal.json"]; let o=null;
    if(f){let txt=f.content; if(f.truncated&&f.raw_url) txt=await (await fetch(f.raw_url,{cache:"no-store"})).text(); o=JSON.parse(txt||"{}");}
    if(o&&o.v!==1&&Object.keys(o).length){gRead=false; throw new Error("this gist holds a format this version can't read, so it was left alone");}
    syncing=false; gRead=true;
    if(o&&o.v===1){const r=mergeBundle(o,false); if(r.customChanged){gBusy=false; location.reload(); return;}}
    gLast=new Date(); gstat(); if(mode!=="db") setSync(true,"Gist synced");
    gBusy=false; const mine=bundle(); if(!o||gDirty||["progress","daily","parts","pins","more","custom"].some(k=>JSON.stringify(o[k]||{})!==JSON.stringify(mine[k]||{}))) await pushGist();
  }catch(e){gstat("Pull failed: "+e.message,1); if(mode!=="db") setSync(false,"Sync failed");} finally{gBusy=false; syncing=false;}}
document.getElementById("cs-gsave")?.addEventListener("click",async()=>{const token=val("cs-tok"), id=val("cs-gid"); if(!token){gstat("Paste a token first.",1); return;} if(id&&!/^[0-9a-f]{5,64}$/i.test(id)){gstat("That isn't a Gist ID: it is the row of letters and digits at the end of the gist's address.",1); return;}
  const stay=!!document.getElementById("cs-gstay")?.checked; gkeep({token,id},stay); gRead=false;
  try{ if(!id){gstat("Creating a private gist…"); const j=await gfetch(GAPI,{method:"POST",body:JSON.stringify({description:PROFILE.title+" · journal sync",public:false,files:{"journal.json":{content:JSON.stringify(bundle())}}})}); gkeep({token,id:j.id},stay); gRead=true; document.getElementById("cs-gid").value=j.id; gLast=new Date(); gstat(`Created gist ${j.id}. Paste this ID on your other devices.`); setSync(true,"Gist synced");}
    else {gstat("Syncing…"); await pullGist();}}
  catch(e){gstat("Couldn't connect: "+e.message,1);}});
document.getElementById("cs-gforget")?.addEventListener("click",()=>{gkeep(null); document.getElementById("cs-tok").value=""; document.getElementById("cs-gid").value=""; gstat("Forgotten on this device. Your gist is untouched.");});
if(gcfg().token&&gcfg().id){setSync(false,"Connecting…"); pullGist(); setInterval(()=>{if(!document.hidden) pullGist();},5*60000); document.addEventListener("visibilitychange",()=>{if(!document.hidden) pullGist(); else if(gDirty) pushGist();});}

/* ---------- artifact database hook (artifact pages only) ---------- */
function dbHook(db){
  db.doc("daily/state").onSnapshot(sn=>{ if(!sn.exists){ if(Object.keys(daily).length&&canWrite) saveDaily(); return; } const x=(sn.data()||{}).days; if(x&&typeof x==="object"&&dlPaint==null){daily=x; try{localStorage.setItem(DKEY,JSON.stringify(daily));}catch(e){} renderDaily();}},()=>{});
  db.doc("custom/state").onSnapshot(sn=>{ if(!sn.exists){ if(CUSTOM.u&&canWrite) db.doc("custom/state").set({json:JSON.stringify(CUSTOM),updated:new Date().toISOString()}).catch(()=>{}); return; }
    let o=null; try{o=JSON.parse((sn.data()||{}).json||"null");}catch(e){} if(o&&(o.u||0)>(CUSTOM.u||0)){try{localStorage.setItem(CKEY,JSON.stringify(o));}catch(e){} location.reload();}},()=>{});
}
function dailyStreak(){let n=0; for(let dt=new Date(today);;dt=addDays(dt,-1)){if(hoursOf(iso(dt))>0) n++; else if(+dt!==+today) break; if(n>3660) break;} return n;}
function weekPct(){const w=weekStartOf(today); let th=0,tt=0; for(let j=0;j<7;j++){const dt=addDays(w,j); th+=hoursOf(iso(dt)); tt+=targetOf(dt);} return tt?Math.round(th/tt*100):0;}
renderConsole();
function trackerHint(){const host=document.getElementById("view-tracker"); if(!host) return; let h=document.getElementById("tr-hint"); const started=ITEMS.some(i=>st(i.id)>0);
  if(started){if(h) h.remove(); return;} if(!h){h=document.createElement("p"); h.id="tr-hint"; h.className="empty-hint glass"; const vh=host.querySelector(".view-head"); vh.insertAdjacentElement("afterend",h);}
  h.innerHTML="<b>Nothing started yet.</b> Open any item below, set its status to <i>In progress</i>, and your progress chart starts filling in.";}
function stage2Init(){
  const done=!!(CUSTOM&&CUSTOM.wizard&&CUSTOM.wizard.built), bar=document.getElementById("demo-bar");
  if(bar) bar.hidden=!(TEXT.demoNote&&!done);
  document.querySelectorAll("[data-t]").forEach(el=>{if(!el.innerHTML.trim()) el.classList.add("is-empty");});
}
(function(){const sel=document.getElementById("cs-bg"); if(!sel) return; let m="loop"; try{m=localStorage.getItem(PROFILE.key+"-bg")||PROFILE.bg||"loop";}catch(e){} sel.value=m==="off"?"off":"loop"; sel.onchange=()=>{try{localStorage.setItem(PROFILE.key+"-bg",sel.value);}catch(e){} scene.setView&&scene.setView(currentView); dstat("Live screen updated.");};})();
if(window.artifactHost&&artifactHost.use){["cs-sync","cs-data"].forEach(id=>{const el=document.getElementById(id); if(el) el.innerHTML=id==="cs-sync"?'<h2>Sync</h2><p class="cs-note">This copy runs as an artifact and already syncs through your account. Gist sync and backups are available in the GitHub version.</p>':'';}); const d=document.getElementById("cs-data"); if(d) d.hidden=true;}
window.__J={get scene(){return scene;},st,write,show,need,saveMore,sayDone,currentTheme,isLate,linkList,asc,curPhase,nextOpen,countable,phaseItems,openPeek,dstat,REDUCE,BOX,VNAME,get more(){return more;},get today(){return today;},get parts(){return parts;},get view(){return currentView;},ITEMS,PHASES,RES,BOOKS,HARD,COUNTDOWNS,DAILY,PROFILE,TEXT,get daily(){return daily;},get prog(){return prog;},bundle,mergeBundle};

/* =====================================================================
   START YOUR JOURNEY: questions → a journal rebuilt around the answers
   (only when the data file defines WIZARD)
   ===================================================================== */
const HAS_WIZ=typeof WIZARD!=="undefined";
const MON12=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const wzDefaults=()=>{const s=iso(today), e=iso(addDays(today,730)); return {name:"",title1:"",city:"",currency:PROFILE.currency||"$",study:"",start:s,end:e,exams:[],breaks:[],low:[],
  level:"0",knows:[],focus:"aerial",goal:"abroad",routes:["japan"],intakeM:"10",intakeY:String(+e.slice(0,4)),englishDone:"no",hours:"15",weekend:[0,6],from:"06:00",to:"24:00",when:"evening",owned:[],platforms:["ocw","fcc","yt","docs"],style:"build",paid:"some"};};
let WZ=Object.assign(wzDefaults(),(CUSTOM&&CUSTOM.wizard)||{}), wzStep=0;
const WZSTEPS=["You","Timeline","Your level","Focus & goal","Time","Learning","Tools & tests","Review"];
const chip=(name,val,label,on,type="checkbox")=>`<label class="wz-chip"><input type="${type}" name="${name}" value="${esc(val)}" ${on?"checked":""}><span>${esc(label)}</span></label>`;
const months=(name,label,help)=>`<fieldset class="wz-f"><legend>${label}</legend>${help?`<p class="wz-help">${help}</p>`:""}<div class="wz-chips">${MON12.map((m,i)=>chip(name,i+1,m,(WZ[name]||[]).map(Number).includes(i+1))).join("")}</div></fieldset>`;
const tf=(id,label,val,type="text",extra="",help="")=>`<label class="wz-f">${label}${help?`<small>${help}</small>`:""}<input id="wz-${esc(id)}" name="${esc(id)}" type="${type}" value="${esc(val??"")}" ${extra}></label>`;
function wzRender(){
  if(!HAS_WIZ) return;
  document.getElementById("wz-steps").innerHTML=WZSTEPS.map((s,i)=>`<li class="${i<wzStep?"done":i===wzStep?"on":""}"><span>${i+1}</span>${s}</li>`).join("");
  const R=WIZARD.routes, F=WIZARD.focus; let h="";
  if(wzStep===0) h=tf("name","Your first name",WZ.name,"text",'required maxlength="24" autocomplete="given-name"')+tf("title1","Title on the home page",WZ.title1||(WZ.name?WZ.name.toUpperCase()+"’S":""),"text",'maxlength="14"',"Line 1 of the big title. Line 2 says JOURNAL.")+
    tf("city","City and country",WZ.city,"text",'placeholder="e.g. Dhaka, Bangladesh"')+tf("currency","Currency symbol for parts prices",WZ.currency,"text",'maxlength="4"')+tf("study","What are you studying?",WZ.study,"text",'placeholder="e.g. BSc Computer Science, or self-taught"');
  if(wzStep===1) h=tf("start","Start date",WZ.start,"date","required")+tf("end","Graduation or finish date",WZ.end,"date","required","The day this roadmap should be complete.")+
    months("exams","Exam months","Study drops to a few hours in these months, so fewer projects land there.")+months("breaks","Long breaks","Holidays you can use for big build sprints.")+months("low","Low-energy months","Fasting, festivals, family events or busy work seasons.");
  if(wzStep===2) h=`<fieldset class="wz-f"><legend>Where are you starting from?</legend>${[["0","Total beginner: never built a circuit"],["1","Arduino basics done (LEDs, sensors, motors)"],["2","Microcontrollers are easy: ESP32, interrupts, RTOS"],["3","Also Linux, Python and OpenCV on a Raspberry Pi"],["4","I already use ROS 2"]].map(([v,l])=>chip("level",v,l,WZ.level===v,"radio")).join("")}</fieldset>`+
    `<fieldset class="wz-f"><legend>Already comfortable with</legend><div class="wz-chips">${[["py","Python"],["cpp","C or C++"],["la","Linear algebra"]].map(([v,l])=>chip("knows",v,l,(WZ.knows||[]).includes(v))).join("")}</div></fieldset>`;
  if(wzStep===3){ h=`<fieldset class="wz-f"><legend>What kind of robots?</legend><div class="wz-chips">${Object.entries(F).map(([k,f])=>chip("focus",k,f.label,WZ.focus===k,"radio")).join("")}</div></fieldset>`+
    `<fieldset class="wz-f"><legend>After this roadmap I want to…</legend><div class="wz-chips">${[["abroad","Study abroad (Master's / PhD)"],["home","Grad school at home"],["job","Get a robotics job"],["startup","Build my own product"]].map(([v,l])=>chip("goal",v,l,WZ.goal===v,"radio")).join("")}</div></fieldset>`;
    if(WZ.goal==="abroad") h+=`<fieldset class="wz-f"><legend>Where? Pick one or more</legend><div class="wz-routes">${Object.entries(R).map(([k,r])=>`<label class="wz-route"><input type="checkbox" name="routes" value="${k}" ${(WZ.routes||[]).includes(k)?"checked":""}><b>${esc(r.n)}</b><small>${esc(r.fact)}</small>${r.src?`<a href="${safeUrl(r.src)}" target="_blank" rel="noopener">Official page</a>`:""}</label>`).join("")}</div></fieldset>`+
      `<div class="wz-row">${`<label class="wz-f">Programme starts (month)<select name="intakeM">${MON12.map((m,i)=>`<option value="${i+1}" ${+WZ.intakeM===i+1?"selected":""}>${m}</option>`).join("")}</select></label>`}${tf("intakeY","Programme starts (year)",WZ.intakeY,"number",'min="2026" max="2040"')}</div>`;
    else h+=`<p class="wz-help">You can switch to studying abroad later by running this setup again.</p>`;}
  if(wzStep===4) h=`<label class="wz-f">Hours you can give each week: <b id="wz-hv">${esc(WZ.hours)} h</b><input type="range" name="hours" min="4" max="35" step="1" value="${esc(WZ.hours)}"></label>`+
    `<fieldset class="wz-f"><legend>Your weekend days</legend><div class="wz-chips">${DN.map((n,i)=>chip("weekend",i,n,(WZ.weekend||[]).map(Number).includes(i))).join("")}</div></fieldset>`+
    `<fieldset class="wz-f"><legend>On weekdays you study best in the</legend><div class="wz-chips">${[["morning","Morning"],["evening","Evening"],["night","Late night"]].map(([v,l])=>chip("when",v,l,WZ.when===v,"radio")).join("")}</div></fieldset>`+
    `<div class="wz-row">${tf("from","Your day starts",WZ.from,"time")}${tf("to","Your day ends",WZ.to==="24:00"?"23:59":WZ.to,"time")}</div>`;
  if(wzStep===5) h=`<fieldset class="wz-f"><legend>Which free platforms do you like learning from?</legend><p class="wz-help">Courses from these get a “For you” tag and move to the top of Learn.</p><div class="wz-chips">${WIZARD.learn.map(([k,l])=>chip("platforms",k,l,(WZ.platforms||[]).includes(k))).join("")}</div></fieldset>`+
    `<fieldset class="wz-f"><legend>How do you learn best?</legend><div class="wz-chips">${[["video","Watching lectures and videos"],["read","Reading docs and books"],["build","Building first, theory when stuck"]].map(([v,l])=>chip("style",v,l,WZ.style===v,"radio")).join("")}</div></fieldset>`+
    `<fieldset class="wz-f"><legend>Paid courses and books</legend><div class="wz-chips">${[["free","Free only"],["some","Some paid is fine"]].map(([v,l])=>chip("paid",v,l,WZ.paid===v,"radio")).join("")}</div></fieldset>`;
  if(wzStep===6) h=`<fieldset class="wz-f"><legend>What do you already own?</legend><div class="wz-chips">${WIZARD.owned.map(([k,l])=>chip("owned",k,l,(WZ.owned||[]).includes(k))).join("")}</div></fieldset>`+
    (WZ.goal==="abroad"?`<fieldset class="wz-f"><legend>English test (IELTS / TOEFL)</legend><div class="wz-chips">${[["no","I still need to take it"],["yes","I already have a valid score"],["na","Not needed for me"]].map(([v,l])=>chip("englishDone",v,l,WZ.englishDone===v,"radio")).join("")}</div></fieldset>`:"");
  if(wzStep===7){ const p=wzPlan(); h=`<div class="wz-review"><p>Here is what will be built. Nothing changes until you press <b>Build my journal</b>.</p>
    <dl><dt>Journal</dt><dd>${esc(p.titleWords.join(" "))} · ${esc(WZ.city||"—")}</dd><dt>Journey</dt><dd>${esc(p.span)} · about ${p.hoursTotal} usable hours</dd>
    <dt>Phases</dt><dd><ul>${p.phases.map(x=>`<li><b>${esc(x.code)}</b> ${esc(x.name)} · ${esc(x.dates)}${x.skip?" · <i>already known, kept as a short review</i>":""}</li>`).join("")}</ul></dd>
    <dt>Deadlines</dt><dd>${p.hard.length?`<ul>${p.hard.map(x=>`<li>${esc(x[1])} · <b>${esc(x[2])}</b>${x[4]?` · <a href="${safeUrl(x[4])}" target="_blank" rel="noopener">source</a>`:""}</li>`).join("")}</ul>`:"No external deadlines for this goal."}</dd>
    <dt>Daily plan</dt><dd>${DN.map((n,i)=>`${n} ${p.daily.targets[i]} h`).join(" · ")}</dd>
    <dt>Learning</dt><dd>${p.mine} resources from your platforms marked “For you”${WZ.paid==="free"?" · free only":""} · ${({video:"video links first",read:"docs and books first",build:"project links first"})[WZ.style]||""}</dd><dt>Parts</dt><dd>${p.inv.length} owned · ${p.buy.length} to buy over time</dd></dl>
    ${p.warn.length?`<div class="wz-warn">${p.warn.map(w=>`<p>${esc(w)}</p>`).join("")}</div>`:""}
    <p class="wz-help">Dates for scholarships come from each country's official page (linked) and move a little every year. Want them double-checked? Copy a ready-made prompt and paste it into any AI with web search.</p>
    <button type="button" class="btn-ghost" id="wz-prompt">Copy a research prompt</button> <span class="wz-help" id="wz-copied"></span></div>`;}
  document.getElementById("wz-form").innerHTML=h;
  document.getElementById("wz-back").style.visibility=wzStep?"visible":"hidden";
  document.getElementById("wz-next").textContent=wzStep===WZSTEPS.length-1?"Build my journal":"Next";
  document.getElementById("wz-err").textContent="";
  const hr=document.querySelector('#wz-form [name="hours"]'); if(hr) hr.oninput=()=>document.getElementById("wz-hv").textContent=hr.value+" h";
  const gp=document.getElementById("wz-prompt"); if(gp) gp.onclick=wzCopyPrompt;
  document.querySelectorAll('#wz-form [name="goal"]').forEach(r=>r.onchange=()=>{wzRead(); wzRender();});
}
function wzRead(){
  const f=document.getElementById("wz-form"); if(!f) return;
  const multi=new Set(["exams","breaks","low","knows","routes","weekend","owned","platforms"]), seen=new Set();
  [...f.elements].forEach(el=>{if(!el.name) return; const n=el.name;
    if(multi.has(n)){ if(!seen.has(n)){WZ[n]=[]; seen.add(n);} if(el.checked) WZ[n].push(["exams","breaks","low","weekend"].includes(n)?+el.value:el.value); }
    else if(el.type==="radio"){ if(el.checked) WZ[n]=el.value; }
    else WZ[n]=el.value.trim();});
  if(WZ.to==="23:59"||WZ.to==="00:00") WZ.to="24:00";
}
function wzValid(){
  if(wzStep===0&&!WZ.name) return "Please tell me your first name.";
  if(wzStep===1){ if(!/^\d{4}-\d{2}-\d{2}$/.test(WZ.start)||!/^\d{4}-\d{2}-\d{2}$/.test(WZ.end)) return "Please pick both dates.";
    if((d(WZ.end)-d(WZ.start))/864e5<120) return "The finish date needs to be at least four months after the start."; }
  if(wzStep===3&&WZ.goal==="abroad"){ if(!(WZ.routes||[]).length) return "Pick at least one country, or choose another goal.";
    const y=+WZ.intakeY; if(!(y>=+WZ.start.slice(0,4))) return "The programme start year should be after your start date."; }
  if(wzStep===4&&!(WZ.weekend||[]).length) return "Pick at least one weekend day.";
  return "";
}
/* ---------- the planner ---------- */
const firstSunday=(y,m)=>{const x=new Date(y,m-1,1); x.setDate(1+((7-x.getDay())%7)); return x;};
function wzPlan(){
  const S=d(WZ.start), E0=d(WZ.end), warn=[], R=WIZARD.routes, foc=WIZARD.focus[WZ.focus]||WIZARD.focus.aerial;
  const y=+WZ.intakeY||E0.getFullYear()+1;
  // deadlines
  let hard=[];
  if(WZ.goal==="abroad") (WZ.routes||[]).forEach(k=>{const r=R[k]; if(!r) return; r.dates(y).forEach(([l,dt,hh])=>hard.push([MON12[+dt.slice(5,7)-1]+" "+dt.slice(0,4),l,dt,hh,r.src,k]));});
  hard.sort((a,b)=>a[2].localeCompare(b[2]));
  const past=hard.filter(h=>d(h[2])<S); if(past.length) warn.push(`${past.length} date(s) for a ${y} start have already passed. Consider a later start year.`);
  hard=hard.filter(h=>d(h[2])>=S);
  const firstHard=hard.find(h=>h[3])||hard[0];
  let JE=E0; if(firstHard&&d(firstHard[2])>JE) JE=addDays(d(firstHard[2]),90);
  // tests
  const tests=[]; const need=new Set(); (WZ.routes||[]).forEach(k=>(R[k]?.tests||[]).forEach(t=>need.add(t)));
  if(WZ.goal==="abroad"&&firstHard){ const A=d(firstHard[2]);
    if(need.has("english")&&WZ.englishDone==="no") tests.push(["T1",WIZARD.tests.english.n,iso(addDays(A,-60)),WIZARD.tests.english.links]);
    if(need.has("jlpt")){ let cand=[]; for(let yy=S.getFullYear();yy<=A.getFullYear();yy++) [7,12].forEach(m=>{const x=firstSunday(yy,m); if(x>=addDays(S,120)&&x<=A) cand.push(x);}); const x=cand.pop(); if(x) tests.push(["T2",WIZARD.tests.jlpt.n.replace(", held in July and December","")+" (first Sunday of "+MON12[x.getMonth()]+", check jlpt.jp)",iso(x),WIZARD.tests.jlpt.links]); else warn.push("No JLPT sitting fits before the application. Consider a later start year."); }
    if(need.has("topik")) tests.push(["T3",WIZARD.tests.topik.n,iso(addDays(A,-30)),WIZARD.tests.topik.links]);
  }
  tests.forEach(t=>{if(d(t[2])<S) {warn.push(t[1]+" would fall before your start date; it was moved to 60 days in."); t[2]=iso(addDays(S,60));}});
  // capacity-weighted phase split
  const capOf=dt=>{const m=dt.getMonth()+1; return (WZ.exams||[]).includes(m)?.25:(WZ.breaks||[]).includes(m)?1.5:(WZ.low||[]).includes(m)?.6:1;};
  const lvl=+WZ.level||0, skipK=["p1","p1b","p2","p3"].slice(0,lvl);
  const W={p1:2,p1b:2.5,p2:4,p3:5,p4:4.5,p5:3,p6:3}; skipK.forEach(k=>W[k]=.3);
  const split=(a,b,keys)=>{const days=Math.max(1,Math.round((b-a)/864e5)), cum=[0]; for(let i=0;i<days;i++) cum.push(cum[i]+capOf(addDays(a,i)));
    const tot=keys.reduce((s,k)=>s+W[k],0), out={}; let acc=0, prev=0;
    keys.forEach((k,j)=>{acc+=W[k]; const target=cum[days]*acc/tot; let i=prev; while(i<days&&cum[i]<target) i++; if(j===keys.length-1) i=days; out[k]=[iso(addDays(a,prev)),iso(addDays(a,Math.max(prev+6,i)-1))]; prev=Math.max(prev+6,i);}); return out;};
  let win={};
  if(WZ.goal==="abroad"&&firstHard&&(d(firstHard[2])-S)/864e5>=240){ const T=addDays(d(firstHard[2]),-30);
    Object.assign(win,split(S,T,["p1","p1b","p2","p3","p4"])); const mid=addDays(T,Math.round((JE-T)/864e5*.5)); Object.assign(win,split(addDays(T,0),mid,["p5"]),split(mid,addDays(JE,1),["p6"])); }
  else { if(WZ.goal==="abroad"&&firstHard) warn.push("Less than eight months before your first deadline: the full roadmap is spread to your finish date instead, so lean on the projects you already have.");
    win=split(S,addDays(JE,1),["p1","p1b","p2","p3","p4","p5","p6"]); }
  const names={p4:foc.p4,p5:foc.p5}, codes={p1:"PH 1",p1b:"PH 1b",p2:"PH 2",p3:"PH 3",p4:"PH 4",p5:"PH 5",p6:"PH 6"};
  const SPANf=(a,b)=>{const x=d(a),z=d(b); return MON12[x.getMonth()]+" "+x.getFullYear()+" – "+MON12[z.getMonth()]+" "+z.getFullYear();};
  const phases=MAIN.map(p=>({k:p.k,code:codes[p.k]||p.code,name:names[p.k]||p.name,start:win[p.k][0],end:win[p.k][1],dates:SPANf(win[p.k][0],win[p.k][1]),skip:skipK.includes(p.k)}));
  // hours
  const H=Math.max(1,+WZ.hours||15), wk=(WZ.weekend||[]).map(Number), nW=7-wk.length;
  const r5=x=>Math.max(0,Math.round(x*2)/2);
  const targets=DN.map((_,i)=>wk.includes(i)?r5(H*.45/Math.max(1,wk.length)):r5(H*.55/Math.max(1,nW)));
  const base={morning:"06:30",evening:"19:00",night:"21:30"}[WZ.when]||"19:00";
  const addT=(t,h)=>{const m=hm2m(t)+Math.round(h*60); return m>=1440?"24:00":m2hm(m);};
  const acts=DAILY.acts||[["Build","#ff2a6d"]];
  const plan=DN.map((_,i)=>{const t=targets[i]; if(!t) return []; if(wk.includes(i)){const a="09:00", half=r5(t/2)||t; return t>=2?[`${a}-${addT(a,half)} ${acts[0][0]}`,`14:00-${addT("14:00",t-half)} ${(acts[2]||acts[0])[0]}`]:[`${a}-${addT(a,t)} ${acts[0][0]}`];}
    const h1=r5(t/2)||t; return t>=1.5?[`${base}-${addT(base,h1)} ${(acts[1]||acts[0])[0]}`,`${addT(base,h1)}-${addT(base,t)} ${acts[0][0]}`]:[`${base}-${addT(base,t)} ${(acts[1]||acts[0])[0]}`];});
  const weeks=(JE-S)/864e5/7, avgCap=(()=>{let s=0,n=0; for(let x=new Date(S);x<JE;x=addDays(x,7)){s+=Math.min(1,capOf(x)); n++;} return n?s/n:1;})();
  const hoursTotal=Math.round(weeks*H*avgCap*.8/50)*50;
  // parts
  const own=new Set(WZ.owned||[]), drop=new Set(); own.forEach(k=>(WIZARD.buyMap[k]||[]).forEach(n=>drop.add(n)));
  const inv=WIZARD.owned.filter(o=>own.has(o[0])).map(o=>[o[1],1,o[2],"From setup"]);
  const name=WZ.name||"You", t1=(WZ.title1||name.toUpperCase()+"’S").toUpperCase();
  const pre=(WIZARD.learn||[]).filter(x=>(WZ.platforms||[]).includes(x[0])).map(x=>new RegExp(x[2],"i")); const mine=RES.filter(r=>pre.some(re=>re.test(r.url))).length;
  return {mine,S,JE,span:SPANf(WZ.start,iso(JE)),phases,hard,tests,targets,daily:{targets,plan},inv,buy:BUY0.filter(b=>!drop.has(b[0])),warn,hoursTotal,foc,titleWords:[t1,"JOURNAL"],name,y};
}
function wzBuildCustom(p){
  const c=JSON.parse(JSON.stringify(CUSTOM||{})); const name=p.name, city=WZ.city||"", months=Math.round((p.JE-p.S)/864e5/30.4);
  const goalTxt={abroad:"a graduate programme abroad",home:"graduate school",job:"a robotics job",startup:"my own robotics product"}[WZ.goal];
  const dest=WZ.goal==="abroad"?(WZ.routes||[]).map(k=>WIZARD.routes[k].n.split(" · ")[0]).join(" / "):({home:"grad school",job:"a robotics job",startup:"a product launch"}[WZ.goal]);
  c.wizard=Object.assign({},WZ,{built:new Date().toISOString()});
  c.profile=Object.assign({},c.profile,{name,first:name,title:`${name}'s Journal`,titleWords:p.titleWords,currency:WZ.currency||"$",start:WZ.start,end:iso(p.JE),weekStart:(()=>{const w=(WZ.weekend||[]).map(Number); const last=w.find(x=>!w.includes((x+1)%7)); return last==null?1:(last+1)%7;})()});
  c.text=Object.assign({},c.text,{brand:name,brandSub:`${name}'s Journal`,coords:city||"Day one",
    kicker:`A field log of everything I build, from my first project to <span>${esc(p.foc.label.toLowerCase())}</span>`,
    homeLine:`Every build, gate and deadline on the way${city?` from ${esc(city.split(",")[0])}`:""} to ${esc(goalTxt)}, logged in one place.`,
    capLeft:`${esc(WZ.study||"Self-taught")} · <b>${esc(p.foc.label)}</b>`,capRight:`${months} months · <b>~${+WZ.hours} h/week</b>`,
    lede:`From ${["a first circuit","Arduino basics","embedded firmware","Linux and vision","ROS 2"][+WZ.level||0]} to ${esc(p.foc.label.toLowerCase())} and ${esc(goalTxt)}. Every build carries intention, data and a story you don't see in the code.`,
    applyEyebrow:WZ.goal==="abroad"?`${dest} · ${MON12[+WZ.intakeM-1]} ${WZ.intakeY} start`:"After the roadmap",
    applyLede:WZ.goal==="abroad"?"Your target routes, with the planning dates used in this journal. Each date comes from the official page linked on its card; confirm it every year before you rely on it.":"The routes that fit your goal, and how the portfolio turns into the next step.",
    footer:`${esc(name)}'s Journal<br>${esc(city||"Day one")} → ${esc(dest)} · ${WZ.start.slice(0,4)}–${iso(p.JE).slice(0,4)}`});
  const hard=p.hard.map(h=>[h[0],h[1],h[2],h[3],h[4]||""]);
  p.tests.forEach(t=>hard.push([MON12[+t[2].slice(5,7)-1]+" "+t[2].slice(0,4),t[1],t[2],0,t[3][0][1]]));
  hard.push([MON12[p.JE.getMonth()]+" "+p.JE.getFullYear(),"Finish line: roadmap complete",iso(p.JE),0,""]);
  c.hard=hard.sort((a,b)=>a[2].localeCompare(b[2]));
  const fh=p.hard.find(h=>h[3])||p.hard[0], p4=p.phases.find(x=>x.k==="p4");
  c.countdowns=[fh?{label:"Days to "+fh[1].replace(/\s*\(.*\)$/,""),date:fh[2],hard:1}:{label:"Days to the portfolio launch",date:p4.end,hard:1},
    p.tests[0]?{label:"Days to "+p.tests[0][1].split(":")[0].split("(")[0].trim(),date:p.tests[0][2]}:(fh?{label:"Days to the "+p.phases[4].name+" gate",date:p4.end}:{label:"Days to the "+p.phases[5].name+" gate",date:p.phases[5].end}),
    {label:"Days to the finish line",date:iso(p.JE)}];
  c.daily=Object.assign({},c.daily,{from:WZ.from||"06:00",to:WZ.to||"24:00",targets:p.daily.targets,plan:p.daily.plan});
  c.phases={}; p.phases.forEach(x=>c.phases[x.k]={name:x.name,dates:x.dates,start:x.start,end:x.end,
    gate:x.k==="p4"?{aerial:PH.p4.gate,ground:"The robot patrols a route on its own, avoids people and logs a report.",arms:"The arm sorts objects by colour from camera input, end to end.",general:"One gate project finished on the platform you picked."}[WZ.focus]||PH.p4.gate:PH[x.k].gate});
  ["lang","cred","port","skill"].forEach(k=>c.phases[k]={start:WZ.start,end:iso(p.JE),dates:k==="skill"?"Just in time":k==="cred"?"As needed":"Ongoing"});
  // re-date every item into its new phase window
  const oldP=Object.fromEntries(PHASES.map(x=>[x.k,[x.start,x.end]])), newP=Object.fromEntries(p.phases.map(x=>[x.k,[x.start,x.end]]));
  const remap=(due,[a0,b0],[a1,b1])=>{const f=Math.max(0,Math.min(1,(d(due)-d(a0))/Math.max(1,d(b0)-d(a0)))); return iso(addDays(d(a1),Math.round(f*(d(b1)-d(a1))/864e5)));};
  c.items={};
  ITEMS.forEach(it=>{ if(/^T\d$/.test(it.id)&&it.phase==="cred") return;
    const nd=newP[it.phase]?remap(it.due,oldP[it.phase],newP[it.phase]):remap(it.due,[PROFILE.start,PROFILE.end],[WZ.start,iso(p.JE)]);
    c.items[it.id]={due:nd,target:MON12[+nd.slice(5,7)-1]+" "+nd.slice(0,4)};});
  Object.entries((p.foc.items)||{}).forEach(([id,[t,desc,links]])=>{c.items[id]=Object.assign(c.items[id]||{},{title:t,desc,links});});
  ["T1","T2","T3"].forEach(id=>{ if(BY[id]&&!p.tests.find(t=>t[0]===id)) c.items[id]=null; });
  p.tests.forEach(([id,t,dt,links])=>c.items[id]={title:t,phase:"cred",due:dt,target:MON12[+dt.slice(5,7)-1]+" "+dt.slice(0,4),star:true,desc:"Book the test date early; scores take a few weeks to arrive.",links});
  // home stage, plan text, apply page
  c.learn={platforms:WZ.platforms||[],style:WZ.style,paid:WZ.paid};
  c.lx=[["Electronics","p1"],["Embedded","p1b"],["ROS 2","p3"],[p.foc.lx,"p4"]];
  const mlist=a=>(a||[]).map(m=>MON12[m-1]).join(", ")||"none";
  c.plan={how:{sub:`${p.span} · about ${p.hoursTotal.toLocaleString("en-US")} usable hours`,body:`<p>${months} months at about ${+WZ.hours} hours a week, with study cut back in exam months and a 20% buffer for bad weeks. Each phase ends in a <b>gate</b>: a project you either finish or don't.${fh?` Your first hard date is <b>${esc(fh[1])}</b> on ${esc(fh[2])}, so phases 1–4 are packed before it.`:""}</p><div class="mini-wrap"><table class="mini"><tr><th>Mode</th><th>Months</th><th>Hours/wk</th><th>Rule</th></tr><tr><td>Normal</td><td>The rest</td><td>${+WZ.hours}</td><td>Follow the phase plan</td></tr><tr><td>Exam</td><td>${mlist(WZ.exams)}</td><td>${Math.max(2,Math.round(+WZ.hours/5))}</td><td>Review cards and one small rebuild</td></tr><tr><td>Sprint</td><td>${mlist(WZ.breaks)}</td><td>${Math.round(+WZ.hours*1.6)}</td><td>Big builds; keep days off</td></tr><tr><td>Low</td><td>${mlist(WZ.low)}</td><td>${Math.round(+WZ.hours*.6)}</td><td>Lighter projects, reading, theory</td></tr></table></div><p><b>Falling behind?</b> Cut stretch projects and optional credentials first. Never cut the review habit or ★ items.</p>`}};
  p.phases.forEach(x=>c.plan[x.k]={h:`${x.code.replace("PH ","Phase ")}: ${x.name}`,sub:x.dates});
  if(WZ.goal==="abroad") c.apply={countries:(WZ.routes||[]).map(k=>{const r=WIZARD.routes[k]; return {n:r.n,role:r.role,ph:r.ph,li:[esc(r.fact),...p.hard.filter(h=>h[5]===k).map(h=>`<b>${esc(h[1])}</b>: ${esc(h[2])}`)],uni:"Confirm every date on the official page before you plan around it; windows move a little each year.",links:r.src?[["Official page",r.src]]:[]};}),
    timeline:c.hard.map(h=>[h[0],h[1],(p.tests.find(t=>t[2]===h[2])||["G1"])[0],"p5",h[3]])};
  else { const keep={home:"Graduate school",job:"Industry job",startup:"Your own product"}[WZ.goal]; c.apply={countries:APPLY.countries.filter(x=>x.n===keep).concat(APPLY.countries.filter(x=>x.n!==keep).slice(0,1)),timeline:APPLY.timeline}; }
  return c;
}
function wzCopyPrompt(){
  const p=wzPlan(), R=WIZARD.routes;
  const txt=`I'm planning a self-study robotics roadmap. Please use web search on official sources only and check these planning dates for a programme starting ${MON12[+WZ.intakeM-1]} ${WZ.intakeY}.\n\nMe: ${WZ.study||"self-taught"}, ${WZ.city||"[my country]"}. Finish date ${WZ.end}. Focus: ${p.foc.label}. Goal: ${WZ.goal}.\n\nDates to verify:\n${p.hard.map(h=>`- ${h[1]}: ${h[2]} (source I used: ${h[4]||"none"})`).join("\n")||"- none"}\n${p.tests.map(t=>`- ${t[1]}: ${t[2]}`).join("\n")}\n\nFor each: give the current official window for my nationality, the official link, and whether my date is early enough. Also list any other scholarships for ${(WZ.routes||[]).map(k=>R[k].n.split(" · ")[0]).join(", ")||"my goal"} I should know about.`;
  const done=()=>{document.getElementById("wz-copied").textContent="Copied. Paste it into a chat with web search.";};
  try{navigator.clipboard.writeText(txt).then(done,()=>{wzFallbackCopy(txt); done();});}catch(e){wzFallbackCopy(txt); done();}
}
function wzFallbackCopy(t){const a=document.createElement("textarea"); a.value=t; document.body.appendChild(a); a.select(); try{document.execCommand("copy");}catch(e){} a.remove();}
async function wzBuild(){
  const p=wzPlan(), c=wzBuildCustom(p);
  const box=document.getElementById("wz"), b=document.getElementById("wz-build"), log=document.getElementById("wz-log"); box.hidden=true; b.hidden=false; log.innerHTML="";
  const steps=["Reading your answers",`Matching ${WZ.goal==="abroad"?(WZ.routes||[]).length+" route(s) to official application windows":"your goal to the right routes"}`,`Scheduling ${p.phases.length} phases around ${(WZ.exams||[]).length} exam month(s)`,`Re-dating ${ITEMS.length} projects and milestones`,`Writing your daily plan: ${+WZ.hours} h a week`,`Sorting ${p.buy.length} parts to buy by the month you need them`,"Saving"];
  for(const s of steps){const li=document.createElement("li"); li.textContent=s; log.appendChild(li); await new Promise(r=>setTimeout(r,REDUCE?60:420)); li.classList.add("ok");}
  // progress: mark what they already know as skipped; parts rebuilt
  const lvl=+WZ.level||0, skipK=["p1","p1b","p2","p3"].slice(0,lvl);
  ITEMS.forEach(it=>{ if(skipK.includes(it.phase)&&st(it.id)===0) prog[it.id]=Object.assign({status:0,review:0,notes:""},prog[it.id],{status:3,u:Date.now()}); });
  [["py","L1"],["cpp","L2"],["la","L3"]].forEach(([k,id])=>{ if((WZ.knows||[]).includes(k)&&BY[id]&&st(id)===0) prog[id]=Object.assign({status:0,review:0,notes:""},prog[id],{status:3,u:Date.now()}); });
  saveLocal(); if(mode==="db"&&store&&canWrite) Object.keys(prog).forEach(id=>store.doc("progress/"+id).set({status:prog[id].status,review:prog[id].review,notes:prog[id].notes||"",updated:new Date().toISOString()}).catch(()=>{}));
  const due=Object.fromEntries(Object.entries(c.items).filter(([,v])=>v&&v.due).map(([k,v])=>[k,v.due]));
  parts={inv:p.inv.map((r,i)=>({id:"i"+i,name:r[0],qty:r[1],cat:r[2],note:r[3]})),buy:p.buy.map((r,i)=>{const first=String(r[2]).match(/[A-Z]+\d+/); const dd=first&&due[first[0]]; return {id:"b"+i,seq:i,name:r[0],qty:r[1],for:r[2],by:dd?iso(addDays(d(dd),-14)).slice(0,7):r[3],lo:r[4],hi:r[5],note:r[6],cat:r[7]};})};
  savePartsSoon();
  saveCustom(c,"Your journal is built. Everything below can still be edited.","home");
}
(function wireWizard(){
  if(!HAS_WIZ){const b=document.getElementById("cs-wizbox"); if(b) b.hidden=true; return;}
  document.getElementById("wz-next").addEventListener("click",()=>{wzRead(); const e=wzValid(); if(e){document.getElementById("wz-err").textContent=e; return;} if(wzStep===WZSTEPS.length-1){wzBuild(); return;} wzStep++; wzRender(); document.getElementById("wz").scrollIntoView({behavior:REDUCE?"auto":"smooth",block:"start"});});
  document.getElementById("wz-back").addEventListener("click",()=>{wzRead(); wzStep=Math.max(0,wzStep-1); wzRender();});
  document.getElementById("wz-steps").addEventListener("click",e=>{const li=e.target.closest("li"); if(!li) return; const i=[...li.parentNode.children].indexOf(li); if(i<wzStep){wzRead(); wzStep=i; wzRender();}});
  wzRender();
})();

/* =====================================================================
   INBOX: optional, per-device connections (GitHub, Gmail, Reddit),
   pinned links (synced) and quick links. Tokens never leave this browser
   except to talk to the service they belong to.
   ===================================================================== */
const IBKEY=PROFILE.key+"-inbox", IBCACHE=PROFILE.key+"-inboxcache";
const IN_ARTIFACT=!!(window.artifactHost&&artifactHost.use);
let IB={}; try{IB=JSON.parse(localStorage.getItem(IBKEY)||"{}")||{};}catch(e){}
let ibItems=[]; try{ibItems=JSON.parse(localStorage.getItem(IBCACHE)||"[]")||[];}catch(e){}
let ibFilter="all", ibStatus={}, ibQEdit=false;
const ibSave=()=>{try{localStorage.setItem(IBKEY,JSON.stringify(IB));}catch(e){}};
const ibCacheSave=()=>{try{localStorage.setItem(IBCACHE,JSON.stringify(ibItems.slice(0,120)));}catch(e){}};
const savePins=()=>{try{localStorage.setItem(PINKEY,JSON.stringify(pins));}catch(e){} markDirty();};
const ago=ts=>{const s=(Date.now()-ts)/1000; return s<3600?Math.max(1,Math.round(s/60))+"m":s<86400?Math.round(s/3600)+"h":Math.round(s/86400)+"d";};
const QL=[["linkedin","LinkedIn","https://www.linkedin.com/notifications/"],["x","X","https://x.com/notifications"],["discord","Discord","https://discord.com/channels/@me"],["youtube","YouTube","https://www.youtube.com/feed/subscriptions"],["instagram","Instagram","https://www.instagram.com/"],["facebook","Facebook","https://www.facebook.com/notifications"],["gmail","Gmail","https://mail.google.com/mail/u/0/#starred"],["github","GitHub","https://github.com/notifications"],["reddit","Reddit","https://www.reddit.com/message/inbox/"]];
const SRC={
  gh:{n:"GitHub",icon:"GH",help:`Create a <b>classic</b> token with only the <code>notifications</code> scope (GitHub's notifications API doesn't accept fine-grained tokens): <a href="https://github.com/settings/tokens/new?scopes=notifications&description=Journal%20inbox" target="_blank" rel="noopener">make one</a>, then paste it here.`,fields:[["token","Classic token (notifications scope)","password"]]},
  gm:{n:"Gmail",icon:"M",help:`Shows <b>starred</b> and <b>important unread</b> mail (subject and sender only, never the body). Gmail needs your own free Google Cloud OAuth client: create a <i>Web application</i> client ID, add this site's address as an authorised JavaScript origin, enable the Gmail API and add yourself as a test user. Steps in INSTRUCTIONS.md. Access lasts about an hour, then press Refresh.`,fields:[["client","Google OAuth client ID","text"]]},
  rd:{n:"Reddit",icon:"R",help:`Shows unread messages and your saved posts. Register an <i>installed app</i> at <a href="https://www.reddit.com/prefs/apps" target="_blank" rel="noopener">reddit.com/prefs/apps</a> with this exact redirect URI: <code>${esc(location.origin+location.pathname)}</code>, then paste its client ID. Access lasts an hour.`,fields:[["client","Reddit app client ID","text"]]}
};
function ibUnread(){return ibItems.filter(i=>i.unread&&(IB[i.src]||{}).on!==false&&!(i.src!=="pin"&&!(IB[i.src]||{}).token)).length+Object.values(pins).filter(p=>!p.del&&!p.done).length;}
function ibBadge(){const n=ibUnread(); [document.getElementById("tab-inbox"),document.querySelector('#overlay-nav [data-view="inbox"] b')||document.querySelector('#overlay-nav [data-view="inbox"]'),...document.querySelectorAll('#foot-nav [data-go="inbox"]')].forEach(t=>{if(!t) return; t.textContent="Inbox"+(n?` · ${n}`:"");});}
function renderInbox(){
  const host=document.getElementById("ib-src"); if(!host) return;
  host.innerHTML=Object.entries(SRC).map(([k,s])=>{const c=IB[k]||{}, conn=!!c.token&&(!c.exp||c.exp>Date.now()), st=ibStatus[k]||"";
    const disabled=IN_ARTIFACT?"disabled":"";
    return `<div class="glass ib-card${conn?" on":""}"><div class="ib-ch"><i class="ib-ic ib-${k}">${s.icon}</i><b>${s.n}</b><span class="ib-st">${IN_ARTIFACT?"GitHub version only":conn?"Connected":c.token&&c.exp?"Expired: press Connect":c.client||c.token?"Ready":"Off"}</span></div>
      ${conn?`<label class="ib-tog"><input type="checkbox" data-ibshow="${k}" ${c.on!==false?"checked":""}> Show in the list</label><div class="cs-act" style="justify-content:flex-start"><button type="button" class="dl-btn" data-ibre="${k}" ${disabled}>Refresh</button><button type="button" class="dl-btn" data-ibrm="${k}">Disconnect</button></div>`:
      `<details ${c.client&&!conn?"open":""}><summary>Connect ${s.n}</summary><p class="cs-note">${s.help}</p>${s.fields.map(([f,l,t])=>`<label>${l}<input data-ibf="${k}.${f}" type="${t}" autocomplete="off" value="${esc(c[f]&&f!=="token"?c[f]:"")}"></label>`).join("")}<div class="cs-act"><button type="button" class="btn-pill" data-ibgo="${k}" ${disabled}>Connect</button></div></details>`}
      ${st?`<p class="cs-status${/fail|error|denied|401|403/i.test(st)?" bad":""}">${esc(st)}</p>`:""}</div>`;}).join("");
  const pinItems=Object.entries(pins).filter(([,p])=>!p.del).map(([id,p])=>({src:"pin",id,title:p.t,sub:[p.s,p.note].filter(Boolean).join(" · "),when:p.c||p.u,url:p.url,unread:!p.done,due:p.due,done:p.done}));
  const all=[...pinItems,...ibItems.filter(i=>(IB[i.src]||{}).on!==false&&(IB[i.src]||{}).token)].sort((a,b)=>(b.unread-a.unread)||((a.due||"9999")<(b.due||"9999")?-1:(a.due||"9999")>(b.due||"9999")?1:0)||(b.when-a.when));
  const counts={all:all.length,pin:pinItems.length,gh:0,gm:0,rd:0}; all.forEach(i=>{if(counts[i.src]!=null&&i.src!=="pin") counts[i.src]++;});
  document.getElementById("ib-filter").innerHTML=[["all","All"],["pin","Pinned"],["gm","Gmail"],["gh","GitHub"],["rd","Reddit"]].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${ibFilter===k}">${l}${counts[k]?" "+counts[k]:""}</button>`).join("");
  const list=all.filter(i=>ibFilter==="all"||i.src===ibFilter);
  const lab={pin:"PIN",gh:"GITHUB",gm:"GMAIL",rd:"REDDIT"};
  document.getElementById("ib-list").innerHTML=list.length?list.map(i=>`<li class="ib-it${i.unread?" new":""}${i.done?" done":""}"><span class="ib-tag ib-${i.src}">${lab[i.src]}</span><div class="ib-tx">${i.url?`<a href="${safeUrl(i.url)}" target="_blank" rel="noopener">${esc(i.title)}</a>`:`<b>${esc(i.title)}</b>`}<small>${esc(i.sub||"")}${i.due?` · due ${esc(i.due)}${!i.done&&d(i.due)<today?" (late)":""}`:""}</small></div><span class="ib-when">${i.when?ago(i.when):""}</span>${i.src==="pin"?`<span class="ib-pa"><button type="button" class="dl-btn" data-pdone="${esc(i.id)}" aria-label="${i.done?"Mark not done":"Mark done"}">${i.done?"↺":"✓"}</button><button type="button" class="dl-btn" data-pdel="${esc(i.id)}" aria-label="Delete pin">×</button></span>`:""}</li>`).join(""):`<li class="ib-empty">${ibFilter==="all"?"Nothing here yet. Pin a link, or connect a service on the left.":"Nothing from this source."}</li>`;
  const conn=Object.keys(SRC).filter(k=>(IB[k]||{}).token).map(k=>SRC[k].n);
  document.getElementById("ib-sub").textContent=(conn.length?"Connected: "+conn.join(", "):"No services connected")+` · ${Object.values(pins).filter(p=>!p.del).length} pinned`;
  const on=new Set(IB.quick||["linkedin","x","discord","youtube"]), custom=IB.qcustom||[];
  document.getElementById("ib-qgrid").innerHTML=[...QL.filter(q=>on.has(q[0])),...custom.map((c,i)=>["c"+i,c[0],c[1]])].map(([k,n,u])=>`<a class="ib-q" href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join("")||`<span class="cs-note">No quick links chosen.</span>`;
  const qf=document.getElementById("ib-qform"); qf.hidden=!ibQEdit;
  if(ibQEdit) qf.innerHTML=`<div class="wz-chips">${QL.map(([k,n])=>`<label class="wz-chip"><input type="checkbox" data-ql="${k}" ${on.has(k)?"checked":""}><span>${n}</span></label>`).join("")}</div>
    ${custom.map((c,i)=>`<div class="cs-item"><span class="t">${esc(c[0])}</span><span></span><span></span><button type="button" class="dl-btn" data-qdel="${i}">×</button></div>`).join("")}
    <div class="cs-line" style="grid-template-columns:1fr 1.4fr auto;border:0"><label>Name<input id="ib-qn" maxlength="30"></label><label>Link<input id="ib-qu" type="url" placeholder="https://"></label><button type="button" class="dl-btn" id="ib-qadd">Add</button></div>`;
  ibBadge();
}
window.__renderInbox=renderInbox;
/* ---------- fetchers ---------- */
async function ibJSON(url,token,extra={}){const r=await fetch(url,{headers:Object.assign({"Authorization":"Bearer "+token},extra),cache:"no-store"}); if(!r.ok){const e=new Error(r.status===401?"Access expired or rejected (401)":r.status===403?"Not allowed (403)":"Error "+r.status); e.status=r.status; throw e;} return r.json();}
const ghHtml=n=>{const u=(n.subject&&n.subject.url)||""; if(/\/repos\/[^/]+\/[^/]+\/(issues|pulls)\/\d+/.test(u)) return u.replace("https://api.github.com/repos/","https://github.com/").replace("/pulls/","/pull/"); return (n.repository&&n.repository.html_url)||"https://github.com/notifications";};
const FETCH={
  gh:async c=>{const a=await ibJSON("https://api.github.com/notifications?per_page=30",c.token,{"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"});
    return a.map(n=>({src:"gh",id:"gh"+n.id,title:n.subject.title,sub:`${n.repository.full_name} · ${String(n.reason||"").replace(/_/g," ")}`,when:Date.parse(n.updated_at),url:ghHtml(n),unread:!!n.unread}));},
  gm:async c=>{const B="https://gmail.googleapis.com/gmail/v1/users/me/messages";
    const lists=await Promise.all([ibJSON(B+"?labelIds=STARRED&maxResults=12",c.token),ibJSON(B+"?labelIds=IMPORTANT&labelIds=UNREAD&maxResults=12",c.token)]);
    const ids=[...new Set([...(lists[0].messages||[]),...(lists[1].messages||[])].map(m=>m.id))].slice(0,20);
    const msgs=await Promise.all(ids.map(id=>ibJSON(`${B}/${esc(id)}?format=metadata&metadataHeaders=Subject&metadataHeaders=From`,c.token)));
    return msgs.map(m=>{const h=n=>((m.payload&&m.payload.headers)||[]).find(x=>x.name===n)?.value||""; const L=m.labelIds||[];
      return {src:"gm",id:"gm"+m.id,title:h("Subject")||"(no subject)",sub:h("From").replace(/<.*>/,"").trim()+(L.includes("STARRED")?" · starred":"")+(L.includes("IMPORTANT")?" · important":""),when:+m.internalDate,url:"https://mail.google.com/mail/u/0/#all/"+m.threadId,unread:L.includes("UNREAD")||L.includes("STARRED")};});},
  rd:async c=>{const B="https://oauth.reddit.com"; const me=await ibJSON(B+"/api/v1/me?raw_json=1",c.token);
    const [un,sv]=await Promise.all([ibJSON(B+"/message/unread?limit=15&raw_json=1",c.token),ibJSON(`${B}/user/${encodeURIComponent(me.name)}/saved?limit=10&raw_json=1`,c.token)]);
    const out=[]; (un.data?.children||[]).forEach(x=>{const m=x.data; out.push({src:"rd",id:"rd"+m.name,title:m.subject||m.link_title||"Message",sub:`u/${m.author||"reddit"} · ${String(m.body||"").slice(0,90)}`,when:m.created_utc*1000,url:m.context?"https://www.reddit.com"+m.context:"https://www.reddit.com/message/inbox/",unread:true});});
    (sv.data?.children||[]).forEach(x=>{const m=x.data; out.push({src:"rd",id:"rd"+m.name,title:m.title||m.link_title||"Saved comment",sub:`r/${m.subreddit} · saved`,when:m.created_utc*1000,url:"https://www.reddit.com"+m.permalink,unread:false});});
    return out;}
};
async function ibRefresh(only){
  if(IN_ARTIFACT) return;
  const ks=(only?[only]:Object.keys(SRC)).filter(k=>{const c=IB[k]||{}; return c.token&&(!c.exp||c.exp>Date.now());});
  for(const k of ks){ ibStatus[k]="Loading…"; renderInbox();
    try{const items=await FETCH[k](IB[k]); ibItems=ibItems.filter(i=>i.src!==k).concat(items); ibStatus[k]=`${items.length} item${items.length===1?"":"s"} · updated ${new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}`;}
    catch(e){ibStatus[k]="Failed: "+e.message+(e.message.includes("Failed to fetch")?" (network or blocked)":""); if(e.status===401&&k!=="gh"){IB[k].exp=1; ibSave();}}
  }
  ibCacheSave(); renderInbox(); renderHome();
}
/* Gmail sign-in uses Google Identity Services (token model, no server) */
function gmConnect(){
  const c=IB.gm||{}; if(!c.client){ibStatus.gm="Paste your client ID first."; renderInbox(); return;}
  const go=()=>{try{const tc=google.accounts.oauth2.initTokenClient({client_id:c.client,scope:"https://www.googleapis.com/auth/gmail.metadata",callback:r=>{if(r.error){ibStatus.gm="Sign-in failed: "+r.error; renderInbox(); return;} IB.gm=Object.assign(IB.gm||{},{token:r.access_token,exp:Date.now()+(+r.expires_in||3600)*1000,on:true}); ibSave(); ibRefresh("gm");}}); tc.requestAccessToken({prompt:c.token?"":"consent"});}catch(e){ibStatus.gm="Sign-in failed: "+e.message; renderInbox();}};
  if(window.google&&google.accounts&&google.accounts.oauth2) return go();
  const s=document.createElement("script"); s.src="https://accounts.google.com/gsi/client"; s.async=true; s.onload=go; s.onerror=()=>{ibStatus.gm="Couldn't load Google sign-in (blocked or offline)."; renderInbox();}; document.head.appendChild(s);
}
/* Reddit uses the implicit grant: redirect out, come back with #access_token */
function rdConnect(){
  const c=IB.rd||{}; if(!c.client){ibStatus.rd="Paste your client ID first."; renderInbox(); return;}
  const st=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join(""); try{sessionStorage.setItem(PROFILE.key+"-rdstate",st); sessionStorage.setItem(PROFILE.key+"-goto","inbox");}catch(e){}
  location.href=`https://www.reddit.com/api/v1/authorize?client_id=${encodeURIComponent(c.client)}&response_type=token&state=${st}&redirect_uri=${encodeURIComponent(location.origin+location.pathname)}&scope=${encodeURIComponent("identity privatemessages history")}`;
}
(function rdReturn(){ if(!/access_token=|error=/.test(location.hash)) return; const h=new URLSearchParams(location.hash.slice(1)); let st=null; try{st=sessionStorage.getItem(PROFILE.key+"-rdstate");}catch(e){}
  if(h.get("state")&&h.get("state")===st){ if(h.get("access_token")){IB.rd=Object.assign(IB.rd||{},{token:h.get("access_token"),exp:Date.now()+(+h.get("expires_in")||3600)*1000,on:true}); ibSave(); ibStatus.rd="Connected";} else ibStatus.rd="Reddit sign-in "+(h.get("error")||"cancelled"); }
  history.replaceState(null,"",location.pathname+location.search);})();
/* ---------- wiring ---------- */
(function wireInbox(){
  const v=document.getElementById("view-inbox"); if(!v) return;
  v.addEventListener("click",e=>{const b=e.target.closest("button,input[type=checkbox]"); if(!b) return;
    if(b.dataset.ibgo){const k=b.dataset.ibgo; v.querySelectorAll(`[data-ibf^="${k}."]`).forEach(i=>{const f=i.dataset.ibf.split(".")[1]; IB[k]=Object.assign(IB[k]||{},{[f]:i.value.trim()});}); ibSave();
      if(k==="gh"){ if(!IB.gh.token){ibStatus.gh="Paste a token first."; renderInbox(); return;} IB.gh.on=true; ibSave(); ibRefresh("gh"); } else if(k==="gm") gmConnect(); else rdConnect(); return;}
    if(b.dataset.ibre){const k=b.dataset.ibre; if(k==="gm"&&(IB.gm||{}).exp<Date.now()) gmConnect(); else if(k==="rd"&&(IB.rd||{}).exp<Date.now()) rdConnect(); else ibRefresh(k); return;}
    if(b.dataset.ibrm){const k=b.dataset.ibrm; const keep=(IB[k]||{}).client; IB[k]=keep?{client:keep}:{}; ibSave(); ibItems=ibItems.filter(i=>i.src!==k); ibCacheSave(); ibStatus[k]="Disconnected. The token was removed from this browser."; renderInbox(); return;}
    if(b.dataset.ibshow){IB[b.dataset.ibshow].on=b.checked; ibSave(); renderInbox(); return;}
    if(b.dataset.f){ibFilter=b.dataset.f; renderInbox(); return;}
    if(b.dataset.pdone){const p=pins[b.dataset.pdone]; p.done=!p.done; if(p.done) sayDone(); p.u=Date.now(); savePins(); renderInbox(); return;}
    if(b.dataset.pdel){const p=pins[b.dataset.pdel]; p.del=true; p.u=Date.now(); savePins(); renderInbox(); return;}
    if(b.id==="ib-refresh"){ibRefresh(); return;}
    if(b.id==="ib-qedit"){ibQEdit=!ibQEdit; b.textContent=ibQEdit?"Done":"Edit"; renderInbox(); return;}
    if(b.dataset.ql){const on=new Set(IB.quick||["linkedin","x","discord","youtube"]); b.checked?on.add(b.dataset.ql):on.delete(b.dataset.ql); IB.quick=[...on]; ibSave(); renderInbox(); return;}
    if(b.dataset.qdel){IB.qcustom=(IB.qcustom||[]).filter((_,i)=>i!==+b.dataset.qdel); ibSave(); renderInbox(); return;}
    if(b.id==="ib-qadd"){const n=document.getElementById("ib-qn").value.trim(), u=document.getElementById("ib-qu").value.trim(); if(n&&/^https?:\/\//.test(u)){IB.qcustom=[...(IB.qcustom||[]),[n,u]]; ibSave(); renderInbox();} return;}
  });
  document.getElementById("ib-pinform").addEventListener("submit",e=>{e.preventDefault(); const t=document.getElementById("ib-pt").value.trim(); if(!t) return; let u=document.getElementById("ib-pu").value.trim(); if(u&&!/^https?:\/\//.test(u)) u="https://"+u;
    const id="p"+Date.now().toString(36); pins[id]={t,url:u,due:document.getElementById("ib-pd").value,s:document.getElementById("ib-ps").value,c:Date.now(),u:Date.now()}; savePins(); e.target.reset(); ibFilter="all"; renderInbox(); renderHome();});
  renderInbox();
  if(!IN_ARTIFACT){ ibRefresh(); setInterval(()=>{if(!document.hidden) ibRefresh();},10*60000); }
})();

renderAll(); paintToggle(); stage2Init();
let startView="home"; try{if(sessionStorage.getItem(PROFILE.key+"-goto")){startView=sessionStorage.getItem(PROFILE.key+"-goto"); sessionStorage.removeItem(PROFILE.key+"-goto");}}catch(e){}
const linked=()=>/^#build-[A-Z]{1,2}\d{1,2}$/.test(location.hash)?"builds":/^#week-\d{4}-W\d{2}$/.test(location.hash)?"public":null;
if(linked()) startView=linked();
swap(startView); scene.setView&&scene.setView(startView);
addEventListener("hashchange",()=>{const v=linked(); if(v){show(v); JMORE[v]?.linked?.();}});
// works offline: sw.js keeps a copy of what this site has served (not when opened from a folder, or as one file)
if("serviceWorker" in navigator&&!window.J_INLINE&&/^https?:$/.test(location.protocol)) addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
setSync(false,"This browser");
(async()=>{
  if(!window.artifactHost||!artifactHost.use) return;
  const db=await artifactHost.use("db"); if(!db){setSync(false,"This browser only"); return;}
  const user=await artifactHost.use("user"); if(user){const can=await user.can("data.write"); if(can===false) canWrite=false;}
  store=db; mode="db"; dbHook(db); setSync(true,canWrite?"Synced":"Read-only"); applyReadOnly();
  let first=true;
  db.doc("parts/state").onSnapshot(sn=>{
    if(sn.exists){const d=sn.data()||{}; if(Array.isArray(d.inv)&&Array.isArray(d.buy)){parts={inv:d.inv,buy:d.buy,u:d.u||0}; try{localStorage.setItem(PKEY,JSON.stringify(parts));}catch(e){} renderParts();}}
    else if(partsLocalEdited&&canWrite){savePartsSoon();}
  },()=>setSync(false,"Sync stopped"));
  db.collection("progress").onSnapshot(snap=>{
    const next={}; snap.docs.forEach(doc=>{const x=doc.data()||{}; next[doc.id]={status:+x.status||0,review:+x.review||0,notes:x.notes||"",u:Date.parse(x.updated)||0};});
    if(first&&snap.empty&&canWrite&&Object.keys(prog).length){first=false; Object.keys(prog).forEach(id=>write(id,prog[id])); return;}
    first=false; if(openId&&document.activeElement===ta&&next[openId]) next[openId].notes=ta.value;
    prog=next; renderAll();
  },()=>setSync(false,"Sync stopped"));
})();
})();