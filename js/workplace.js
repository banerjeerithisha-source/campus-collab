if (window.Hub) Hub.renderNav("workplace");
const $=s=>document.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x));return e};
const ROLES=["Unassigned","Frontend","Backend","Designer","Product","QA","Presenter"],PERMS=["Owner","Admin","Member"],ST=["To do","In progress","Done"];
const POOL=[["kabir","Kabir Das","Information Technology",["React","Node.js"]],["tanvi","Tanvi Bose","Information Technology",["SQL","Node.js"]],["debjit","Debjit Saha","Computer Science",["TypeScript","React","SQL"]],["priya","Priya Nair","Design",["UI design","Figma"]],["sneha","Sneha Paul","Computer Science",["Flutter","Figma"]],["ananya","Ananya Ghosh","Computer Science",["Machine learning","Pandas"]],["imran","Imran Sheikh","Management",["Pitching","Writing"]],["zoya","Zoya Khan","Computer Science",["Python","SQL"]],["meera","Meera Iyer","Information Technology",["React","UI design"]],["aditi","Aditi Roy","Design",["Figma","UI design"]],["rohan","Rohan Mukherjee","Electronics",["Python","Robotics"]]].map(([id,name,dept,skills])=>({id,name,dept,skills}));
const P=id=>POOL.find(x=>x.id===id);
const myName = window.Hub ? Hub.getUserName() : "Riya Sen";
const M=(id,role,perm)=>id==="me"?{id,name:myName,dept:"Computer Science",role,perm}:{id,name:P(id).name,dept:P(id).dept,role,perm};
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?"just now":m<60?m+"m ago":m<1440?Math.round(m/60)+"h ago":Math.round(m/1440)+"d ago"};
const min=n=>Date.now()-n*6e4;let nid=0;const tk=(title,assignee,status)=>({id:++nid,title,assignee,status});

let TEAMS = window.Hub ? Hub.getTeams() : null;
if (!TEAMS || !TEAMS.length) {
  TEAMS=[
  {id:1,name:"Canteen queue tracker",desc:"Live wait times for three campus canteens from QR check-ins.",size:5,members:[M("me","Backend","Owner"),M("meera","Frontend","Member"),M("aditi","Designer","Admin")],invites:[],
   tasks:[tk("Design the check-in flow","aditi","Done"),tk("Set up FastAPI service","me","Done"),tk("QR check-in endpoint","me","In progress"),tk("Queue dashboard UI","meera","In progress"),tk("Wait-time estimator","me","To do"),tk("Usability test with 5 students","aditi","To do"),tk("Prepare pitch deck","","To do")],
   feed:[["Aditi Roy finished “Design the check-in flow”",95],[`${myName} finished “Set up FastAPI service”`,260],["Meera Iyer joined the team",1500],["Aditi Roy was made an admin",1560],["Team created",2900]].map(([text,m])=>({text,t:min(m)}))},
  {id:2,name:"Hostel energy dashboard",desc:"Hackathon build: electricity use per hostel block, with saving tips.",size:5,members:[M("rohan","Backend","Owner"),M("me","Frontend","Member"),M("zoya","Presenter","Member")],invites:[],
   tasks:[tk("Parse sensor CSV exports","rohan","Done"),tk("Block-wise usage chart","me","In progress"),tk("Saving tips panel","me","To do"),tk("Demo script","zoya","To do")],
   feed:[["Rohan Mukherjee finished “Parse sensor CSV exports”",180],[`${myName} joined the team`,700],["Team created",1400]].map(([text,m])=>({text,t:min(m)}))}];
}

// Check URL params for active team selection
let T = TEAMS[0];
const urlParams = new URLSearchParams(window.location.search);
const teamParam = urlParams.get("team");
if (teamParam) {
  const match = TEAMS.find(t => t.name.toLowerCase().includes(teamParam.toLowerCase()));
  if (match) T = match;
}

