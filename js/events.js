if (window.Hub) Hub.renderNav("events");
const $=s=>document.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x));return e};
const TY={Hackathon:"--c0",Workshop:"--c1",Competition:"--c3",Research:"--c4","Club recruitment":"--c2",Internship:"--acc"};
const T0=new Date();T0.setHours(0,0,0,0);const at=(d,hh,mm=0)=>new Date(T0.getTime()+d*864e5+(hh*60+mm)*6e4);
let n=0;
const E=(title,type,org,d,hh,dur,mode,loc,cap,taken,dl,desc,reqs)=>{const apply=type==="Research"||type==="Internship";return{id:++n,title,type,org,apply,mode,loc,cap,taken,desc,reqs,start:apply?at(dl,23,59):at(d,hh),end:apply?at(dl,23,59):at(d,hh+dur),deadline:at(dl,23,59),dur}};
const EV=[
E("Smart Campus Hackathon","Hackathon","CSE Dept and IEEE Student Branch",9,10,24,"On campus","Innovation Lab, Block C",120,87,6,"Build a working prototype in 24 hours that solves a real campus problem. Mentors from industry will review demos on day two.",["Teams of 2 to 4","Bring your own laptop","Any skill level"]),
E("Intro to Generative AI","Workshop","AI Club",3,14,2,"Hybrid","Seminar Hall 2 and Zoom",60,52,3,"A hands-on session on prompting, small apps and where these tools fall short. No prior experience needed.",["Laptop recommended","Free Google account"]),
E("Inter-college Coding Cup","Competition","Programming Society",14,9,4,"On campus","Computer Centre",200,140,10,"Four timed problems across algorithms and data structures. Individual round, top ten qualify for the regional finals.",["Individual entry","Python, C++ or Java"]),
E("Research Assistant: Air Quality Lab","Research","Environmental Engineering",0,0,0,"Hybrid","Lab 204 and remote",3,2,10,"Help collect and clean sensor data and contribute to a student journal paper. About six hours a week for one semester.",["Comfortable with Python or Pandas","Interest in environmental data"]),
E("Robotics Club Recruitment","Club recruitment","Robotics Club",5,15,1,"On campus","Workshop Hall",null,0,5,"Meet the team, see last year’s robots and pick a project squad to join. Everyone is welcome, no experience required.",["Open to all years"]),
E("Summer Internship Fair","Internship","Training and Placement Cell",21,10,6,"On campus","Main Auditorium",400,236,19,"Over 30 companies and startups will be hiring interns. Carry printed resumes and be ready for short interviews.",["Updated resume","College ID"]),
E("Design Sprint with Figma","Workshop","Design Club",7,11,3,"On campus","Studio 1",30,30,6,"Go from problem to clickable prototype in three hours. Seats are limited, so join the waitlist if it’s full.",["Free Figma account","Laptop"]),
E("Startup Pitch Night","Competition","E-Cell",12,18,3,"On campus","Open Air Theatre",40,22,10,"Pitch your idea in three minutes to a panel of founders and investors. Best pitch wins seed mentorship.",["Teams of 1 to 3","A short deck or demo"]),
E("Open Source Contribution Day","Workshop","Open Source Guild",2,10,5,"Remote","Online",80,41,1,"Pick a beginner-friendly issue, get help from maintainers and send your first pull request by the end of the day.",["GitHub account","Git basics"]),
E("Product Management Internship","Internship","Campus Venture Lab",0,0,0,"Remote","Remote",5,3,8,"Work with a student startup on roadmap, user research and launch planning. Ten hours a week for eight weeks.",["Strong written English","Curiosity about users"]),
E("Photography Club Open House","Club recruitment","Photography Club",4,17,1,"On campus","Gallery Corridor",null,0,4,"Bring your best three photos and meet the club. We run weekly walks and a yearly exhibition.",["Any camera, phones welcome"]),
E("Climate Data Research Circle","Research","Sustainability Cell",16,16,1,"Hybrid","Room 12 and Zoom",25,9,15,"A fortnightly reading and analysis group working on open climate datasets. Good first step into research.",["Interest in data","No experience needed"]),
E("Resume Review Clinic","Workshop","Career Cell",2,13,2,"On campus","Career Centre",24,15,2,"Senior students and alumni review your resume one on one and suggest improvements.",["Bring a printed or digital resume"]),
E("Python Bootcamp Weekend","Workshop","Programming Society",1,9,6,"On campus","Lab 3",50,50,-1,"Registration for this bootcamp has closed. Watch this space for the next batch.",["Closed"])
];

