const $=s=>document.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x));return e};

// Render universal hub navigation
if(window.Hub && typeof window.Hub.renderNav === "function") {
  window.Hub.renderNav("admin");
  const sess = window.Hub.getSession();
  const adminName = (sess && sess.name) ? sess.name : "Dr. S. Banerjee";
  const el = document.getElementById("admin-user-name");
  if(el) el.textContent = adminName;
}
const NS="http://www.w3.org/2000/svg",sv=(t,a={},...c)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);c.forEach(x=>e.append(x));return e};
const min=n=>Date.now()-n*6e4,D=864e5;let id=0;
const ago=t=>{const x=Math.round((Date.now()-t)/6e4);return x<1?"just now":x<60?x+"m ago":x<1440?Math.round(x/60)+"h ago":Math.round(x/1440)+"d ago"};
const fD=d=>new Date(d).toLocaleDateString([],{day:"numeric",month:"short"});
const hue=s=>`var(--c${[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%5})`,ini=s=>s.split(" ").map(x=>x[0]).slice(0,2).join("");
const av=n=>h("div",{class:"av",style:"background:"+hue(n)},ini(n));
const STU=[["Sourav Dutta","Mechanical",3,"sourav.dutta@college.edu","ID card uploaded",12],["Ishita Paul","Computer Science",1,"ishita.paul@college.edu","ID card uploaded",35],["Rahul Nandi","Civil",5,"rahul.n@gmail.com","No ID card",50],["Mitali Sen","Design",2,"mitali.sen@college.edu","ID card uploaded",75],["Arnab Das","Electronics",7,"arnab.das@college.edu","ID card uploaded",120],["Neha Kapoor","Management",4,"neha.k@college.edu","ID photo unclear",200],["Tushar Basu","Information Technology",6,"tushar.basu@college.edu","ID card uploaded",260]].map(([name,dept,sem,email,id_,m])=>({id:++id,name,dept,sem,email,idc:id_,t:min(m),st:"pending",warn:!email.endsWith("@college.edu")||id_!=="ID card uploaded"}));
const PRJ=[["Canteen queue tracker","Riya Sen",[],"Live",2900],["Placement prep chatbot","Ananya Ghosh",[],"Live",4300],["Easy marks: exam notes for sale","Vikram Rao",["Spam","Off-topic","Spam"],"Under review",300],["Assignment answers exchange","Pranav Jain",["Academic dishonesty","Academic dishonesty","Spam","Inappropriate"],"Under review",780],["Peer tutoring marketplace","Debjit Saha",[],"Live",5800],["Hostel energy dashboard","Rohan Mukherjee",["Duplicate"],"Live",1500],["Fest website revamp","Imran Sheikh",[],"Live",8600]].map(([title,owner,flags,st,m])=>({id:++id,title,owner,flags,st,t:min(m)}));
const EVT=[["Smart Campus Hackathon",9,87,120,"Published"],["Intro to Generative AI",3,52,60,"Published"],["Design Sprint with Figma",7,30,30,"Published"],["Startup Pitch Night",12,22,40,"Published"],["Alumni Mentorship Mixer",20,0,80,"Draft"],["Robotics Club Recruitment",5,41,0,"Published"]].map(([title,d,reg,cap,st])=>({id:++id,title,date:Date.now()+d*D,reg,cap,st}));
const REP=[["Academic dishonesty","Project: Assignment answers exchange","Meera Iyer","High","open","This listing offers paid assignment solutions to students.",90],["Harassment","Message in #general (Hostel energy dashboard)","Zoya Khan","High","open","Repeated rude messages after I declined to join the team.",240],["Spam","User: Vikram Rao","Kabir Das","Medium","open","Posting the same listing to every channel.",420],["Plagiarism","Project: Hostel energy dashboard","Tanvi Bose","Low","open","Looks identical to last year’s hackathon entry.",1500],["Inappropriate content","Comment on Startup Pitch Night","Aditi Roy","Medium","investigating","A comment contains offensive language.",2600],["Other","Event: Python Bootcamp","Imran Sheikh","Low","resolved","Registration page showed the wrong date.",4300]].map(([cat,target,by,sev,st,text,m])=>({id:++id,cat,target,by,sev,st,text,t:min(m),note:""}));
const LOG=[["Approved 3 student verifications",180],["Published Smart Campus Hackathon",900],["Resolved report: wrong event date",2200]].map(([text,m])=>({text,t:min(m)}));
const log=t=>LOG.unshift({text:t,t:Date.now()});
const DEPT=[["Computer Science",212,168],["Information Technology",148,109],["Electronics",132,74],["Design",64,52],["Management",118,61],["Mechanical",156,58],["Civil",98,31]];
const SKL=[["UI design",41,19],["Flutter",22,12],["Machine learning",30,44],["Pitching",18,27],["React",34,96],["Python",50,142]];
const WK={"New projects":[4,6,5,9,8,11,10,14,12,16,15,19],"Applications":[18,24,22,35,31,44,40,52,47,61,58,73],"Teams formed":[2,3,3,5,4,7,6,9,8,10,9,12]};
let tab="overview",series="New projects",vf={Verification:"pending",Projects:"all",Reports:"open"};const open=new Set();
const pend=()=>STU.filter(s=>s.st==="pending").length,flagged=()=>PRJ.filter(p=>p.st==="Under review").length,openRep=()=>REP.filter(r=>r.st!=="resolved").length,drafts=()=>EVT.filter(e=>e.st==="Draft").length;
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2400)}
function ask(title,opts,okText,cb,extra){$("#dt").textContent=title;$("#dok").textContent=okText;
 $("#dbody").replaceChildren(...(opts?[h("label",{class:"f"},"Reason",h("select",{id:"dr"},...opts.map(o=>h("option",{},o))))]:[]),...(extra||[]),h("label",{class:"f"},"Note (optional)",h("textarea",{id:"dn",rows:2,maxlength:200})));
 $("#df").onsubmit=e=>{e.preventDefault();cb($("#dr")?$("#dr").value:"",$("#dn").value.trim());$("#dg").close()};$("#dg").showModal()}
