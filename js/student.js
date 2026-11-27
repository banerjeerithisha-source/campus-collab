// Render universal Hub navigation
if (window.Hub && typeof window.Hub.renderNav === "function") {
  window.Hub.renderNav("student");
}

const $ = s => document.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
const CX = 320, CY = 260;
const CATS = ["Engineering", "Data & AI", "Design", "Business", "People"];
const LV = ["", "Beginner", "Comfortable", "Advanced", "Expert"];
const SUG = {
  Engineering: ["React", "Python", "FastAPI", "TypeScript", "SQL", "Flutter", "Node.js", "C++"],
  "Data & AI": ["Machine learning", "Pandas", "Data visualisation", "NLP"],
  Design: ["Figma", "UI design", "Prototyping", "Branding"],
  Business: ["Pitching", "Market research", "Product management"],
  People: ["Public speaking", "Team leadership", "Writing", "Event organising"]
};
const ROLES = ["Builder", "Designer", "Lead", "Researcher", "Presenter", "Tester"];
const MODES = ["On campus", "Hybrid", "Remote"];
const KEY = "cch.profile.v1";

const defaultSeed = {
  name: "Riya Sen",
  dept: "Computer Science",
  sem: "5",
  bio: "I build web products and like turning rough ideas into working demos. Looking for a designer and someone who enjoys data.",
  github: "github.com/riya-sen",
  linkedin: "linkedin.com/in/riya-sen",
  portfolio: "riyasen.dev",
  hours: 8,
  mode: "Hybrid",
  roles: ["Builder", "Lead"],
  open: true,
  skills: [
    { name: "React", cat: "Engineering", lvl: 3 },
    { name: "Python", cat: "Engineering", lvl: 4 },
    { name: "FastAPI", cat: "Engineering", lvl: 2 },
    { name: "SQL", cat: "Engineering", lvl: 3 },
    { name: "Machine learning", cat: "Data & AI", lvl: 2 },
    { name: "Pandas", cat: "Data & AI", lvl: 3 },
    { name: "Figma", cat: "Design", lvl: 2 },
    { name: "Pitching", cat: "Business", lvl: 2 },
    { name: "Public speaking", cat: "People", lvl: 3 },
    { name: "Team leadership", cat: "People", lvl: 2 }
  ],
  interests: ["Hackathons", "Climate tech", "Open source"],
  looking: ["UI designer", "Mobile developer"],
  projects: [
    { type: "Project", title: "Canteen queue tracker", role: "Backend" },
    { type: "Achievement", title: "Finalist, inter-college hackathon", role: "Team lead" }
  ]
};

// Retrieve student profile
let S = null;
if (window.Hub && typeof window.Hub.getProfile === "function") {
  S = window.Hub.getProfile();
}
if (!S) {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) S = JSON.parse(raw);
  } catch(e) {}
}
if (!S) {
  const sess = JSON.parse(localStorage.getItem("cch.session.v1") || "null");
  if (sess && sess.name && sess.name !== "Riya Sen") {
    S = {
      name: sess.name,
      dept: "",
      sem: "1",
      bio: "",
      github: "",
      linkedin: "",
      portfolio: "",
      hours: 10,
      mode: "Hybrid",
      roles: [],
      open: true,
      skills: [],
      interests: [],
      looking: [],
      projects: []
    };
  } else {
    S = structuredClone(defaultSeed);
  }
}

// Ensure required properties exist without overwriting empty fields
if (S.name == null) S.name = "Student";
if (S.dept == null) S.dept = "";
if (S.sem == null) S.sem = "1";
if (S.bio == null) S.bio = "";
if (!Array.isArray(S.skills)) S.skills = [];
if (!Array.isArray(S.interests)) S.interests = [];
if (!Array.isArray(S.looking)) S.looking = [];
if (!Array.isArray(S.projects)) S.projects = [];
if (!Array.isArray(S.roles)) S.roles = [];
if (S.hours == null) S.hours = 8;
if (!S.mode) S.mode = "Hybrid";
if (S.open == null) S.open = true;

let sel = null;
let t0;

const h = (t, a = {}, ...c) => {
  const e = document.createElement(t);
  for (const k in a) {
    if (a[k] == null) continue;
    if (k === "class") e.className = a[k];
    else if (k.startsWith("on")) e[k] = a[k];
    else e.setAttribute(k, a[k]);
  }
  c.flat().forEach(x => {
    if (x != null) e.append(x);
  });
  return e;
};

const col = c => `var(--c${Math.max(0, CATS.indexOf(c))})`;

