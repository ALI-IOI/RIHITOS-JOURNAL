/* Bench: a live serial plotter, and a log viewer with step response and tilt replay. Files and readings stay in this page. */
"use strict";
(()=>{
const {h,fill,btn,head,note,empty,tabs,download}=JK, MAX=20000, FILE_MAX=40e6;
const short=v=>v==null||Number.isNaN(v)?"none":String(+v.toPrecision(4));
const pick=(label,list,v,fn,at)=>h("label",null,label,h("select",Object.assign({onchange:e=>fn(e.target.value)},at),list.map(([k,t])=>h("option",{value:k,selected:String(k)===String(v)},t))));

/* ---------- the serial port ---------- */
function serial(){
  const el=h("section",null,head("Serial plotter","Straight from the board’s USB port"));
  const how=h("details",{class:"m-help"},h("summary",null,"What the board should send"),h("p",{class:"m-note"},"One line of numbers per reading, with ",h("code",null,"Serial.println"),". Give each a name to get a named line. For example ",h("code",null,"pitch:4.2,target:5.0"),", or plain ",h("code",null,"4.2 5.0"),"."));
  if(!("serial" in navigator)){ el.append(h("p",{class:"note glass"},"This browser can’t read a USB port from a web page. Use Chrome or Edge on a computer (not a phone), and open the journal from its web address rather than from a folder. The log file tab works everywhere."),how); return el; }
  const plot=JPlot("Live readings from the serial port"), says=h("p",{class:"m-warn",role:"alert"}), state=h("span",{class:"w-speed",role:"status"},"Not connected"), tail=h("pre",{class:"w-serial",role:"region",tabindex:"0","aria-label":"Last lines received"});
  let port=null, reader=null, going=false, held=false, T=[], S=new Map(), lines=[], t0=0, dirty=0, baud=115200, secs=30;
  const plug=btn("Connect a board",()=>going?stop():start(),"btn-pill"), hold=btn("Pause the plot",()=>{held=!held; hold.textContent=held?"Resume the plot":"Pause the plot"; if(!held) show();},"btn-ghost",{disabled:true}), send=h("form",{class:"m-line",hidden:true,onsubmit:async e=>{e.preventDefault(); const f=e.target.elements.line; try{const w=port.writable.getWriter(); try{await w.write(new TextEncoder().encode(f.value+"\n"));}finally{w.releaseLock();} f.value="";}catch(x){says.textContent="That line couldn’t be sent.";}}},h("label",null,"Send a line to the board",h("input",{name:"line",maxlength:200,autocomplete:"off"})),h("button",{type:"submit",class:"btn-ghost"},"Send"));
  function add(line){ const v=JL.serialLine(line); lines.push(line.slice(0,200)); if(lines.length>200) lines.splice(0,100);
    if(v.length){ const n=T.length; T.push((performance.now()-t0)/1000); for(const [k,x] of v){ if(!S.has(k)){ if(S.size>=12) continue; S.set(k,new Array(n).fill(NaN)); } S.get(k)[n]=x; } for(const a of S.values()) if(a.length<=n) a[n]=NaN; if(T.length>MAX){T.splice(0,MAX/4); for(const a of S.values()) a.splice(0,MAX/4);} }
    if(!dirty) dirty=requestAnimationFrame(()=>{dirty=0; show();}); }
  function show(){ if(held) return; const cut=T.length&&secs?T.findIndex(t=>t>=T[T.length-1]-secs):0, i=Math.max(0,cut); plot.set({t:T.slice(i),series:[...S].map(([name,y])=>({name,y:y.slice(i)})),unit:"s"},true); tail.textContent=lines.slice(-40).join("\n"); tail.scrollTop=tail.scrollHeight; if(going) state.textContent=`${T.length} readings${T.length===0&&lines.length?", no numbers in the lines yet":""}`; }
  async function start(){
    says.textContent=""; try{port=await navigator.serial.requestPort();}catch(e){ if(e.name!=="NotFoundError") says.textContent="The browser didn’t allow the port: "+e.message; return; }
    try{await port.open({baudRate:baud});}catch(e){says.textContent="The port wouldn’t open. Close the Arduino Serial Monitor and anything else using it, then try again."; port=null; return;}
    going=true; T=[]; S=new Map(); lines=[]; t0=performance.now(); plug.textContent="Disconnect"; hold.disabled=false; send.hidden=false; state.textContent="Connected, waiting for a line"; const dec=new TextDecoder(); let buf="";
    try{ while(going&&port.readable){ reader=port.readable.getReader(); try{ for(;;){ const {value,done}=await reader.read(); if(done) break; buf+=dec.decode(value,{stream:true}); const ls=buf.split("\n"); buf=ls.pop().slice(-2000); ls.forEach(l=>{if(l.trim()) add(l.replace(/\r$/,""));}); } } finally{ reader.releaseLock(); } if(!going) break; } }
    catch(e){ if(going) says.textContent="The board was unplugged or stopped answering. What it sent is still here."; }
    await port?.close().catch(()=>{}); port=null; going=false; plug.textContent="Connect a board"; hold.disabled=true; send.hidden=true; state.textContent=`Disconnected, ${T.length} readings kept`;
  }
  async function stop(){ going=false; try{await reader?.cancel();}catch(e){} }
  el.append(h("div",{class:"m-line"},plug,pick("Speed (baud)",[9600,19200,38400,57600,115200,230400,500000,1000000].map(x=>[x,x]),baud,v=>{baud=+v;}),pick("Show the last",[[10,"10 s"],[30,"30 s"],[120,"2 min"],[0,"everything kept"]],secs,v=>{secs=+v; show();}),hold,btn("Save as CSV",()=>{ if(!T.length){says.textContent="There are no readings to save yet."; return;} download("serial-"+JK.day()+".csv",JL.toCsv(["time_s",...S.keys()],T.map((t,i)=>[t.toFixed(3),...[...S.values()].map(a=>a[i])])),"text/csv"); }),state),says,plot.el,h("h3",{class:"m-h3"},"Last lines received"),tail,send,h("p",{class:"m-note"},`The speed must match Serial.begin in your program. Connecting restarts most Arduino boards. The newest ${MAX.toLocaleString("en-US")} readings are kept, and leaving this page disconnects.`),how);
  plot.set({t:[],series:[],unit:"s"}); el.onleave=stop; return el;
}

/* ---------- log files ---------- */
// a made-up log for trying the tools: a motor told to go to 100 at 1 s, and a craft rocking gently
function example(){ const rows=[]; let y=0, v=0; for(let i=0;i<=1000;i++){ const t=i/100, goal=t>=1?100:0; for(let k=0;k<10;k++){v+=(36*(goal-y)-2*.4*6*v)*.001; y+=v*.001;} rows.push([t.toFixed(2),goal,y.toFixed(2),(18*Math.sin(t*1.3)*Math.min(1,t/3)).toFixed(2),(25*Math.sin(t*.8+.6)*Math.min(1,t/3)).toFixed(2)]); } return JL.toCsv(["time_s","target","speed","pitch_deg","roll_deg"],rows); }
const UNIT={s:1,ms:1e-3,us:1e-6,row:1};
function logs(){
  const el=h("section",null,head("Log file","A CSV from an SD card, a serial capture or a flight log export")), says=h("p",{class:"m-warn",role:"alert"}), room=h("div"); let L=null, stopTilt=()=>{};
  const load=(text,name)=>{ stopTilt(); says.textContent=""; try{L=Object.assign(JL.parseCsv(text),{name}); show();}catch(e){L=null; room.replaceChildren(); says.textContent=e.message;} };
  const file=h("input",{type:"file",accept:".csv,.txt,.tsv,.log,text/csv,text/plain",onchange:async e=>{const f=e.target.files[0]; if(!f) return; if(f.size>FILE_MAX){says.textContent=`That file is ${Math.round(f.size/1e6)} MB. The limit is ${FILE_MAX/1e6} MB, so cut it first.`; return;} load(await f.text(),f.name);}});
  el.append(h("div",{class:"m-line"},h("label",{class:"m-file"},"Open a CSV file",file),btn("Try it with an example",()=>{file.value=""; load(example(),"Example log, calculated in this page, not measured");})),note("The file is read inside this page and sent nowhere. The first row can hold the column names."),says,room);
  function show(){
    const N=L.names, guess=N.findIndex(n=>/^(t|time|timestamp|millis|micros|ms|us|sec|seconds)\b|time/i.test(n)); let tc=guess, unit=guess<0?"row":/us\b|micro|µs/i.test(N[guess])?"us":/ms\b|milli/i.test(N[guess])?"ms":"s", on=new Set(N.map((_,i)=>i).filter(i=>i!==tc&&L.cols[i].some(v=>!Number.isNaN(v))).slice(0,6));
    const plot=JPlot(`Plot of ${L.name}`,320), info=h("p",{class:"w-speed"}), step=h("div"), tilt=h("div"), box=h("div",{class:"p-legend",role:"group","aria-label":"Columns to plot"});
    let t, ix;
    function read(){ // times from the first row on; rows that go back in time are left out
      const raw=tc<0?null:L.cols[tc], k=UNIT[unit]; t=[]; ix=[]; let last=-Infinity, base=null; for(let i=0;i<L.rows;i++){ const x=raw?raw[i]:i; if(Number.isNaN(x)||x<last) continue; base??=x; last=x; t.push((x-base)*k); ix.push(i); }
      info.textContent=`${L.name}: ${L.rows.toLocaleString("en-US")} rows, ${N.length} columns`+(L.skipped?`, ${L.skipped} rows without numbers skipped`:"")+(ix.length<L.rows?`, ${L.rows-ix.length} rows out of time order left out`:""); }
    const col=i=>ix.map(k=>L.cols[i][k]), u=()=>unit==="row"?"":"s";
    const draw=keep=>plot.set({t,series:[...on].sort((a,b)=>a-b).map(i=>({name:N[i],y:col(i)})),unit:u()},keep);
    const again=()=>{read(); draw(); steps(); tilts();};
    fill(box,N.map((n,i)=>h("label",{class:"p-key"},h("input",{type:"checkbox",checked:on.has(i),onchange:e=>{ if(e.target.checked&&on.size>=12){e.target.checked=false; says.textContent="Twelve lines at once is the limit."; return;} e.target.checked?on.add(i):on.delete(i); draw(true);}}),n)));
    fill(room,info,h("div",{class:"m-line"},pick("Time column",[[-1,"none: count the rows"],...N.map((n,i)=>[i,n])],tc,v=>{tc=+v; unit=tc<0?"row":unit==="row"?"s":unit; units.querySelector("select").value=unit; again();}),units()),h("details",{class:"m-help",open:N.length<13},h("summary",null,"Columns to plot"),box),plot.el,step,tilt);
    function units(){ const x=pick("Time is in",[["s","seconds"],["ms","milliseconds"],["us","microseconds"],["row","row numbers"]],unit,v=>{unit=v; again();}); units.querySelector=q=>x.querySelector(q); return x; }

    function steps(){
      const cols=N.map((n,i)=>[i,n]).filter(([i])=>i!==tc), byName=re=>cols.find(([,n])=>re.test(n))?.[0]; let goal=byName(/target|set ?point|goal|desired|ref/i)??-1, y=byName(/speed|rpm|actual|measured|value|angle|position/i)??cols.find(([i])=>i!==goal)?.[0]; if(y==null) return step.replaceChildren();
      const p2=JPlot("The step, with the times that were measured on it"), out=h("div",{"aria-live":"polite"}), at=h("input",{type:"number",step:"any",onchange:()=>run()}), to=h("input",{type:"number",step:"any",placeholder:"where it ended",onchange:()=>run()}), end=h("input",{type:"number",step:"any",onchange:()=>run()}); let band=.02;
      // the biggest jump of the target column is the step; the next change of it ends the stretch
      function find(){ at.value=short(t[0]); to.value=""; end.value=short(t.at(-1)); if(goal<0) return; const g=col(goal); let best=0, k=0; for(let i=1;i<g.length;i++) if(Math.abs(g[i]-g[i-1])>best){best=Math.abs(g[i]-g[i-1]); k=i;} if(!best) return; at.value=String(+t[k].toFixed(6)); to.value=short(g[k]); let j=k+1; while(j<g.length&&g[j]===g[k]) j++; if(j<g.length) end.value=String(+t[j-1].toFixed(6)); }
      function run(){ const a=JL.num(at.value), z=JL.num(end.value), Y=col(y), keep=t.map((x,i)=>i).filter(i=>Number.isNaN(z)||t[i]<=z), T=keep.map(i=>t[i]), V=keep.map(i=>Y[i]);
        try{ const r=JL.stepResponse(T,V,{at:Number.isNaN(a)?t[0]:a,target:JL.num(to.value),band}), s=u()?" s":" rows", f=v=>v==null?"not reached":short(v)+s;
          fill(out,h("dl",{class:"m-stats"},[["Rise time",f(r.rise),"from 10% to 90% of the way"],["Overshoot",short(r.overshoot)+"%",r.overshoot?`highest at ${short(r.peakAt)}${s}`:"never went past the target"],["Settling time",r.settle==null?"not settled":f(r.settle),`stays within ${band*100}% of the step`],["Final error",short(r.error),`ended at ${short(r.end)}, target ${short(r.target)}`]].map(([k,v,w])=>h("div",null,h("dt",null,k),h("dd",null,v,h("small",null,w))))));
          p2.set({t:T,series:[{name:N[y],y:V}],levels:[[r.target,"target"]],marks:[[r.t10,"10%"],[r.t90,"90%"],...(r.overshoot?[[r.peakAt,"peak"]]:[]),...(r.settle!=null?[[r.settle+(Number.isNaN(a)?t[0]:a),"settled"]]:[])],unit:u()}); p2.el.hidden=false; }
        catch(e){ fill(out,h("p",{class:"m-warn"},e.message)); p2.el.hidden=true; } }
      fill(step,head("Step response","How the thing answered when its target jumped"),h("div",{class:"m-line"},pick("What was measured",cols,y,v=>{y=+v; run();}),pick("Target column",[[-1,"none: I’ll type it"],...cols],goal,v=>{goal=+v; find(); run();}),h("label",null,`Step happens at (${u()||"row"})`,at),h("label",null,"Target value",to),h("label",null,`Look until (${u()||"row"})`,end),pick("Settled means within",[[.02,"2%"],[.05,"5%"]],band,v=>{band=+v; run();})),out,p2.el); find(); run();
    }

    function tilts(){
      stopTilt(); const cols=N.map((n,i)=>[i,n]).filter(([i])=>i!==tc), byName=re=>cols.find(([,n])=>re.test(n))?.[0]; let r=byName(/roll/i)??-1, p=byName(/pitch/i)??-1, rad=/rad/i.test(N[r]??"")?1:0, rate=1, now=0, raf=0, last=0;
      const sky=h("svg:g"), hor=h("svg:svg",{viewBox:"-100 -100 200 200",class:"p-hor",role:"img","aria-label":"Horizon as seen from the craft"},h("svg:defs",null,h("svg:clipPath",{id:"p-clip"},h("svg:circle",{r:94}))),h("svg:g",{"clip-path":"url(#p-clip)"},sky),h("svg:circle",{r:94,class:"p-ring"}),h("svg:path",{class:"p-me",d:"M-56 0h34l10 10M56 0h-34l-10 10M-2 0h4"}));
      sky.append(h("svg:rect",{x:-300,y:-600,width:600,height:600,class:"p-sky"}),h("svg:rect",{x:-300,y:0,width:600,height:600,class:"p-earth"}),h("svg:path",{class:"p-lines",d:"M-300 0H300"+[-60,-40,-20,20,40,60].map(k=>`M-26 ${k}H26`).join("")}));
      const say=h("p",{class:"w-out",role:"status"}), slide=h("input",{type:"range",min:0,max:1000,value:0,"aria-label":"Place in the log",oninput:e=>{halt(); now=t[0]+(t.at(-1)-t[0])*e.target.value/1000; put();}}), play=btn("Play",()=>raf?halt():go(),"btn-pill"), scene=J.scene;
      const R=()=>r<0?null:L.cols[r], P=()=>p<0?null:L.cols[p];
      function put(){ let a=0,b=t.length; while(a<b){const m=a+b>>1; t[m]<now?a=m+1:b=m;} const i=ix[Math.min(a,t.length-1)], k=rad?1:Math.PI/180, ro=(R()?.[i]||0)*k, pi=(P()?.[i]||0)*k; sky.setAttribute("transform",`rotate(${-ro*180/Math.PI}) translate(0 ${pi*180/Math.PI*2})`); say.textContent=`${short(now)}${u()?" s":""}: roll ${(ro*180/Math.PI).toFixed(1)}°, pitch ${(pi*180/Math.PI).toFixed(1)}°`; slide.value=(now-t[0])/((t.at(-1)-t[0])||1)*1000; J.scene.setAttitude?.(ro,pi); }
      function tick(n){ now+=(n-last)/1000*rate*(u()?1:50); last=n; if(now>=t.at(-1)){now=t.at(-1); put(); halt(); return;} put(); raf=requestAnimationFrame(tick); }
      function go(){ if(now>=t.at(-1)) now=t[0]; play.textContent="Pause"; last=performance.now(); raf=requestAnimationFrame(tick); }
      function halt(){ cancelAnimationFrame(raf); raf=0; play.textContent="Play"; }
      stopTilt=()=>{halt(); J.scene.setAttitude?.(null);};
      const box=h("div",{class:"p-tilt",hidden:r<0&&p<0},hor,h("div",null,say,h("div",{class:"m-line"},play,pick("Speed",[[.5,"half"],[1,"real time"],[2,"2 times"],[5,"5 times"]],1,v=>{rate=+v;}),btn("Let the drone go",()=>stopTilt())),slide,h("p",{class:"m-note"},"The drone at the top of the page tilts the same way while it plays. Roll to the right and nose up count as positive.")));
      now=t[0]; const set=()=>{box.hidden=r<0&&p<0; halt(); if(!box.hidden) put();};
      fill(tilt,head("Tilt replay","Play roll and pitch back on a horizon and on the drone"),h("div",{class:"m-line"},pick("Roll",[[-1,"none"],...cols],r,v=>{r=+v; set();}),pick("Pitch",[[-1,"none"],...cols],p,v=>{p=+v; set();}),pick("Angles are in",[[0,"degrees"],[1,"radians"]],rad,v=>{rad=+v; set();})),box);
      if(r>=0||p>=0){ put(); J.scene.setAttitude?.(null); }
    }
    again();
  }
  el.onleave=()=>stopTilt(); return el;
}
let T;
JMORE.bench={open(host){T=tabs("Bench tools",[{id:"serial",name:"Serial plotter",make:serial},{id:"log",name:"Log file",make:logs}]); host.append(T);},leave(){T?.leave();}};
})();
