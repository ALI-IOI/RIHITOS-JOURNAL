/* Contribute: beginner issues from GitHub, unanswered questions from Robotics Stack Exchange, and a log of what was given back.
   Both services are asked without signing in, the answers are kept for a few hours, and only text and links are shown. */
"use strict";
(()=>{
const {h,fill,btn,head,note,empty,link,nice,list,tabs,getJson,ago}=JK, KIND={answer:"Answer given",issue:"Issue opened",pr:"Pull request merged",other:"Something else"};
const date=ms=>nice(new Date(ms).toISOString().slice(0,10));
// one list from a service: controls on top, then the answer or what went wrong
function feed({title,small,ask,hours,pick,row,none,credit,choices}){
  let at=choices?choices.list[0][0]:"", run=0; const out=h("div",{"aria-live":"polite"});
  async function load(fresh){ const me=++run; if(!out.firstChild) out.textContent="Asking…"; try{ const r=await getJson(ask(at),{hours,fresh,pick}); if(me!==run) return;
      fill(out,r.why?h("p",{class:"m-warn"},`${r.why} Showing the list kept from ${ago(r.at)}.`):null,r.data.length?h("ul",{class:"m-rows"},r.data.map(x=>h("li",null,h("div",{class:"m-row"},row(x))))):empty(none),h("div",{class:"m-line"},btn("Ask again",()=>load(true)),h("span",{class:"w-speed"},`Fetched ${ago(r.at)}, kept for ${hours} hours`))); }
    catch(e){ if(me===run) fill(out,h("p",{class:"m-warn"},e.message),btn("Try again",()=>load(true))); } }
  const el=h("section",null,head(title,small),choices?h("div",{class:"m-line"},h("label",null,choices.label,h("select",{onchange:e=>{at=e.target.value; out.replaceChildren(); load();}},choices.list.map(([v,t])=>h("option",{value:v},t))))):null,out,credit); load(); return el;
}
const issues=()=>feed({title:"Good first issues",small:"Open, unassigned, marked for newcomers",hours:6,none:"No open, unassigned issue with that label right now.",
  choices:{label:"From",list:[["org:PX4 org:mavlink org:ros2 org:ros-navigation org:ros-controls","PX4, MAVLink and ROS 2"],["org:PX4 org:mavlink","PX4 and MAVLink"],["org:ros2 org:ros-navigation org:ros-controls","ROS 2, Nav2 and ros2_control"]]},
  ask:orgs=>"https://api.github.com/search/issues?per_page=25&sort=updated&q="+encodeURIComponent(`is:issue is:open no:assignee label:"good first issue" ${orgs}`),
  pick:d=>(d.items||[]).map(i=>({t:String(i.title).slice(0,300),u:i.html_url,r:String(i.repository_url||"").split("/").slice(-2).join("/"),c:+i.comments||0,d:Date.parse(i.updated_at)||0})),
  row:x=>[link(x.t,x.u),h("span",null,[x.r,`${x.c} comment${x.c===1?"":"s"}`,x.d?"changed "+date(x.d):""].filter(Boolean).join(", "))],
  credit:note("Read from GitHub’s public search, which allows about ten questions a minute without signing in. Before starting, read the project’s contributing guide and say in the issue that you’re trying it.")});
const questions=()=>feed({title:"Questions without an answer",small:"Robotics Stack Exchange, newest first",hours:6,none:"No unanswered question with that tag.",
  choices:{label:"About",list:[["arduino","Arduino"],["pid","PID"],["imu","IMU"],["quadcopter","Quadcopters"],["ros2","ROS 2"],["px4","PX4"]]},
  ask:tag=>`https://api.stackexchange.com/2.3/questions/no-answers?order=desc&sort=creation&site=robotics&pagesize=20&tagged=${encodeURIComponent(tag)}`,
  pick:d=>(d.items||[]).map(q=>({t:JL.plain(q.title).slice(0,300),u:q.link,by:JL.plain((q.owner||{}).display_name)||"a former user",bu:(q.owner||{}).link||"",l:String(q.content_license||""),d:q.creation_date*1000})),
  row:x=>[link(x.t,x.u),h("span",null,"Asked by ",x.bu?link(x.by,x.bu):x.by,` on ${date(x.d)}`,x.l?`, ${x.l}`:"")],
  credit:note("Questions come from ",link("Robotics Stack Exchange","https://robotics.stackexchange.com/"),", written by the people named and shared under the ",link("Creative Commons licence","https://creativecommons.org/licenses/by-sa/4.0/")," shown beside each. Answer only what you have tried yourself.")});
const log=()=>list({kind:"contrib",title:"What you gave back",small:"Answers, issues and merged work",add:"Add one",pub:true,fields:[["kind","What","select",{list:Object.entries(KIND)}],["date","Date","date",{req:1}],["title","Title","text",{req:1,half:1}],["url","Link","url",{wide:1,req:1}]],
  name:x=>x.title,row:x=>[link(x.title,x.url),h("span",null,`${KIND[x.kind]||""}, ${nice(x.date)}`)],none:"Nothing logged yet. A clear bug report counts."});
JMORE.contribute={open(host){host.append(tabs("Contribute",[{id:"issues",name:"First issues",make:issues},{id:"questions",name:"Open questions",make:questions},{id:"log",name:"Log",make:log}]));}};
})();