function touch() {
  meter();
  av();
  clearTimeout(t0);
  t0 = setTimeout(() => {
    try {
      if (window.Hub && typeof window.Hub.saveProfile === "function") {
        window.Hub.saveProfile(S);
      } else {
        localStorage.setItem(KEY, JSON.stringify(S));
      }
      const sess = JSON.parse(localStorage.getItem("cch.session.v1") || "null");
      if (sess && sess.email) {
        const all = JSON.parse(localStorage.getItem("cch.profiles.all.v1") || "{}");
        all[sess.email.toLowerCase()] = S;
        localStorage.setItem("cch.profiles.all.v1", JSON.stringify(all));
      }
    } catch(e) {}
    const s = $("#saved");
    if (s) {
      s.textContent = "All changes saved";
      s.classList.add("flash");
      setTimeout(() => s.classList.remove("flash"), 700);
    }
  }, 350);
}

function av() {
  const p = (S.name || "Student").trim().split(/\s+/).filter(Boolean);
  const initials = ((p[0] ? p[0][0] : "?") + (p[1] ? p[1][0] : "")).toUpperCase();
  const avEl = $("#av");
  if (avEl) avEl.textContent = initials;
  const ctEl = $("#ct");
  if (ctEl) ctEl.textContent = initials;
}

function meter() {
  const any = !!(S.github || S.linkedin || S.portfolio);
  const c = [
    [(S.name || "").trim().length > 0, "Add your name"],
    [(S.dept || "").trim().length > 0 && S.sem, "Add department and semester"],
    [(S.bio || "").trim().length > 20, "Write a short bio"],
    [(S.skills || []).length >= 3, "Add at least 3 skills"],
    [(S.interests || []).length >= 2, "Add two interests"],
    [any, "Link GitHub, LinkedIn or a portfolio"],
    [(S.projects || []).length >= 1, "Add a project or achievement"],
    [(S.roles || []).length >= 1, "Pick roles you enjoy"],
    [(S.looking || []).length >= 1, "Say who you’re looking for"]
  ];
  const d = c.filter(x => x[0]).length;
  const p = Math.round(d / c.length * 100);
  const m = c.find(x => !x[0]);

  const ring = $("#ring");
  if (ring) ring.style.strokeDashoffset = 201 * (1 - p / 100);
  const pct = $("#pct");
  if (pct) pct.textContent = p + "% complete";
  const nxt = $("#next");
  if (nxt) nxt.textContent = m ? "Next: " + m[1] : "Teammates can find you now.";
}

function tags(id, key, ph) {
  const box = $(id);
  if (!box) return;
  const inp = h("input", {
    class: "ti",
    placeholder: ph,
    "aria-label": ph,
    onkeydown: e => {
      if ((e.key === "Enter" || e.key === ",") && inp.value.trim()) {
        e.preventDefault();
        const v = inp.value.trim().replace(/,$/, "");
        if (!S[key].some(x => x.toLowerCase() === v.toLowerCase())) {
          S[key].push(v);
        }
        draw();
        const nextInp = box.querySelector("input");
        if (nextInp) nextInp.focus();
        touch();
      }
    }
  });

  const draw = () => {
    box.replaceChildren(
      ...S[key].map((t, i) => h("span", { class: "chip" }, t, h("button", {
        "aria-label": "Remove " + t,
        onclick: () => {
          S[key].splice(i, 1);
          draw();
          touch();
        }
      }, "×"))),
      inp
    );
  };
  draw();
}

function place(n, s) {
  const group = S.skills.filter(k => k.cat === s.cat);
  const i = group.indexOf(s);
  const catIdx = Math.max(0, CATS.indexOf(s.cat));
  const a = (-90 + catIdx * 72 - 36 + (i + 0.5) * 72 / Math.max(1, group.length)) * Math.PI / 180;
  const r = 235 - s.lvl * 44;
  const x = CX + r * Math.cos(a);
  const y = CY + r * Math.sin(a);
  const rad = 6 + s.lvl * 2;
  const right = Math.cos(a) >= 0;

  n.gr.style.transform = `translate(${x}px,${y}px)`;
  n.gr.style.opacity = "1";
  n.c.setAttribute("r", rad);
  n.c.style.fill = col(s.cat);
  n.t.textContent = s.name;
  n.t.setAttribute("x", (right ? 1 : -1) * (rad + 8));
  n.t.setAttribute("text-anchor", right ? "start" : "end");
  n.gr.classList.toggle("on", s.name === sel);
}

const nodes = new Map();

function graph() {
  const g = $("#nodes");
  if (!g) return;

  S.skills.forEach(s => {
    if (!nodes.has(s.name)) {
      const gr = document.createElementNS(NS, "g");
      const c = document.createElementNS(NS, "circle");
      const t = document.createElementNS(NS, "text");
      gr.setAttribute("class", "node");
      gr.style.transform = `translate(${CX}px,${CY}px)`;
      gr.style.opacity = "0";
      gr.append(c, t);
      gr.addEventListener("click", () => select(s.name));
      g.append(gr);
      nodes.set(s.name, { gr, c, t });
    }
  });

  for (const [k, n] of nodes) {
    if (!S.skills.some(s => s.name === k)) {
      n.gr.style.transform = `translate(${CX}px,${CY}px)`;
      n.gr.style.opacity = "0";
      setTimeout(() => n.gr.remove(), 600);
      nodes.delete(k);
    }
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      S.skills.forEach(s => {
        const n = nodes.get(s.name);
        if (n) place(n, s);
      });
    });
  });
}

