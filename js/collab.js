if (window.Hub) Hub.renderNav("collab");
function toast(s){const e=$("#toast");if(!e)return;e.textContent=s;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2400)}
const $=s=>document.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x));return e};
const LV=["","Beginner","Comfortable","Advanced","Expert"],MODES=["On campus","Hybrid","Remote"];
const SK=["React","UI design","Figma","TypeScript","Node.js","Flutter","Python","SQL","Machine learning","Pandas","Data visualisation","Pitching","Public speaking","Writing"];
const ROLES=["Builder","Designer","Lead","Researcher","Presenter","Tester"];
const INT=["Hackathons","Climate tech","Open source","Gaming","Fintech","Healthtech","Design systems","Robotics"];
const P=[
["Meera Iyer","Information Technology",5,[["React",3],["UI design",3],["TypeScript",2],["Figma",3]],["Hackathons","Open source","Fintech"],10,"Hybrid",["Builder","Designer"],4],
["Aditi Roy","Design",4,[["Figma",4],["UI design",4],["Prototyping",3],["React",2]],["Hackathons","Climate tech","Design systems"],12,"Hybrid",["Designer","Presenter"],4],
["Kabir Das","Information Technology",3,[["React",4],["TypeScript",3],["Node.js",3]],["Hackathons","Open source","Gaming"],14,"On campus",["Builder","Tester"],3],
["Sneha Paul","Computer Science",5,[["Flutter",3],["Figma",3],["UI design",2],["Python",2]],["Healthtech","Climate tech"],6,"Remote",["Builder","Designer"],2],
["Rohan Mukherjee","Electronics",7,[["Robotics",3],["Python",3],["Machine learning",2]],["Robotics","Hackathons"],9,"On campus",["Builder","Researcher"],5],
["Ananya Ghosh","Computer Science",5,[["Machine learning",4],["Pandas",4],["Data visualisation",3],["Python",4]],["Climate tech","Healthtech"],8,"Hybrid",["Researcher","Lead"],3],
["Imran Sheikh","Management",6,[["Pitching",4],["Public speaking",4],["Writing",3]],["Fintech","Hackathons"],7,"Hybrid",["Presenter","Lead"],3],
["Tanvi Bose","Information Technology",3,[["React",2],["Node.js",2],["SQL",3]],["Open source","Gaming"],15,"Remote",["Builder","Tester"],1],
["Debjit Saha","Computer Science",7,[["TypeScript",4],["React",4],["Node.js",4],["SQL",3]],["Open source","Fintech"],5,"Remote",["Builder","Lead"],6],
["Priya Nair","Design",2,[["UI design",3],["Figma",3],["Branding",3]],["Design systems","Climate tech"],11,"On campus",["Designer"],1],
["Arjun Kapoor","Mechanical",5,[["CAD",3],["Robotics",2],["Writing",2]],["Robotics","Climate tech"],6,"On campus",["Researcher","Tester"],2],
["Zoya Khan","Computer Science",5,[["Python",3],["SQL",3],["Pandas",2],["Public speaking",3]],["Healthtech","Hackathons"],9,"Hybrid",["Presenter","Researcher"],2]
].map(([name,dept,sem,skills,interests,hours,mode,roles,proj])=>({name,dept,sem,skills,interests,hours,mode,roles,proj}));

const userProf = window.Hub ? Hub.getProfile() : null;
const need=new Set(["React","UI design"]),want=new Set(["Designer"]);
const mine=new Set(userProf && userProf.interests && userProf.interests.length ? userProf.interests : ["Hackathons","Climate tech","Open source"]);
const me={hours: userProf?.hours || 8, mode: userProf?.mode || "Hybrid"};
const W={skills:40,interests:15,avail:20,roles:15,exp:10};
const WL={skills:"Skills",interests:"Interests",avail:"Availability",roles:"Roles",exp:"Experience"};
const invited=new Set(),open=new Set(),cards=new Map();let first=true;
const hue=n=>`var(--c${[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%5})`;
function score(p){
 const have=new Map(p.skills),cov=[...need].filter(s=>have.has(s));
 const sk=need.size?.6*([...need].reduce((a,s)=>a+(have.get(s)||0)/4,0)/need.size)+.4*(cov.length/need.size):.5;
 const sh=p.interests.filter(i=>mine.has(i));
 const it=mine.size?Math.min(1,sh.length/Math.min(3,mine.size)):.5;
 const hs=Math.min(1,p.hours/me.hours),ms=p.mode===me.mode?1:(p.mode==="Hybrid"||me.mode==="Hybrid")?.7:.2,av=.6*hs+.4*ms;
 const rs=p.roles.filter(r=>want.has(r)),ro=want.size?rs.length/want.size:.5,ex=Math.min(1,p.proj/3);
 const parts={skills:sk,interests:it,avail:av,roles:ro,exp:ex},sw=Object.values(W).reduce((a,b)=>a+b,0);
 const total=sw?Object.keys(W).reduce((a,k)=>a+W[k]*parts[k],0)/sw:0;
 return{total,parts,cov,sh,rs,have}}