$("#dx").onclick=()=>$("#dg").close();$("#dg").addEventListener("click",e=>{if(e.target===$("#dg"))$("#dg").close()});
function seg(items,cur,fn){return h("div",{class:"seg"},...items.map(([k,l])=>h("button",{class:k===cur?"on":"","aria-pressed":String(k===cur),onclick:()=>fn(k)},l)))}
function cnt(el,n){const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,t0=performance.now();if(reduce){el.textContent=n.toLocaleString();return}const f=t=>{const p=Math.min(1,(t-t0)/800);el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function grow(root){requestAnimationFrame(()=>requestAnimationFrame(()=>root.querySelectorAll("[data-w]").forEach(e=>e.style.width=e.dataset.w)))}
function stat(label,n,d,cls,go){const b=h("div",{class:"big"},"0");cnt(b,n);return h(go?"button":"div",{class:"st "+(cls||""),onclick:go?()=>{tab=go;render()}:null},h("small",{},label),b,d?h("div",{class:"d"},d):"")}
function line(){const v=WK[series],mx=Math.max(...v)*1.1,W=600,H=190,x=i=>30+i*(W-40)/(v.length-1),y=n=>H-20-n/mx*(H-40);
 const pts=v.map((n,i)=>[x(i),y(n)]),d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
 return sv("svg",{class:"ch",viewBox:`0 0 ${W} ${H}`,role:"img","aria-label":series+" per week over 12 weeks"},...[0,.5,1].map(f=>sv("line",{class:"gl",x1:30,x2:W-10,y1:H-20-f*(H-40),y2:H-20-f*(H-40)})),...[0,.5,1].map(f=>{const t=sv("text",{x:22,y:H-16-f*(H-40),"text-anchor":"end"});t.textContent=Math.round(mx*f);return t}),
  sv("path",{class:"ar",d:d+` L${x(v.length-1)} ${H-20} L30 ${H-20} Z`}),sv("path",{class:"ln",d,pathLength:1}),
  ...pts.map((p,i)=>{const c=sv("circle",{cx:p[0],cy:p[1],r:i===v.length-1?5:3,fill:"var(--acc)"}),t=sv("title");t.textContent=`Week ${i+1}: ${v[i]}`;c.append(t);return c}),
  ...[0,3,6,9,11].map(i=>{const t=sv("text",{x:x(i),y:H-3,"text-anchor":"middle"});t.textContent="W"+(i+1);return t}))}
function overview(){const m=$("#main"),ch=h("div",{id:"lc"},line());
 const D2=[...DEPT].sort((a,b)=>b[2]/b[1]-a[2]/a[1]),mxS=Math.max(...SKL.flat().filter(x=>typeof x==="number"));
 const activeProjCount = (window.Hub && window.Hub.getProjects()) ? window.Hub.getProjects().length : (82+PRJ.filter(p=>p.st==="Live").length);
 const activeTeamCount = (window.Hub && window.Hub.getTeams()) ? window.Hub.getTeams().length : 61;
 m.replaceChildren(h("div",{class:"col fv"},h("div",{},h("h2",{},"Overview"),h("p",{class:"mute"},"How collaboration is going across campus")),
  h("div",{class:"four"},stat("Verified students",1102+STU.filter(s=>s.st==="approved").length,h("span",{},h("span",{class:"up"},"▲ 38")," this week")),stat("Active projects",activeProjCount,"Across 7 departments",null,"Projects"),stat("Active teams",activeTeamCount,"Avg team size 3.8"),stat("Events this month",14,"1,046 registrations")),
  h("div",{},h("h3",{style:"margin-bottom:8px"},"Needs your attention"),h("div",{class:"four"},stat("Pending verifications",pend(),"Review queue",pend()?"hot":"ok","Verification"),stat("Projects under review",flagged(),"Flagged by students",flagged()?"hot":"ok","Projects"),stat("Open reports",openRep(),"Complaints to handle",openRep()?"hot":"ok","Reports"),stat("Draft events",drafts(),"Not yet published",drafts()?"":"ok","Events"))),
  h("div",{class:"card"},h("div",{class:"sh"},h("h3",{},"Collaboration activity, last 12 weeks"),seg(Object.keys(WK).map(k=>[k,k]),series,k=>{series=k;$("#lc").replaceChildren(line());document.querySelectorAll("#main .seg button").forEach(b=>{const on=b.textContent===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))})})),ch),
  h("div",{class:"two"},h("div",{class:"card"},h("h3",{},"Participation by department"),h("p",{class:"mute",style:"font-size:13px"},"Students in at least one team"),...D2.map(([n,t,p])=>h("div",{class:"hb"},h("span",{},n),h("i",{},h("b",{"data-w":Math.round(p/t*100)+"%"})),h("em",{},Math.round(p/t*100)+"% · "+p)))),
   h("div",{class:"card"},h("h3",{},"Skills in demand vs supply"),h("p",{class:"mute",style:"font-size:13px"},"Requested in projects vs students who have it"),...SKL.map(([n,dm,sp])=>h("div",{class:"sd"},h("span",{},n),h("div",{},h("i",{style:"background:var(--c2)","data-w":dm/mxS*100+"%"}),h("i",{style:"background:var(--c0)","data-w":sp/mxS*100+"%"})),dm>sp?h("span",{class:"tag md"},(dm/sp).toFixed(1)+"× short"):h("span",{class:"tag lo"},"Covered"))),h("div",{class:"mt",style:"display:flex;gap:14px;font-size:12.5px;color:var(--mute);margin-top:12px"},h("span",{},"■ Requested"),h("span",{style:"color:var(--c0)"},"■ Students")))),
  h("div",{class:"two"},h("div",{class:"card"},h("h3",{},"Collaboration funnel"),...[["Applications sent",420],["Accepted",268],["Teams formed",61],["Projects shipped",24]].map(([n,v])=>h("div",{class:"fn"},h("span",{},n),h("b",{"data-w":Math.max(14,v/420*100)+"%"},v)))),
   h("div",{class:"card"},h("h3",{},"Recent admin actions"),...(LOG.slice(0,6).map(l=>h("div",{class:"lg"},h("i"),h("span",{},l.text),h("small",{},ago(l.t)))))))));grow(m)}
