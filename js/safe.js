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