function why(p,r){const o=[];
 if(r.cov.length)o.push("Covers "+r.cov.join(" and "));else if(need.size)o.push("Doesn’t cover your needed skills");
 if(r.sh.length)o.push(r.sh.length+" shared interest"+(r.sh.length>1?"s":"")+": "+r.sh.join(", "));
 o.push(p.hours+" hrs/week, "+p.mode.toLowerCase());
 if(r.rs.length)o.push("Wants "+r.rs.join(" and ").toLowerCase()+" role");
 return o}
function fill(p,r,el){
 const pc=Math.round(r.total*100),isOpen=open.has(p.name);
 const ini=p.name.split(" ").map(x=>x[0]).slice(0,2).join("");
 const slug=p.name.toLowerCase().split(" ")[0];
 el.replaceChildren(
  h("div",{class:"mt"},h("div",{class:"av",style:"background:"+hue(p.name)},ini),h("div",{class:"nm"},h("b",{},p.name),h("span",{},p.dept+" · Sem "+p.sem)),h("div",{class:"pc"},h("div",{class:"pct"+(pc>=70?" hi":"")},pc+"%"),h("span",{},"match"))),
  h("div",{class:"sk"},...p.skills.map(([n,l])=>h("span",{class:"s"+(need.has(n)?" m1":""),title:LV[l]},n,h("u",{},...[1,2,3,4].map(i=>h("i",{class:i<=l?"f":""})))))),
  h("div",{class:"why"},...why(p,r).map(t=>h("span",{},t))),
  isOpen?h("div",{class:"bars"},...Object.keys(W).map(k=>h("div",{class:"bar"},h("span",{},WL[k]),h("i",{},h("b",{style:`width:${Math.round(r.parts[k]*100)}%`})),h("em",{},Math.round(r.parts[k]*100)+"%")))):"",
  h("div",{class:"act"},
    h("button",{class:"lk","aria-expanded":String(isOpen),onclick:()=>{open.has(p.name)?open.delete(p.name):open.add(p.name);fill(p,r,el);if(open.has(p.name))requestAnimationFrame(()=>el.querySelectorAll(".bar b").forEach((b,i)=>{const w=b.style.width;b.style.width=0;requestAnimationFrame(()=>b.style.width=w)}))}},isOpen?"Hide details":"Why this match"),
    h("div",{style:"display:flex;gap:8px"},
      h("a",{class:"btn",style:"background:transparent;border:1px solid var(--line);color:var(--ink);text-decoration:none",href:`messages.html?with=${slug}&name=${encodeURIComponent(p.name)}`},"Message"),
      h("button",{class:"btn"+(invited.has(p.name)?" d":""),onclick:()=>{
        if(invited.has(p.name)){
          invited.delete(p.name);
          toast("Invitation cancelled for "+p.name);
        } else {
          invited.add(p.name);
          if (window.Hub) Hub.inviteCandidate(p.name, p.dept, p.skills.map(s=>s[0]));
          toast("Invited "+p.name+" to your team workspace!");
        }
        fill(p,r,el);
      }},invited.has(p.name)?"Invited ✓":"Invite to team")
    )
  ))}
function render(){
 const L=$("#list"),old=new Map([...cards].map(([k,e])=>[k,e.getBoundingClientRect().top]));
 const rs=P.map(p=>[p,score(p)]).sort((a,b)=>b[1].total-a[1].total);
 rs.forEach(([p,r])=>{let e=cards.get(p.name);if(!e){e=h("article",{class:"m"});cards.set(p.name,e)}fill(p,r,e);L.append(e)});
 $("#cnt").textContent=`${rs.length} students ranked`;
 if(first){first=false;[...L.children].forEach((e,i)=>{e.classList.add("in");e.style.animationDelay=Math.min(i,8)*60+"ms"});return}
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 cards.forEach((e,k)=>{const dy=old.get(k)-e.getBoundingClientRect().top;if(Math.abs(dy)>1)e.animate([{transform:`translateY(${dy}px)`},{transform:"none"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"})})}
function toggles(id,list,set){const b=$(id),d=()=>b.replaceChildren(...list.map(x=>h("button",{class:"tg"+(set.has(x)?" on":""),"aria-pressed":String(set.has(x)),onclick:()=>{set.has(x)?set.delete(x):set.add(x);d();render()}},x)));d()}
toggles("#need",SK,need);toggles("#want",ROLES,want);toggles("#mine",INT,mine);
const mm=()=>$("#mode").replaceChildren(...MODES.map(x=>h("button",{class:me.mode===x?"on":"","aria-pressed":String(me.mode===x),onclick:()=>{me.mode=x;mm();render()}},x)));mm();
$("#hrs").value = me.hours;
$("#hrs").oninput=e=>{me.hours=+e.target.value;$("#hout").textContent=me.hours+" hrs/week";render()};$("#hout").textContent=me.hours+" hrs/week";
$("#wts").replaceChildren(...Object.keys(W).map(k=>{const o=h("output",{},W[k]);return h("label",{class:"wl"},WL[k],h("input",{type:"range",min:0,max:60,value:W[k],oninput:e=>{W[k]=+e.target.value;o.textContent=W[k];render()}}),o)}));
render();