const TEAMS = window.Hub ? Hub.getTeams().map(t=>t.name) : ["Canteen queue tracker","Hostel energy dashboard"];
const reg=new Map(),saved=new Set([6]);reg.set(9,{as:"Solo",st:"registered"});
// Load persisted registrations if available
try {
  const savedReg = JSON.parse(localStorage.getItem("cch.events.registered.v1")||"[]");
  savedReg.forEach(([id, r]) => reg.set(id, r));
  const savedStars = JSON.parse(localStorage.getItem("cch.events.saved.v1")||"[]");
  savedStars.forEach(id => saved.add(id));
} catch(e){}

function saveEventsState(){
  try {
    localStorage.setItem("cch.events.registered.v1", JSON.stringify([...reg.entries()]));
    localStorage.setItem("cch.events.saved.v1", JSON.stringify([...saved.values()]));
  } catch(e){}
}
let tab="discover",type="All",q="",openOnly=false,dayF=null,cal=new Date(T0.getFullYear(),T0.getMonth(),1);
const dk=d=>d.toDateString(),isClosed=e=>!reg.has(e.id)&&Date.now()>e.deadline,full=e=>e.cap!=null&&e.taken>=e.cap;
const fD=d=>d.toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"}),fT=d=>d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
const rel=d=>{const x=Math.round((new Date(d).setHours(0,0,0,0)-T0)/864e5);return x<=0?"today":x===1?"tomorrow":"in "+x+" days"};
const when=e=>e.apply?"Apply by "+fD(e.deadline):fT(e.start)+" to "+fT(e.end);
const overlaps=e=>[...reg].filter(([id,r])=>r.st==="registered"&&id!==e.id).map(([id])=>EV.find(x=>x.id===id)).filter(o=>!o.apply&&!e.apply&&o.start<e.end&&e.start<o.end);
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2600)}
const dot=t=>h("i",{style:`background:var(${TY[t]})`});
function label(e){const r=reg.get(e.id);return r?(r.st==="waitlisted"?"Waitlisted":e.apply?"Applied ✓":"Registered ✓"):isClosed(e)?"Closed":full(e)?"Join waitlist":e.apply?"Apply":"Register"}
function card(e,i,clash){const r=reg.get(e.id),sv=saved.has(e.id),left=e.cap!=null?e.cap-e.taken:null;
 const act=h("button",{class:"btn"+(r?" s":""),disabled:!r&&isClosed(e)?"":null,onclick:()=>r?detail(e):reg1(e)},label(e));
 const cl=r&&r.st==="registered"?overlaps(e):[];
 return h("article",{class:"ev",style:"animation-delay:"+Math.min(i,8)*40+"ms"},
  h("div",{class:"db"},h("small",{},e.start.toLocaleDateString([],{month:"short"})),h("div",{class:"dn"},e.start.getDate())),
  h("div",{},h("span",{class:"ty"},dot(e.type),e.type),h("h3",{},h("button",{onclick:()=>detail(e)},e.title)),h("div",{class:"mt"},`${e.org} · ${e.mode} · ${when(e)}`),
   e.cap!=null?h("div",{class:"sp"},h("i",{},h("b",{style:`width:${Math.min(100,e.taken/e.cap*100)}%`})),h("span",{},left>0?left+(e.apply?" positions":" spots")+" left":"Full")):h("div",{class:"sp"},"Open to all"),
   cl.length?h("span",{class:"clash"},"⚠ Overlaps with "+cl.map(x=>x.title).join(", ")):""),
  h("div",{class:"ac"},h("button",{class:"star"+(sv?" on":""),"aria-label":sv?"Unsave":"Save","aria-pressed":String(sv),onclick:ev=>{sv?saved.delete(e.id):saved.add(e.id);render();toast(sv?"Removed from saved":"Saved for later")}},h("span",{},""),svg()),act))}