function verify(){const f=vf.Verification,L=STU.filter(s=>f==="all"||s.st===f),m=$("#main"),sel=new Set();
 const ok=h("button",{class:"btn",disabled:"",onclick:()=>{const n=sel.size;sel.forEach(i=>decide(STU.find(s=>s.id===i),"approved",null,true));log(`Approved ${n} student verification${n>1?"s":""}`);toast(n+" approved");render()}},"Approve selected");
 const rows=L.map(s=>{const ck=h("input",{type:"checkbox",class:"ck","aria-label":"Select "+s.name,disabled:s.st!=="pending"?"":null,onchange:e=>{e.target.checked?sel.add(s.id):sel.delete(s.id);ok.disabled=!sel.size;ok.textContent=sel.size?`Approve selected (${sel.size})`:"Approve selected"}});
  const row=h("div",{class:"row"},ck,h("div",{style:"display:flex;gap:12px;align-items:center;min-width:0"},av(s.name),h("div",{style:"min-width:0"},h("b",{},s.name),h("small",{},`${s.dept} · Sem ${s.sem} · ${s.email}`),h("small",{style:"display:block"},`${s.idc} · submitted ${ago(s.t)}`))),
  s.st==="pending"?h("div",{class:"r"},s.warn?h("span",{class:"tag md"},"Check details"):"",h("button",{class:"btn g",onclick:()=>ask("Reject "+s.name,["ID card missing or unclear","Non-college email","Details don’t match records","Duplicate account"],"Reject",(r)=>decide(s,"rejected",r,false,row))},"Reject"),h("button",{class:"btn",onclick:()=>{decide(s,"approved",null,false,row)}},"Approve")):h("span",{class:"tag "+(s.st==="approved"?"lo":"hi")},s.st==="approved"?"Approved":"Rejected"));return row});
 m.replaceChildren(h("div",{class:"card fv"},h("div",{class:"sh"},h("div",{},h("h2",{},"Student verification"),h("p",{class:"mute"},"Confirm each student belongs to the college")),seg([["pending","Pending ("+pend()+")"],["approved","Approved"],["rejected","Rejected"],["all","All"]],f,k=>{vf.Verification=k;verify()})),f==="pending"&&L.length?h("div",{class:"bar"},ok):"",...(rows.length?rows:[h("p",{class:"empty"},"Nothing in this list.")])))}
