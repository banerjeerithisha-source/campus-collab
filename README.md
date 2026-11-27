# CampusHub — Campus Collaboration Hub

> **Find the right teammates on your campus.**  
> Match with students who have the skills your project needs, form teams, chat, track tasks, and turn ideas into working products — all within your college ecosystem.

---

## 🚀 Overview

**CampusHub** is a full-featured campus collaboration platform built to connect students, facilitate hackathon and course project team formation, manage project workflows, and provide administrative moderation.

It features zero build-step overhead (vanilla HTML/CSS/JS) coupled with a scalable **Supabase (PostgreSQL)** cloud backend with dual-layer offline/local persistence fallback.

---

## ✨ Features & Modules

### 1. 🎓 Profiles & Dynamic Skill Graph (`student.html`)
- **Interactive Radial Skill Graph:** Visual concentric-ring skill visualization showing skill proficiency and categories (Engineering, Design, Product, etc.).
- **Blank Profile Signup:** New students start with a clean slate to customize their own department, bio, social links, hours, work mode, and skills.
- **Instant Persistence:** Profile updates automatically sync to Supabase (`cch_profiles`) and `localStorage`.

### 2. 🤝 Smart Matchmaking & Collaborator Discovery (`collab.html`)
- Search and discover students across departments based on complementary skills, availability, and interests.
- Direct invite and outreach options.

### 3. 📋 Project Marketplace (`project.html`)
- **Post & Explore Projects:** Publish project ideas with needed skill tags, team size, duration, and work mode (Remote / Hybrid / On campus).
- **Application Flow:** Students can apply to open positions with customized pitches; project owners can review and approve candidates.

### 4. 🛠️ Team Workspaces & Kanban Board (`workplace.html`)
- **Kanban Task Tracking:** Organize team deliverables across *To Do*, *In Progress*, and *Done*.
- **Team Roster & Roles:** Assign roles and track active members.
- **Activity Feed:** Live timestamped audit log of task updates and team milestones.

### 5. 💬 Team Chat & Channels (`messages.html`)
- Real-time team communication and channel discussions.
- Quick messaging with avatars and timestamps.

### 6. 📅 Campus Events & Hackathons (`events.html`)
- Directory of upcoming college hackathons, technical workshops, design sprints, and startup pitch nights.
- Live capacity counters and 1-click registration.

### 7. 🛡️ Administrator Dashboard (`admin.html`)
- **Role-Gated Access:** Dedicated Administrator portal with exclusive admin tools.
- **Student Verification Queue:** Review pending college ID verifications, student credentials, and issue approvals or flags.
- **Moderation & Incident Reports:** Track, investigate, and resolve user-submitted complaints and policy violations.

---

## 🏗️ Tech Stack

- **Frontend:** Vanilla HTML5, Modern CSS3 (CSS Custom Properties, Grid/Flexbox), ES6+ JavaScript.
- **Icons & Typography:** Google Fonts (*Bricolage Grotesque*, *Instrument Sans*), inline SVG graphics.
- **Backend / Database:** [Supabase](https://supabase.com/) (PostgreSQL 15).
- **Client SDK:** `@supabase/supabase-js` (v2 via CDN).
- **State Management:** Dual-write synchronization between Supabase REST API and browser `localStorage`.

---

## 📁 Project Structure

```text
campushub/
├── index.html            # Landing page, feature overview, Student/Admin login & signup
├── student.html          # Student profile editor & skill graph
├── collab.html           # Matchmaking & collaborator search
├── project.html          # Project marketplace & application management
├── workplace.html        # Team workspace, Kanban board & activity feed
├── messages.html         # Real-time team chat & direct messaging
├── events.html           # Campus hackathons, workshops & registrations
├── admin.html            # Administrator verification & moderation portal
├── schema.sql            # Supabase PostgreSQL schema, RLS policies & permissions
├── .env                  # Environment secrets (ignored by git)
├── .env.example          # Environment variable template
├── .gitignore            # Git exclusion rules
├── css/                  # Modular stylesheet directory
│   ├── index.css
│   ├── student.css
│   ├── collab.css
│   ├── project.css
│   ├── workplace.css
│   ├── messages.css
│   ├── events.css
│   └── admin.css
└── js/                   # Modular client-side scripts
    ├── env.js            # Client-side environment configuration
    ├── supabase.js       # Centralized Supabase client & API services
    ├── hub.js            # Shared UI utilities, auth state & navbar rendering
    ├── index.js          # Authentication modal & landing interactions
    ├── student.js        # Skill graph renderer & profile form handlers
    ├── collab.js         # Matchmaking logic
    ├── project.js        # Project CRUD & application logic
    ├── workplace.js      # Kanban board drag/click operations
    ├── messages.js       # Chat messaging system
    ├── events.js         # Event feed & registration handling
    └── admin.js          # Verification queue & moderation actions
```

---

## 🗄️ Database Schema (`schema.sql`)

The database consists of 9 PostgreSQL tables configured with Row Level Security (RLS):

| Table Name | Description |
|---|---|
| `cch_users` | Account credentials, names, emails, and roles (`student` vs `admin`) |
| `cch_profiles` | Student profile info, bio, social links, availability, and skills JSON |
| `cch_projects` | Project postings, required tags, owners, and applicant lists |
| `cch_teams` | Workspaces, team rosters, task lists, and feed events |
| `cch_messages` | Channel messages and chat logs |
| `cch_events` | Hackathons, workshops, and dates |
| `cch_event_registrations` | Student-to-event attendance registrations |
| `cch_verifications` | Student ID verification requests submitted for admin review |
| `cch_reports` | Moderation flags and misconduct reports |

---

## ⚡ Getting Started

### Prerequisites
Any modern web browser (Chrome, Safari, Firefox, Edge). No Node.js build step is strictly required to run the frontend.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/campushub.git
cd campushub
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Ensure `js/env.js` has your active Supabase URL and public Anonymous Key:
```javascript
window.__ENV__ = {
  SUPABASE_URL: "https://<your-project-id>.supabase.co",
  SUPABASE_ANON_KEY: "<your-anon-public-key>"
};
```

### 3. Set Up Database Schema
1. Open your Supabase Dashboard -> **SQL Editor**.
2. Paste the contents of [`schema.sql`](file:///Users/samriddha/Documents/campushub/schema.sql) and click **Run**.
3. All tables, RLS policies, and anon permissions will be provisioned automatically.

### 4. Run Locally
You can serve the static files with any local HTTP server:

**Using Python 3:**
```bash
python3 -m http.server 8000
```

**Using Node (`npx serve`):**
```bash
npx serve .
```

Open `http://localhost:8000` in your browser.

---

## 🔑 Demo Credentials

To test the role-based flows immediately:

| Role | Email | Password | Access |
|---|---|---|---|
| **Student** | `riya@college.edu` | `password123` | Profile, Match, Projects, Teams, Chat, Events |
| **Administrator** | `admin@college.edu` | `admin123` | Admin Verification & Moderation Dashboard Only |

*(You can also click **Sign up** to register a new student account with a fresh blank profile).*

---

## 🔒 Security & Privacy

- Client credentials use the public Supabase Anon key restricted via PostgreSQL Row Level Security (RLS).
- Production deployments should use salted password hashing and HTTPS hosting.
