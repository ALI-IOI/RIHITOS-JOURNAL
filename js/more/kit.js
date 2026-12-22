/* What the extra pages share: building elements, forms, saved lists and downloads.
   Everything is put in the page as elements and text, never as markup, so nothing that was typed, imported or fetched can run. */
"use strict";
const J=window.__J;
const JK=(()=>{
const SVG="http://www.w3.org/2000/svg";
// h("p",{class:"note"},"text",element,…); on… are listeners, svg names after "svg:"
function h(tag,at,...kids){
  const el=tag.startsWith("svg:")?document.createElementNS(SVG,tag.slice(4)):document.createElement(tag);
  for(const [k,v] of Object.entries(at||{})){ if(v==null||v===false) continue; if(k.startsWith("on")) el.addEventListener(k.slice(2),v); else if(k==="value"||k==="checked"||k==="selected"||k==="disabled"||k==="hidden") el[k]=v; else el.setAttribute(k,v===true?"":v); }
  el.append(...nodes(kids)); return el;
}
const nodes=kids=>kids.flat(9).filter(x=>x!=null&&x!==false).map(x=>x instanceof Node?x:String(x));
const fill=(el,...kids)=>el.replaceChildren(...nodes(kids));
const safeLink=u=>{const s=String(u||"").trim(); return /^https?:\/\/[^\s]+$/i.test(s)?s:null;};
const link=(text,url,cls="lk")=>{const u=safeLink(url); return u?h("a",{class:cls,href:u,target:"_blank",rel:"noopener noreferrer"},text):h("span",null,text);};
const btn=(text,fn,cls="btn-ghost",at)=>h("button",Object.assign({type:"button",class:cls,onclick:fn},at),text);
const head=(text,small,...more)=>h("div",{class:"sec-h"},h("h2",null,text),small?h("small",null,small):null,...more);
const note=(...t)=>h("p",{class:"m-note"},...t);
const empty=t=>h("p",{class:"empty"},t);
const uid=k=>k+Date.now().toString(36)+Math.floor(Math.random()*46656).toString(36);
const day=()=>JL.isoDay(new Date());
const DATE=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
const nice=s=>JL.isDay(s)?DATE.format(new Date(s+"T00:00:00Z")):s||"";
function download(name,text,type="text/plain"){ const a=h("a",{href:URL.createObjectURL(new Blob([text],{type})),download:name}); document.body.append(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},500); }
// owner's view: shows what is still missing and the tools for publishing. It hides nothing that isn't already in the files.
const EK=PROFILE.key+"-owner"; const owner=()=>{try{return localStorage.getItem(EK)==="1";}catch(e){return false;}};
const setOwner=on=>{try{on?localStorage.setItem(EK,"1"):localStorage.removeItem(EK);}catch(e){}};
const ownerSwitch=redraw=>h("label",{class:"m-switch"},h("input",{type:"checkbox",checked:owner(),onchange:e=>{setOwner(e.target.checked); redraw();}}),"Owner’s view: show what is still to add, and the tools to fill it in");
const todo=t=>owner()?h("p",{class:"m-todo"},"To add: "+t):null;
const rows=(kind,sort)=>Object.entries(J.more[kind]||{}).filter(([,x])=>x&&!x.del).map(([id,x])=>Object.assign({id},x)).sort(sort||((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||b.u-a.u));

// fields: [key, label, type, options]; types: text, date, number, url, area, select, check
function field([k,label,type="text",o={}],v){
  const at={name:k,required:o.req,maxlength:o.max||(type==="area"?4000:200),placeholder:o.hint}; let el;
  if(type==="check") return h("label",{class:"m-check w2"},h("input",{type:"checkbox",name:k,checked:!!v}),label);
  if(type==="select") el=h("select",{name:k},o.list.map(x=>{const [val,t]=Array.isArray(x)?x:[x,x]; return h("option",{value:val,selected:String(v??"")===String(val)},t);}));
  else if(type==="area") el=h("textarea",Object.assign(at,{rows:o.rows||3}),v||"");
  else el=h("input",Object.assign(at,{type:type==="url"?"text":type,inputmode:type==="url"?"url":null,step:type==="number"?o.step||"any":null,min:o.min,value:v??""},type==="number"||type==="date"?{maxlength:null}:{}));
  const hints=o.suggest?h("datalist",{id:"dl-"+k},o.suggest.map(x=>h("option",{value:x}))):null; if(hints) el.setAttribute("list","dl-"+k);
  return h("label",{class:o.wide||type==="area"?"w4":o.half?"w2":null},label,el,hints);
}
function form(fields,v,{title,save="Save",cancel,done}){
  const err=h("span",{class:"wz-err",role:"alert"});
  return h("form",{class:"pt-form glass m-form",novalidate:true,onsubmit:e=>{ e.preventDefault(); const f=e.target, out={};
    for(const [k,label,type="text",o={}] of fields){ const el=f.elements[k], x=type==="check"?el.checked:el.value.trim();
      if(o.req&&!x){err.textContent=`${label}: fill this in first.`; el.focus(); return;}
      if(type==="number"&&x!==""&&(isNaN(JL.num(x))||JL.num(x)<(o.min??-Infinity))){err.textContent=`${label}: a number${o.min!=null?` of ${o.min} or more`:""}, please.`; el.focus(); return;}
      if(type==="date"&&x&&!JL.isDay(x)){err.textContent=`${label}: pick a real date.`; el.focus(); return;}
      if(type==="url"&&x&&!safeLink(x)){err.textContent=`${label}: a link that starts with https://`; el.focus(); return;}
      out[k]=type==="number"?(x===""?"":JL.num(x)):x; }
    const bad=done(out,f); if(bad) err.textContent=bad; }},
    title?h("div",{class:"pt-ftitle"},title):null,fields.map(f=>field(f,(v||{})[f[0]])),h("div",{class:"pt-fbtns w4"},err,cancel?btn("Cancel",cancel):null,h("button",{type:"submit",class:"btn-pill"},save)));
}
/* a list that can be added to, changed and emptied, kept in the journal's own store.
   o: {kind, title, small, add, fields, row(x) → elements, none, pub (offers "show to visitors"), sort, before(out) → error text} */
function list(o){
  const box=h("section",{class:"m-list"}); let edit=null, gone=null;
  const fields=()=>o.pub&&owner()?[...o.fields,["pub","Show this one to visitors, once its kind is ticked on the Public page","check"]]:o.fields;
  const store=(id,v)=>{ if(!J.saveMore(o.kind,id,v)) warn.textContent="This browser's storage is full, so this wasn't saved. Export a backup from the Console, then free some space."; };
  const warn=h("p",{class:"m-warn",role:"alert"});
  function draw(focus){
    const xs=rows(o.kind,o.sort);
    box.replaceChildren(head(o.title,o.small),...(o.lead?[note(o.lead)]:[]),
      edit?form(fields(),edit.v,{title:edit.id?"Change this entry":o.add,cancel:()=>{edit=null; draw("add");},done:out=>{const bad=o.before?.(out); if(bad) return bad; store(edit.id||uid(o.kind[0]),out); edit=null; o.changed?.(); draw("add");}}):btn(o.add,()=>{edit={v:Object.assign({date:day()},o.fresh?.())}; draw("form");},"btn-ghost",{"data-add":""}),
      warn,gone?h("p",{class:"m-undo",role:"status"},"Entry removed. ",btn("Undo",()=>{store(gone.id,gone); gone=null; o.changed?.(); draw("add");})):"",
      xs.length?h("ul",{class:"m-rows"},xs.map(x=>h("li",null,h("div",{class:"m-row"},o.row(x)),h("div",{class:"m-act"},x.pub&&owner()?h("span",{class:"tag free"},"Public"):null,btn("Edit",()=>{edit={id:x.id,v:x}; draw("form");},"pt-btn",{"aria-label":"Edit "+o.name(x)}),btn("Remove",()=>{store(x.id,null); gone=x; o.changed?.(); draw("add");},"pt-btn",{"aria-label":"Remove "+o.name(x)}))))):empty(o.none));
    if(edit&&o.extra){const f=box.querySelector("form"); f.firstChild.after(o.extra(f));}   // a helper above the fields, such as "fill in from Crossref"
    if(focus==="form"){const f=box.querySelector("form"); f.scrollIntoView({block:"nearest"}); f.querySelector("input,select,textarea").focus();} else if(focus==="add") box.querySelector("[data-add]")?.focus();
  }
  draw(); box.redraw=()=>draw(); return box;
}
/* tabs inside a page: {id, name, make() → element}; a tab is made the first time it is shown. onleave/onshow hooks sit on the element. */
function tabs(label,ts,start=0){
  const bar=h("div",{class:"m-tabs",role:"tablist","aria-label":label}), room=h("div"); const made=[]; let at=-1;
  const go=(i,focus)=>{ if(at>=0&&at!==i) made[at]?.onleave?.(); at=i; [...bar.children].forEach((b,k)=>{b.setAttribute("aria-selected",k===i); b.tabIndex=k===i?0:-1;}); if(focus) bar.children[i].focus();
    if(!made[i]){ made[i]=ts[i].make(); made[i].setAttribute("role","tabpanel"); made[i].id="p-"+ts[i].id; made[i].setAttribute("aria-labelledby","t-"+ts[i].id); room.append(made[i]); } made.forEach((p,k)=>{if(p) p.hidden=k!==i;}); made[i].onshow?.(); };
  ts.forEach((t,i)=>bar.append(h("button",{type:"button",role:"tab",id:"t-"+t.id,class:"chip","aria-controls":"p-"+t.id,onclick:()=>go(i),onkeydown:e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key]; if(d){e.preventDefault(); go((at+d+ts.length)%ts.length,true);}}},t.name)));
  const el=h("div",null,bar,room); el.go=id=>go(ts.findIndex(t=>t.id===id)); el.leave=()=>made[at]?.onleave?.(); el.redraw=()=>made.forEach((p,i)=>{if(p&&i!==at){p.onleave?.(); p.remove(); made[i]=null;} else p?.redraw?.();}); go(start); return el;
}
/* GET JSON from a named public service, kept for a while so a page visit doesn't ask twice. Never sends anything about the owner. */
const CK=PROFILE.key+"-cache", hush={};   // hush: until when a service asked to be left alone
async function getJson(url,{hours=6,fresh=false,pick=x=>x}={}){
  let c={}; try{c=JSON.parse(localStorage.getItem(CK)||"{}")||{};}catch(e){} const old=Object.hasOwn(c,url)?c[url]:null;
  if(old&&!fresh&&Date.now()-old.t<hours*36e5) return {data:old.d,at:old.t,kept:true};
  const site=new URL(url).host; try{
    if(hush[site]>Date.now()){ const e=new Error(`${site} asked for a pause. Try again in ${Math.ceil((hush[site]-Date.now())/1000)} seconds.`); e.limit=true; throw e; }
    const r=await fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(15000)});
    if(!r.ok){ const wait=+r.headers.get("x-ratelimit-reset")*1000||(+r.headers.get("retry-after")>0?Date.now()+r.headers.get("retry-after")*1000:0), limit=r.status===429||(r.status===403&&r.headers.get("x-ratelimit-remaining")==="0"); const e=new Error(limit?`Too many requests for now.${wait>Date.now()?` Try again after ${new Date(wait).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}.`:" Try again in a few minutes."}`:r.status===404?"Not found (404).":`The service answered with error ${r.status}.`); e.limit=limit; e.status=r.status; throw e; }
    const j=await r.json(); if(+j.backoff>0) hush[site]=Date.now()+j.backoff*1000; const d=pick(j); c[url]={t:Date.now(),d}; const ks=Object.keys(c).sort((a,b)=>c[b].t-c[a].t); ks.slice(20).forEach(k=>delete c[k]); try{localStorage.setItem(CK,JSON.stringify(c));}catch(e){}
    return {data:d,at:Date.now(),kept:false};
  }catch(e){ const why=e.status||e.limit?e.message:e.name==="TimeoutError"?"No answer within 15 seconds.":"Couldn't reach the service. Are you offline?"; if(old) return {data:old.d,at:old.t,kept:true,why}; throw new Error(why); }
}
const ago=t=>{const m=Math.round((Date.now()-t)/6e4); return m<1?"just now":m<60?`${m} min ago`:m<1440?`${Math.round(m/60)} h ago`:`${Math.round(m/1440)} days ago`;};
return {h,fill,link,safeLink,btn,head,note,empty,uid,day,nice,download,owner,setOwner,ownerSwitch,todo,rows,form,list,tabs,getJson,ago};
})();
