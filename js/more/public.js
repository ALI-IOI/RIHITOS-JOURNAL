/* Public page: visitors read data/public.js and nothing else. In the owner's view: ticks, a preview, and the file to publish. */
"use strict";
(()=>{
const {h,fill,btn,head,note,empty,link,nice,download}=JK, name=k=>(PHASES.find(p=>p.k===k)||{}).name||String(k||""), hrs=n=>`${+n||0} h`, arr=x=>Array.isArray(x)?x.filter(y=>y&&typeof y==="object"):[];
let host, preview=false;
const ticks=()=>{const s=(J.more.settings||{}).public||{}; return Object.fromEntries(JL.PUBLIC_KINDS.map(([k])=>[k,s[k]===true]));};
const mine=()=>JL.snapshot({progress:MAIN.map(p=>{const xs=ITEMS.filter(i=>i.phase===p.k&&J.st(i.id)!==3); return {name:p.name,done:xs.filter(i=>J.st(i.id)===2).length,all:xs.length};}),done:ITEMS.filter(i=>J.st(i.id)===2).map(i=>({id:i.id,title:i.title,date:(J.prog[i.id]||{}).d||""})),hours:JL.hoursTotals(J.daily,DAILY.slot,DAILY.acts,MAIN),more:J.more},ticks(),JK.day());
const bars=(rows,f)=>{const max=Math.max(1e-9,...rows.map(r=>+r[2]||0)); return h("table",{class:"r-bars"},h("tbody",null,rows.map(([n,v,all])=>h("tr",null,h("th",{scope:"row"},n),h("td",{class:"r-track"},h("span",{style:`width:${Math.max(0,Math.min(100,(+v||0)/(f?+all||1:max)*100))}%`})),h("td",null,f?`${+v||0} of ${+all||0}`:hrs(v))))));};
const entries=(title,xs,row)=>arr(xs).length?h("section",null,head(title),h("ul",{class:"m-rows"},arr(xs).map(x=>h("li",x.week?{id:"w-"+String(x.week).replace(/[^\w-]/g,"")}:null,h("div",{class:"m-row"},row(x)))))):null;
const text=(k,v)=>v?h("span",{class:"n-text"},k?h("i",{class:"b-k"},k+": "):null,v):null, by=(k,down)=>(a,b)=>String(a[k]||"").localeCompare(String(b[k]||""))*(down?-1:1);
// the same drawing for visitors and for the preview: everything is text or a checked link
function show(o){ const w=arr(o.weeks).sort(by("from",true)), p=arr(o.progress), H=o.hours&&typeof o.hours==="object"?o.hours:null, pairs=x=>(Array.isArray(x)?x:[]).filter(Array.isArray).map(([n,v])=>[String(n),+v||0,+v||0]).filter(x=>x[1]>0);
  const parts=[p.length?h("section",null,head("Progress","Items finished in each phase"),bars(p.map(x=>[String(x.name),x.done,x.all]),true)):null,
    entries("Weekly log",w,x=>[h("b",null,`${x.week}, from ${nice(x.from)}`),text("Moved",x.moved),text("Stuck",x.stuck),text("Next",x.next)]),
    entries("Phase gates",arr(o.gates).sort(by("date",true)),x=>[h("b",null,`${name(x.phase)}: ${x.result==="passed"?"passed":"failed"}`),h("span",null,nice(x.date)),text("",x.note),x.video?link("Video",x.video):null]),
    H&&+H.all>0?h("section",null,head("Hours",`${hrs(H.all)} in all`),h("div",{class:"m-two"},h("div",null,h("h3",{class:"m-h3"},"By activity"),bars(pairs(H.by))),h("div",null,h("h3",{class:"m-h3"},"By phase"),bars(pairs(H.ph))))):null,
    entries("Finished",arr(o.done).sort(by("date",true)),x=>[h("b",null,`${x.id} ${x.title}`),x.date?h("span",null,nice(x.date)):null]),
    entries("Papers",arr(o.papers).sort(by("date",true)),x=>[h("b",null,x.title),h("span",null,[x.authors,x.venue,x.year].filter(Boolean).join(", ")),text("",x.summary),JL.doi(x.doi)?link(x.doi,"https://doi.org/"+x.doi):null]),
    entries("Reading notes",arr(o.notes).sort(by("book")),x=>[h("b",null,`${x.book}: ${x.chapter}`),text("",x.note)]),
    entries("Courses",o.courses,x=>[h("b",null,x.title,x.by?`, ${x.by}`:""),h("span",null,[{finished:"Finished",dropped:"Dropped",going:"Still going"}[x.verdict]||"",x.hours?hrs(x.hours):""].filter(Boolean).join(", ")),text("",x.why)]),
    entries("Contributions",arr(o.contrib).sort(by("date",true)),x=>[link(x.title,x.url),h("span",null,nice(x.date))]),
    entries("Crash reports",arr(o.crash).sort(by("date",true)),x=>[h("b",null,`${nice(x.date)}: ${x.craft}`),text("",x.what),text("Cause",x.cause),text("Change",x.change)])].filter(Boolean);
  return parts.length?[o.made?h("p",{class:"m-note"},`As of ${nice(o.made)}.`):null,parts]:null; }
function draw(){
  const own=JK.owner(), out=preview&&own?mine():PUBLISHED, body=show(out), t=ticks(), marked=k=>JL.PUBLIC_FIELDS[k]?Object.values(J.more[k]||{}).filter(x=>x&&!x.del):null;
  fill(host,own?h("section",{class:"glass b-owner f-first"},head("Choose what is public","Only you see this part"),note("Nothing is shown until you tick it, download the file, put it in ",h("code",null,"data/"),", run ",h("code",null,"python tools/build.py")," for the feed, and commit. Weekly logs, notes, papers and the like also need a tick on the entry itself. Once it is on GitHub, its history keeps it, even after you take it back."),
      h("ul",{class:"f-pick"},JL.PUBLIC_KINDS.map(([k,n])=>{const xs=marked(k); return h("li",null,h("label",{class:"m-check"},h("input",{type:"checkbox",checked:t[k],"data-k":k,onchange:e=>{ const s=Object.assign({},(J.more.settings||{}).public); s[k]=e.target.checked; J.saveMore("settings","public",s); draw(); host.querySelector(`[data-k="${k}"]`)?.focus(); }}),h("span",null,n,xs?h("small",null,` ${xs.filter(x=>x.pub).length} of ${xs.length} entries ticked`):null)));})),
      h("div",{class:"cs-act"},btn(preview?"Show the published page":"Preview it as a visitor",()=>{preview=!preview; draw();},"btn-ghost",{"aria-pressed":String(preview)}),btn("Download public.js",()=>download("public.js",`/* What visitors see on the Public page, chosen by the owner there. Strict JSON between the brackets: tools/build.py reads it too, for feed.xml */\nconst PUBLISHED={};\nconst JOURNAL_PUBLIC=o=>{ Object.assign(PUBLISHED,o); };\n`+JL.scriptFile("JOURNAL_PUBLIC",mine(),"made "+JK.day()),"text/javascript"),"btn-pill"))):null,
    preview&&own?h("p",{class:"note glass",role:"status"},h("b",null,"Preview. "),"This is what a visitor would see if you published now."):null,
    body||h("div",{class:"glass b-next"},h("div",null,h("span",{class:"b-k"},preview&&own?"Nothing ticked":"Nothing published yet"),h("p",null,preview&&own?"Tick a line above and it appears here.":"The owner hasn’t put progress or logs here so far. The builds and the plan are open to read, and the tracker you see is an empty one of your own: nothing you tick leaves your browser unless you connect sync yourself.")),h("div",{class:"m-act"},btn("See the builds",()=>J.show("builds"),"btn-pill"))),
    share(),JK.ownerSwitch(()=>{preview=false; draw();})); }
/* the way onto a phone: the journal's address as a code that builds itself out of the drone (js/more/qr-live.js) */
const HOME=document.querySelector('link[rel="canonical"]')?.href||"";
let code=null;
function share(){
  if(!/^https:/.test(HOME)) return null; const c=h("canvas",{class:"p-qr",role:"img","aria-label":"QR code that opens "+HOME}), hold=btn("Hold it still",()=>{const on=hold.getAttribute("aria-pressed")!=="true"; hold.setAttribute("aria-pressed",String(on)); code?.hold(on);},"btn-ghost",{"aria-pressed":"false"});
  J.need("js/more/qr-live.js").then(()=>{ if(!c.isConnected) return; code?.stop(); code=QRLive.play(c,JL.qr(HOME),"drone"); }).catch(()=>{box.hidden=true;});
  hold.hidden=matchMedia("(prefers-reduced-motion: reduce)").matches;   // it is still already
  const box=h("section",{class:"p-share"},c,h("div",null,head("Pass it on"),note("Point a phone’s camera at the code while it lies flat: six seconds out of every ten. It opens ",link(HOME.replace(/^https:\/\//,""),HOME),"."),h("div",{class:"m-act"},hold))); return box;
}
const jump=()=>{const m=/^#week-(\d{4}-W\d{2})$/.exec(location.hash), el=m&&document.getElementById("w-"+m[1]); if(el){el.tabIndex=-1; el.scrollIntoView({block:"center"}); el.focus({preventScroll:true});}};
JMORE.public={open(el){host=el; draw(); requestAnimationFrame(jump);},refresh:()=>draw(),linked:()=>jump(),leave(){code?.stop(); code=null; if(/^#week-/.test(location.hash)) history.replaceState(null,"",location.pathname+location.search);}};
})();
