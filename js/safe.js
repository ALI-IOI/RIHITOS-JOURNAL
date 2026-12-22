/* Putting text into the page safely. Anything that can come from the Console, Start your journey, a backup file
   or a synced copy goes through one of these before it reaches innerHTML:
     esc(s)       plain text
     safeUrl(u)   a link for href="…": web, mail and relative addresses only (javascript:, data: … become "#")
     safeHtml(s)  formatted text (TEXT, notes, plan sections): simple tags with a class, and links, survive;
                  every other tag, attribute and script shows as text */
"use strict";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function safeUrl(u){
  if(u==null) return "";
  const s=String(u).trim(), m=/^([a-z][a-z0-9+.-]*):/i.exec(s.replace(/[\u0000- \u007f]/g,"")); // browsers ignore tabs and line breaks in a scheme
  return !m||/^(https?|mailto)$/i.test(m[1])?esc(s):"#";
}
const SAFE_TAGS=new Set(["b","i","em","strong","small","span","br","wbr","p","ul","ol","li","table","thead","tbody","tr","th","td","div","code","a"]);
function safeHtml(s){
  // escape everything (an entity already in the text stays as it is), then bring back the allowed tags
  const e=String(s??"").replace(/&(?!(?:#\d+|#x[0-9a-f]+|[a-z][a-z0-9]*);)/gi,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  return e.replace(/&lt;(\/?)([a-z][a-z0-9]*)((?:\s+[a-z-]+=&quot;(?:(?!&quot;).)*&quot;)*)\s*\/?&gt;/gi,(m,close,tag,attrs)=>{
    tag=tag.toLowerCase(); if(!SAFE_TAGS.has(tag)) return m;
    if(close) return `</${tag}>`;
    let out="";
    attrs.replace(/([a-z-]+)=&quot;((?:(?!&quot;).)*)&quot;/gi,(x,k,v)=>{k=k.toLowerCase();
      if(k==="class"&&/^[\w -]*$/.test(v)) out+=` class="${v}"`;
      else if(tag==="a"&&k==="href") out+=` href="${/&(?!amp;)/.test(v)?"#":safeUrl(v.replace(/&amp;/g,"&"))}"`; // an entity in a link could spell out javascript:
      else if(tag==="a"&&k==="target"&&v==="_blank") out+=' target="_blank"';
      else if(tag==="a"&&k==="rel"&&/^[a-z ]*$/.test(v)) out+=` rel="${v}"`;
    });
    return `<${tag}${out}>`;
  });
}

/* What a backup file or a synced copy may bring in: the shapes the app itself writes, nothing else. Ids reach markup and
   selectors, numbers reach class names, so both are forced into form here instead of being trusted later. */
const cleanBundle=(()=>{
  const KEY=/^[\w-]{1,60}$/, DAY=/^\d{4}-\d{2}-\d{2}$/, obj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
  const text=(v,n=400)=>typeof v==="string"?v.slice(0,n):typeof v==="number"?String(v):"", count=(v,max=1e9)=>{const n=Number(v); return Number.isFinite(n)?Math.max(0,Math.min(max,n)):0;};
  const when=v=>count(v,Date.now()+864e5);   // a time stamp from the far future would win every later sync
  const map=(o,key,f)=>{const out={}; if(obj(o)) for(const k of Object.keys(o).sort().slice(0,20000)) if(key.test(k)&&k!=="__proto__"&&k!=="constructor"&&k!=="prototype"){const v=f(o[k]); if(v) out[k]=v;} return out;};
  const plain=(v,deep=0)=>typeof v==="string"?v.slice(0,20000):typeof v==="number"?(Number.isFinite(v)?v:null):typeof v==="boolean"||v===null?v:deep>5?null:Array.isArray(v)?v.slice(0,2000).map(x=>plain(x,deep+1)):obj(v)?Object.fromEntries(Object.entries(v).slice(0,200).filter(([k])=>KEY.test(k)&&k!=="__proto__").map(([k,x])=>[k,plain(x,deep+1)])):null;
  const row=x=>obj(x)&&KEY.test(x.id)?{id:x.id,name:text(x.name),qty:count(x.qty),cat:text(x.cat,60),note:text(x.note)}:null;
  return function(o){
    const out={v:1}; if(!obj(o)) return out;
    if(obj(o.progress)) out.progress=map(o.progress,KEY,x=>obj(x)?Object.assign({status:Math.round(count(x.status,3)),review:Math.round(count(x.review,2)),notes:text(x.notes,50000),u:when(x.u)},DAY.test(x.d)?{d:x.d}:{}):null);
    if(obj(o.parts)&&Array.isArray(o.parts.inv)&&Array.isArray(o.parts.buy)) out.parts={inv:o.parts.inv.slice(0,5000).map(row).filter(Boolean),buy:o.parts.buy.slice(0,5000).map(x=>{const r=row(x); return r&&Object.assign(r,{seq:count(x.seq,1e15),for:text(x.for,120),by:text(x.by,20),lo:count(x.lo),hi:count(x.hi)});}).filter(Boolean),u:when(o.parts.u)};
    if(obj(o.daily)) out.daily=map(o.daily,DAY,x=>obj(x)?{s:map(x.s,/^\d{1,3}$/,a=>({a:Math.round(count(a,99))})),u:when(x.u)}:null);
    if(out.daily) for(const x of Object.values(out.daily)) for(const k in x.s) x.s[k]=x.s[k].a;
    if(obj(o.pins)) out.pins=map(o.pins,KEY,x=>obj(x)?Object.assign({t:text(x.t),url:text(x.url,2000),due:DAY.test(x.due)?x.due:"",s:text(x.s,40),c:when(x.c),u:when(x.u)},x.note?{note:text(x.note)}:{},x.done?{done:true}:{},x.del?{del:true}:{}):null);
    if(obj(o.more)) out.more=map(o.more,/^[a-z]{1,20}$/,k=>map(k,KEY,x=>obj(x)?Object.assign(plain(x),{u:when(x.u)}):null));
    if(obj(o.custom)) out.custom=o.custom;   // js/custom.js checks this one itself, every time it is applied
    return out;
  };
})();
