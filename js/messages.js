if (window.Hub) Hub.renderNav("messages");
const $=s=>document.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==="class")e.className=a[k];else if(k.startsWith("on"))e[k]=a[k];else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x));return e};
const myName = window.Hub ? Hub.getUserName() : "Riya Sen";
const PE={me:{n:myName},meera:{n:"Meera Iyer",on:1},aditi:{n:"Aditi Roy",on:1},kabir:{n:"Kabir Das",on:0},rohan:{n:"Rohan Mukherjee",on:1},zoya:{n:"Zoya Khan",on:0}};
const H=36e5,D=864e5,now=Date.now();let k=0;
const m=(from,text,ago,file)=>({id:++k,from,text,t:now-ago,file});
const F=(name,size)=>({name,size,demo:1});
const C=[
{id:"c1",type:"channel",group:"Canteen queue tracker",name:"general",members:["me","meera","aditi"],older:2,msgs:[m("meera","Kicked off the dashboard repo. Ping me if you want a walkthrough.",2.2*D),m("me","Nice. I’ll expose the queue endpoint by Thursday.",2.2*D-20*6e4),m("aditi","Sharing the requirements doc so we’re all on the same page.",1.1*D,F("Requirements v1.pdf",482000)),m("meera","Thanks, reading it now.",1.1*D-8*6e4),m("me","Standup at 5 today? Quick sync on the QR flow.",3*H),m("aditi","Works for me.",2.8*H)]},
{id:"c2",type:"channel",group:"Canteen queue tracker",name:"design",members:["me","meera","aditi"],older:2,msgs:[m("aditi","First pass of the check-in flow is done.",1.4*D),m("aditi","Here’s the Figma export if you want to look offline.",1.4*D-5*6e4,F("Check-in flow v2.fig",2410000)),m("meera","Love the empty state. I can build that this week.",1.3*D),m("me","Could we make the wait time bigger on the card?",5*H)]},
{id:"c3",type:"channel",group:"Hostel energy dashboard",name:"general",members:["me","rohan","zoya"],older:1,msgs:[m("rohan","CSV parser is merged. Block-wise totals next.",1.6*D),m("zoya","I’ll start the demo script once we have charts.",1.5*D),m("me","Chart skeleton is up on my branch.",6*H)]},
{id:"g1",type:"group",name:"Hackathon crew",members:["me","meera","aditi","kabir"],older:2,msgs:[m("kabir","Registration closes Friday. Who’s still in?",1.8*D),m("aditi","In.",1.8*D-3*6e4),m("meera","In as well.",1.8*D-5*6e4),m("me","Count me in. Let’s lock the idea tonight.",1.7*D)]},
{id:"d1",type:"dm",with:"meera",members:["me","meera"],older:2,msgs:[m("meera","Do you have time to review my PR?",26*H),m("me","Yes, after lunch.",25*H),m("meera","Thanks!",25*H-6e4)]},
{id:"d2",type:"dm",with:"aditi",members:["me","aditi"],older:2,msgs:[m("me","The onboarding screens look great.",2*D),m("aditi","Thank you! Any spacing nits?",2*D-9*6e4)]},
{id:"d3",type:"dm",with:"kabir",members:["me","kabir"],older:1,msgs:[m("kabir","Are you joining the hackathon team?",3*D),m("me","Yes, sending details soon.",3*D-12*6e4)]}
].map(c=>({unread:0,draft:"",...c}));

// Check URL parameters to see if we should open a specific person or team
const urlParams = new URLSearchParams(window.location.search);
const withParam = urlParams.get("with");
const nameParam = urlParams.get("name");
const groupParam = urlParams.get("group");
const convParam = urlParams.get("conv");

if (withParam && !PE[withParam]) {
  PE[withParam] = { n: nameParam || withParam.charAt(0).toUpperCase() + withParam.slice(1), on: 1 };
  const newDm = { id: "d_" + withParam, type: "dm", with: withParam, members: ["me", withParam], older: 0, msgs: [], unread: 0, draft: "" };
  C.push(newDm);
}

