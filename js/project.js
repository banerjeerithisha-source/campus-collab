if (window.Hub) Hub.renderNav("project");
const $=s=>document.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x));return e};
const CAT=["Hackathon","Course project","Research","Startup","Club"],DUR=["2 weeks","1 month","3 months","1 semester"],MODES=["On campus","Hybrid","Remote"];
const SK=["React","UI design","Figma","TypeScript","Node.js","Flutter","Python","SQL","Machine learning","Pandas","Data visualisation","Pitching","Writing"];

const userSession = window.Hub ? Hub.getSession() : null;
const userProf = window.Hub ? Hub.getProfile() : null;
const ME={
  name: userSession ? userSession.name : "Riya Sen",
  dept: (userSession?.dept || "Computer Science") + " · Sem " + (userSession?.sem || 5),
  skills: userProf && userProf.skills ? userProf.skills.map(s => s.name) : ["Python","React","SQL","FastAPI","Machine learning","Pandas","Figma","Pitching"]
};

let n=0;const mk=(title,owner,cat,desc,skills,size,members,dur,mode,mine=false,apps=[])=>({id:++n,title,owner,cat,desc,skills,size,members,dur,mode,mine,apps});
const A=(name,dept,skills,msg)=>({name,dept,skills,msg,status:"pending"});

let PR = window.Hub ? Hub.getProjects() : null;
if (!PR || !PR.length) {
  PR = [
  mk("Canteen queue tracker",ME.name,"Course project","Live wait times for the three campus canteens, built from QR check-ins. Needs a front-end builder and someone to shape the interface.",["React","UI design","Python"],4,2,"1 month","Hybrid",true,[
   A("Meera Iyer","Information Technology · Sem 5",["React","UI design","TypeScript"],"I’ve built two dashboards in React and can own the front end. I’m free evenings."),
   A("Kabir Das","Information Technology · Sem 3",["React","Node.js"],"Strong in React, newer to design. Happy to pair with a designer."),
   A("Aditi Roy","Design · Sem 4",["Figma","UI design"],"I can design the full flow in Figma within a week and hand it off cleanly.")]),
  mk("Smart hostel energy dashboard","Rohan Mukherjee","Hackathon","Visualise electricity use per hostel block from sensor readings and suggest where to cut waste. Built for the upcoming inter-college hackathon.",["Python","Data visualisation","React"],5,2,"2 weeks","On campus"),
  mk("Placement prep chatbot","Ananya Ghosh","Startup","A chatbot that runs mock interviews and gives feedback by role. We have the model side planned and need product and interface help.",["Machine learning","Node.js","UI design"],4,1,"3 months","Hybrid"),
  mk("Air quality study across Kolkata campuses","Arjun Kapoor","Research","Collect and analyse air quality readings across four campuses and write up the findings for a student journal.",["Pandas","Writing"],3,2,"1 semester","Remote"),
  mk("Fest website revamp","Imran Sheikh","Club","Rebuild the annual fest website with a cleaner schedule page and online registration. Only one spot left.",["React","Figma"],4,3,"1 month","On campus"),
  mk("Peer tutoring marketplace","Debjit Saha","Startup","Match juniors with seniors for paid tutoring sessions. Early stage, with a clear plan and room to shape the product.",["TypeScript","SQL","Pitching","UI design"],6,1,"3 months","Remote"),
  mk("Line follower robot","Zoya Khan","Course project","Build and tune a line-following robot for the department showcase.",["Python"],3,3,"1 month","On campus")];
}
// Sync ownership
PR.forEach(p => { if (p.owner === ME.name || p.owner === "Riya Sen") p.mine = true; });

