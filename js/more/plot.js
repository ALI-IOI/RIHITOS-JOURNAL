/* A line plot on a canvas: many readings, several lines, one time axis. Drag to zoom, or use the buttons under it.
   JPlot(label) → {el, set({t, series:[{name,y}], marks:[[x,text]], levels:[[y,text]], unit}, keep), view} */
"use strict";
const JPlot=(()=>{
const {h,fill,btn}=JK, COL=["--accent-ink","--blue","--good","--warn","--crit","--muted"], DASH=[[],[7,4],[2,3]];
const steps=(a,b,n)=>{ const raw=(b-a)/n, p=10**Math.floor(Math.log10(raw)), s=[1,2,5,10].map(k=>k*p).find(k=>k>=raw), out=[]; for(let v=Math.ceil(a/s)*s;v<=b+s*1e-6;v+=s) out.push(Math.abs(v)<s*1e-6?0:v); return out; };
const short=v=>{ const a=Math.abs(v); return v===0?"0":a>=1e6||a<1e-3?v.toExponential(1):String(+v.toPrecision(a>=100?5:4)); };
// first index whose time is at or after x; times only go up (rows that go back in time are dropped when a log is read)
const from=(t,x)=>{let a=0,b=t.length; while(a<b){const m=a+b>>1; t[m]<x?a=m+1:b=m;} return a;};
return function(label,height=280){
  const cv=h("canvas",{class:"p-cv",role:"img","aria-label":label}), g=cv.getContext("2d"), legend=h("div",{class:"p-legend",role:"group","aria-label":"Lines shown"}), read=h("p",{class:"p-read"}), room=h("div",{class:"p-room"},cv);
  let D={t:[],series:[]}, view=null, hide=new Set(), at=null, drag=null, W=0, box={l:52,r:10,t:10,b:26}, wait=0;
  const full=()=>{const t=D.t; return t.length>1&&t[t.length-1]>t[0]?[t[0],t[t.length-1]]:[t[0]||0,(t[0]||0)+1];};
  const zoom=(k,shift=0)=>{ const F=full(), v=view||F, w=Math.min(F[1]-F[0],(v[1]-v[0])*k), c=(v[0]+v[1])/2+(v[1]-v[0])*shift, a=Math.max(F[0],Math.min(F[1]-w,c-w/2)); view=w>=(F[1]-F[0])*.999?null:[a,a+w]; draw(); };
  const bar=h("div",{class:"p-bar",role:"group","aria-label":"Zoom"},btn("Zoom in",()=>zoom(.5),"pt-btn"),btn("Zoom out",()=>zoom(2),"pt-btn"),btn("Earlier",()=>zoom(1,-.5),"pt-btn"),btn("Later",()=>zoom(1,.5),"pt-btn"),btn("Show all",()=>{view=null; draw();},"pt-btn"));
  const el=h("div",{class:"glass p-box"},legend,room,read,bar);
  const v2=x=>box.l+(x-V[0])/(V[1]-V[0])*(W-box.l-box.r), back=px=>V[0]+(px-box.l)/(W-box.l-box.r)*(V[1]-V[0]); let V=[0,1];
  function draw(){ if(!wait) wait=requestAnimationFrame(()=>{wait=0; paint();}); }
  function paint(){
    W=room.clientWidth; if(!W) return; const dpr=devicePixelRatio||1; if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr); cv.height=height*dpr; cv.style.height=height+"px";}
    const css=getComputedStyle(document.documentElement), c=n=>css.getPropertyValue(n).trim(), t=D.t; g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,W,height); g.font=`12px ${c("--f-mono")||"monospace"}`; V=view||full();
    const i0=Math.max(0,from(t,V[0])-1), i1=Math.min(t.length,from(t,V[1])+1), on=D.series.map((s,k)=>[s,k]).filter(([s])=>!hide.has(s.name));
    let lo=Infinity, hi=-Infinity; for(const [s] of on) for(let i=i0;i<i1;i++){const y=s.y[i]; if(y<lo) lo=y; if(y>hi) hi=y;} (D.levels||[]).forEach(([y])=>{lo=Math.min(lo,y); hi=Math.max(hi,y);});
    if(!(hi>=lo)){lo=0; hi=1;} const pad=(hi-lo)*.06||Math.abs(hi)*.1||1; lo-=pad; hi+=pad; const Y=y=>box.t+(hi-y)/(hi-lo)*(height-box.t-box.b);
    g.lineWidth=1; g.strokeStyle=c("--line"); g.fillStyle=c("--muted"); g.textBaseline="middle"; g.textAlign="right";
    for(const y of steps(lo,hi,5)){const p=Math.round(Y(y))+.5; g.beginPath(); g.moveTo(box.l,p); g.lineTo(W-box.r,p); g.stroke(); g.fillText(short(y),box.l-7,p);}
    g.textAlign="center"; g.textBaseline="top"; for(const x of steps(V[0],V[1],Math.max(2,Math.floor(W/110)))){const p=Math.round(v2(x))+.5; g.beginPath(); g.moveTo(p,box.t); g.lineTo(p,height-box.b); g.stroke(); g.fillText(short(x)+(D.unit?" "+D.unit:""),Math.min(p,W-24),height-box.b+7);}
    g.save(); g.beginPath(); g.rect(box.l,box.t,W-box.l-box.r,height-box.t-box.b); g.clip(); g.lineJoin="round";
    for(const [y,text] of D.levels||[]){g.strokeStyle=c("--muted"); g.setLineDash([3,4]); g.beginPath(); g.moveTo(box.l,Y(y)); g.lineTo(W,Y(y)); g.stroke(); g.fillStyle=c("--muted"); g.textAlign="right"; g.textBaseline="bottom"; g.fillText(text,W-box.r-4,Y(y)-2);}
    for(const [s,k] of on){ g.strokeStyle=c(COL[k%6]); g.lineWidth=1.8; g.setLineDash(DASH[Math.floor(k/6)%3]); g.beginPath(); const n=i1-i0, wide=W-box.l-box.r;
      if(n<wide*3){ let pen=false; for(let i=i0;i<i1;i++){const y=s.y[i]; if(y!==y||y==null){pen=false; continue;} pen?g.lineTo(v2(t[i]),Y(y)):g.moveTo(v2(t[i]),Y(y)); pen=true;} }
      else { let px=-1, a=0, b=0; for(let i=i0;i<i1;i++){const y=s.y[i]; if(y!==y||y==null) continue; const p=Math.round(v2(t[i])); if(p!==px){ if(px>=0){g.lineTo(px,Y(a)); g.lineTo(px,Y(b));} px=p; a=b=y; } else {if(y<a) a=y; if(y>b) b=y;}} if(px>=0){g.lineTo(px,Y(a)); g.lineTo(px,Y(b));} }
      g.stroke(); }
    g.setLineDash([]); g.lineWidth=1; let row=0; for(const [x,text] of D.marks||[]){ if(x==null||x<V[0]||x>V[1]) continue; const p=Math.round(v2(x))+.5; g.strokeStyle=c("--fg"); g.beginPath(); g.moveTo(p,box.t); g.lineTo(p,height); g.stroke(); g.fillStyle=c("--fg"); g.textBaseline="top"; g.textAlign=p>W*.7?"right":"left"; g.fillText(text,p+(p>W*.7?-4:4),box.t+3+row++%4*15); }
    if(drag){g.fillStyle=c("--accent-soft"); g.fillRect(Math.min(drag[0],drag[1]),0,Math.abs(drag[1]-drag[0]),height);}
    if(at!=null&&t.length){ const x=back(at), i=Math.max(0,Math.min(t.length-1,from(t,x)-(from(t,x)>0&&x-t[from(t,x)-1]<(t[from(t,x)]??Infinity)-x?1:0))), p=v2(t[i]); g.strokeStyle=c("--muted"); g.beginPath(); g.moveTo(p,box.t); g.lineTo(p,height); g.stroke(); read.textContent=`${short(t[i])}${D.unit?" "+D.unit:""}: `+(on.map(([s])=>`${s.name} ${s.y[i]==null||s.y[i]!==s.y[i]?"no reading":short(s.y[i])}`).join(", ")||"no line shown"); }
    g.restore();
  }
  const px=e=>Math.max(box.l,Math.min(W-box.r,e.clientX-cv.getBoundingClientRect().left));
  cv.addEventListener("pointermove",e=>{at=px(e); if(drag) drag[1]=at; draw();}); cv.addEventListener("pointerleave",()=>{at=null; draw();});
  cv.addEventListener("pointerdown",e=>{ if(e.pointerType==="mouse"&&!e.button&&D.t.length>1){drag=[px(e),px(e)]; cv.setPointerCapture(e.pointerId);} at=px(e); draw(); });
  cv.addEventListener("pointerup",()=>{ if(drag&&Math.abs(drag[1]-drag[0])>8) view=[back(Math.min(...drag)),back(Math.max(...drag))]; drag=null; draw(); });
  new ResizeObserver(draw).observe(room); new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  let names="";
  function set(d,keep){ D=d; if(!keep) view=null; const n=d.series.map(s=>s.name).join("\n"); if(n!==names){ names=n; hide=new Set([...hide].filter(x=>d.series.some(s=>s.name===x)));
      fill(legend,d.series.map((s,k)=>h("label",{class:"p-key"},h("input",{type:"checkbox",checked:!hide.has(s.name),onchange:e=>{e.target.checked?hide.delete(s.name):hide.add(s.name); draw();}}),h("i",{style:`border-top:3px ${["solid","dashed","dotted"][Math.floor(k/6)%3]} var(${COL[k%6]})`}),s.name))); }
    draw(); }
  return {el,set,draw,short,get view(){return view;}};
};
})();