let pick=null,tgt=null,confirmRm=false,size=4;
const hue=s=>`var(--c${[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%5})`,ini=s=>s.split(" ").map(x=>x[0]).slice(0,2).join("");
const av=n=>h("div",{class:"av",style:"background:"+hue(n)},ini(n));
const me=()=>T.members.find(m=>m.id==="me"||m.name===myName) || T.members[0];
const canMg=()=>me().perm!=="Member",isOwner=()=>me().perm==="Owner";
const nm=id=>id?(T.members.find(m=>m.id===id)||{name:"Former member"}).name:"Unassigned";
const log=(t,text)=>{
  t.feed.unshift({text,t:Date.now(),fresh:true});
  if (window.Hub) Hub.saveTeams(TEAMS);
};
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2400)}
function sel(opts,val,fn,cls,dis){const s=h("select",{class:cls||"","aria-label":"Choose"},...opts.map(o=>h("option",{value:o[0],...(o[0]===val?{selected:""}:{})},o[1])));s.value=val;s.disabled=!!dis;s.onchange=()=>{fn(s.value);if(window.Hub)Hub.saveTeams(TEAMS);};return s}
function render(){
 $("#tabs").replaceChildren(...TEAMS.map(t=>h("button",{class:"tab"+(t===T?" on":""),onclick:()=>{T=t;render()}},t.name)),h("button",{class:"tab nw",onclick:openNew},"+ New team"));
 $("#tn").textContent=T.name;$("#td").textContent=T.desc;$("#acc").textContent="Your access: "+me().perm;
 $("#inv").hidden=!canMg();
 const mc=T.members.length,ic=T.invites.length;
 $("#dots").replaceChildren(
   ...Array.from({length:T.size},(_,i)=>h("i",{class:i<mc?"f":i<mc+ic?"pi":""})),
   h("span",{},`${mc} of ${T.size} filled`+(ic?`, ${ic} invited`:"")),
   h("a",{class:"btn g",style:"margin-left:14px;padding:4px 10px;font-size:12.5px;text-decoration:none",href:`messages.html?group=${encodeURIComponent(T.name)}`},"Open Team Chat 💬")
 );
 $("#rule").textContent="Owners and admins can invite, assign roles and remove members. Only the owner can change permissions. Members update their own tasks.";
 $("#mem").replaceChildren(...T.members.map(m=>h("div",{class:"mb"},av(m.name),h("div",{},h("b",{},m.name+(m.id==="me"?" (you)":"")),h("small",{},m.dept)),
   canMg()?sel(ROLES.map(r=>[r,r]),m.role,v=>{log(T,`${m.name} is now ${v==="Unassigned"?"unassigned":"the "+v.toLowerCase()+" lead"}`.replace("the ","").replace(" lead",""));m.role=v;render()},"r"):h("span",{class:"rb"},m.role),
   h("div",{style:"display:flex;gap:8px;align-items:center"},h("span",{class:"pm"+(m.perm==="Owner"?" o":"")},m.perm),(canMg()&&m.perm!=="Owner"&&(isOwner()||m.perm==="Member"))?h("button",{class:"btn g sm",onclick:()=>manage(m)},"Manage"):""))),
  ...T.invites.map(i=>h("div",{class:"iv"},h("div",{class:"av",style:"background:"+hue(P(i.id).name)},ini(P(i.id).name)),h("span",{},P(i.id).name+" · invite pending"),canMg()?h("button",{class:"btn g sm",onclick:()=>{T.invites=T.invites.filter(x=>x!==i);render()}},"Cancel"):"")));
 const opts=[["","Unassigned"],...T.members.map(m=>[m.id,m.name])];
 $("#ta").replaceChildren(...opts.map(o=>h("option",{value:o[0]},o[1])));$("#ta").value=canMg()?"":"me";$("#ta").disabled=!canMg();
 const tasks=[...T.tasks].sort((a,b)=>ST.indexOf(a.status)-ST.indexOf(b.status));
 $("#tl").replaceChildren(...(tasks.length?tasks.map(k=>{const can=canMg()||k.assignee==="me";return h("div",{class:"tk"+(k.status==="Done"?" dn":"")},h("div",{},h("b",{},k.title),h("small",{style:"display:block"},nm(k.assignee))),
   h("div",{class:"seg"},...ST.map(s=>h("button",{class:(k.status===s?"on":"")+(s==="Done"?" dn":""),disabled:can?null:"","aria-pressed":String(k.status===s),onclick:()=>{if(k.status===s)return;k.status=s;if(s!=="To do")log(T,`${nm(k.assignee)==="Unassigned"?me().name:nm(k.assignee)} ${s==="Done"?"finished":"started"} “${k.title}”`);render()}},s))))}):[h("p",{class:"empty"},"No tasks yet. Add the first one above.")]));
 const done=T.tasks.filter(k=>k.status==="Done").length,tot=T.tasks.length,pc=tot?Math.round(done/tot*100):0;
 $("#ring").style.strokeDashoffset=214*(1-pc/100);$("#pct").textContent=pc+"%";
 $("#cn").replaceChildren(...ST.map(s=>h("span",{},T.tasks.filter(k=>k.status===s).length+" "+s.toLowerCase())));
 $("#pbs").replaceChildren(...T.members.map(m=>{const a=T.tasks.filter(k=>k.assignee===m.id),d=a.filter(k=>k.status==="Done").length;return h("div",{class:"pb"},h("span",{},m.name.split(" ")[0]),h("i",{},h("b",{style:`width:${a.length?d/a.length*100:0}%`})),h("em",{},`${d}/${a.length}`))}));
 $("#feed").replaceChildren(...T.feed.slice(0,8).map(f=>{const e=h("div",{class:"fd"+(f.fresh?" in":"")},h("i"),h("div",{},f.text,h("small",{},ago(f.t))));f.fresh=false;return e}))}