let view="browse",mode="All",cat="All";const hue=s=>`var(--c${[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%5})`;
const ini=s=>s.split(" ").map(x=>x[0]).slice(0,2).join("");
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2200)}
const open=p=>p.size-p.members;
function dots(p,pop=-1){return h("div",{class:"dots"},...Array.from({length:p.size},(_,i)=>h("i",{class:(i<p.members?"f":"")+(i===pop?" pop":"")})))}
function posLabel(p){return open(p)?h("span",{},h("b",{},open(p)+" open"),` of ${p.size}`):h("span",{class:"full"},"Team full")}
function mineApp(p){return (p.apps||[]).find(a=>a.name===ME.name)}
function card(p,i){const my=mineApp(p),full=!open(p);
 let btn;if(p.mine)btn=h("div",{style:"display:flex;gap:6px"},h("button",{class:"btn s",disabled:""},"Your project"),h("a",{class:"btn",style:"text-decoration:none",href:`workplace.html?team=${encodeURIComponent(p.title)}`},"Workspace →"));
 else if(my)btn=h("button",{class:"btn g",onclick:()=>{p.apps=p.apps.filter(a=>a!==my);if(window.Hub)Hub.saveProjects(PR);browse();badge();toast("Application withdrawn")}},my.status==="pending"?"Applied · Withdraw":my.status==="accepted"?"You’re in":"Not selected",...[]);
 else btn=h("button",{class:"btn",disabled:full?"":null,onclick:()=>openApply(p)},full?"Team full":"Apply");
 if(my&&my.status!=="pending")btn.disabled=true;
 const have=p.skills.filter(s=>ME.skills.includes(s));
 return h("article",{class:"card p in",style:"animation-delay:"+Math.min(i,8)*45+"ms"},
  h("div",{class:"meta"},h("span",{class:"tag"},p.cat),p.dur+" · "+p.mode),
  h("h3",{},p.title),h("p",{class:"desc"},p.desc),
  h("div",{class:"sk"},...p.skills.map(s=>h("span",{class:"s"+(ME.skills.includes(s)?" y":"")},s))),
  h("div",{class:"meta"},"By "+(p.mine?"you":p.owner)+(have.length?` · You match ${have.length} of ${p.skills.length} skills`:"")),
  h("div",{class:"foot"},h("div",{class:"pos"},dots(p),posLabel(p)),btn))}
function browse(){const q=$("#q").value.toLowerCase().trim();
 const l=PR.filter(p=>(mode==="All"||p.mode===mode)&&(cat==="All"||p.cat===cat)&&(!q||(p.title+p.desc+p.owner+p.skills.join(" ")).toLowerCase().includes(q))).sort((a,b)=>!open(a)-!open(b));
 $("#out").replaceChildren(...(l.length?l.map(card):[h("p",{class:"empty"},"No projects match. Try clearing a filter.")]))}