let N = window.Hub ? Hub.getNotifications() : [{id:1,icon:"📎",text:"Aditi Roy shared Check-in flow v2.fig in #design",conv:"c2",t:now-1.4*D,read:true}];
let cur=null,nid=100;
const OLD=["Morning! Did anyone get a chance to look at the schedule?","I’ll update the board after class.","Added a few notes to the doc.","That makes sense to me.","Can we keep it short tomorrow?","Great, thanks for picking that up."];
const REP=["Sounds good, I’ll take a look.","Can we sync after class?","Nice, thanks for sharing that.","On it. Give me an hour.","Got it, that works for me.","Great idea. Let’s try it."];
const hue=s=>`var(--c${[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%5})`,ini=s=>s.split(" ").map(x=>x[0]).slice(0,2).join("");
const name=c=>c.type==="dm"?(PE[c.with]?.n || c.with):(c.type==="channel"?"# "+c.name:c.name);
const avatar=(c)=>{if(c.type==="channel")return h("div",{class:"av hash"},"#");if(c.type==="group")return h("div",{class:"av",style:"background:var(--c4)"},"👥");const p=PE[c.with]||{n:c.with,on:1};return h("div",{class:"av",style:"background:"+hue(p.n)},ini(p.n),h("i",{class:"pres"+(p.on?" on":"")}))};
const pav=id=>h("div",{class:"av",style:"background:"+hue(PE[id]?.n || id)},ini(PE[id]?.n || id));
const fmtT=t=>new Date(t).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
const dk=t=>new Date(t).toDateString();
const dayL=t=>{const d=dk(t);return d===dk(Date.now())?"Today":d===dk(Date.now()-D)?"Yesterday":new Date(t).toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"})};
const ago=t=>{const x=Math.round((Date.now()-t)/6e4);return x<1?"just now":x<60?x+"m ago":x<1440?Math.round(x/60)+"h ago":Math.round(x/1440)+"d ago"};
const sz=b=>b>1e6?(b/1e6).toFixed(1)+" MB":Math.max(1,Math.round(b/1e3))+" KB";
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2600)}
function list(){const q=$("#q").value.toLowerCase().trim(),L=C.filter(c=>!q||name(c).toLowerCase().includes(q)||(c.group||"").toLowerCase().includes(q)),out=[];
 const item=c=>{const last=c.msgs[c.msgs.length-1];return h("button",{class:"ci"+(c===cur?" on":""),onclick:()=>open(c)},avatar(c),h("div",{style:"min-width:0"},h("b",{},name(c)),h("small",{},last?(last.from==="me"?"You: ":"")+(last.text||"📎 "+last.file.name):"No messages")),h("div",{class:"r"},last?h("span",{},ago(last.t)):"",c.unread?h("span",{class:"ub"},c.unread):""))};
 const ch=L.filter(c=>c.type==="channel");if(ch.length){out.push(h("div",{class:"gh"},"Project channels"));[...new Set(ch.map(c=>c.group))].forEach(g=>{out.push(h("div",{class:"gh sub"},g),...ch.filter(c=>c.group===g).map(item))})}
 const gr=L.filter(c=>c.type==="group");if(gr.length)out.push(h("div",{class:"gh"},"Groups"),...gr.map(item));
 const dm=L.filter(c=>c.type==="dm");if(dm.length)out.push(h("div",{class:"gh"},"Direct messages"),...dm.map(item));
 $("#sl").replaceChildren(...(out.length?out:[h("p",{class:"empty"},"No conversations match.")]))}
