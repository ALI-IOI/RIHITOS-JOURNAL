/* Record: weekly log, phase gates, hours, the plan against what happened, a one-page status and a calendar file. */
"use strict";
(()=>{
const {h,fill,btn,head,note,empty,link,nice,rows,list,tabs,day,download}=JK;
const iso=JL.isoDay, add=(s,n)=>{const d=new Date(s+"T00:00:00"); d.setDate(d.getDate()+n); return iso(d);}, monday=s=>add(s,-((new Date(s+"T00:00:00").getDay()+6)%7));
const doneOn=i=>(J.prog[i.id]||{}).d||"", done=()=>ITEMS.filter(i=>J.st(i.id)===2), hrs=n=>`${Math.round(n*10)/10} h`;
const hoursIn=(a,b)=>JL.hoursTotals(Object.fromEntries(Object.entries(J.daily).filter(([k])=>k>=a&&k<=b)),DAILY.slot,DAILY.acts,MAIN);

/* ---------- weekly log ---------- */
const weeks=()=>list({kind:"weeks",title:"Weekly log",small:"What moved, what is stuck, what comes next",add:"Write this week’s log",pub:true,sort:(a,b)=>String(b.from).localeCompare(String(a.from)),fresh:()=>({from:monday(day())}),
  fields:[["from","Any day of the week it is about","date",{req:1}],["moved","What moved","area",{req:1}],["stuck","What is stuck","area",{rows:2}],["next","The next three tasks","area",{rows:3}]],
  extra:f=>{ const says=h("span",{role:"status"}); return h("div",{class:"w4 m-line n-fill"},btn("Fill in from the tracker",()=>{ const v=f.elements.from.value; if(!JL.isDay(v)){says.textContent="Pick a day first."; return;} const a=monday(v), b=add(a,6), xs=done().filter(i=>doneOn(i)>=a&&doneOn(i)<=b), t=hoursIn(a,b).all, open=ITEMS.filter(i=>J.st(i.id)===1).concat(ITEMS.filter(i=>J.st(i.id)===0).sort((x,y)=>x.due.localeCompare(y.due))).slice(0,3);
      const put=(k,s)=>{const el=f.elements[k]; if(s&&!el.value.includes(s)) el.value=[el.value.trim(),s].filter(Boolean).join("\n");}; put("moved",[...xs.map(i=>`${i.id} ${i.title}: done`),t?`${hrs(t)} logged`:""].filter(Boolean).join("\n")); put("next",open.map(i=>`${i.id} ${i.title}`).join("\n")); says.textContent=xs.length||t?"Added what the tracker and the daily page know. Now say it in your words.":"The tracker has nothing finished and no hours for that week."; },"pt-btn"),says); },
  before:o=>{o.from=monday(o.from); o.week=JL.weekId(o.from); return o.from>day()?"That week hasn’t started yet.":null;},
  name:x=>"week "+x.week,row:x=>[h("b",null,`${x.week}, from ${nice(x.from)}`),...[["Moved",x.moved],["Stuck",x.stuck],["Next",x.next]].filter(([,v])=>v).map(([k,v])=>h("span",{class:"n-text"},h("i",{class:"b-k"},k+": "),v))],none:"No week logged yet. Five minutes on Friday is enough."});

/* ---------- gates ---------- */
function gates(){
  const el=h("section"), sum=h("div"), last=k=>rows("gates").filter(x=>x.phase===k).sort((a,b)=>b.date.localeCompare(a.date)||b.u-a.u);
  const draw=()=>fill(sum,h("ul",{class:"m-rows"},MAIN.map(p=>{ const xs=last(p.k), ok=xs.find(x=>x.result==="passed"), now=J.curPhase().k===p.k; return h("li",{class:"ph-"+p.k},h("div",{class:"m-row"},h("b",null,p.name),h("span",null,p.gate),h("small",null,`Planned for ${nice(p.end)}`)),h("span",{class:"tag "+(ok?"best":"")},ok?`Passed ${nice(ok.date)}`:xs.length?`Tried ${xs.length} time${xs.length>1?"s":""}, not passed`:now?"This phase":"Not tried")); })));
  const l=list({kind:"gates",title:"Attempts",small:"A failed one is worth keeping",add:"Log an attempt",pub:true,changed:draw,fresh:()=>({phase:J.curPhase().k,result:"passed"}),
    fields:[["phase","Gate","select",{list:MAIN.map(p=>[p.k,p.name])}],["result","Result","select",{list:[["passed","Passed"],["failed","Failed"]]}],["date","Date","date",{req:1}],["video","Video of the test","url",{}],["note","What happened","area",{rows:2}]],
    before:o=>o.date>day()?"That date is in the future.":null,name:x=>`${(MAIN.find(p=>p.k===x.phase)||{}).name||x.phase}, ${nice(x.date)}`,row:x=>[h("b",null,`${(MAIN.find(p=>p.k===x.phase)||{}).name||x.phase}: ${x.result}`),h("span",null,nice(x.date)),x.note?h("span",{class:"n-text"},x.note):null,x.video?link("Video",x.video):null],none:"No gate tried yet."});
  el.append(head("Phase gates","A phase ends with a test, not with a date"),sum,l); draw(); return el;
}

/* ---------- hours ---------- */
const bars=(rows,max)=>h("table",{class:"r-bars"},h("tbody",null,rows.map(([n,v])=>h("tr",null,h("th",{scope:"row"},n),h("td",{class:"r-track"},h("span",{style:`width:${max?Math.max(0,v/max*100):0}%`})),h("td",null,hrs(v))))));
function hours(){
  const el=h("section"); let span="all";
  const draw=()=>{ const from={all:"0000-00-00",week:add(day(),-6),month:add(day(),-29)}[span], t=hoursIn(from,"9999-12-31"), top=xs=>Math.max(...xs.map(x=>x[1]));
    fill(el,head("Hours","Totals of the blocks ticked on the Daily page"),h("div",{class:"m-line"},h("label",null,"Count",h("select",{onchange:e=>{span=e.target.value; draw(); el.querySelector("select").focus();}},[["all","everything"],["month","the last 30 days"],["week","the last 7 days"]].map(([k,n])=>h("option",{value:k,selected:k===span},n))))),
      t.all?[h("dl",{class:"m-stats"},[["In all",hrs(t.all)],["Days with work",t.days],["A working day",hrs(t.all/t.days)]].map(([k,v])=>h("div",null,h("dt",null,k),h("dd",null,v)))),h("div",{class:"m-two"},h("div",null,h("h3",{class:"m-h3"},"By activity"),bars(t.by,top(t.by))),h("div",null,h("h3",{class:"m-h3"},"By phase"),bars(t.ph,top(t.ph))))]:empty(span==="all"?"No block ticked yet. Tick the ones you worked on the Daily page.":"No block ticked in that time."),btn("Open the Daily page",()=>J.show("daily"))); }; draw(); el.redraw=draw; return el;
}

/* ---------- plan against reality ---------- */
function reality(){
  const el=h("section"); let ph=J.curPhase().k;
  const draw=()=>{ const all=ITEMS.filter(i=>J.st(i.id)!==3), known=all.map(i=>[i,JL.slip(i.due,doneOn(i))]).filter(([i,s])=>J.st(i.id)===2&&s!=null).map(x=>x[1]).sort((a,b)=>a-b), late=all.filter(i=>J.st(i.id)<2&&i.due<day()), xs=all.filter(i=>i.phase===ph), P=PHASES.find(p=>p.k===ph);
    const ends=xs.flatMap(i=>[i.due,doneOn(i)]).concat(P.start,P.end,late.some(i=>i.phase===ph)?day():P.end).filter(JL.isDay).sort(), a=ends[0], w=JL.dayGap(a,ends.at(-1))||1, at=s=>JL.dayGap(a,s)/w*100, days=n=>`${Math.abs(n)} day${Math.abs(n)===1?"":"s"}`;
    fill(el,head("Plan against reality","Planned finish and real finish on one line"),h("dl",{class:"m-stats"},[["Finished with a date",known.length],["Middle slip",known.length?(m=>m===0?"on the day":`${days(m)} ${m>0?"late":"early"}`)(known[Math.floor(known.length/2)]):"nothing yet"],["Open and past the date",late.length]].map(([k,v])=>h("div",null,h("dt",null,k),h("dd",null,v)))),
      h("div",{class:"m-line"},h("label",null,"Show",h("select",{onchange:e=>{ph=e.target.value; draw(); el.querySelector("select").focus();}},PHASES.filter(p=>ITEMS.some(i=>i.phase===p.k)).map(p=>h("option",{value:p.k,selected:p.k===ph},p.name)))),h("span",{class:"r-key"},h("i",{class:"plan"}),"planned ",h("i",{class:"real"}),"finished ",h("i",{class:"now"}),"today")),
      h("p",{class:"m-note"},`The line runs from ${nice(a)} to ${nice(ends.at(-1))}. The finish date is filled in when an item is set to Done; correct it here if you finished on another day.`),
      h("ul",{class:"m-rows"},xs.map(i=>{ const d=doneOn(i), s=J.st(i.id)===2?JL.slip(i.due,d):null, over=J.st(i.id)<2&&i.due<day()?JL.dayGap(i.due,day()):0, word=J.st(i.id)===2?(s==null?"done, date not recorded":s===0?"on the day":`${days(s)} ${s>0?"late":"early"}`):over?`open, ${days(over)} past the date`:"open", end=J.st(i.id)===2?d:over?day():"", x1=at(i.due), x2=end?at(end):x1;
        return h("li",{class:"r-row"},h("div",{class:"m-row"},h("b",null,`${i.id} ${i.title}`),h("span",{class:s>0||over?"f-warn":""},`Planned ${nice(i.due)}: ${word}`)),
          h("div",{class:"r-line","aria-hidden":"true"},end?h("span",{class:"gap"+(x2<x1?" early":""),style:`left:${Math.min(x1,x2)}%;width:${Math.abs(x2-x1)}%`}):null,h("i",{class:"plan",style:`left:${x1}%`}),end?h("i",{class:J.st(i.id)===2?"real":"now",style:`left:${x2}%`}):null),
          J.st(i.id)===2?h("label",{class:"r-date"},h("span",{class:"r-hide"},`Finish date of ${i.id}`),h("input",{type:"date",value:d,max:day(),onchange:e=>{ const v=e.target.value; if(v&&(!JL.isDay(v)||v>day())) return; J.write(i.id,{d:v}); draw(); }})):null); }))); }; draw(); el.redraw=draw; return el;
}

/* ---------- a page for a supervisor, and the dates for a calendar ---------- */
function status(){
  const el=h("section"), pick={hard:true,gates:true,items:false}, month=add(day(),-30), P=J.curPhase(), hr=hoursIn(add(day(),-27),day()), log=rows("weeks",(a,b)=>String(b.from).localeCompare(String(a.from)))[0], says=h("p",{class:"m-warn",role:"status"});
  const recent=done().filter(i=>doneOn(i)>=month).sort((a,b)=>doneOn(b).localeCompare(doneOn(a))), next=ITEMS.filter(i=>J.st(i.id)<2).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,6);
  const sheet=h("article",{class:"r-sheet",id:"r-sheet"},h("h3",null,`${PROFILE.name}: status on ${nice(day())}`),h("p",null,h("b",null,`Now: ${P.name}`),` (${P.dates}). It ends with: ${P.gate}`),
    h("table",null,h("thead",null,h("tr",null,["Phase","Dates","Done","Gate"].map(c=>h("th",null,c)))),h("tbody",null,MAIN.map(p=>{const xs=ITEMS.filter(i=>i.phase===p.k&&J.st(i.id)!==3), g=rows("gates").find(x=>x.phase===p.k&&x.result==="passed"); return h("tr",null,h("td",null,p.name),h("td",null,p.dates),h("td",null,`${xs.filter(i=>J.st(i.id)===2).length} of ${xs.length}`),h("td",null,g?"passed "+nice(g.date):"open"));}))),
    h("div",{class:"r-cols"},h("div",null,h("h4",null,"Finished in the last 30 days"),recent.length?h("ul",null,recent.slice(0,8).map(i=>h("li",null,`${i.id} ${i.title}, ${nice(doneOn(i))}`))):h("p",null,"Nothing recorded."),h("h4",null,"Hours, last 4 weeks"),h("p",null,hr.all?`${hrs(hr.all)}: `+hr.by.filter(x=>x[1]).map(([n,v])=>`${n} ${hrs(v)}`).join(", "):"None recorded.")),
      h("div",null,h("h4",null,"Next, by planned date"),h("ul",null,next.map(i=>h("li",null,`${i.id} ${i.title}, ${nice(i.due)}${i.due<day()?" (past)":""}`))),log&&log.stuck?[h("h4",null,"Stuck"),h("p",{class:"n-text"},log.stuck)]:null)),
    h("h4",null,"Dates that can’t move"),h("p",null,HARD.filter(x=>x[2]>=day()).map(x=>`${x[1]}: ${x[0]}`).join(" · ")));
  const events=()=>[...(pick.hard?HARD.map((x,k)=>({id:"hard-"+k,date:x[2],title:x[1],note:`Window: ${x[0]}. The day is this journal's estimate; check the official page.${x[4]?" "+x[4]:""}`})):[]),...(pick.gates?MAIN.map(p=>({id:"gate-"+p.k,date:p.end,title:`Gate: ${p.name}`,note:p.gate})):[]),...(pick.items?ITEMS.filter(i=>J.st(i.id)<2).map(i=>({id:"item-"+i.id,date:i.due,title:`${i.id} ${i.title}`,note:i.desc})):[])];
  fill(el,head("One-page status","For a supervisor, on paper or as a PDF"),h("div",{class:"m-line"},btn("Print it, or save as PDF",()=>{const r=document.documentElement; r.classList.add("print-sheet"); addEventListener("afterprint",()=>r.classList.remove("print-sheet"),{once:true}); print();},"btn-pill")),sheet,
    head("Dates for your calendar","A file any calendar app can open"),h("div",{class:"m-line"},[["hard","Deadlines"],["gates","Phase gates"],["items","Every open item"]].map(([k,n])=>h("label",{class:"m-check"},h("input",{type:"checkbox",checked:pick[k],onchange:e=>{pick[k]=e.target.checked;}}),n)),btn("Download the calendar file",()=>{const x=events(); if(!x.length){says.textContent="Tick at least one kind."; return;} says.textContent=`${x.length} dates in flight-path.ics. Importing it again updates them in most calendar apps instead of doubling them.`; download("flight-path.ics",JL.ics(x,PROFILE.title),"text/calendar");})),says); return el;
}
let T; JMORE.record={open(host){T=tabs("Record",[{id:"week",name:"Weekly log",make:weeks},{id:"gates",name:"Gates",make:gates},{id:"hours",name:"Hours",make:hours},{id:"plan",name:"Plan and reality",make:reality},{id:"status",name:"Status and dates",make:status}]); host.append(T);},refresh(){T?.redraw();}};
})();
