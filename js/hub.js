// Campus Collaboration Hub - Shared Architecture & State Layer (hub.js)
(function(window){
  const Hub = {
    KEYS: {
      SESSION: "cch.session.v1",
      PROFILE: "cch.profile.v1",
      ACCOUNTS: "cch.accounts.v1",
      PROFILES_MAP: "cch.profiles.all.v1",
      TEAMS: "cch.teams.v1",
      PROJECTS: "cch.projects.v1",
      MESSAGES: "cch.messages.v1",
      NOTIFS: "cch.notifications.v1",
      EVENTS_REG: "cch.events.registered.v1",
      EVENTS_SAVED: "cch.events.saved.v1",
      ADMIN_VERIF: "cch.admin.verif.v1",
      ADMIN_REP: "cch.admin.rep.v1"
    },

    MODULES: [
      { id: "student", label: "Profile", href: "student.html", icon: "👤", modNum: "Mod 1" },
      { id: "collab", label: "Match", href: "collab.html", icon: "🤝", modNum: "Mod 2" },
      { id: "project", label: "Projects", href: "project.html", icon: "🚀", modNum: "Mod 3" },
      { id: "workplace", label: "Teams", href: "workplace.html", icon: "👥", modNum: "Mod 4" },
      { id: "messages", label: "Chat", href: "messages.html", icon: "💬", modNum: "Mod 5" },
      { id: "events", label: "Events", href: "events.html", icon: "📅", modNum: "Mod 6" },
      { id: "admin", label: "Admin", href: "admin.html", icon: "🛡️", modNum: "Mod 7" }
    ],

    // LocalStorage helper
    getStorage(key, fallback) {
      try {
        const val = localStorage.getItem(key);
        return val ? JSON.parse(val) : fallback;
      } catch (e) {
        return fallback;
      }
    },

    setStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {}
    },

    // Session Management
    getSession() {
      const sess = this.getStorage(this.KEYS.SESSION, null);
      if (sess && (sess.name || sess.email)) {
        if (!sess.role) sess.role = "student";
        return sess;
      }
      // Default fallback demo user
      const defaultUser = { name: "Riya Sen", email: "riya@college.edu", dept: "Computer Science", sem: "5", role: "student" };
      this.setStorage(this.KEYS.SESSION, defaultUser);
      return defaultUser;
    },

    getUserName() {
      const s = this.getSession();
      return s ? s.name : "Riya Sen";
    },

    signOut() {
      try { localStorage.removeItem(this.KEYS.SESSION); } catch(e) {}
      window.location.href = "index.html";
    },

    // Profile Seed & Access
    getProfile() {
      const sess = this.getSession();
      const email = sess && sess.email ? sess.email.toLowerCase() : "riya@college.edu";

      const stored = this.getStorage(this.KEYS.PROFILE, null);
      if (stored && typeof stored === "object") {
        if (!stored.name && sess?.name) stored.name = sess.name;
        return stored;
      }

      // Check profiles map
      const all = this.getStorage(this.KEYS.PROFILES_MAP, {});
      if (all[email]) {
        return all[email];
      }

      // If user has a name in session but no profile (e.g. newly signed up user), create blank profile!
      if (sess && sess.name && sess.name !== "Riya Sen") {
        const blank = {
          name: sess.name,
          dept: sess.dept || "",
          sem: sess.sem || "1",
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
        this.setStorage(this.KEYS.PROFILE, blank);
        return blank;
      }

      const seed = {
        name: this.getUserName(),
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

      this.setStorage(this.KEYS.PROFILE, seed);
      return seed;
    },

    saveProfile(profile) {
      this.setStorage(this.KEYS.PROFILE, profile);
      const sess = this.getSession();
      if (sess && sess.email) {
        const all = this.getStorage(this.KEYS.PROFILES_MAP, {});
        all[sess.email.toLowerCase()] = profile;
        this.setStorage(this.KEYS.PROFILES_MAP, all);

        // Async sync with Supabase
        if (window.SupabaseHub && typeof window.SupabaseHub.saveProfile === "function") {
          window.SupabaseHub.saveProfile(sess.email, profile);
        }
      }
    },

    // Team Management Data
    getTeams() {
      const defaultTeams = [
        {
          id: 1,
          name: "Canteen queue tracker",
          desc: "Live wait times for three campus canteens from QR check-ins.",
          size: 5,
          members: [
            { id: "me", name: this.getUserName(), dept: "Computer Science", role: "Backend", perm: "Owner" },
            { id: "meera", name: "Meera Iyer", dept: "Information Technology", role: "Frontend", perm: "Member" },
            { id: "aditi", name: "Aditi Roy", dept: "Design", role: "Designer", perm: "Admin" }
          ],
          invites: [],
          tasks: [
            { id: 1, title: "Design the check-in flow", assignee: "aditi", status: "Done" },
            { id: 2, title: "Set up FastAPI service", assignee: "me", status: "Done" },
            { id: 3, title: "QR check-in endpoint", assignee: "me", status: "In progress" },
            { id: 4, title: "Queue dashboard UI", assignee: "meera", status: "In progress" },
            { id: 5, title: "Wait-time estimator", assignee: "me", status: "To do" },
            { id: 6, title: "Usability test with 5 students", assignee: "aditi", status: "To do" },
            { id: 7, title: "Prepare pitch deck", assignee: "", status: "To do" }
          ],
          feed: [
            { text: "Aditi Roy finished “Design the check-in flow”", t: Date.now() - 95 * 6e4 },
            { text: `${this.getUserName()} finished “Set up FastAPI service”`, t: Date.now() - 260 * 6e4 },
            { text: "Meera Iyer joined the team", t: Date.now() - 1500 * 6e4 },
            { text: "Aditi Roy was made an admin", t: Date.now() - 1560 * 6e4 },
            { text: "Team created", t: Date.now() - 2900 * 6e4 }
          ]
        },
        {
          id: 2,
          name: "Hostel energy dashboard",
          desc: "Hackathon build: electricity use per hostel block, with saving tips.",
          size: 5,
          members: [
            { id: "rohan", name: "Rohan Mukherjee", dept: "Electronics", role: "Backend", perm: "Owner" },
            { id: "me", name: this.getUserName(), dept: "Computer Science", role: "Frontend", perm: "Member" },
            { id: "zoya", name: "Zoya Khan", dept: "Computer Science", role: "Presenter", perm: "Member" }
          ],
          invites: [],
          tasks: [
            { id: 1, title: "Parse sensor CSV exports", assignee: "rohan", status: "Done" },
            { id: 2, title: "Block-wise usage chart", assignee: "me", status: "In progress" },
            { id: 3, title: "Saving tips panel", assignee: "me", status: "To do" },
            { id: 4, title: "Demo script", assignee: "zoya", status: "To do" }
          ],
          feed: [
            { text: "Rohan Mukherjee finished “Parse sensor CSV exports”", t: Date.now() - 180 * 6e4 },
            { text: `${this.getUserName()} joined the team`, t: Date.now() - 700 * 6e4 },
            { text: "Team created", t: Date.now() - 1400 * 6e4 }
          ]
        }
      ];

      const stored = this.getStorage(this.KEYS.TEAMS, null);
      if (stored && Array.isArray(stored) && stored.length) return stored;
      this.setStorage(this.KEYS.TEAMS, defaultTeams);
      return defaultTeams;
    },

    saveTeams(teams) {
      this.setStorage(this.KEYS.TEAMS, teams);
      if (window.SupabaseHub && typeof window.SupabaseHub.saveTeam === "function" && teams && teams[0]) {
        window.SupabaseHub.saveTeam(teams[0]);
      }
    },

    // Invite candidate to a team
    inviteCandidate(studentName, dept, skills, targetTeamId) {
      const teams = this.getTeams();
      let target = teams.find(t => t.id === targetTeamId) || teams[0];
      if (!target) return false;

      const slug = studentName.toLowerCase().split(" ")[0] || "candidate_" + Date.now();
      const existing = target.members.some(m => m.name.toLowerCase() === studentName.toLowerCase()) ||
                       target.invites.some(i => (i.name || "").toLowerCase() === studentName.toLowerCase());
      
      if (!existing) {
        target.invites.push({
          id: slug,
          name: studentName,
          dept: dept || "Campus Collaborator",
          skills: skills || [],
          t: Date.now()
        });
        target.feed.unshift({
          text: `Invited ${studentName} to join the team`,
          t: Date.now(),
          fresh: true
        });
        this.saveTeams(teams);
      }

      // Add a notification in chat
      this.addNotification({
        icon: "✉️",
        text: `You sent a team invite to ${studentName} for “${target.name}”`,
        conv: "c1",
        t: Date.now(),
        read: false
      });
      return true;
    },

    // Projects Data
    getProjects() {
      const defaultProjects = [
        {
          id: 1,
          title: "Canteen queue tracker",
          owner: this.getUserName(),
          cat: "Course project",
          desc: "Live wait times for the three campus canteens, built from QR check-ins. Needs a front-end builder and someone to shape the interface.",
          skills: ["React", "UI design", "Python"],
          size: 4,
          members: 2,
          dur: "1 month",
          mode: "Hybrid",
          mine: true,
          apps: [
            { name: "Meera Iyer", dept: "Information Technology · Sem 5", skills: ["React", "UI design", "TypeScript"], msg: "I’ve built two dashboards in React and can own the front end. I’m free evenings.", status: "pending" },
            { name: "Kabir Das", dept: "Information Technology · Sem 3", skills: ["React", "Node.js"], msg: "Strong in React, newer to design. Happy to pair with a designer.", status: "pending" },
            { name: "Aditi Roy", dept: "Design · Sem 4", skills: ["Figma", "UI design"], msg: "I can design the full flow in Figma within a week and hand it off cleanly.", status: "pending" }
          ]
        },
        {
          id: 2,
          title: "Smart hostel energy dashboard",
          owner: "Rohan Mukherjee",
          cat: "Hackathon",
          desc: "Visualise electricity use per hostel block from sensor readings and suggest where to cut waste. Built for the upcoming inter-college hackathon.",
          skills: ["Python", "Data visualisation", "React"],
          size: 5,
          members: 2,
          dur: "2 weeks",
          mode: "On campus",
          mine: false,
          apps: []
        },
        {
          id: 3,
          title: "Placement prep chatbot",
          owner: "Ananya Ghosh",
          cat: "Startup",
          desc: "A chatbot that runs mock interviews and gives feedback by role. We have the model side planned and need product and interface help.",
          skills: ["Machine learning", "Node.js", "UI design"],
          size: 4,
          members: 1,
          dur: "3 months",
          mode: "Hybrid",
          mine: false,
          apps: []
        },
        {
          id: 4,
          title: "Air quality study across Kolkata campuses",
          owner: "Arjun Kapoor",
          cat: "Research",
          desc: "Collect and analyse air quality readings across four campuses and write up the findings for a student journal.",
          skills: ["Pandas", "Writing"],
          size: 3,
          members: 2,
          dur: "1 semester",
          mode: "Remote",
          mine: false,
          apps: []
        },
        {
          id: 5,
          title: "Fest website revamp",
          owner: "Imran Sheikh",
          cat: "Club",
          desc: "Rebuild the annual fest website with a cleaner schedule page and online registration. Only one spot left.",
          skills: ["React", "Figma"],
          size: 4,
          members: 3,
          dur: "1 month",
          mode: "On campus",
          mine: false,
          apps: []
        },
        {
          id: 6,
          title: "Peer tutoring marketplace",
          owner: "Debjit Saha",
          cat: "Startup",
          desc: "Match juniors with seniors for paid tutoring sessions. Early stage, with a clear plan and room to shape the product.",
          skills: ["TypeScript", "SQL", "Pitching", "UI design"],
          size: 6,
          members: 1,
          dur: "3 months",
          mode: "Remote",
          mine: false,
          apps: []
        },
        {
          id: 7,
          title: "Line follower robot",
          owner: "Zoya Khan",
          cat: "Course project",
          desc: "Build and tune a line-following robot for the department showcase.",
          skills: ["Python"],
          size: 3,
          members: 3,
          dur: "1 month",
          mode: "On campus",
          mine: false,
          apps: []
        }
      ];

      const stored = this.getStorage(this.KEYS.PROJECTS, null);
      if (stored && Array.isArray(stored) && stored.length) return stored;
      this.setStorage(this.KEYS.PROJECTS, defaultProjects);
      return defaultProjects;
    },

    saveProjects(projects) {
      this.setStorage(this.KEYS.PROJECTS, projects);
      if (window.SupabaseHub && typeof window.SupabaseHub.saveProject === "function" && projects && projects[0]) {
        window.SupabaseHub.saveProject(projects[0]);
      }
    },

    // Notifications & Messages Helper
    getNotifications() {
      const defaultNotifs = [
        { id: 1, icon: "📎", text: "Aditi Roy shared Check-in flow v2.fig in #design", conv: "c2", t: Date.now() - 1.4 * 864e5, read: true }
      ];
      return this.getStorage(this.KEYS.NOTIFS, defaultNotifs);
    },

    addNotification(notif) {
      const notifs = this.getNotifications();
      notif.id = Date.now();
      notifs.unshift(notif);
      this.setStorage(this.KEYS.NOTIFS, notifs);
      this.updateBadgeCount();
    },

    getUnreadCount() {
      const notifs = this.getNotifications();
      return notifs.filter(n => !n.read).length;
    },

    updateBadgeCount() {
      const badge = document.querySelector("#nav-chat-badge");
      if (!badge) return;
      const count = this.getUnreadCount();
      badge.textContent = count > 0 ? count : "";
    },

    // Inject Common Styles
    injectStyles() {
      if (document.getElementById("hub-common-css")) return;
      const style = document.createElement("style");
      style.id = "hub-common-css";
      style.textContent = `
        .hub-nav{
          position:sticky;
          top:env(safe-area-inset-top,0px);
          z-index:90;
          background:color-mix(in srgb,var(--bg) 92%,transparent);
          backdrop-filter:blur(14px);
          -webkit-backdrop-filter:blur(14px);
          border-bottom:1px solid var(--line);
          font-family:"Instrument Sans",system-ui,sans-serif;
          margin-bottom:16px;
        }
        .hub-nav-wrap{
          max-width:1200px;
          margin:0 auto;
          padding:0 18px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          min-height:56px;
          gap:12px;
        }
        .hub-nav-brand{
          display:inline-flex;
          align-items:center;
          gap:8px;
          font-weight:700;
          font-size:17px;
          font-family:"Bricolage Grotesque",sans-serif;
          color:var(--ink);
          text-decoration:none;
          flex-shrink:0;
          letter-spacing:-.01em;
        }
        .hub-nav-brand svg{
          width:22px;
          height:22px;
          flex-shrink:0;
        }
        .hub-nav-tag{
          font-size:11.5px;
          font-weight:600;
          background:var(--accs);
          color:var(--ink);
          padding:2px 8px;
          border-radius:999px;
          letter-spacing:.02em;
        }
        .hub-nav-menu{
          display:flex;
          align-items:center;
          gap:4px;
          overflow-x:auto;
          scrollbar-width:none;
          -ms-overflow-style:none;
          -webkit-overflow-scrolling:touch;
          padding:4px 0;
        }
        .hub-nav-menu::-webkit-scrollbar{display:none}
        .hub-nav-link{
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:7px 12px;
          border-radius:10px;
          font-size:13.5px;
          font-weight:500;
          color:var(--mute);
          text-decoration:none;
          white-space:nowrap;
          transition:background .2s,color .2s;
          min-height:36px;
        }
        .hub-nav-link:hover{
          color:var(--ink);
          background:var(--card);
        }
        .hub-nav-link.active{
          background:var(--ink);
          color:var(--card);
          font-weight:600;
          box-shadow:0 1px 4px rgba(20,33,61,.14);
        }
        .hub-nav-link .hub-nb{
          min-width:18px;
          height:18px;
          border-radius:999px;
          background:var(--c2);
          color:#fff;
          font-size:11px;
          display:inline-grid;
          place-items:center;
          padding:0 5px;
          font-weight:700;
        }
        .hub-nav-link .hub-nb:empty{display:none}
        .hub-nav-right{
          display:flex;
          align-items:center;
          gap:8px;
          flex-shrink:0;
        }
        .hub-nav-user{
          display:inline-flex;
          align-items:center;
          gap:7px;
          padding:5px 9px;
          border-radius:10px;
          border:1px solid var(--line);
          background:var(--card);
          font-size:13px;
          font-weight:600;
          color:var(--ink);
          text-decoration:none;
          transition:border-color .2s;
        }
        .hub-nav-user:hover{
          border-color:var(--mute);
        }
        .hub-nav-av{
          width:24px;
          height:24px;
          border-radius:7px;
          background:var(--ink);
          color:var(--card);
          display:grid;
          place-items:center;
          font-size:11px;
          font-weight:700;
          font-family:"Bricolage Grotesque",sans-serif;
          flex-shrink:0;
        }
        .hub-nav-so{
          padding:6px 11px;
          border-radius:9px;
          border:1px solid var(--line);
          background:transparent;
          color:var(--mute);
          font-size:12.5px;
          font-weight:500;
          cursor:pointer;
          white-space:nowrap;
          transition:background .2s,color .2s;
        }
        .hub-nav-so:hover{
          background:var(--bg);
          color:var(--ink);
        }
        @media (max-width:820px){
          .hub-nav{
            margin-bottom:10px;
          }
          .hub-nav-wrap{
            flex-wrap:wrap;
            padding:10px 14px 8px;
            gap:8px;
          }
          .hub-nav-menu{
            order:3;
            width:100%;
            margin-top:2px;
            padding:4px 2px 2px;
            gap:6px;
            mask-image:linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image:linear-gradient(to right, black calc(100% - 24px), transparent 100%);
          }
          .hub-nav-link{
            font-size:13px;
            padding:6px 11px;
          }
        }
        @media (max-width:480px){
          .hub-nav-wrap{
            padding:8px 12px 6px;
          }
          .hub-nav-user span:not(.hub-nav-av){
            display:none;
          }
          .hub-nav-user{
            padding:4px;
            border-radius:8px;
          }
          .hub-nav-so{
            padding:5px 8px;
            font-size:12px;
          }
          .hub-nav-brand{
            font-size:16px;
          }
        }
      `;
      document.head.appendChild(style);
    },

    // Render unified navigation bar
    renderNav(activeModuleId) {
      this.injectStyles();
      const user = this.getSession();
      const isAdmin = user && user.role === "admin";
      const userName = user ? user.name : (isAdmin ? "Dr. S. Banerjee" : "Riya Sen");
      const initials = userName.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
      const unread = this.getUnreadCount();

      const existingNav = document.querySelector(".hub-nav");
      if (existingNav) existingNav.remove();

      const nav = document.createElement("nav");
      nav.className = "hub-nav";
      nav.setAttribute("aria-label", "Campus Collaboration Hub Navigation");

      // Role-based tabs:
      // In Admin login: ONLY admin tab is needed.
      // In Student login: admin tab is NOT needed (and AI assistant removed).
      const visibleModules = isAdmin
        ? this.MODULES.filter(m => m.id === "admin")
        : this.MODULES.filter(m => m.id !== "admin");

      const menuHtml = visibleModules.map(m => {
        const isActive = m.id === activeModuleId;
        const badgeHtml = m.id === "messages" ? `<span class="hub-nb" id="nav-chat-badge">${unread > 0 ? unread : ""}</span>` : "";
        return `
          <a href="${m.href}" class="hub-nav-link ${isActive ? "active" : ""}" title="${m.label}">
            <span>${m.label}</span>${badgeHtml}
          </a>
        `;
      }).join("");

      const rightUserHtml = isAdmin ? `
        <a href="admin.html" class="hub-nav-user" title="Administrator Panel">
          <div class="hub-nav-av" style="background:var(--c2)">AD</div>
          <span>${userName}</span>
          <span style="font-size:11px;background:var(--accs);color:var(--ink);padding:2px 7px;border-radius:6px;font-weight:700">Admin</span>
        </a>
      ` : `
        <a href="student.html" class="hub-nav-user" title="View collaboration profile">
          <div class="hub-nav-av">${initials}</div>
          <span>${userName.split(" ")[0]}</span>
        </a>
      `;

      nav.innerHTML = `
        <div class="hub-nav-wrap">
          <div style="display:flex;align-items:center;gap:10px">
            <a href="index.html" class="hub-nav-brand" title="Back to Landing Page">
              <svg viewBox="0 0 26 26" aria-hidden="true">
                <circle cx="13" cy="13" r="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 3"/>
                <circle cx="13" cy="13" r="4.5" fill="currentColor"/>
                <circle cx="21" cy="8" r="2.6" fill="var(--c0)"/>
                <circle cx="6" cy="19" r="2.6" fill="var(--c2)"/>
              </svg>
              CampusHub
            </a>
          </div>
          <div class="hub-nav-menu">
            ${menuHtml}
          </div>
          <div class="hub-nav-right">
            ${rightUserHtml}
            <button class="hub-nav-so" id="hub-signout" type="button" title="Sign out of Campus Collaboration Hub">Sign out</button>
          </div>
        </div>
      `;

      // Insert at the very top of body
      document.body.insertBefore(nav, document.body.firstChild);

      const soBtn = document.getElementById("hub-signout");
      if (soBtn) {
        soBtn.onclick = (e) => {
          e.preventDefault();
          this.signOut();
        };
      }
    }
  };

  window.Hub = Hub;
})(window);
