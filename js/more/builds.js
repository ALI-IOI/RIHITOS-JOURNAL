/* Builds: the list of everything there is to build, what to build next, one page per build, and the owner's editor.
   What visitors see comes from data/builds/<id>.js. What the owner types stays in this browser (and the Gist) until the file
   made from it is downloaded and put in the repository. */
"use strict";
(()=>{
const {h,fill,btn,note,head,link,nice,todo,empty}=JK;
const all=ITEMS.filter(i=>/^[AEPRDX]\d+$/.test(i.id)&&!["X4","D4"].includes(i.id)&&MAIN.some(p=>p.k===i.phase));   // X4 is thesis writing and D4 is pilot practice
const BLANK={goal:"",result:"",published:"",difficulty:0,plannedHours:0,hours:0,parts:[],photos:[],measurements:[],broke:[],lessons:[],repo:"",video:""};
let host, open=null, sim=null, search="", loaded=false;
const mine=id=>{const x=(J.more.builds||{})[id]; return x&&!x.del?x:null;};
const get=id=>{ const f=BUILDS[id], m=JK.owner()?mine(id):null; if(!f&&!m) return null; const o=Object.assign({},BLANK,f,m); ["parts","photos","measurements","broke","lessons"].forEach(k=>{if(!Array.isArray(o[k])) o[k]=[];}); return o; };
const save=(id,patch)=>{const {u,del,...x}=mine(id)||{}; if(!J.saveMore("builds",id,Object.assign(x,patch))) alertBox("This browser's storage is full, so this wasn't saved.");};
let alertBox=()=>{};
const stars=n=>n?h("span",{class:"mono",role:"img","aria-label":`Difficulty ${n} of 5`},"▮".repeat(n)+"▯".repeat(5-n)):null;
const time=b=>b.hours?`${b.hours} h${b.plannedHours?` of ${b.plannedHours} h planned`:""}`:b.plannedHours?`${b.plannedHours} h planned`:"";

async function loadFiles(){ if(loaded) return; await Promise.all(BUILD_FILES.map(f=>J.need(`data/builds/${f}.js`))); loaded=true; }

// the page's own heading says which build is open
const vh=document.querySelector("#view-builds .view-head"), HEAD=[vh.querySelector("h1").textContent,vh.querySelector("p").textContent];
function title(t,p,...more){ const h1=vh.querySelector("h1"); h1.textContent=t; h1.tabIndex=-1; h1.classList.toggle("b-h1",t!==HEAD[0]); vh.querySelector("p").replaceChildren(p,...more.filter(Boolean).flatMap(x=>[" ",x])); }

/* ---------- the list ---------- */
function broken(){ const q=search.trim().toLowerCase(), xs=all.flatMap(i=>(get(i.id)?.broke||[]).map(b=>({id:i.id,...b}))), hit=xs.filter(b=>!q||[b.id,b.what,b.cause,b.fix].join(" ").toLowerCase().includes(q));
  return [xs.length?h("ul",{class:"m-rows"},hit.map(b=>h("li",null,h("div",{class:"m-row"},h("b",null,h("a",{href:"#build-"+b.id},b.id)," ",b.what),b.cause?h("span",null,"Cause: "+b.cause):null,b.fix?h("span",null,"Fix: "+b.fix):null)))):empty("No build page has a “what broke” entry yet."),xs.length&&!hit.length?empty("Nothing matches that."):null]; }
function index(){
  open=null; title(...HEAD); const next=J.nextOpen(all), late=next&&J.isLate(next), found=h("div",null,broken());
  fill(host,
    next?h("section",{class:"glass b-next"},h("div",null,h("span",{class:"b-k"},"Build next"),h("h2",null,`${next.id}: ${next.title}`),h("p",null,`The unfinished build with the earliest date: ${next.target}${late?", which has passed":""}. ${next.desc}`)),h("div",{class:"m-act"},get(next.id)?h("a",{class:"btn-pill",href:"#build-"+next.id},"Open its page"):btn("Open it in the tracker",()=>J.openPeek(next.id),"btn-pill"))):h("p",{class:"note glass"},"Every build is done or skipped."),
    MAIN.map(p=>{ const xs=all.filter(i=>i.phase===p.k); return xs.length?h("section",{class:"b-phase ph-"+p.k},head(p.name,p.dates),h("ul",{class:"b-list"},xs.map(i=>{ const b=get(i.id), inner=[h("span",{class:"mono","aria-hidden":"true"},J.BOX[J.st(i.id)]),h("span",{class:"idb"},i.id),h("span",{class:"b-t"},h("b",null,i.title),h("small",null,[i.target,STATUS[J.st(i.id)],b?time(b):""].filter(Boolean).join(" · "))),h("span",{class:"b-s"},b?stars(b.difficulty):null,b?h("span",{class:"tag best"},b.example?"Page + simulator":"Page"):h("span",{class:"b-none"},"No page yet"))];
        return h("li",null,b?h("a",{class:"b-row",href:"#build-"+i.id},inner):JK.owner()?h("button",{type:"button",class:"b-row",onclick:()=>{save(i.id,{goal:i.desc}); location.hash="build-"+i.id;}},inner.slice(0,3),h("span",{class:"b-s"},h("span",{class:"tag"},"Start its page"))):h("div",{class:"b-row"},inner)); }))):null; }),
    h("section",null,head("What broke","Every build’s failures, in one list"),h("input",{class:"search",type:"search",placeholder:"Search failures and fixes","aria-label":"Search what broke",value:search,oninput:e=>{search=e.target.value; fill(found,broken());}}),found),
    JK.ownerSwitch(index));
}

/* ---------- one build ---------- */
const table=(cols,rows)=>h("div",{class:"mini-wrap"},h("table",{class:"mini"},h("thead",null,h("tr",null,cols.map(c=>h("th",null,c)))),h("tbody",null,rows.map(r=>h("tr",null,r.map(c=>h("td",null,c)))))));
const picture=p=>/^assets\/[\w./-]+\.(?:avif|webp|jpe?g|png|gif|svg)$/i.test(p.src||"")&&!p.src.includes("..")?h("figure",null,h("img",{src:p.src,alt:p.alt||"",loading:"lazy"}),p.alt?h("figcaption",null,p.alt):null):null;
function section(title,small,has,body,missing){ return has?h("section",null,head(title,small),body):JK.owner()&&missing?h("section",null,head(title,small),todo(missing)):null; }
const words=s=>String(s).split(/\n+/).filter(Boolean).map(p=>h("p",null,p));
async function page(id){
  const i=ITEMS.find(x=>x.id===id), b=get(id); if(!i||!b){ history.replaceState(null,"",location.pathname+location.search); index(); return; }
  open=id; sim?.stop(); sim=null; const own=JK.owner(), ex=b.example, buy=BUY0.filter(r=>new RegExp(`\\b${id}\\b`).test(r[2])), simBox=h("div",{class:"w-wait"},ex?"Loading the circuit…":"");
  const ph=PHASES.find(p=>p.k===i.phase), spent=b.parts.reduce((s,p)=>s+(+p.price||0),0), base=(document.querySelector('link[rel="canonical"]')||{}).href||location.href.split("#")[0];
  title(`${id}: ${i.title}`,[`${ph.name}, planned for ${i.target}`,time(b),b.published?"published "+nice(b.published):""].filter(Boolean).join(" · "),stars(b.difficulty));
  fill(host,
    h("p",{class:"b-back"},h("a",{href:"#builds",onclick:e=>{e.preventDefault(); back();}},"← All builds")),
    h("article",{class:"b-page ph-"+i.phase},
      section("Goal",null,b.goal,words(b.goal),"what this build is meant to do."),
      section("Result",null,b.result,words(b.result),"what it does now, with a number if there is one."),
      section("Photos",null,b.photos.some(picture),h("div",{class:"b-photos"},b.photos.map(picture)),"photos. Put the files in assets/builds/ and name them below."),
      ex?h("section",null,head("Example circuit and program","Written for this page, not a photo of the finished build"),simBox):null,
      section("Parts used","With the price paid"+(spent?`: ${PROFILE.currency}${spent.toLocaleString("en-US")} in all`:""),b.parts.length,table(["Part","Quantity","Price paid","Bought"],b.parts.map(p=>[[p.name,p.note?h("small",null," "+p.note):null],p.qty,p.price?PROFILE.currency+p.price:"",nice(p.date)])),"the parts you used, with quantity, price paid and date."),
      buy.length?h("section",null,head("On the plan’s shopping list for this build","Rough estimates made before buying"),table(["Part","Quantity","Estimate"],buy.map(r=>[r[0],r[1],`${PROFILE.currency}${r[4]}–${r[5]}`]))):null,
      section("Measurements",null,b.measurements.length,table(["What","Value","How"],b.measurements.map(m=>[m.what,m.value,m.how])),"what you measured, and how."),
      section("What broke",null,b.broke.length,h("ul",{class:"m-rows"},b.broke.map(x=>h("li",null,h("div",{class:"m-row"},h("b",null,x.what),x.cause?h("span",null,"Cause: "+x.cause):null,x.fix?h("span",null,"Fix: "+x.fix):null,x.date?h("small",null,nice(x.date)):null)))),"what went wrong, why, and the fix."),
      section("Lessons",null,b.lessons.length,h("ul",null,b.lessons.map(l=>h("li",null,l))),"what you would do differently."),
      b.repo||b.video?h("section",null,head("Code and video"),h("p",{class:"lks"},b.repo?link("Repository",b.repo):null,b.video?link("Video",b.video):null)):null,
      (LINKS[id]||[]).length?h("section",null,head("Learn from"),h("p",{class:"lks"},LINKS[id].map(([t,u])=>link(t,u)))):null,
      own?owners(id,b,i):null,
      h("section",{class:"b-label"},head("Label for the real thing","Print it, stick it on the build, and it opens this page"),label(id,i.title,`${base}#build-${id}`))),
    JK.ownerSwitch(()=>page(id)));
  if(ex) try{ for(const f of ["vendor/avr.js","vendor/parts.js","js/more/wiring.js",`data/builds/${ex.program}.program.js`]) await J.need(f); if(open!==id||!simBox.isConnected) return;
    const p=PROGRAMS[ex.program]; sim=JWire.simulator(ex,p); simBox.className=""; simBox.replaceChildren(sim.el,h("div",{class:"b-two"},h("div",null,h("h3",null,"Parts in this circuit"),h("ul",null,ex.parts.map(([n,q])=>h("li",null,`${q} × ${n}`)))),h("details",{class:"b-code"},h("summary",null,"The program it runs"),h("pre",{class:"tpl glass",tabindex:"0"},p.source),btn("Download the sketch",()=>JK.download(ex.program+".ino",p.source))))); }
  catch(e){ console.warn(e); simBox.textContent="The simulator couldn't load. Check the connection and open this page again."; }
}
function label(id,title,url){
  const M=JL.qr(url), n=M.length, box=h("div",{class:"b-qr",id:"b-qr"},h("svg:svg",{viewBox:`-4 -4 ${n+8} ${n+8}`,role:"img","aria-label":"QR code for "+url},h("svg:rect",{x:-4,y:-4,width:n+8,height:n+8,fill:"#fff"}),h("svg:path",{fill:"#000",d:M.flatMap((r,y)=>r.map((v,x)=>v?`M${x} ${y}h1v1h-1z`:"")).join("")})),h("div",null,h("b",null,id),h("span",null,title),h("small",null,url.replace(/^https?:\/\//,""))));
  return h("div",null,box,btn("Print the label",()=>printOnly("print-label")));
}
function printOnly(cls){ const r=document.documentElement; r.classList.add(cls); addEventListener("afterprint",()=>r.classList.remove(cls),{once:true}); print(); }

/* ---------- the owner's editor ---------- */
function part(id,b,key,title,add,fields,line){
  const box=h("div",{class:"b-edit"}); let at=-1;
  const put=v=>{save(id,{[key]:v}); b[key]=v;};
  const draw=()=>box.replaceChildren(h("h3",null,title),h("ul",{class:"m-rows"},b[key].map((x,k)=>h("li",null,h("div",{class:"m-row"},line(x)),h("div",{class:"m-act"},btn("Edit",()=>{at=k; draw();},"pt-btn",{"aria-label":`Edit ${line(x)}`}),btn("Remove",()=>{put(b[key].filter((_,j)=>j!==k)); at=-1; draw();},"pt-btn",{"aria-label":`Remove ${line(x)}`}))))),
    JK.form(fields,at>=0?(typeof b[key][at]==="string"?{t:b[key][at]}:b[key][at]):{},{save:at>=0?"Save":add,cancel:at>=0?()=>{at=-1; draw();}:null,done:out=>{const v=fields[0][0]==="t"?out.t:out, xs=b[key].slice(); at>=0?xs[at]=v:xs.push(v); put(xs); at=-1; draw(); box.querySelector("input")?.focus();}}));
  draw(); return box;
}
function owners(id,b,i){
  const msg=h("p",{class:"m-warn",role:"status"}); alertBox=t=>{msg.textContent=t;};
  const file=()=>{ const o=Object.assign({id},BLANK); for(const k of Object.keys(o)) if(b[k]!=null&&k!=="id") o[k]=b[k]; if(BUILDS[id]?.example) o.example=BUILDS[id].example; return o; };
  return h("section",{class:"glass b-owner"},head("Fill in this page","Only you see this part"),note("Saved in this browser as you go. To publish: download the file, put it in ",h("code",null,"data/builds/"),BUILDS[id]?" over the old one,":[" and add ",h("code",null,`"${id.toLowerCase()}"`)," to ",h("code",null,"list.js")," and ",h("code",null,"sw.js"),","]," then run ",h("code",null,"python tools/build.py")," and commit. Reload the page to see all of it at once."),msg,
    JK.form([["goal","Goal","area",{rows:2}],["result","Result","area",{rows:2}],["difficulty","Difficulty","select",{list:[[0,"Not set"],1,2,3,4,5]}],["plannedHours","Hours planned","number",{min:0}],["hours","Hours it took","number",{min:0}],["published","Published on","date"],["repo","Repository","url",{half:1}],["video","Video","url",{half:1}]],Object.assign({},b,{plannedHours:b.plannedHours||"",hours:b.hours||""}),{save:"Save these",done:out=>{out.difficulty=+out.difficulty; out.plannedHours=+out.plannedHours||0; out.hours=+out.hours||0; save(id,out); page(id);}}),
    part(id,b,"parts","Parts used","Add part",[["name","Part","text",{req:1,half:1}],["qty","Quantity","number",{min:0}],["price","Price paid, each line in all","number",{min:0}],["date","Bought","date"],["note","Note","text",{half:1}]],x=>`${x.qty||1} × ${x.name}`),
    part(id,b,"measurements","Measurements","Add measurement",[["what","What","text",{req:1}],["value","Value with its unit","text",{req:1}],["how","How you measured it","text",{half:1}]],x=>`${x.what}: ${x.value}`),
    part(id,b,"broke","What broke","Add failure",[["what","What happened","text",{req:1,wide:1,max:500}],["cause","Cause","text",{wide:1,max:500}],["fix","Fix","text",{half:1,max:500}],["date","Date","date"]],x=>x.what),
    part(id,b,"lessons","Lessons","Add lesson",[["t","Lesson","text",{req:1,wide:1,max:500}]],x=>x),
    part(id,b,"photos","Photos","Add photo",[["src","File in the repository","text",{req:1,half:1,hint:`assets/builds/${id.toLowerCase()}-1.webp`}],["alt","What it shows","text",{req:1,half:1}]],x=>x.src),
    h("div",{class:"cs-act"},btn(`Download ${id.toLowerCase()}.js`,()=>JK.download(id.toLowerCase()+".js",JL.scriptFile("JOURNAL_BUILD",file(),"Made in the journal's owner's view. Strict JSON between the brackets: tools/build.py reads it too"),"text/javascript"),"btn-pill")));
}
/* ---------- */
const back=()=>{ history.pushState(null,"",location.pathname+location.search); sim?.stop(); sim=null; const was=open; index(); (host.querySelector(`[href="#build-${was}"]`)||host.querySelector("a,button"))?.focus(); };
const route=focus=>{ const m=/^#build-([A-Z]{1,2}\d{1,2})$/.exec(location.hash); sim?.stop(); sim=null; if(!m) return index(); page(m[1]); if(focus){scrollTo({top:0,behavior:"instant"}); vh.querySelector("h1").focus({preventScroll:true});} };
JMORE.builds={ open(el){ host=el; host.textContent="Loading…"; loadFiles().then(()=>route()).catch(e=>{host.textContent="The builds couldn't load. Check the connection, then open this page again."; delete host.dataset.open; console.warn(e);});
    addEventListener("popstate",()=>{if(J.view==="builds"&&loaded&&open&&!location.hash) index();}); },
  refresh(){ if(loaded&&!open) index(); }, linked(){ if(loaded) route(true); }, leave(){ sim?.stop(); if(/^#build-/.test(location.hash)){history.replaceState(null,"",location.pathname+location.search); if(loaded) index();} } };
})();
