/* A wiring diagram whose parts are the wokwi-elements (vendor/parts.js) and whose wires can be pointed at, and the simulated
   Uno (vendor/avr.js) running a build's real compiled program in it. The diagram is data: "example" in data/builds/<id>.js. */
"use strict";
const JWire=(()=>{
const {h,btn,note}=JK;
const nameOf=p=>p.name||{"wokwi-led":"LED "+(+p.id.slice(3)+1),"wokwi-resistor":"Resistor "+(+p.id.slice(1)+1),"wokwi-pushbutton":"Button"}[p.el]||p.id;
// a chip in its socket, seen from above; `pins` runs along the top edge from the left, then along the bottom edge
function chip(p){
  const n=p.pins.length/2, w=n*26, H=62, pins=p.pins.map((name,i)=>({name,x:13+26*(i%n),y:i<n?0:H}));
  const el=h("svg:svg",{width:w,height:H,viewBox:`0 0 ${w} ${H}`,class:"w-chip"},h("svg:rect",{x:2,y:9,width:w-4,height:H-18,rx:2}),h("svg:text",{x:w/2,y:H/2+4,class:"w-chip-n"},p.label),
    pins.map(q=>[h("svg:rect",{x:q.x-3,y:q.y?H-9:0,width:6,height:9,class:"w-leg"}),h("svg:text",{x:q.x,y:q.y?H-13:18,class:"w-pin-n"},q.name)]));
  el.pinInfo=pins; el.label=t=>{el.querySelector(".w-chip-n").textContent=t;}; return el;
}
// a route: "y158 x20" = straight down (or up) to y 158, across to x 20, then the shortest square way to the end
function route([x,y],via,[X,Y]){
  const P=[[x,y]]; let last=""; for(const s of String(via||"").split(" ").filter(Boolean)){ const v=+s.slice(1); last=s[0]; if(last==="y") y=v; else x=v; P.push([x,y]); }
  if(last==="y") P.push([X,y]); else if(last==="x") P.push([x,Y]); P.push([X,Y]); return P;
}
function diagram(w){
  const [W,H]=w.size, els={}, at={}, svg=h("svg:svg",{class:"w-wires",viewBox:`0 0 ${W} ${H}`,width:W,height:H,"aria-hidden":"true"}), stage=h("div",{class:"w-stage",style:`width:${W}px;height:${H}px`});
  for(const p of w.parts){ const el=p.el==="chip"?chip(p):document.createElement(p.el); for(const [k,v] of Object.entries(p.attrs||{})) el.setAttribute(k,v);
    el.style.cssText=`position:absolute;left:${p.x}px;top:${p.y}px;transform-origin:0 0;${p.rot?`transform:rotate(${p.rot}deg);`:""}`; els[p.id]=el; at[p.id]=p; stage.append(el); }
  stage.append(svg);
  const pin=ref=>{ const [id,name]=ref.split(":"), p=at[id], q=els[id].pinInfo.find(x=>x.name===name); if(!q) throw new Error("No pin "+ref); const t=(p.rot||0)*Math.PI/180; return [p.x+q.x*Math.cos(t)-q.y*Math.sin(t),p.y+q.x*Math.sin(t)+q.y*Math.cos(t)]; };
  const say=ref=>{const [id,name]=ref.split(":"); return at[id].el==="wokwi-led"?`${nameOf(at[id])}, ${name==="A"?"long leg (+)":"short leg (−)"}`:at[id].el==="wokwi-pushbutton"||at[id].el==="wokwi-resistor"?`${nameOf(at[id])}, leg ${name[0]}`:`${nameOf(at[id])}, pin ${name.replace(/\.\d$/,"")}`;};
  const tell=h("p",{class:"w-tell",role:"status"},"Point at a wire, or choose a row below."), list=[];
  const mark=i=>{ list.forEach((x,k)=>{x.g.classList.toggle("on",k===i); x.row.classList.toggle("on",k===i);}); svg.classList.toggle("some",i>=0); if(i>=0){svg.append(list[i].g); const [a,b,,,why]=w.wires[i]; tell.textContent=`${say(a)} to ${say(b)}. ${why}.`;} };
  const body=h("tbody"); w.wires.forEach(([a,b,via,color,why,inline],i)=>{
    const P=route(pin(a),via,pin(b)), path="M"+P.map(q=>q.map(n=>+n.toFixed(1)).join(" ")).join("L"), mid=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2];
    const g=h("svg:g",{class:"w-wire",style:`--w:${color}`},h("svg:path",{d:path,class:"w-case"}),h("svg:path",{d:path,class:"w-core"}),inline?h("svg:rect",{x:mid[0]-3.5,y:mid[1]-7,width:7,height:14,class:"w-inline"}):null,P.length?[P[0],P.at(-1)].map(q=>h("svg:circle",{cx:q[0],cy:q[1],r:2.6})):null,h("svg:path",{d:path,class:"w-hit",onpointerenter:()=>mark(i),onclick:()=>mark(i)}));
    svg.append(g); const row=h("tr",null,h("td",null,h("button",{type:"button",class:"w-pick",onclick:()=>mark(i),onfocus:()=>mark(i),onpointerenter:()=>mark(i)},h("i",{style:`--w:${color}`}),say(a))),h("td",null,say(b)),h("td",null,why+(inline?` (${inline})`:""))); body.append(row); list.push({g,row}); });
  const box=h("div",{class:"w-box"},stage), fit=()=>{const k=Math.min(1.35,box.clientWidth/W); if(k>0){stage.style.transform=`scale(${k})`; box.style.height=H*k+"px"; stage.style.left=Math.max(0,(box.clientWidth-W*k)/2)+"px";}}; new ResizeObserver(fit).observe(box);
  return {els,box:h("div",{class:"glass w-card"},box,tell),table:h("details",{class:"w-list"},h("summary",null,`All ${w.wires.length} connections as a table`),h("div",{class:"mini-wrap"},h("table",{class:"mini"},h("thead",null,h("tr",null,h("th",null,"From"),h("th",null,"To"),h("th",null,"Why"))),body)))};
}

/* ---------- the circuits: how the parts answer the Uno's pins. Each returns { controls, change(), frame() } ---------- */
const CIRCUIT={
  a1(m){
    const LED=[11,10,9,8]; let bounce=true;
    const press=on=>{ m.els.button.pressed=on; const t=m.uno.ms(); m.queue.length=0; m.at(t,2,!on); if(bounce) [[.8,on],[1.7,!on],[2.6,on],[4.1,!on]].forEach(([d,v])=>m.at(t+d,2,v)); };   // a contact that chatters for 4 ms, then settles
    const down=()=>press(true), up=()=>{ if(m.els.button.pressed) press(false); };
    m.els.button.addEventListener("button-press",down); m.els.button.addEventListener("button-release",up);
    const key=h("button",{type:"button",class:"btn-ghost",onpointerdown:down,onpointerup:up,onpointerleave:up,onkeydown:e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault(); down();}},onkeyup:e=>{if(e.key===" "||e.key==="Enter") up();}},"Hold the button");
    return {controls:[key,h("label",{class:"m-check"},h("input",{type:"checkbox",checked:true,onchange:e=>{bounce=e.target.checked;}}),"The contacts bounce")],reset(){m.uno.drive(2,true); m.els.button.pressed=false;},change(){},frame(){LED.forEach((p,i)=>{m.els["led"+i].value=m.uno.pin(p)==="high";});}};
  },
  a2(m){
    const hi=p=>()=>m.uno.pin(p)==="high"; let c; const out=h("output",{class:"w-out"},"00000000");
    return {controls:[h("span",{class:"w-read"},"On the outputs: ",out)],reset(){c=AvrSim.shift595({data:hi(11),clock:hi(12),latch:hi(8)});},change(){c.update();},frame(){for(let i=0;i<8;i++) m.els["led"+i].value=!!(c.out>>(7-i)&1); const t=c.out.toString(2).padStart(8,"0"); if(out.textContent!==t) out.textContent=t;}};
  },
  a3(m){
    const PIN=[0,7,6,5,4,3,2,0,13,12,11,10,9,8]; let type="74HC00", dead=-1, busy=false;
    const settle=()=>{ if(busy) return; busy=true; for(const [p,v] of AvrSim.gateOutputs(type,q=>m.uno.pin(PIN[q])==="high",dead)) m.uno.drive(PIN[p],v); busy=false; };
    const opts=Object.entries(AvrSim.LOGIC), put=h("select",{onchange:e=>{[type,dead]=[e.target.value.slice(0,6),e.target.value.endsWith("x")?1:-1]; name(); settle();}},opts.map(([k,c])=>h("option",{value:k},`${k}, ${c.name}`)),h("option",{value:"74HC00x"},"74HC00 with gate 2 dead"));
    const ask=h("select",null,opts.map(([k,c])=>h("option",{value:k.slice(4)},`${k}, ${c.name}`))), name=()=>m.els.chip.label(type+(dead>=0?" (faulty)":""));
    return {controls:[h("label",{class:"w-sel"},"In the socket",put),h("label",{class:"w-sel"},"Test it as",ask),btn("Run the test",()=>{m.start(); m.uno.say(ask.value+"\n");})],reset(){name(); settle();},change:settle,frame(){}};
  },
};

