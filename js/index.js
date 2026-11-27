const $=s=>document.querySelector(s),d=$("#dlg");
let mode="login";
let currentRole="student";

const ACCOUNTS_KEY="cch.accounts.v1";
const SESSION_KEY="cch.session.v1";
const PROFILE_KEY="cch.profile.v1";
const PROFILES_MAP_KEY="cch.profiles.all.v1";

const DEFAULT_ACCOUNTS={
  "riya@college.edu":{
    name:"Riya Sen",
    email:"riya@college.edu",
    pw:"password123",
    dept:"Computer Science",
    sem:"5",
    role:"student"
  },
  "admin@college.edu":{
    name:"Dr. S. Banerjee",
    email:"admin@college.edu",
    pw:"admin123",
    dept:"Administration",
    sem:"Faculty",
    role:"admin"
  }
};

const baseSeed={
  name:"Riya Sen",dept:"Computer Science",sem:"5",bio:"I build web products and like turning rough ideas into working demos. Looking for a designer and someone who enjoys data.",github:"",linkedin:"",portfolio:"",hours:8,mode:"Hybrid",roles:["Builder","Lead"],open:true,
  skills:[["React","Engineering",3],["Python","Engineering",4],["FastAPI","Engineering",2],["SQL","Engineering",3],["Machine learning","Data & AI",2],["Pandas","Data & AI",3],["Figma","Design",2],["Pitching","Business",2],["Public speaking","People",3],["Team leadership","People",2]].map(([name,cat,lvl])=>({name,cat,lvl})),
  interests:["Hackathons","Climate tech","Open source"],looking:["UI designer","Mobile developer"],
  projects:[{type:"Project",title:"Canteen queue tracker",role:"Backend"},{type:"Achievement",title:"Finalist, inter-college hackathon",role:"Team lead"}]
};

function getAccounts(){
  try{
    const raw=localStorage.getItem(ACCOUNTS_KEY);
    if(!raw){localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(DEFAULT_ACCOUNTS));return structuredClone(DEFAULT_ACCOUNTS)}
    const parsed=JSON.parse(raw);
    if(!parsed["admin@college.edu"]){
      parsed["admin@college.edu"]=DEFAULT_ACCOUNTS["admin@college.edu"];
      localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(parsed));
    }
    return parsed||structuredClone(DEFAULT_ACCOUNTS);
  }catch(e){return structuredClone(DEFAULT_ACCOUNTS)}
}

function saveAccounts(accs){
  try{localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(accs))}catch(e){}
}

function getProfilesMap(){
  try{return JSON.parse(localStorage.getItem(PROFILES_MAP_KEY)||"{}")}catch(e){return {}}
}

function saveProfilesMap(m){
  try{localStorage.setItem(PROFILES_MAP_KEY,JSON.stringify(m))}catch(e){}
}

function showMsg(text,isErr){
  const m=$("#msg");m.textContent=text;m.className="msg "+(isErr?"err":"ok");
}

function setRole(r){
  currentRole=r;
  document.querySelectorAll(".role-btn").forEach(b=>{
    const isCurrent=b.dataset.role===r;
    b.classList.toggle("on",isCurrent);
    b.style.background=isCurrent?"var(--card)":"transparent";
    b.style.color=isCurrent?"var(--ink)":"var(--mute)";
    b.style.boxShadow=isCurrent?"0 1px 3px rgba(20,33,61,.12)":"none";
  });
  const hint=$("#demoHint");
  if(hint&&mode!=="signup"){
    hint.innerHTML=r==="admin"
      ?'Demo admin login: <code>admin@college.edu</code> · <code>admin123</code>'
      :'Demo student login: <code>riya@college.edu</code> · <code>password123</code>';
  }
}

function setMode(m){
  mode=m;
  document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===m));
  $("#nm").hidden=m!=="signup";
  $("#go").textContent=m==="signup"?"Create account":"Log in";
  $("#go").disabled=false;
  showMsg("",false);
  const hint=$("#demoHint");if(hint)hint.hidden=m==="signup";
  $("#f").pw.autocomplete=m==="signup"?"new-password":"current-password";
  setRole(currentRole);
}

function bindOpenButtons(){
  document.querySelectorAll("[data-open]").forEach(b=>{
    b.onclick=()=>{
      setMode(b.dataset.open);
      d.showModal();
      (mode==="signup"?$("#f").name:$("#f").email).focus();
    };
  });
}

function updateNavState(){
  const navLinks=$(".links");
  if(!navLinks)return;
  let sess=null;
  try{sess=JSON.parse(localStorage.getItem(SESSION_KEY)||"null")}catch(e){}

  if(sess&&(sess.email||sess.name)){
    const isAdmin=sess.role==="admin";
    const destHref=isAdmin?"admin.html":"student.html";
    const destLabel=isAdmin?"Admin Dashboard":"Profile";

    navLinks.innerHTML=`<a class="t" href="#features">Features</a><a class="b p" href="${destHref}">${destLabel}</a><button class="b g" id="signout-btn" type="button">Sign out</button>`;
    const so=$("#signout-btn");
    if(so){
      so.onclick=()=>{
        try{localStorage.removeItem(SESSION_KEY)}catch(e){}
        updateNavState();
      };
    }
  }else{
    navLinks.innerHTML=`<a class="t" href="#features">Features</a><button class="b g" data-open="login" type="button">Log in</button><button class="b p" data-open="signup" type="button">Sign up</button>`;
    bindOpenButtons();
  }

  const heroCta=document.querySelector(".hero .cta button.b.p");
  if(heroCta){
    if(sess&&(sess.email||sess.name)){
      if(sess.role==="admin"){
        heroCta.textContent="Open Admin Dashboard";
        heroCta.onclick=()=>{window.location.href="admin.html"};
      }else{
        heroCta.textContent="Go to your profile";
        heroCta.onclick=()=>{window.location.href="student.html"};
      }
    }else{
      heroCta.textContent="Create your profile";
      heroCta.onclick=()=>{setMode("signup");setRole("student");d.showModal();$("#f").name.focus()};
    }
  }
}