function mEl(x,prev){const n=[],mine=x.from==="me";
 if(!prev||dk(prev.t)!==dk(x.t))n.push(h("div",{class:"day"},h("span",{},dayL(x.t))));
 const g=prev&&prev.from===x.from&&x.t-prev.t<3e5&&dk(prev.t)===dk(x.t);
 const body=[];if(!g)body.push(h("div",{class:"who"},mine?"You":(PE[x.from]?.n || x.from),h("time",{},fmtT(x.t))));
 if(x.text)body.push(h("div",{class:"bub"},...x.text.split(/(@\w+)/g).map(s=>s.startsWith("@")?h("span",{class:"mn"},s):s)));
 if(x.file){const f=x.file,ext=(f.name.split(".").pop()||"file").slice(0,4);
  if(f.img)body.push(h("img",{class:"pic",src:f.url,alt:f.name}));
  body.push(h("div",{class:"file"},h("div",{class:"ex",style:"background:"+hue(ext)},ext),h("div",{style:"min-width:0"},h("b",{title:f.name},f.name),h("small",{},sz(f.size))),f.url?h("a",{href:f.url,download:f.name},"Save"):h("button",{onclick:()=>toast("Previews aren’t available in this demo")},"Open")))}
 n.push(h("div",{class:"m"+(mine?" me":"")+(g?" g":"")},mine?"":(g?h("div",{class:"sp"}):pav(x.from)),h("div",{class:"bd"},...body)));return n}
function chat(end=true){const l=$("#ml");l.replaceChildren(cur.older>0?h("button",{class:"more",onclick:more},"Load earlier messages"):h("p",{class:"start"},"This is the start of the conversation."));
 cur.msgs.forEach((x,i)=>mEl(x,cur.msgs[i-1]).forEach(e=>{e.style.animation="none";l.append(e)}));if(end)l.scrollTo({top:l.scrollHeight,behavior:"instant"})}
function more(){const l=$("#ml"),h0=l.scrollHeight,t0=cur.msgs[0].t,mem=cur.members.filter(x=>x!=="me"),o=[];
 for(let i=0;i<6;i++)o.push({id:++k,from:i%3===2?"me":mem[i%mem.length],text:OLD[i],t:t0-(6-i)*4*H-D*.3});
 cur.msgs.unshift(...o);cur.older--;chat(false);l.style.scrollBehavior="auto";l.scrollTop=l.scrollHeight-h0;l.style.scrollBehavior=""}
function head(){
 $("#ct").textContent=name(cur);$("#chav").replaceChildren(avatar(cur));
 const on=cur.members.filter(x=>x!=="me"&&PE[x]?.on).length;
 $("#cs").textContent=cur.type==="dm"?(PE[cur.with]?.on?"Online":"Offline"):`${cur.members.length} members · ${on+1} online`+(cur.group?" · "+cur.group:"");
 $("#note").textContent=cur.type==="dm"&&!PE[cur.with]?.on?(PE[cur.with]?.n || "User").split(" ")[0]+" is offline. They’ll see your message later.":"";
 // If it's a team channel, add a quick link to team workspace
 const existingWs = document.querySelector("#ch-ws-link");
 if (existingWs) existingWs.remove();
 if (cur.group) {
   const ws = h("a", { id: "ch-ws-link", class: "btn g", style: "margin-left:auto;font-size:12px;padding:4px 9px;text-decoration:none", href: `workplace.html?team=${encodeURIComponent(cur.group)}` }, "Team Workspace →");
   document.querySelector(".ch").appendChild(ws);
 }
}
function open(c){cur=c;c.unread=0;N.forEach(n=>{if(n.conv===c.id)n.read=true});$("#app").classList.add("open");head();chat();list();bell();$("#tx").value=c.draft;fit();$("#sd").disabled=!c.draft.trim();$("#np").hidden=true}
function push(c,x){c.msgs.push(x);if(c===cur){const l=$("#ml"),near=l.scrollHeight-l.scrollTop-l.clientHeight<140,ty=l.querySelector(".typ");if(ty)ty.remove();mEl(x,c.msgs[c.msgs.length-2]).forEach(e=>l.append(e));if(near||x.from==="me")l.scrollTo({top:l.scrollHeight,behavior:"smooth"})}list()}
function incoming(c,from,text,file){const x={id:++k,from,text,t:Date.now(),file};push(c,x);if(c!==cur){c.unread++;const mention=/@Riya/i.test(text||"");N.unshift({id:++nid,icon:mention?"@":file?"📎":"💬",text:`${PE[from]?.n || from} ${mention?"mentioned you in":file?"shared a file in":"messaged you in"} ${c.type==="dm"?"a direct message":name(c)}`,conv:c.id,t:Date.now(),read:false});if(window.Hub)Hub.addNotification(N[0]);list();bell();toast(`${PE[from]?.n || from}: ${text||file.name}`.slice(0,70))}else list()}
function reply(c){const who=c.type==="dm"?(PE[c.with]?.on?c.with:null):c.members.filter(x=>x!=="me"&&PE[x]?.on)[Math.floor(Math.random()*2)%Math.max(1,c.members.filter(x=>x!=="me"&&PE[x]?.on).length)];if(!who)return;
 setTimeout(()=>{if(c===cur){const l=$("#ml");if(!l.querySelector(".typ")){l.append(h("div",{class:"typ"},h("i"),h("i"),h("i"),(PE[who]?.n || who).split(" ")[0]+" is typing"));l.scrollTo({top:l.scrollHeight,behavior:"smooth"})}}
  setTimeout(()=>incoming(c,who,REP[Math.floor(Math.random()*REP.length)]),1800)},900)}
