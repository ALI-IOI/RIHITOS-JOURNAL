/* Sums and formats behind the extra pages: no page, no storage, no network in here, so tests/logic.test.mjs can check it. */
"use strict";
const JL=(()=>{
const num=v=>{ if(v===""||v==null) return NaN; const n=Number(v); return Number.isFinite(n)?n:NaN; };
const two=n=>String(n).padStart(2,"0");
const isoDay=d=>`${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}`;
const isDay=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(new Date(s+"T00:00:00"))&&isoDay(new Date(s+"T00:00:00"))===s;
const dayGap=(a,b)=>Math.round((Date.parse(b+"T00:00:00Z")-Date.parse(a+"T00:00:00Z"))/864e5);
// "2026-W52": the ISO week a day belongs to
function weekId(day){
  const d=new Date(day+"T00:00:00Z"), n=d.getUTCDay()||7; d.setUTCDate(d.getUTCDate()+4-n);
  const y=d.getUTCFullYear(); return `${y}-W${two(Math.ceil(((d-Date.UTC(y,0,1))/864e5+1)/7))}`;
}

/* ---------- logs: CSV files and serial lines ---------- */
const MAX_ROWS=400000;
// → { names, cols: [Float64Array], rows, skipped }. The delimiter is worked out from the first lines; quotes are understood.
function parseCsv(text){
  text=String(text).replace(/^\uFEFF/,"");
  const head=text.split(/\r?\n/,5).filter(Boolean), sep=[",",";","\t"].map(s=>[s,head.reduce((n,l)=>n+l.split(s).length,0)]).sort((a,b)=>b[1]-a[1])[0][0];
  const cut=line=>{ if(!line.includes('"')) return line.split(sep).map(s=>s.trim());
    const out=[]; let v="", q=false; for(let i=0;i<line.length;i++){ const c=line[i]; if(q){ if(c==='"'){ if(line[i+1]==='"'){v+='"';i++;} else q=false; } else v+=c; } else if(c==='"') q=true; else if(c===sep){out.push(v.trim()); v="";} else v+=c; } out.push(v.trim()); return out; };
  const lines=text.split(/\r?\n/).filter(l=>l.trim()&&!/^\s*#/.test(l)); if(!lines.length) throw new Error("The file is empty.");
  const first=cut(lines[0]), hasHead=first.some(v=>v!==""&&isNaN(num(v))), names=first.map((v,i)=>(hasHead&&v?v:`column ${i+1}`).slice(0,60));
  if(names.length>200) throw new Error("More than 200 columns: is this a log?");
  const body=hasHead?lines.slice(1):lines; if(body.length>MAX_ROWS) throw new Error(`More than ${MAX_ROWS.toLocaleString("en-US")} rows. Cut the log into parts first.`);
  const cols=names.map(()=>new Float64Array(body.length)); let rows=0, skipped=0;
  for(const l of body){ const v=cut(l).map(num); if(v.every(isNaN)){skipped++; continue;} names.forEach((_,i)=>{cols[i][rows]=i<v.length?v[i]:NaN;}); rows++; }
  if(!rows) throw new Error("No row in this file has a number in it.");
  return {names,cols:cols.map(c=>c.subarray(0,rows)),rows,skipped};
}
// one line of Serial.println: "a:1,b:2", "a: 1, b = 2", "1,2,3" or "1 2 3" → [[name, value], …]; words alone give []
function serialLine(line){
  return String(line).trim().replace(/\s*([:=])\s*/g,"$1").split(/[,\t;]+|\s+(?=[-+\d.])/).slice(0,12).map((p,i)=>{ const m=/^(?:([^:=]{1,30})[:=])?\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)\s*[a-z%°]{0,4}$/i.exec(p.trim()); return m?[(m[1]||`value ${i+1}`).trim(),Number(m[2])]:null; }).filter(Boolean);
}
const csvCell=v=>/[",\n]/.test(String(v))?`"${String(v).replace(/"/g,'""')}"`:String(v);
const toCsv=(names,rows)=>[names,...rows].map(r=>r.map(v=>v==null||Number.isNaN(v)?"":csvCell(v)).join(",")).join("\r\n")+"\r\n";

/* ---------- step response: how a controlled thing answers when its target jumps ---------- */
// t and y are the log; `at` is when the target changed, `target` what it changed to. Times come back in t's unit.
function stepResponse(t,y,{at=t[0],target,band=.02}={}){
  const P=[]; for(let i=0;i<t.length;i++) if(!isNaN(t[i])&&!isNaN(y[i])) P.push([t[i],y[i]]);
  const before=P.filter(p=>p[0]<at), after=P.filter(p=>p[0]>=at); if(after.length<5) throw new Error("Fewer than five readings after the step.");
  const mean=a=>a.reduce((s,p)=>s+p[1],0)/a.length, y0=before.length?mean(before.slice(-20)):after[0][1], tail=after.slice(-Math.max(3,Math.ceil(after.length*.1))), end=mean(tail);
  const goal=target==null||isNaN(target)?end:target, jump=goal-y0; if(Math.abs(jump)<1e-9) throw new Error("The target is the same as the starting value, so there is no step to measure.");
  const part=v=>(v-y0)/jump;                                  // 0 at the start, 1 at the target
  const reach=k=>{ for(let i=0;i<after.length;i++) if(part(after[i][1])>=k){ if(!i) return after[0][0]; const a=after[i-1], b=after[i], pa=part(a[1]), pb=part(b[1]); return pb===pa?b[0]:a[0]+(b[0]-a[0])*(k-pa)/(pb-pa); } return null; };
  const t10=reach(.1), t90=reach(.9); let peak=after[0]; for(const p of after) if(part(p[1])>part(peak[1])) peak=p;
  let out=-1; after.forEach((p,i)=>{ if(Math.abs(part(p[1])-1)>band) out=i; });
  return {start:y0,target:goal,end,rise:t10==null||t90==null?null:t90-t10,t10,t90,overshoot:Math.max(0,(part(peak[1])-1)*100),peakAt:peak[0],peak:peak[1],settle:out===after.length-1?null:(out<0?after[0][0]:after[out+1][0])-at,error:goal-end,band};
}

/* ---------- calendar file (RFC 5545): whole days only ---------- */
function ics(events,name,now=new Date()){
  const E=s=>String(s).replace(/[\\;,]/g,m=>"\\"+m).replace(/\r?\n/g,"\\n"), B=s=>new TextEncoder().encode(s).length;
  const fold=l=>{ const out=[]; let cur=""; for(const c of l){ if(B(cur+c)>(out.length?74:75)){out.push(cur); cur=c;} else cur+=c; } out.push(cur); return out.join("\r\n "); };
  const day=s=>s.replace(/-/g,""), next=s=>{const d=new Date(s+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+1); return day(d.toISOString().slice(0,10));}, stamp=now.toISOString().replace(/[-:]|\.\d+/g,"");
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//RIHITOS-JOURNAL//Dates//EN","CALSCALE:GREGORIAN","X-WR-CALNAME:"+E(name),
    ...events.filter(e=>isDay(e.date)).flatMap(e=>["BEGIN:VEVENT",`UID:${String(e.id).replace(/[^\w-]/g,"")}@rihitos-journal`,"DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+day(e.date),"DTEND;VALUE=DATE:"+next(e.date),"SUMMARY:"+E(e.title),...(e.note?["DESCRIPTION:"+E(e.note)]:[]),"TRANSP:TRANSPARENT","END:VEVENT"]),
    "END:VCALENDAR"].map(fold).join("\r\n")+"\r\n";
}

/* ---------- QR code: bytes, error correction M, versions 1 to 10 (up to 213 characters) ---------- */
function qr(text){
  const data=[...new TextEncoder().encode(text)], ECC=[0,10,16,26,18,24,16,18,22,22,26], BLK=[0,1,1,1,2,2,4,4,4,5,5], ALL=[0,26,44,70,100,134,172,196,242,292,346];
  const cap=v=>ALL[v]-ECC[v]*BLK[v]; let v=1; while(v<=10&&data.length+(v>9?3:2)>cap(v)) v++; if(v>10) throw new Error("Too long for this label.");
  const bits=[], put=(x,n)=>{for(let i=n-1;i>=0;i--) bits.push(x>>i&1);}; put(4,4); put(data.length,v>9?16:8); data.forEach(b=>put(b,8));
  put(0,Math.min(4,cap(v)*8-bits.length)); while(bits.length%8) bits.push(0); const words=[]; for(let i=0;i<bits.length;i+=8) words.push(parseInt(bits.slice(i,i+8).join(""),2)); for(let p=0xEC;words.length<cap(v);p^=0xFD) words.push(p);
  // Reed-Solomon over GF(256)
  const mul=(a,b)=>{let z=0; for(let i=7;i>=0;i--){z=z<<1^(z>>7)*0x11D; z^=(b>>i&1)*a;} return z&255;}, ec=ECC[v];
  const gen=new Array(ec).fill(0); gen[ec-1]=1; let r=1; for(let i=0;i<ec;i++){ for(let j=0;j<ec;j++){gen[j]=mul(gen[j],r); if(j+1<ec) gen[j]^=gen[j+1];} r=mul(r,2); }
  const rest=d=>{const o=new Array(ec).fill(0); for(const b of d){const f=b^o.shift(); o.push(0); gen.forEach((g,i)=>{o[i]^=mul(g,f);});} return o;};
  const nb=BLK[v], short=Math.floor(cap(v)/nb), longFrom=nb-cap(v)%nb, D=[], C=[]; for(let i=0,k=0;i<nb;i++){const n=short+(i>=longFrom?1:0), d=words.slice(k,k+n); k+=n; D.push(d); C.push(rest(d));}
  const all=[]; for(let i=0;i<=short;i++) D.forEach(d=>{if(i<d.length) all.push(d[i]);}); for(let i=0;i<ec;i++) C.forEach(c=>all.push(c[i]));
  const S=17+4*v, M=Array.from({length:S},()=>new Array(S).fill(0)), F=Array.from({length:S},()=>new Array(S).fill(false)), set=(x,y,on)=>{ if(x>=0&&y>=0&&x<S&&y<S){M[y][x]=on?1:0; F[y][x]=true;} };
  for(let i=0;i<S;i++){set(6,i,i%2===0); set(i,6,i%2===0);}
  [[3,3],[S-4,3],[3,S-4]].forEach(([cx,cy])=>{for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){const k=Math.max(Math.abs(dx),Math.abs(dy)); set(cx+dx,cy+dy,k!==2&&k!==4);}});
  const pos=v===1?[]:v<7?[6,S-7]:[6,[22,24,26,28][v-7],S-7];
  pos.forEach((x,i)=>pos.forEach((y,j)=>{ if((!i&&!j)||(!i&&j===pos.length-1)||(i===pos.length-1&&!j)) return; for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++) set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1); }));
  const format=m=>{ let q=m; for(let i=0;i<10;i++) q=q<<1^(q>>9)*0x537; const b=(m<<10|q)^0x5412, g=i=>b>>i&1;   // level M is 00
    for(let i=0;i<=5;i++) set(8,i,g(i)); set(8,7,g(6)); set(8,8,g(7)); set(7,8,g(8)); for(let i=9;i<15;i++) set(14-i,8,g(i));
    for(let i=0;i<8;i++) set(S-1-i,8,g(i)); for(let i=8;i<15;i++) set(8,S-15+i,g(i)); set(8,S-8,1); };
  format(0);
  if(v>=7){ let q=v; for(let i=0;i<12;i++) q=q<<1^(q>>11)*0x1F25; const b=v<<12|q; for(let i=0;i<18;i++){const a=S-11+i%3, c=Math.floor(i/3); set(a,c,b>>i&1); set(c,a,b>>i&1);} }
  let i=0; for(let right=S-1;right>=1;right-=2){ if(right===6) right=5; for(let k=0;k<S;k++) for(let j=0;j<2;j++){const x=right-j, y=(right+1&2)===0?S-1-k:k; if(!F[y][x]&&i<all.length*8){M[y][x]=all[i>>3]>>(7-(i&7))&1; i++;}} }
  const MASK=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
  const flip=m=>{for(let y=0;y<S;y++) for(let x=0;x<S;x++) if(!F[y][x]&&MASK[m](x,y)===0) M[y][x]^=1;};
  const score=()=>{ let n=0, dark=0; const line=g=>{ for(let a=0;a<S;a++){ let run=1, s=""; for(let b=0;b<S;b++){const c=g(a,b); s+=c; if(b&&c===g(a,b-1)){run++; if(run===5) n+=3; else if(run>5) n++;} else run=1;} s="0000"+s+"0000"; for(const p of ["00001011101","10111010000"]) for(let k=s.indexOf(p);k>=0;k=s.indexOf(p,k+1)) n+=40; } };
    line((a,b)=>M[a][b]); line((a,b)=>M[b][a]); for(let y=0;y<S;y++) for(let x=0;x<S;x++){dark+=M[y][x]; if(x&&y&&M[y][x]===M[y-1][x]&&M[y][x]===M[y][x-1]&&M[y][x]===M[y-1][x-1]) n+=3;} return n+Math.floor(Math.abs(dark*20-S*S*10)/(S*S))*10; };
  let best=0, low=Infinity; for(let m=0;m<8;m++){flip(m); format(m); const s=score(); if(s<low){low=s; best=m;} flip(m);} flip(best); format(best); return M;
}

/* ---------- hours, dates, batteries, weather ---------- */
// daily: {day:{s:{slot:activity}}} → totals only, by activity and by phase (days outside every phase count as "Between phases")
function hoursTotals(daily,slotMin,acts,phases){
  const by=acts.map(a=>[a[0],0]), ph=phases.map(p=>[p.name,0]); let gap=0, all=0, days=0;
  for(const [day,x] of Object.entries(daily||{})){ const s=Object.values((x||{}).s||{}); if(!isDay(day)||!s.length) continue; const h=s.length*slotMin/60; all+=h; days++; s.forEach(a=>{if(by[a]) by[a][1]+=slotMin/60;}); const i=phases.findIndex(p=>p.start<=day&&day<=p.end); if(i<0) gap+=h; else ph[i][1]+=h; }
  if(gap) ph.push(["Between phases",gap]); return {all,days,by,ph};
}
// planned against actual finish → days late (negative is early), or null when there is no actual date
const slip=(due,done)=>isDay(due)&&isDay(done)?dayGap(due,done):null;
// Open-Meteo gives gusts, rain and its chance for the hour that ENDS at a time, and the wind at that moment. So the hour that
// starts at `t` takes those three from the next row, and the stronger of its two winds.
const hours=h=>h.time.slice(0,-1).map((t,i)=>{ const at=k=>(h[k]||[])[i], next=k=>(h[k]||[])[i+1]??null, a=at("wind_speed_10m"), b=next("wind_speed_10m");
  return {t:+t,wind:a==null||b==null?null:Math.max(a,b),gust:next("wind_gusts_10m"),rain:next("precipitation"),chance:next("precipitation_probability"),sun:at("is_day")}; });
// one hour of forecast against the limits; a limit left empty is not judged, and with none set there is no answer at all
function judge(hour,limits){
  const bad=[], none=[]; let used=0;
  for(const [k,label,unit] of [["wind","wind","m/s"],["gust","gusts","m/s"],["rain","rain","mm"],["chance","chance of rain","%"]]){ const lim=num(limits[k]); if(isNaN(lim)) continue; used++; if(hour[k]==null||isNaN(hour[k])) none.push(label); else if(hour[k]>lim) bad.push(`${label} ${hour[k]} ${unit}, limit ${lim}`); }
  return {go:!used?null:bad.length?false:none.length?null:true,why:!used?["no limits set"]:bad.length?bad:none.map(n=>`no figure for ${n}`)};
}
// a battery's record: [{id, day, kind:"cycle"|"store"|"check", mv?, mohm?, mah?}] against the owner's own limits
function battery(b,log,rule){
  const L=log.slice().sort((x,y)=>x.day.localeCompare(y.day)||String(x.id||"").localeCompare(String(y.id||"")))   /* an id starts with the time it was made */, ohm=L.filter(x=>x.mohm>0), first=ohm[0], last=ohm.at(-1), cap=L.filter(x=>x.kind==="check"&&x.mah>0).at(-1)   /* a top-up after normal use says nothing about capacity */, cycles=(num(b.startCycles)||0)+L.filter(x=>x.kind==="cycle").length, why=[];
  if(b.damaged) why.push("marked as swollen or damaged");
  if(rule.cycles&&cycles>=rule.cycles) why.push(`${cycles} cycles, your limit is ${rule.cycles}`);
  const grow=first&&last&&ohm.length>1?last.mohm/first.mohm:null; if(rule.ohm&&grow>=rule.ohm) why.push(`resistance is ${grow.toFixed(1)} times the first reading, your limit is ${rule.ohm}`);
  const left=cap&&b.mah>0?cap.mah/b.mah*100:null; if(rule.cap&&left!=null&&left<rule.cap) why.push(`holds ${Math.round(left)}% of its rated capacity, your limit is ${rule.cap}%`);
  const rest=L.filter(x=>x.mv>0).at(-1); return {cycles,grow,left,lastDay:L.at(-1)?.day||null,cellV:rest&&b.cells>0?rest.mv/1000/b.cells:null,retire:why.length>0,why};
}
// a DOI out of a link, a citation or on its own. Old ones may hold < > and brackets: kept when the DOI stands alone or the brackets pair up
const doi=s=>{ let t=String(s||"").trim(); try{t=decodeURIComponent(t);}catch(e){} const alone=/^(?:doi:\s*|https?:\/\/(?:dx\.)?doi\.org\/)?10\.\S+$/i.test(t), m=(alone?/\b(10\.\d{4,9}\/[^\s"]{1,200})/:/\b(10\.\d{4,9}\/[^\s"<>]{1,200})/).exec(t); if(!m) return null;
  let d=m[1]; const n=c=>d.split(c).length; while(/[.,;)\]]$/.test(d)&&!(d.endsWith(")")&&n("(")>=n(")"))&&!(d.endsWith("]")&&n("[")>=n("]"))) d=d.slice(0,-1); return d; };
// text from Crossref can hold tags and entities: words only
const plain=s=>String(s??"").replace(/<[^>]*>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();

/* ---------- how builds, skills and books hang together: read out of the journal's own words ---------- */
function graph({items,skills,books,buy,phases}){
  const ids=new Set(items.map(i=>i.id)), inText=s=>[...String(s||"").matchAll(/\b([A-Z]{1,2}\d{1,2})\b/g)].map(m=>m[1]).filter(x=>ids.has(x)), edges=[], add=(a,b,why)=>{if(a!==b&&!edges.some(e=>e[0]===a&&e[1]===b)) edges.push([a,b,why]);};
  const main=phases.map(p=>p.k), build=i=>/^[AEPRDX]\d+$/.test(i.id)&&main.includes(i.phase);
  skills.forEach(s=>inText(s.when).forEach(id=>add(s.id,id,"learned for")));
  books.forEach(b=>{ inText(b.when).forEach(id=>add(b.id,id,"read for")); const m=/PH (\d[a-z]?)/.exec(b.when), p=m&&phases.find(x=>x.code==="PH "+m[1]); if(p){const first=items.find(i=>i.phase===p.k&&build(i)); if(first) add(b.id,first.id,"read during "+p.name);} });
  items.filter(i=>!skills.some(k=>k.id===i.id)).forEach(i=>inText(i.desc).forEach(id=>add(id,i.id,"comes before")));   // a skill is learned for a build, never after it
  // builds that share a part bought for them: the earlier one comes first
  const at=Object.fromEntries(items.map((i,k)=>[i.id,k])); buy.forEach(r=>{const l=inText(r[2]).filter(x=>build(items[at[x]])).sort((a,b)=>at[a]-at[b]); l.slice(1).forEach((x,k)=>add(l[k],x,"shares "+r[0]));});
  return edges;
}

/* ---------- what visitors may see ---------- */
const PUBLIC_KINDS=[["progress","Progress by phase, in numbers"],["done","The list of finished items, with dates"],["hours","Hours, as totals only"],["gates","Phase gates and their results"],["weeks","Weekly logs"],["courses","Course reviews"],["notes","Reading notes"],["papers","Papers read"],["contrib","Contributions"],["crash","Crash reports"]];
const PUBLIC_FIELDS={gates:["phase","date","result","video","note"],weeks:["week","from","moved","stuck","next"],courses:["title","by","verdict","why","hours","date"],notes:["book","chapter","note","date"],papers:["doi","title","authors","year","venue","summary","date"],contrib:["kind","title","url","date"],crash:["date","craft","what","cause","change"]};
// ticks: {kind:true}; an entry of a ticked kind also needs its own tick (pub). Only the fields named above are copied.
function snapshot(state,ticks,day){
  const out={v:1,made:day};
  if(ticks.progress) out.progress=state.progress.map(p=>({name:p.name,done:p.done,all:p.all}));
  if(ticks.done) out.done=state.done.map(i=>({id:i.id,title:i.title,date:i.date||""}));
  if(ticks.hours){const r=n=>Math.round(n*10)/10; out.hours={all:r(state.hours.all),by:state.hours.by.map(([n,h])=>[n,r(h)]),ph:state.hours.ph.map(([n,h])=>[n,r(h)])};}
  for(const [k,f] of Object.entries(PUBLIC_FIELDS)) if(ticks[k]) out[k]=Object.values((state.more||{})[k]||{}).filter(x=>x&&!x.del&&x.pub).map(x=>Object.fromEntries(f.filter(n=>x[n]!=null&&x[n]!=="").map(n=>[n,x[n]])));
  return out;
}
const scriptFile=(call,o,note)=>`/* ${note} */\n${call}(${JSON.stringify(o,null,1).replace(/<\//g,"<\\/").replace(/\u2028|\u2029/g," ")});\n`;
return {num,isoDay,isDay,dayGap,weekId,parseCsv,serialLine,toCsv,stepResponse,ics,qr,hoursTotals,slip,hours,judge,battery,doi,plain,graph,PUBLIC_KINDS,PUBLIC_FIELDS,snapshot,scriptFile};
})();