function pending(){return PR.filter(p=>p.mine).reduce((a,p)=>a+(p.apps||[]).filter(x=>x.status==="pending"&&x.name!==ME.name).length,0)}
function badge(){const c=pending();$("#bd").textContent=c||""}
function decide(p,a,st){
  if(st==="accepted"){
    if(!open(p))return;
    p.members++;
    // Add applicant to teams in workplace.html
    if (window.Hub) {
      const teams = Hub.getTeams();
      let t = teams.find(x => x.name.toLowerCase() === p.title.toLowerCase()) || teams[0];
      if (t) {
        t.members.push({ id: a.name.toLowerCase().split(" ")[0], name: a.name, dept: a.dept, role: "Member", perm: "Member" });
        t.feed.unshift({ text: `${a.name} joined the team from project application`, t: Date.now(), fresh: true });
        Hub.saveTeams(teams);
      }
      Hub.addNotification({ icon: "🎉", text: `${a.name} joined “${p.title}”`, conv: "c1", t: Date.now(), read: false });
    }
  }
  a.status=st;
  if(window.Hub) Hub.saveProjects(PR);
  mineView(null,st==="accepted"?p:null);
  badge();
  toast(st==="accepted"?a.name+" joined your team":"Application declined");
}
function mineView(hit,hp){const L=PR.filter(p=>p.mine);
 $("#mine").replaceChildren(...(L.length?L.map(p=>{const apps=(p.apps||[]).filter(a=>a.name!==ME.name).sort((a,b)=>(a.status!=="pending")-(b.status!=="pending"));
  return h("section",{class:"card owner"},
   h("div",{class:"oh"},h("div",{},h("div",{class:"meta"},h("span",{class:"tag"},p.cat),p.dur+" · "+p.mode),h("h3",{style:"margin-top:6px"},p.title)),
   h("div",{style:"display:flex;align-items:center;gap:12px"},
     h("a",{class:"btn",style:"font-size:13px;padding:6px 12px;text-decoration:none",href:`workplace.html?team=${encodeURIComponent(p.title)}`},"Open Workspace →"),
     h("div",{class:"pos"},p===hp?dots(p,p.members-1):dots(p),posLabel(p))
   )),
   h("div",{class:"sk"},...p.skills.map(s=>h("span",{class:"s"},s))),
   h("div",{},h("b",{},apps.length?`Applications (${apps.length})`:"Applications"),...(apps.length?apps.map(a=>h("div",{class:"app"},
     h("div",{class:"av",style:"background:"+hue(a.name)},ini(a.name)),
     h("div",{},h("b",{},a.name),h("small",{},a.dept),h("p",{},a.msg||"No message."),h("div",{class:"sk"},...a.skills.map(s=>h("span",{class:"s"+(p.skills.includes(s)?" y":"")},s)))),
     a.status==="pending"?h("div",{class:"act"},h("button",{class:"btn g",onclick:()=>decide(p,a,"rejected")},"Decline"),h("button",{class:"btn",disabled:open(p)?null:"",onclick:()=>decide(p,a,"accepted")},open(p)?"Accept":"Team full")):h("span",{class:"st "+(a.status==="accepted"?"a":"r")},a.status==="accepted"?"Accepted":"Declined"))):[h("p",{class:"empty",style:"padding:16px 0"},"No applications yet. Students who apply will show up here.")])))}):[h("p",{class:"empty"},"You haven’t posted a project yet.")]));
}
function setView(v){view=v;$("#vb").hidden=v!=="browse";$("#vm").hidden=v!=="mine";$("#tb").setAttribute("aria-selected",v==="browse");$("#tm").setAttribute("aria-selected",v==="mine");v==="browse"?browse():mineView()}
$("#tb").onclick=()=>setView("browse");$("#tm").onclick=()=>setView("mine");
$("#q").oninput=browse;
const mm=()=>$("#mode").replaceChildren(...["All",...MODES].map(x=>h("button",{class:mode===x?"on":"","aria-pressed":String(mode===x),onclick:()=>{mode=x;mm();browse()}},x)));mm();
const cc=()=>$("#cats").replaceChildren(...["All",...CAT].map(x=>h("button",{class:"tg"+(cat===x?" on":""),"aria-pressed":String(cat===x),onclick:()=>{cat=x;cc();browse()}},x)));cc();
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
let ap=null;
function openApply(p){ap=p;$("#at").textContent="Apply to "+p.title;const have=p.skills.filter(s=>ME.skills.includes(s));$("#am").textContent=have.length?`Your profile covers ${have.join(", ")} for this project.`:"None of your listed skills match yet, so tell them what you can offer.";$("#fa").reset();$("#da").showModal();$("#fa").msg.focus()}
$("#fa").onsubmit=e=>{
  e.preventDefault();
  ap.apps = ap.apps || [];
  ap.apps.push({name:ME.name,dept:ME.dept,skills:ME.skills.filter(s=>ap.skills.includes(s)),msg:e.target.msg.value.trim(),status:"pending"});
  if(window.Hub) Hub.saveProjects(PR);
  $("#da").close();
  browse();
  toast("Application sent to "+ap.owner);
};
const ps=new Set(),pf=$("#fp");let size=4,pmode="Hybrid";
const pt=()=>$("#pskills").replaceChildren(...SK.map(x=>h("button",{type:"button",class:"tg"+(ps.has(x)?" on":""),"aria-pressed":String(ps.has(x)),onclick:()=>{ps.has(x)?ps.delete(x):ps.add(x);pt()}},x)));
const pm=()=>$("#pmode").replaceChildren(...MODES.map(x=>h("button",{type:"button",class:pmode===x?"on":"","aria-pressed":String(pmode===x),onclick:()=>{pmode=x;pm()}},x)));
pf.cat.replaceChildren(...CAT.map(x=>h("option",{},x)));pf.dur.replaceChildren(...DUR.map(x=>h("option",{},x)));
$("#mn").onclick=()=>{size=Math.max(2,size-1);$("#sz").textContent=size};$("#pl").onclick=()=>{size=Math.min(10,size+1);$("#sz").textContent=size};
$("#post").onclick=()=>{pf.reset();ps.clear();size=4;$("#sz").textContent=4;$("#perr").textContent="";pt();pm();$("#dp").showModal();pf.title.focus()};
pf.onsubmit=e=>{
  e.preventDefault();
  const t=pf.title.value.trim(),d=pf.desc.value.trim(),er=$("#perr");
  if(!t)return er.textContent="Give your project a title.";
  if(d.length<20)return er.textContent="Describe the project in at least 20 characters.";
  if(!ps.size)return er.textContent="Pick at least one skill you need.";
  
  const newProj = mk(t,ME.name,pf.cat.value,d,[...ps],size,1,pf.dur.value,pmode,true,[]);
  PR.unshift(newProj);
  if (window.Hub) {
    Hub.saveProjects(PR);
    // Automatically create a corresponding team in workplace.html
    const teams = Hub.getTeams();
    teams.unshift({
      id: Date.now(),
      name: t,
      desc: d,
      size: size,
      members: [{ id: "me", name: ME.name, dept: ME.dept.split(" · ")[0], role: "Owner", perm: "Owner" }],
      invites: [],
      tasks: [{ id: 1, title: "Initial project setup & roadmap", assignee: "me", status: "To do" }],
      feed: [{ text: `${ME.name} published project “${t}” and launched team workspace`, t: Date.now(), fresh: true }]
    });
    Hub.saveTeams(teams);
  }
  $("#dp").close();
  badge();
  setView("mine");
  toast("Project published! Workspace created.");
};
badge();browse();