function send(){const v=$("#tx").value.trim();if(!v)return;push(cur,{id:++k,from:"me",text:v,t:Date.now()});$("#tx").value="";cur.draft="";$("#sd").disabled=true;fit();reply(cur)}
function fit(){const t=$("#tx");t.style.height="auto";t.style.height=Math.min(t.scrollHeight,130)+"px"}
$("#tx").oninput=e=>{cur.draft=e.target.value;$("#sd").disabled=!e.target.value.trim();fit()};
$("#tx").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}};$("#sd").onclick=send;
$("#att").onclick=()=>$("#fi").click();
$("#fi").onchange=e=>{[...e.target.files].forEach(f=>{const img=f.type.startsWith("image/");push(cur,{id:++k,from:"me",t:Date.now(),file:{name:f.name,size:f.size,img,url:URL.createObjectURL(f)}})});e.target.value="";toast("File shared");reply(cur)};
$("#q").oninput=list;$("#back").onclick=()=>$("#app").classList.remove("open");
function bell(){const u=N.filter(n=>!n.read).length;$("#cnt").textContent=u||"";if(!$("#np").hidden)panel()}
function panel(){const p=$("#np");p.replaceChildren(h("div",{class:"nh"},"Notifications",h("button",{onclick:()=>{N.forEach(n=>n.read=true);bell()}},"Mark all read")),...(N.length?N.slice(0,8).map(n=>h("button",{class:"ni"+(n.read?"":" u"),onclick:()=>open(C.find(c=>c.id===n.conv))},h("div",{class:"ic"},n.icon),h("div",{},n.text,h("small",{},ago(n.t))))):[h("p",{class:"empty"},"You’re all caught up.")]))}
$("#bell").onclick=e=>{e.stopPropagation();const p=$("#np");p.hidden=!p.hidden;$("#bell").setAttribute("aria-expanded",String(!p.hidden));if(!p.hidden)panel()};
document.addEventListener("click",e=>{if(!e.target.closest("#np")){$("#np").hidden=true;$("#bell").setAttribute("aria-expanded","false")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#np").hidden=true});

// Select initial conversation based on query parameters
let targetConv = C[0];
if (withParam) {
  const match = C.find(c => c.type === "dm" && c.with === withParam);
  if (match) targetConv = match;
} else if (groupParam) {
  const match = C.find(c => c.group && c.group.toLowerCase().includes(groupParam.toLowerCase()));
  if (match) targetConv = match;
} else if (convParam) {
  const match = C.find(c => c.id === convParam);
  if (match) targetConv = match;
}

cur = targetConv;
head();chat();list();$("#app").classList.remove("open");bell();
setTimeout(()=>incoming(C[1],"aditi","@Riya can you review the new onboarding screens when you get a minute?"),7000);
setTimeout(()=>incoming(C[4],"meera","Pushed the dashboard branch. Sharing the build notes.",F("build-notes.md",18400)),17000);