function panel() {
  const s = S.skills.find(k => k.name === sel);
  const p = $("#panel");
  if (!p) return;

  if (!s) {
    p.replaceChildren(h("span", { class: "mute" }, "Select a skill on the graph to set how well you know it."));
    return;
  }

  p.replaceChildren(
    h("b", {}, s.name),
    h("span", { class: "mute" }, s.cat),
    h("div", { class: "seg" }, ...[1, 2, 3, 4].map(l => h("button", {
      class: l === s.lvl ? "on" : "",
      "aria-pressed": String(l === s.lvl),
      onclick: () => {
        s.lvl = l;
        all();
        touch();
      }
    }, LV[l]))),
    h("button", {
      class: "ghost",
      onclick: () => {
        S.skills = S.skills.filter(k => k !== s);
        sel = null;
        all();
        touch();
      }
    }, "Remove")
  );
}

function chips() {
  const el = $("#skills");
  if (!el) return;

  const gs = CATS.map(c => {
    const l = S.skills.filter(s => s.cat === c);
    return l.length ? h("div", {},
      h("div", { class: "gh" }, h("i", { style: "background:" + col(c) }), c),
      h("div", { class: "chips" }, ...l.map(s => h("button", {
        class: "sk" + (s.name === sel ? " on" : ""),
        onclick: () => select(s.name)
      }, s.name, h("span", { class: "dots", "aria-label": LV[s.lvl] }, ...[1, 2, 3, 4].map(i => h("u", { class: i <= s.lvl ? "f" : "" }))))))
    ) : null;
  }).filter(Boolean);

  el.replaceChildren(...(gs.length ? gs : [h("p", { class: "empty" }, "No skills yet. Add your first one above.")]));
}

function projects() {
  const el = $("#plist");
  if (!el) return;

  el.replaceChildren(
    ...(S.projects.length ? S.projects.map((p, i) => h("div", { class: "it" },
      h("span", { class: "tag" + (p.type === "Project" ? "" : " a") }, p.type),
      h("div", {}, h("b", {}, p.title), h("small", {}, p.role || "")),
      h("button", {
        class: "x",
        "aria-label": "Remove " + p.title,
        onclick: () => {
          S.projects.splice(i, 1);
          projects();
          touch();
        }
      }, "×")
    )) : [h("p", { class: "empty" }, "Nothing here yet. Add something you’ve built or won.")])
  );
}

function select(n) {
  sel = (sel === n ? null : n);
  all();
}

function all() {
  graph();
  panel();
  chips();
}

function addSkill() {
  const i = $("#sk");
  if (!i) return;
  const n = i.value.trim();
  if (!n) return;

  let c = $("#cat") ? $("#cat").value : "Engineering";
  const hit = Object.entries(SUG).find(([k, v]) => v.some(x => x.toLowerCase() === n.toLowerCase()));
  if (hit && !($("#cat") && $("#cat").dataset.touched)) {
    c = hit[0];
  }

  const ex = S.skills.find(s => s.name.toLowerCase() === n.toLowerCase());
  if (ex) {
    sel = ex.name;
  } else {
    S.skills.push({ name: n, cat: c, lvl: 2 });
    sel = n;
  }

  i.value = "";
  all();
  touch();
  i.focus();
}