function decide(s,st,reason,bulk,row){const go=()=>{s.st=st;if(!bulk){log(`${st==="approved"?"Approved":"Rejected"} verification for ${s.name}`+(reason?` (${reason.toLowerCase()})`:""));toast(`${s.name} ${st}`);render()}};
 if(row&&!bulk){row.classList.add("out");setTimeout(go,360)}else go()}
function projects(){const f=vf.Projects,L=PRJ.filter(p=>f==="all"||(f==="flagged"&&p.st==="Under review")||(f==="removed"&&p.st==="Removed")),m=$("#main");
 m.replaceChildren(h("div",{class:"card fv"},h("div",{class:"sh"},h("div",{},h("h2",{},"Project moderation"),h("p",{class:"mute"},"Review listings that students have flagged")),seg([["flagged","Under review ("+flagged()+")"],["all","All"],["removed","Removed"]],f,k=>{vf.Projects=k;projects()})),
  ...(L.length?L.map(p=>h("div",{class:"row",style:"grid-template-columns:minmax(0,1fr) auto"},h("div",{},h("b",{},p.title),h("small",{},`By ${p.owner} · posted ${ago(p.t)}`),p.flags.length?h("div",{style:"display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"},h("span",{class:"tag hi"},p.flags.length+" flag"+(p.flags.length>1?"s":"")),...[...new Set(p.flags)].map(x=>h("span",{class:"tag"},x))):""),
   h("div",{class:"r"},p.st==="Removed"?h("span",{class:"tag hi"},"Removed"):p.st==="Under review"?[h("button",{class:"btn g",onclick:()=>{p.st="Live";p.flags=[];log("Cleared flags on “"+p.title+"”");toast("Listing approved");projects();badges()}},"Keep listing"),h("button",{class:"btn d",onclick:()=>ask("Remove “"+p.title+"”",["Violates academic integrity rules","Spam or off-topic","Inappropriate content","Duplicate listing"],"Remove listing",r=>{
  p.st="Removed";
  if(window.Hub){
    const projs = window.Hub.getProjects();
    const filtered = projs.filter(proj => proj.title !== p.title);
    window.Hub.saveProjects(filtered);
  }
  log(`Removed “${p.title}” (${r.toLowerCase()})`);
  toast("Listing removed");
  render();
})},"Remove")]:h("span",{class:"tag lo"},"Live")))):[h("p",{class:"empty"},"No projects here.")])))}
function events(){const m=$("#main");
 m.replaceChildren(h("div",{class:"card fv"},h("div",{class:"sh"},h("div",{},h("h2",{},"Event management"),h("p",{class:"mute"},"Publish, update or cancel campus events")),h("button",{class:"btn",onclick:newEvt},"Create event")),
  ...EVT.map(e=>h("div",{class:"row",style:"grid-template-columns:minmax(0,1fr) auto"},h("div",{},h("b",{},e.title),h("small",{},fD(e.date)+" · "+(e.cap?`${e.reg} of ${e.cap} registered`:`${e.reg} registered, no cap`)),e.cap?h("span",{class:"bx"},h("b",{style:`width:${Math.min(100,e.reg/e.cap*100)}%`})):""),
   h("div",{class:"r"},h("span",{class:"tag "+(e.st==="Published"?"lo":e.st==="Cancelled"?"hi":"md")},e.st),e.st==="Draft"?h("button",{class:"btn",onclick:()=>{e.st="Published";log("Published "+e.title);toast("Event published");render()}},"Publish"):"",e.st==="Published"?h("button",{class:"btn d",onclick:()=>ask("Cancel “"+e.title+"”",["Venue unavailable","Low registration","Speaker unavailable","Other"],"Cancel event",r=>{e.st="Cancelled";log(`Cancelled ${e.title} (${r.toLowerCase()}). ${e.reg} registrants notified`);toast(e.reg+" registrants will be notified");render()})},"Cancel"):"")))))}