function addTask(){const i=$("#tt"),v=i.value.trim();if(!v)return;T.tasks.push(tk(v,$("#ta").value,"To do"));log(T,`${me().name} added “${v}”`);if(window.Hub)Hub.saveTeams(TEAMS);i.value="";render();i.focus()}
$("#tb").onclick=addTask;$("#tt").onkeydown=e=>{if(e.key==="Enter")addTask()};
function cands(){const used=new Set([...T.members.map(m=>m.id),...T.invites.map(i=>i.id)]);return POOL.filter(c=>!used.has(c.id))}
function openPick(mode){pick=mode;$("#ct").textContent=mode==="invite"?"Invite a student":"Choose a replacement for "+tgt.name;
 const l=cands();$("#cl").replaceChildren(...(l.length?l.map(c=>h("div",{class:"cd"},av(c.name),h("div",{},h("b",{},c.name),h("small",{},c.dept+" · "+c.skills.join(", "))),h("button",{class:"btn sm",onclick:()=>choose(c)},mode==="invite"?"Invite":"Choose"))):[h("p",{class:"empty"},"No one else available right now.")]));$("#dc").showModal()}
function choose(c){const t=T;
 if(pick==="invite"){if(t.members.length+t.invites.length>=t.size)return toast("Your team is full");t.invites.push({id:c.id});log(t,`${me().name} invited ${c.name}`);if(window.Hub)Hub.saveTeams(TEAMS);$("#dc").close();render();toast("Invite sent to "+c.name);
  setTimeout(()=>{if(!t.invites.some(i=>i.id===c.id))return;t.invites=t.invites.filter(i=>i.id!==c.id);t.members.push(M(c.id,"Unassigned","Member"));log(t,`${c.name} joined the team`);if(window.Hub)Hub.saveTeams(TEAMS);toast(c.name+" accepted your invite");if(t===T)render()},2600)}
 else{const old=tgt,i=t.members.indexOf(old);t.members[i]=M(c.id,old.role,"Member");t.tasks.forEach(k=>{if(k.assignee===old.id)k.assignee=c.id});log(t,`${c.name} replaced ${old.name}`);if(window.Hub)Hub.saveTeams(TEAMS);$("#dc").close();$("#dm").close();render();toast(c.name+" is now on the team")}}
function manage(m){tgt=m;confirmRm=false;$("#mt").textContent=m.name;$("#rm").textContent="Remove from team";$("#pw").hidden=!isOwner();
 const s=$("#ps");s.replaceChildren(...["Admin","Member"].map(p=>h("option",{value:p},p)));s.value=m.perm;$("#dm").showModal()}
$("#ps").onchange=e=>{tgt.perm=e.target.value;log(T,`${tgt.name} is now ${tgt.perm==="Admin"?"an admin":"a member"}`);if(window.Hub)Hub.saveTeams(TEAMS);render()};
$("#rp").onclick=()=>openPick("replace");
$("#rm").onclick=()=>{if(!confirmRm){confirmRm=true;$("#rm").textContent="Click again to confirm";return}
 T.members=T.members.filter(m=>m!==tgt);T.tasks.forEach(k=>{if(k.assignee===tgt.id)k.assignee=""});log(T,`${tgt.name} was removed from the team`);if(window.Hub)Hub.saveTeams(TEAMS);$("#dm").close();render();toast(tgt.name+" removed")};
$("#inv").onclick=()=>{if(T.members.length+T.invites.length>=T.size)return toast("Your team is full. Remove someone or raise the size first.");openPick("invite")};
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
const fn=$("#fn");fn.role.replaceChildren(...ROLES.slice(1).map(r=>h("option",{},r)));
function openNew(){fn.reset();size=4;$("#ns").textContent=4;$("#ne").textContent="";$("#dn").showModal();fn.name.focus()}
$("#nm").onclick=()=>{size=Math.max(2,size-1);$("#ns").textContent=size};$("#np").onclick=()=>{size=Math.min(10,size+1);$("#ns").textContent=size};
fn.onsubmit=e=>{e.preventDefault();const n=fn.name.value.trim();if(!n)return $("#ne").textContent="Give your team a name.";
 const t={id:Date.now(),name:n,desc:fn.desc.value.trim()||"No description yet.",size,members:[M("me",fn.role.value,"Owner")],invites:[],tasks:[],feed:[{text:"Team created",t:Date.now(),fresh:true}]};
 TEAMS.push(t);T=t;if(window.Hub)Hub.saveTeams(TEAMS);$("#dn").close();render();toast("Team created. Invite your first member.")};
render();