function init() {
  // Populate semester selector
  const semEl = $("#sem") || document.querySelector('select[data-k="sem"]');
  if (semEl) {
    semEl.replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8].map(n => h("option", { value: String(n) }, "Sem " + n)));
    if (S.sem) semEl.value = String(S.sem);
  }

  // Populate data-k inputs
  document.querySelectorAll("[data-k]").forEach(el => {
    const k = el.dataset.k;
    if (el.type === "checkbox") {
      el.checked = !!S[k];
    } else {
      el.value = S[k] != null ? S[k] : "";
    }

    el.addEventListener("input", () => {
      S[k] = el.type === "checkbox" ? el.checked : (el.type === "range" ? +el.value : el.value);
      if (k === "hours") {
        const hrsOut = $("#hrs");
        if (hrsOut) hrsOut.textContent = S.hours + " hrs/week";
      }
      touch();
    });
  });

  const hrsOut = $("#hrs");
  if (hrsOut) hrsOut.textContent = (S.hours || 8) + " hrs/week";

  // Work mode buttons
  const modeBox = $("#mode");
  if (modeBox) {
    const m = () => modeBox.replaceChildren(...MODES.map(x => h("button", {
      class: S.mode === x ? "on" : "",
      "aria-pressed": String(S.mode === x),
      onclick: () => {
        S.mode = x;
        m();
        touch();
      }
    }, x)));
    m();
  }

  // Roles buttons
  const rolesBox = $("#roles");
  if (rolesBox) {
    const r = () => rolesBox.replaceChildren(...ROLES.map(x => h("button", {
      class: "rl" + (S.roles.includes(x) ? " on" : ""),
      "aria-pressed": String(S.roles.includes(x)),
      onclick: () => {
        S.roles = S.roles.includes(x) ? S.roles.filter(y => y !== x) : [...S.roles, x];
        r();
        touch();
      }
    }, x)));
    r();
  }

  // Category legend & dropdown
  const leg = $("#legend");
  if (leg) {
    leg.replaceChildren(...CATS.map(c => h("span", {}, h("i", { style: "background:" + col(c) }), c)));
  }

  const catSel = $("#cat");
  if (catSel) {
    catSel.replaceChildren(...CATS.map(c => h("option", {}, c)));
    catSel.onchange = e => e.target.dataset.touched = "1";
  }

  const sug = $("#sug");
  if (sug) {
    sug.replaceChildren(...Object.values(SUG).flat().map(v => h("option", { value: v })));
  }

  const addskBtn = $("#addsk");
  if (addskBtn) addskBtn.onclick = addSkill;
  const skInp = $("#sk");
  if (skInp) {
    skInp.onkeydown = e => {
      if (e.key === "Enter") addSkill();
    };
  }

  // Interests & Looking tags
  tags("#interests", "interests", "Add interest");
  tags("#looking", "looking", "Add a role or skill");

  // Project additions
  const addpBtn = $("#addp");
  const ptitleInp = $("#ptitle");
  const addp = () => {
    if (!ptitleInp) return;
    const t = ptitleInp.value.trim();
    if (!t) return;
    const ptypeSel = $("#ptype");
    const proleInp = $("#prole");
    S.projects.unshift({
      type: ptypeSel ? ptypeSel.value : "Project",
      title: t,
      role: proleInp ? proleInp.value.trim() : ""
    });
    ptitleInp.value = "";
    if (proleInp) proleInp.value = "";
    projects();
    touch();
    ptitleInp.focus();
  };

  if (addpBtn) addpBtn.onclick = addp;
  if (ptitleInp) {
    ptitleInp.onkeydown = e => {
      if (e.key === "Enter") addp();
    };
  }

  // Render SVG skill rings and sectors
  const rg = $("#rings");
  if (rg) {
    rg.replaceChildren();

    // 4 level circles
    [1, 2, 3, 4].forEach(l => {
      const r = 235 - l * 44;
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("class", "ring");
      c.setAttribute("cx", CX);
      c.setAttribute("cy", CY);
      c.setAttribute("r", r);
      rg.append(c);

      const t = document.createElementNS(NS, "text");
      t.setAttribute("class", "rt");
      t.setAttribute("x", CX);
      t.setAttribute("y", CY - r - 4);
      t.textContent = LV[l];
      rg.append(t);
    });

    // 5 sector divider lines
    for (let i = 0; i < 5; i++) {
      const a = (-90 - 36 + i * 72) * Math.PI / 180;
      const l = document.createElementNS(NS, "line");
      l.setAttribute("class", "sector");
      l.setAttribute("x1", CX);
      l.setAttribute("y1", CY);
      l.setAttribute("x2", CX + 235 * Math.cos(a));
      l.setAttribute("y2", CY + 235 * Math.sin(a));
      rg.prepend(l);
    }

    // Center core
    const core = document.createElementNS(NS, "circle");
    core.setAttribute("class", "core");
    core.setAttribute("cx", CX);
    core.setAttribute("cy", CY);
    core.setAttribute("r", 30);

    const ct = document.createElementNS(NS, "text");
    ct.setAttribute("class", "ct");
    ct.setAttribute("id", "ct");
    ct.setAttribute("x", CX);
    ct.setAttribute("y", CY);
    const p = (S.name || "Student").trim().split(/\s+/).filter(Boolean);
    ct.textContent = ((p[0] ? p[0][0] : "?") + (p[1] ? p[1][0] : "")).toUpperCase();

    rg.append(core, ct);
  }

  // Render components
  av();
  meter();
  all();
  projects();

  // Show logged-in subtitle if available
  try {
    const sess = JSON.parse(localStorage.getItem("cch.session.v1") || "null");
    if (sess && sess.name) {
      const sub = $("#userSub");
      if (sub) sub.textContent = `Showcase your skills, availability, and interests to teammates across campus · Signed in as ${sess.name}`;
    }
  } catch(e) {}
}

// Initialize on DOM load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
