-- Campus Collaboration Hub - Supabase Database Schema
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Users / Accounts Table
create table if not exists cch_users (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  name text not null,
  password_hash text,
  role text default 'student' check (role in ('student', 'admin')),
  dept text,
  sem text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Student Collaboration Profiles Table
create table if not exists cch_profiles (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  name text not null,
  dept text default '',
  sem text default '1',
  bio text default '',
  github text default '',
  linkedin text default '',
  portfolio text default '',
  hours integer default 8,
  mode text default 'Hybrid',
  roles jsonb default '[]'::jsonb,
  open boolean default true,
  skills jsonb default '[]'::jsonb,
  interests jsonb default '[]'::jsonb,
  looking jsonb default '[]'::jsonb,
  projects jsonb default '[]'::jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Projects Marketplace Table
create table if not exists cch_projects (
  id bigint primary key,
  title text not null,
  description text not null,
  stage text default 'Recruiting',
  mode text default 'Hybrid',
  duration text default '1 month',
  team_count integer default 1,
  team_size integer default 4,
  tags jsonb default '[]'::jsonb,
  owner text not null,
  dept text default 'Computer Science',
  created_time text default 'Just now',
  applications jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Teams & Workspace Table
create table if not exists cch_teams (
  id bigint primary key,
  name text not null,
  description text not null,
  stage text default 'In progress',
  members jsonb default '[]'::jsonb,
  tasks jsonb default '[]'::jsonb,
  feed jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Chat Messages Table
create table if not exists cch_messages (
  id bigint primary key,
  channel text not null,
  sender text not null,
  text text not null,
  time text not null,
  avatar text default 'RS',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Events & Opportunities Table
create table if not exists cch_events (
  id bigint primary key,
  title text not null,
  date bigint not null,
  registered_count integer default 0,
  capacity integer default 50,
  status text default 'Published' check (status in ('Published', 'Draft', 'Cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Event Registrations Table
create table if not exists cch_event_registrations (
  id uuid default gen_random_uuid() primary key,
  event_id bigint not null,
  user_email text not null,
  team_id bigint,
  team_name text,
  registered_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Student Verifications (Admin Moderation) Table
create table if not exists cch_verifications (
  id bigint primary key,
  name text not null,
  dept text not null,
  sem integer not null,
  email text not null,
  id_card_status text not null,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  warn boolean default false,
  submitted_at bigint not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. Reports & Complaints Table
create table if not exists cch_reports (
  id bigint primary key,
  category text not null,
  target text not null,
  reported_by text not null,
  severity text default 'Medium' check (severity in ('High', 'Medium', 'Low')),
  status text default 'open' check (status in ('open', 'investigating', 'resolved')),
  text text not null,
  note text default '',
  reported_at bigint not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS) on all tables
alter table cch_users enable row level security;
alter table cch_profiles enable row level security;
alter table cch_projects enable row level security;
alter table cch_teams enable row level security;
alter table cch_messages enable row level security;
alter table cch_events enable row level security;
alter table cch_event_registrations enable row level security;
alter table cch_verifications enable row level security;
alter table cch_reports enable row level security;

-- Create open access policies for public anon key usage
create policy "Allow all operations for anon" on cch_users for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_profiles for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_projects for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_teams for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_messages for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_events for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_event_registrations for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_verifications for all using (true) with check (true);
create policy "Allow all operations for anon" on cch_reports for all using (true) with check (true);

-- Grant schema and table access to anon and authenticated roles
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