function newEvt(){$("#dt").textContent="Create an event";$("#dok").textContent="Save as draft";
 $("#dbody").replaceChildren(h("label",{class:"f"},"Title",h("input",{id:"et",maxlength:60})),h("label",{class:"f"},"Date",h("input",{id:"ed",type:"date"})),h("label",{class:"f"},"Capacity (0 for no cap)",h("input",{id:"ec",type:"number",min:0,value:50})));
 $("#df").onsubmit=e=>{e.preventDefault();const t=$("#et").value.trim(),d=$("#ed").value;if(!t||!d){toast("Add a title and a date");return}EVT.unshift({id:++id,title:t,date:new Date(d+"T10:00").getTime(),reg:0,cap:+$("#ec").value||0,st:"Draft"});log("Created draft event "+t);$("#dg").close();toast("Saved as draft");render()};$("#dg").showModal()}
function reports(){const f=vf.Reports,L=REP.filter(r=>f==="all"||(f==="open"?r.st!=="resolved":r.st==="resolved")),m=$("#main");
 m.replaceChildren(h("div",{class:"card fv"},h("div",{class:"sh"},h("div",{},h("h2",{},"Reports and complaints"),h("p",{class:"mute"},"Reports from students, newest first")),seg([["open","Open ("+openRep()+")"],["resolved","Resolved"],["all","All"]],f,k=>{vf.Reports=k;reports()})),
  ...(L.length?L.map(r=>{const o=open.has(r.id);return h("div",{class:"row",style:"grid-template-columns:minmax(0,1fr) auto"},h("div",{},h("b",{},r.cat+" · "+r.target),h("small",{},`Reported by ${r.by} · ${ago(r.t)}`)),
   h("div",{class:"r"},h("span",{class:"tag "+({High:"hi",Medium:"md",Low:"lo"}[r.sev])},r.sev),h("span",{class:"tag"},r.st==="open"?"Open":r.st==="investigating"?"Investigating":"Resolved"),h("button",{class:"btn g","aria-expanded":String(o),onclick:()=>{o?open.delete(r.id):open.add(r.id);reports()}},o?"Hide":"Review")),
   o?h("div",{class:"det"},h("p",{},"“"+r.text+"”"),r.note?h("p",{class:"mute",style:"margin-top:8px"},"Outcome: "+r.note):"",r.st!=="resolved"?h("div",{class:"dr",style:"justify-content:flex-start;margin-top:12px"},r.st==="open"?h("button",{class:"btn g",onclick:()=>{r.st="investigating";log("Started investigating: "+r.cat.toLowerCase()+" report");toast("Marked as investigating");render()}},"Start investigating"):"",h("button",{class:"btn",onclick:()=>ask("Resolve report",["Action taken","Warning issued","No violation found"],"Resolve",(x,n)=>{r.st="resolved";r.note=x+(n?". "+n:"");log(`Resolved ${r.cat.toLowerCase()} report (${x.toLowerCase()})`);toast("Report resolved");render()})},"Resolve")):""):"")}):[h("p",{class:"empty"},"No reports here.")])))}
const TABS=[["overview","Overview",()=>0],["Verification","Verification",pend],["Projects","Projects",flagged],["Events","Events",drafts],["Reports","Reports",openRep]];
function badges(){$("#nav").replaceChildren(...TABS.map(([k,l,f])=>h("button",{class:"nv"+(k===tab?" on":""),onclick:()=>{tab=k;render()}},l,h("span",{class:"bd"},f()||""))))}
function render(){badges();({overview,Verification:verify,Projects:projects,Events:events,Reports:reports})[tab]()}
render();