/* the simulator: the diagram, Run, the circuit's own controls, the serial output, and a place for your own .hex */
function simulator(ex,program){
  const d=diagram(ex.wiring), m={els:d.els,queue:[],at(t,pin,on){m.queue.push([t,pin,on]);}}, serial=h("pre",{class:"w-serial",role:"region",tabindex:"0","aria-label":"Serial output"}), speed=h("span",{class:"w-speed"}), err=h("p",{class:"m-warn",role:"alert"});
  let hex=program.hex, raf=0, last=0, text="", shown="", c=null, seenMs=0, seenAt=0;
  const make=()=>{ const uno=AvrSim.createUno(hex,{onSerial:s=>{text=(text+s).slice(-6000);},onChange:()=>{if(m.uno===uno) c.change();}}); m.uno=uno; m.queue.length=0; text=""; c.reset(); c.frame(); paint(); };
  const paint=()=>{ if(text!==shown){shown=text; const end=serial.scrollTop+serial.clientHeight>=serial.scrollHeight-8; serial.textContent=text; if(end) serial.scrollTop=serial.scrollHeight;} };
  const step=(ms,budget)=>{ const end=m.uno.ms()+ms, t0=performance.now(); while(m.queue.length&&m.queue[0][0]<=end){const [t,p,v]=m.queue.shift(); if(t>m.uno.ms()) m.uno.run(t-m.uno.ms(),budget); m.uno.drive(p,v);} m.uno.run(Math.max(0,end-m.uno.ms()),Math.max(2,budget-(performance.now()-t0))); };
  const frame=n=>{ raf=requestAnimationFrame(frame); const dt=Math.min(60,n-last||16); last=n; step(dt,13); c.frame(); paint(); const led=m.els.uno; if("led13" in led) led.led13=m.uno.pin(13)==="high";
    if(n-seenAt>900){ if(seenAt) speed.textContent=`${Math.min(100,Math.round((m.uno.ms()-seenMs)/(n-seenAt)*100))}% of real speed`; seenAt=n; seenMs=m.uno.ms(); } };
  const start=()=>{ if(raf) return; last=performance.now(); seenAt=0; raf=requestAnimationFrame(frame); go.textContent="Pause"; }, stop=()=>{cancelAnimationFrame(raf); raf=0; go.textContent="Run"; speed.textContent="Paused";};
  m.start=start; const go=btn("Run",()=>raf?stop():start(),"btn-pill");
  c=CIRCUIT[ex.circuit](m); make(); speed.textContent="Not started";
  const own=h("input",{type:"file",accept:".hex",onchange:async e=>{ const f=e.target.files[0]; if(!f) return; err.textContent=""; const was=hex; try{ if(f.size>2e5) throw new Error("This file is too big for an Uno program."); hex=await f.text(); make(); start(); }catch(x){hex=was; err.textContent=x.message;} e.target.value=""; }});
  const el=h("div",{class:"w-sim"},d.box,h("div",{class:"w-side"},h("p",{class:"w-try"},ex.try),h("div",{class:"w-ctl"},go,btn("Start over",()=>{make(); start();}),speed),h("div",{class:"w-ctl"},c.controls),h("h3",null,"Serial output"),serial,h("details",null,h("summary",null,"Run your own program in this circuit"),note("Compile a sketch for the Uno (in the Arduino IDE: Sketch, Export Compiled Binary) and open its .hex file. It runs in this page and goes nowhere else."),h("label",{class:"m-file"},"Open a .hex file",own),btn("Back to the example",()=>{hex=program.hex; err.textContent=""; make();}),err)),d.table);
  return {el,stop,m,start};
}
return {simulator};
})();