bindOpenButtons();
updateNavState();

document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>setMode(b.dataset.tab));
document.querySelectorAll(".role-btn").forEach(b=>b.onclick=()=>setRole(b.dataset.role));

$("#close").onclick=()=>d.close();
d.addEventListener("click",e=>{if(e.target===d)d.close()});

$("#f").onsubmit=e=>{
  e.preventDefault();
  const f=e.target;
  const email=f.email.value.trim().toLowerCase();
  const pw=f.pw.value;

  if(mode==="signup"&&!f.name.value.trim()){
    showMsg("Enter your full name.",true);
    f.name.focus();
    return;
  }
  if(!/^\S+@\S+\.\S+$/.test(email)){
    showMsg("Enter a valid email.",true);
    f.email.focus();
    return;
  }
  if(pw.length<6){
    showMsg("Use at least 6 characters for your password.",true);
    f.pw.focus();
    return;
  }

  const accounts=getAccounts();
  let account=accounts[email];

  if(mode==="login"){
    if(account){
      if(account.pw&&account.pw!==pw){
        showMsg("Incorrect password. Please try again.",true);
        f.pw.focus();
        return;
      }
      // If user toggled admin role, respect it
      if(currentRole==="admin") account.role="admin";
    }else{
      // If unregistered, auto-create account matching selected role
      const derivedName=email.split("@")[0].replace(/[._-]/g," ").replace(/\b\w/g,c=>c.toUpperCase())||"User";
      account={
        name:currentRole==="admin"?`Admin (${derivedName})`:derivedName,
        email:email,
        pw:pw,
        dept:currentRole==="admin"?"Administration":"Engineering",
        sem:currentRole==="admin"?"Faculty":"1",
        role:currentRole
      };
      accounts[email]=account;
      saveAccounts(accounts);
    }
  }else{
    // signup mode
    const fullName=f.name.value.trim();
    account={
      name:fullName,
      email:email,
      pw:pw,
      dept:currentRole==="admin"?"Administration":(account?.dept||"Computer Science"),
      sem:currentRole==="admin"?"Faculty":(account?.sem||"1"),
      role:currentRole
    };
    accounts[email]=account;
    saveAccounts(accounts);
  }

  const userRole = account.role || currentRole;

  // Save active session
  try{
    localStorage.setItem(SESSION_KEY,JSON.stringify({
      name:account.name,
      email:account.email,
      role:userRole
    }));
  }catch(e){}

  // Sync profile for student if student role
  if(userRole!=="admin"){
    const profiles=getProfilesMap();
    let userProfile=profiles[email];

    if(mode==="signup"){
      // A newly signed up student starts with a completely blank profile to set up from scratch
      userProfile={
        name:account.name,
        dept:"",
        sem:"1",
        bio:"",
        github:"",
        linkedin:"",
        portfolio:"",
        hours:10,
        mode:"Hybrid",
        roles:[],
        open:true,
        skills:[],
        interests:[],
        looking:[],
        projects:[]
      };
      profiles[email]=userProfile;
      saveProfilesMap(profiles);
      try{localStorage.setItem(PROFILE_KEY,JSON.stringify(userProfile))}catch(e){}
      
      // Store in Supabase
      if(window.SupabaseHub&&typeof window.SupabaseHub.saveProfile==="function"){
        window.SupabaseHub.saveProfile(email,userProfile);
      }
    }else{
      // Login mode: load saved profile or seed for demo user
      if(!userProfile){
        if(email==="riya@college.edu"){
          userProfile=structuredClone(baseSeed);
        }else{
          userProfile={
            name:account.name,
            dept:account.dept||"",
            sem:account.sem||"1",
            bio:"",
            github:"",
            linkedin:"",
            portfolio:"",
            hours:10,
            mode:"Hybrid",
            roles:[],
            open:true,
            skills:[],
            interests:[],
            looking:[],
            projects:[]
          };
        }
        profiles[email]=userProfile;
        saveProfilesMap(profiles);
      }
      try{localStorage.setItem(PROFILE_KEY,JSON.stringify(userProfile))}catch(e){}
    }
  }

  const targetPage=userRole==="admin"?"admin.html":"student.html";
  const roleTitle=userRole==="admin"?"Administrator":"Student";

  showMsg(mode==="signup"?`${roleTitle} account created! Redirecting...`:`Logged in as ${roleTitle}! Redirecting...`,false);
  $("#go").disabled=true;
  $("#go").textContent="Redirecting...";
  updateNavState();

  setTimeout(()=>{
    window.location.href=targetPage;
  },400);
};