function svg(){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d","M12 3.5l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.9l6-.9z");s.append(p);return s}
function group(l){const out=[];let last="";l.forEach((e,i)=>{const k=dk(e.start);if(k!==last){last=k;out.push(h("div",{class:"dh"},fD(e.start),h("span",{},rel(e.start))))}out.push(card(e,i))});return out}
function render(){
 $("#t1").setAttribute("aria-selected",tab==="discover");$("#t2").setAttribute("aria-selected",tab==="mine");
 $("#bd").textContent=[...reg.values()].filter(r=>r.st==="registered").length||"";
 const f=$("#fl");
 if(tab==="discover"){f.replaceChildren(h("div",{class:"fl"},h("input",{type:"search",placeholder:"Search events and opportunities","aria-label":"Search",value:q,oninput:e=>{q=e.target.value;list()}}),h("label",{class:"sw"},h("input",{type:"checkbox",...(openOnly?{checked:""}:{}),onchange:e=>{openOnly=e.target.checked;list()}}),"Open for registration only")),
  h("div",{class:"fl"},...["All",...Object.keys(TY)].map(t=>h("button",{class:"tg"+(type===t?" on":""),"aria-pressed":String(type===t),onclick:()=>{type=t;render()}},t==="All"?"":dot(t),t))),
  dayF?h("div",{class:"fl"},h("button",{class:"tg on",onclick:()=>{dayF=null;render()}},"Showing "+fD(new Date(dayF))+"  ✕")):"")}
 else f.replaceChildren();
 list();calR();nextUp()}
function list(){let l;
 if(tab==="discover"){const s=q.toLowerCase().trim();l=EV.filter(e=>(type==="All"||e.type===type)&&(!openOnly||(!isClosed(e)&&!full(e)))&&(!dayF||dk(e.start)===dayF)&&(!s||(e.title+e.org+e.type+e.desc).toLowerCase().includes(s))&&e.deadline>=T0-864e5*2).sort((a,b)=>a.start-b.start);
  $("#ls").replaceChildren(...(l.length?group(l):[h("p",{class:"empty"},"Nothing matches. Try another filter or day.")]));return}
 const R=EV.filter(e=>reg.get(e.id)?.st==="registered"),W=EV.filter(e=>reg.get(e.id)?.st==="waitlisted"),S=EV.filter(e=>saved.has(e.id)&&!reg.has(e.id)),o=[];
 const sec=(t,a)=>{if(a.length)o.push(h("div",{class:"dh"},t),...a.sort((x,y)=>x.start-y.start).map((e,i)=>card(e,i)))};
 sec("Registered",R);sec("Waitlisted",W);sec("Saved for later",S);
 $("#ls").replaceChildren(...(o.length?o:[h("p",{class:"empty"},"Nothing here yet. Register for an event or save one with the star.")]))}
function calR(){const y=cal.getFullYear(),m=cal.getMonth();$("#cm").textContent=cal.toLocaleDateString([],{month:"long",year:"numeric"});
 const off=(cal.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),cells=["M","T","W","T","F","S","S"].map(x=>h("b",{},x));
 for(let i=0;i<off;i++)cells.push(h("span"));
 for(let d=1;d<=days;d++){const dt=new Date(y,m,d),es=EV.filter(e=>dk(e.start)===dk(dt)),k=dk(dt);
  cells.push(h("button",{class:"cd"+(k===dk(T0)?" t":"")+(k===dayF?" s":""),disabled:es.length?null:"","aria-label":d+" "+$("#cm").textContent+(es.length?", "+es.length+" events":""),onclick:()=>{dayF=dayF===k?null:k;tab="discover";render()}},d,es.length?h("u",{},...[...new Set(es.map(e=>e.type))].slice(0,3).map(t=>h("i",{style:`background:var(${TY[t]})`}))):""))}
 $("#cg").replaceChildren(...cells)}
function nextUp(){const e=EV.filter(x=>reg.get(x.id)?.st==="registered"&&x.start>Date.now()).sort((a,b)=>a.start-b.start)[0],p=$("#nxt");
 p.replaceChildren(h("span",{class:"mt"},"Coming up for you"),...(e?[h("b",{},e.title),h("div",{class:"mt"},`${fD(e.start)} · ${rel(e.start)}`),h("div",{class:"mt"},e.apply?"Application submitted":fT(e.start)+" · "+e.loc)]:[h("b",{},"Nothing yet"),h("div",{class:"mt"},"Register for an event and it shows up here.")]))}
function head(e){return[h("span",{class:"ty"},dot(e.type),e.type),h("h2",{},e.title)]}
function detail(e){const r=reg.get(e.id),d=$("#dd"),sv=saved.has(e.id);
 d.replaceChildren(...head(e),h("p",{class:"mt",style:"margin:0"},e.org),
  h("dl",{class:"kv"},h("dt",{},e.apply?"Apply by":"When"),h("dd",{},e.apply?fD(e.deadline):`${fD(e.start)}, ${fT(e.start)} to ${fT(e.end)}`),h("dt",{},"Where"),h("dd",{},e.loc+" ("+e.mode.toLowerCase()+")"),h("dt",{},e.apply?"Positions":"Spots"),h("dd",{},e.cap==null?"Open to all":`${e.cap-e.taken} left of ${e.cap}`),...(e.apply?[]:[h("dt",{},"Register by"),h("dd",{},fD(e.deadline))])),
  h("p",{style:"margin:0"},e.desc),h("div",{style:"margin-top:12px;font-weight:600;font-size:14px"},"What you’ll need"),h("ul",{},...e.reqs.map(x=>h("li",{},x))),
  h("div",{class:"row"},h("button",{class:"btn g",onclick:()=>{sv?saved.delete(e.id):saved.add(e.id);saveEventsState();render();detail(e)}},sv?"Unsave":"Save for later"),
   r?h("button",{class:"btn d",onclick:()=>{if(r.st==="registered")e.taken--;reg.delete(e.id);saveEventsState();d.close();render();toast("Registration cancelled")}},r.st==="waitlisted"?"Leave waitlist":"Cancel registration"):h("button",{class:"btn",disabled:isClosed(e)?"":null,onclick:()=>{d.close();reg1(e)}},label(e)),
   (e.type==="Hackathon"||e.type==="Competition")?h("a",{class:"btn g",style:"text-decoration:none",href:"collab.html"},"Find teammates →"):"",
   h("button",{class:"btn g",onclick:()=>d.close()},"Close")));
 if(!d.open)d.showModal()}
function reg1(e){const d=$("#dr"),cl=overlaps(e),team=e.type==="Hackathon"||e.type==="Competition",wl=full(e);
 d.replaceChildren(...head(e),h("p",{class:"mt",style:"margin:0"},e.apply?"Apply by "+fD(e.deadline):`${fD(e.start)} · ${when(e)}`),
  wl?h("p",{class:"clash"},"This one is full. You’ll join the waitlist and we’ll tell you if a spot opens."):"",
  cl.length?h("p",{class:"clash"},"⚠ This overlaps with "+cl.map(x=>x.title).join(", ")+". You can still continue."):"",
  h("form",{id:"rf",onsubmit:ev=>{
    ev.preventDefault();
    const as=ev.target.as?ev.target.as.value:"Solo";
    reg.set(e.id,{as,st:wl?"waitlisted":"registered"});
    if(!wl)e.taken++;
    saveEventsState();
    if(window.Hub) Hub.addNotification({ icon: "📅", text: `${wl?"Waitlisted for":"Registered for"} ${e.title}`, conv: "c1", t: Date.now(), read: false });
    d.close();
    render();
    toast(wl?"You’re on the waitlist":e.apply?"Application submitted":"You’re registered");
  }},
   team?h("label",{class:"f"},"Take part as",h("select",{name:"as"},h("option",{},"Solo"),...TEAMS.map(t=>h("option",{},"Team: "+t)))):"",
   h("label",{class:"ck"},h("input",{type:"checkbox",checked:"",name:"rem"}),"Remind me the day before"),
   h("div",{class:"row"},h("button",{type:"button",class:"btn g",onclick:()=>d.close()},"Cancel"),h("button",{class:"btn",type:"submit"},wl?"Join waitlist":e.apply?"Submit application":"Confirm registration"))));d.showModal()}
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",ev=>{if(ev.target===d)d.close()}));
$("#t1").onclick=()=>{tab="discover";render()};$("#t2").onclick=()=>{tab="mine";dayF=null;render()};
$("#pv").onclick=()=>{cal=new Date(cal.getFullYear(),cal.getMonth()-1,1);calR()};$("#nx").onclick=()=>{cal=new Date(cal.getFullYear(),cal.getMonth()+1,1);calR()};
render();
