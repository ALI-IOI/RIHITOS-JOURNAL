/* Learning map: which skill and which book belongs to which build. The links come out of the plan's own words (JL.graph), nothing is added by hand. */
"use strict";
(()=>{
const {h,fill,btn,head,empty}=JK;
const E=JL.graph({items:ITEMS,skills:SKILLS,books:BOOKS,buy:BUY0,phases:MAIN}), isBuild=i=>/^[AEPRDX]\d+$/.test(i.id)&&MAIN.some(p=>p.k===i.phase);
const N={}; ITEMS.forEach(i=>{N[i.id]={id:i.id,name:i.title,when:i.target,why:i.desc,kind:isBuild(i)?"Build":"Plan item",view:"tracker",phase:i.phase};});
SKILLS.forEach(s=>{N[s.id]={id:s.id,name:s.t,when:s.when,why:s.why,kind:"Skill",view:"skills"};}); BOOKS.forEach(b=>{N[b.id]={id:b.id,name:b.t,when:b.when,why:b.why,kind:"Book",view:"books"};});
const reach=(id,back)=>{const seen=new Set(), todo=[id]; while(todo.length){const x=todo.pop(); E.forEach(([a,b])=>{const [from,to]=back?[b,a]:[a,b]; if(from===x&&!seen.has(to)&&to!==id){seen.add(to); todo.push(to);}});} return seen;};
let pick=null, host;
function draw(focus){
  const before=pick?reach(pick,true):new Set(), after=pick?reach(pick,false):new Set();
  const chip=id=>h("button",{type:"button",class:"g-n"+(id===pick?" on":before.has(id)?" pre":after.has(id)?" post":pick?" dim":"")+` g-${N[id].kind[0]}`,"aria-pressed":String(id===pick),title:N[id].name,"data-n":id,onclick:()=>{pick=id===pick?null:id; draw(id);}},h("b",null,id),h("span",null,N[id].name));
  const used=new Set(E.flatMap(e=>[e[0],e[1]])), col=(name,small,ids)=>ids.length?h("section",{class:"g-col"},h("h3",null,name,small?h("small",null,small):null),ids.map(chip)):null;
  fill(host,detail(),h("p",{class:"g-key"},h("span",{class:"g-dot pre"},"needed before it"),h("span",{class:"g-dot post"},"comes after it"),btn("Clear",()=>{pick=null; draw();},"pt-btn",{disabled:!pick})),
    h("div",{class:"g-map"},col("Books","tied to a build or a phase",BOOKS.filter(b=>used.has(b.id)).map(b=>b.id)),col("Skills","learned just before they’re needed",SKILLS.filter(s=>used.has(s.id)).map(s=>s.id)),MAIN.map(p=>col(p.name,p.dates,ITEMS.filter(i=>i.phase===p.k&&(isBuild(i)||used.has(i.id))).map(i=>i.id)))));
  if(focus){ const i=host.querySelector(".g-info"), t=i.querySelector("h2"); t.tabIndex=-1; t.focus({preventScroll:true}); if(i.getBoundingClientRect().top<90) i.scrollIntoView({behavior:J.REDUCE?"instant":"smooth"}); }
}
function detail(){
  if(!pick) return h("section",{class:"glass g-info",role:"status"},h("h2",null,"Pick anything below"),h("p",null,`${E.length} links, found in the plan where a skill, a book or a part names the build it is for.`));
  const n=N[pick], side=(name,xs,k)=>h("div",null,h("h3",null,name),xs.length?h("ul",null,xs.map(e=>h("li",null,h("button",{type:"button",class:"g-go",onclick:()=>{pick=e[k]; draw(pick);}},`${e[k]} ${N[e[k]].name}`),h("small",null,e[2])))):h("p",{class:"b-none"},"Nothing named in the plan"));
  const row=ITEMS.filter(i=>isBuild(i)), at=row.findIndex(i=>i.id===pick), near=at<0?null:[row[at-1],row[at+1]];
  return h("section",{class:"glass g-info",role:"status"},h("span",{class:"b-k"},`${n.kind} ${n.id}`,n.when?`, ${n.when}`:""),h("h2",null,n.name),h("p",null,n.why),
    h("div",{class:"m-two"},side("Leans on",E.filter(e=>e[1]===pick),0),side("Leads to",E.filter(e=>e[0]===pick),1)),
    near?h("p",{class:"m-note"},[near[0]?`Before it in the plan: ${near[0].id} ${near[0].title}. `:"",near[1]?`After it: ${near[1].id} ${near[1].title}.`:""].join("")):null,
    btn("Open it on its page",()=>n.kind==="Skill"||n.kind==="Book"?J.show(n.view):J.openPeek(pick),"btn-ghost"));
}
JMORE.map={open(el){host=el; draw();}};
})();
