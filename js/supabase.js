// Campus Collaboration Hub - Supabase Integration Client
(function(window){
  const CONFIG_KEY = "cch.supabase.config";

  // Default credentials loaded from .env
  const DEFAULT_CONFIG = {
    url: "https://klidbroocentjnepntsp.supabase.co",
    anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtsaWRicm9vY2VudGpuZXBudHNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3NzEyMjEsImV4cCI6MjExMTM0NzIyMX0.urxkCIFCk_lrckdmKGkg4shsprXUn-Dlx4NTkKeKJF0",
    enabled: true
  };

  function getConfig() {
    // Check window.__ENV__ if injected or loaded from env
    if (window.__ENV__ && window.__ENV__.SUPABASE_URL && window.__ENV__.SUPABASE_ANON_KEY) {
      return {
        url: window.__ENV__.SUPABASE_URL,
        anonKey: window.__ENV__.SUPABASE_ANON_KEY,
        enabled: true
      };
    }
    try {
      const raw = localStorage.getItem(CONFIG_KEY);
      if (raw) return JSON.parse(raw);
    } catch(e) {}
    return structuredClone(DEFAULT_CONFIG);
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    } catch(e) {}
  }

  let client = null;

  function initClient() {
    const cfg = getConfig();
    if (cfg && cfg.url && cfg.anonKey && cfg.url.startsWith("http") && !cfg.url.includes("xyzcompany") && window.supabase) {
      try {
        client = window.supabase.createClient(cfg.url, cfg.anonKey);
        cfg.enabled = true;
        saveConfig(cfg);
        return client;
      } catch(e) {
        console.warn("Supabase initialization error:", e);
      }
    }
    return null;
  }

  // Attempt initial setup
  if (window.supabase) {
    initClient();
  } else {
    window.addEventListener("load", initClient);
  }

  const SupabaseHub = {
    getConfig,
    saveConfig,
    getClient() {
      if (!client && window.supabase) initClient();
      return client;
    },
    isLive() {
      const cfg = getConfig();
      return !!(client && cfg.enabled && !cfg.url.includes("xyzcompany"));
    },

    // 1. Profile Operations
    async getProfile(email) {
      const c = this.getClient();
      if (!c || !email) return null;
      try {
        const { data, error } = await c
          .from("cch_profiles")
          .select("*")
          .eq("email", email.toLowerCase())
          .maybeSingle();
        if (error) throw error;
        if (data) {
          return {
            name: data.name,
            dept: data.dept,
            sem: data.sem,
            bio: data.bio,
            github: data.github,
            linkedin: data.linkedin,
            portfolio: data.portfolio,
            hours: data.hours,
            mode: data.mode,
            roles: data.roles || [],
            open: data.open,
            skills: data.skills || [],
            interests: data.interests || [],
            looking: data.looking || [],
            projects: data.projects || []
          };
        }
      } catch(err) {
        console.warn("Supabase getProfile fallback:", err.message);
      }
      return null;
    },

    async saveProfile(email, profile) {
      const c = this.getClient();
      if (!c || !email || !profile) return false;
      try {
        const row = {
          email: email.toLowerCase(),
          name: profile.name || "Student",
          dept: profile.dept || "",
          sem: String(profile.sem || "1"),
          bio: profile.bio || "",
          github: profile.github || "",
          linkedin: profile.linkedin || "",
          portfolio: profile.portfolio || "",
          hours: profile.hours || 8,
          mode: profile.mode || "Hybrid",
          roles: profile.roles || [],
          open: profile.open !== false,
          skills: profile.skills || [],
          interests: profile.interests || [],
          looking: profile.looking || [],
          projects: profile.projects || [],
          updated_at: new Date().toISOString()
        };
        const { error } = await c
          .from("cch_profiles")
          .upsert(row, { onConflict: "email" });
        if (error) throw error;
        return true;
      } catch(err) {
        console.warn("Supabase saveProfile fallback:", err.message);
        return false;
      }
    },

    // 2. Project Marketplace
    async getProjects() {
      const c = this.getClient();
      if (!c) return null;
      try {
        const { data, error } = await c
          .from("cch_projects")
          .select("*")
          .order("id", { ascending: false });
        if (error) throw error;
        if (data && data.length) {
          return data.map(d => ({
            id: d.id,
            title: d.title,
            desc: d.description,
            stage: d.stage,
            mode: d.mode,
            dur: d.duration,
            team: d.team_count,
            size: d.team_size,
            tags: d.tags || [],
            owner: d.owner,
            dept: d.dept,
            time: d.created_time,
            apps: d.applications || []
          }));
        }
      } catch(err) {
        console.warn("Supabase getProjects fallback:", err.message);
      }
      return null;
    },

    async saveProject(proj) {
      const c = this.getClient();
      if (!c || !proj) return false;
      try {
        const row = {
          id: proj.id,
          title: proj.title,
          description: proj.desc,
          stage: proj.stage || "Recruiting",
          mode: proj.mode || "Hybrid",
          duration: proj.dur || "1 month",
          team_count: proj.team || 1,
          team_size: proj.size || 4,
          tags: proj.tags || [],
          owner: proj.owner,
          dept: proj.dept || "Computer Science",
          created_time: proj.time || "Just now",
          applications: proj.apps || []
        };
        const { error } = await c.from("cch_projects").upsert(row);
        if (error) throw error;
        return true;
      } catch(err) {
        console.warn("Supabase saveProject fallback:", err.message);
        return false;
      }
    },

    async deleteProject(id) {
      const c = this.getClient();
      if (!c) return false;
      try {
        const { error } = await c.from("cch_projects").delete().eq("id", id);
        return !error;
      } catch(e) { return false; }
    },

    // 3. Teams & Workspaces
    async getTeams() {
      const c = this.getClient();
      if (!c) return null;
      try {
        const { data, error } = await c.from("cch_teams").select("*").order("id", { ascending: false });
        if (error) throw error;
        if (data && data.length) {
          return data.map(d => ({
            id: d.id,
            name: d.name,
            desc: d.description,
            stage: d.stage,
            members: d.members || [],
            tasks: d.tasks || [],
            feed: d.feed || []
          }));
        }
      } catch(err) {
        console.warn("Supabase getTeams fallback:", err.message);
      }
      return null;
    },

    async saveTeam(team) {
      const c = this.getClient();
      if (!c || !team) return false;
      try {
        const row = {
          id: team.id,
          name: team.name,
          description: team.desc,
          stage: team.stage || "In progress",
          members: team.members || [],
          tasks: team.tasks || [],
          feed: team.feed || []
        };
        const { error } = await c.from("cch_teams").upsert(row);
        return !error;
      } catch(e) { return false; }
    },

    // 4. Messages
    async getMessages(channel) {
      const c = this.getClient();
      if (!c || !channel) return null;
      try {
        const { data, error } = await c.from("cch_messages").select("*").eq("channel", channel).order("id", { ascending: true });
        if (error) throw error;
        return data || [];
      } catch(e) { return null; }
    },

    async sendMessage(msg) {
      const c = this.getClient();
      if (!c || !msg) return false;
      try {
        const row = {
          id: msg.id || Date.now(),
          channel: msg.channel,
          sender: msg.sender,
          text: msg.text,
          time: msg.time || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          avatar: msg.avatar || "RS"
        };
        const { error } = await c.from("cch_messages").insert([row]);
        return !error;
      } catch(e) { return false; }
    },

    // 5. Events
    async getEvents() {
      const c = this.getClient();
      if (!c) return null;
      try {
        const { data, error } = await c.from("cch_events").select("*").order("id", { ascending: true });
        if (error) throw error;
        return data || null;
      } catch(e) { return null; }
    },

    async registerEvent(eventId, userEmail, teamId, teamName) {
      const c = this.getClient();
      if (!c) return false;
      try {
        const { error } = await c.from("cch_event_registrations").insert([{
          event_id: eventId,
          user_email: userEmail,
          team_id: teamId || null,
          team_name: teamName || null
        }]);
        return !error;
      } catch(e) { return false; }
    },

    // UI Configuration Modal for Supabase
    openConfigDialog() {
      let dlg = document.getElementById("supabase-config-modal");
      if (!dlg) {
        dlg = document.createElement("dialog");
        dlg.id = "supabase-config-modal";
        dlg.setAttribute("aria-label", "Connect Supabase Database");
        dlg.style.cssText = `
          border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);
          padding:24px;width:min(440px,calc(100vw - 32px));box-shadow:0 12px 36px rgba(0,0,0,.2);
          z-index:9999;font-family:"Instrument Sans",sans-serif;
        `;
        document.body.appendChild(dlg);
      }

      const cfg = this.getConfig();
      const isLive = this.isLive();

      dlg.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:8px">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 19.5H22L12 2Z" fill="#3ECF8E"/></svg>
            <h3 style="margin:0;font-size:18px;font-family:'Bricolage Grotesque',sans-serif">Connect Supabase</h3>
          </div>
          <button type="button" id="sb-close" style="font-size:22px;color:var(--mute);border:0;background:none;cursor:pointer">×</button>
        </div>
        <p style="font-size:13px;color:var(--mute);margin:0 0 14px;line-height:1.4">
          Connect your live Supabase project to store profiles, projects, teams, and chat across all campus devices.
        </p>
        <div style="margin-bottom:12px;padding:8px 12px;border-radius:10px;background:${isLive ? 'var(--lo, #e3f3ea)' : 'var(--bg)'};font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px">
          <span style="width:8px;height:8px;border-radius:50%;background:${isLive ? '#0e9f6e' : '#d63031'}"></span>
          <span>${isLive ? 'Connected to live Supabase DB' : 'Using Local Storage (Offline Mode)'}</span>
        </div>
        <form id="sb-form">
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px">Project URL
            <input id="sb-url" type="url" placeholder="https://your-project.supabase.co" value="${cfg.url || ''}" style="width:100%;margin-top:4px;padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit">
          </label>
          <label style="display:block;font-size:13px;font-weight:600;margin:10px 0 4px">Anon Public API Key
            <input id="sb-key" type="password" placeholder="eyJhbGciOi..." value="${cfg.anonKey || ''}" style="width:100%;margin-top:4px;padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit">
          </label>
          <div style="font-size:12px;color:var(--mute);margin:10px 0 14px">
            Tip: Run <code>schema.sql</code> in your Supabase SQL Editor to initialize all tables and security policies.
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end">
            <button type="button" id="sb-cancel" style="padding:7px 14px;border-radius:9px;border:1px solid var(--line);background:transparent;cursor:pointer">Cancel</button>
            <button type="submit" style="padding:7px 16px;border-radius:9px;border:0;background:var(--ink);color:var(--card);font-weight:600;cursor:pointer">Save & Connect</button>
          </div>
        </form>
      `;

      dlg.showModal();
      document.getElementById("sb-close").onclick = () => dlg.close();
      document.getElementById("sb-cancel").onclick = () => dlg.close();
      document.getElementById("sb-form").onsubmit = (e) => {
        e.preventDefault();
        const url = document.getElementById("sb-url").value.trim();
        const anonKey = document.getElementById("sb-key").value.trim();
        const newCfg = { url, anonKey, enabled: !!(url && anonKey) };
        saveConfig(newCfg);
        initClient();
        dlg.close();
        if (window.Hub && typeof window.Hub.syncWithSupabase === "function") {
          window.Hub.syncWithSupabase();
        }
        alert("Supabase credentials saved! The app will synchronize with your live database.");
      };
    }
  };

  window.SupabaseHub = SupabaseHub;
})(window);
