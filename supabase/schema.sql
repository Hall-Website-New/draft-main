-- Hall of Residence Digital Portal - Free-Tier Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor when connecting a live Supabase project.

create extension if not exists "pgcrypto";

-- 1. Notices
create table if not exists notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Urgent', 'General', 'Mess', 'Maintenance', 'Events')),
  summary text not null,
  pinned boolean default false,
  created_by text,
  created_at timestamptz default now()
);

-- 2. Maintenance Tickets
create table if not exists maintenance_tickets (
  id text primary key,
  category text not null check (category in ('Electrical', 'Plumbing', 'Carpentry', 'Network')),
  room text not null,
  description text not null,
  status text not null default 'Pending' check (status in ('Pending', 'In Progress', 'Resolved')),
  resident_roll text not null,
  created_at timestamptz default now()
);

-- 3. Event Registrations
create table if not exists event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id text not null,
  event_title text not null,
  full_name text not null,
  roll_number text not null,
  room_number text not null,
  role_team text,
  created_at timestamptz default now()
);

-- 4. Magazine Submissions
create table if not exists magazine_submissions (
  id uuid primary key default gen_random_uuid(),
  owner_roll text not null,
  author_name text not null,
  batch text not null,
  email text,
  phone text,
  category text not null check (category in ('Article', 'Poem', 'Story', 'Artwork', 'Photograph')),
  title text not null,
  content text not null,
  media_file_name text,
  media_storage_ref text,
  status text not null default 'Submitted',
  created_at timestamptz default now()
);

-- 5. Resident Services (Room Bookings, Guest Register, Leave Register, Feedback)
create table if not exists service_records (
  id uuid primary key default gen_random_uuid(),
  service_type text not null check (service_type in ('booking', 'guest', 'leave', 'feedback')),
  payload jsonb not null,
  submitted_by text,
  created_at timestamptz default now()
);

-- 6. Room Change Requests
create table if not exists room_change_requests (
  id uuid primary key default gen_random_uuid(),
  roll_number text not null,
  current_room text not null,
  reason text,
  status text not null default 'Requested',
  created_at timestamptz default now()
);

-- 7. Resident Profiles
create table if not exists resident_profiles (
  roll_number text primary key,
  phone text not null,
  emergency_contact text not null,
  blood_group text not null,
  updated_at timestamptz default now()
);

-- Enable Row Level Security
alter table notices enable row level security;
alter table maintenance_tickets enable row level security;
alter table event_registrations enable row level security;
alter table magazine_submissions enable row level security;
alter table service_records enable row level security;
alter table room_change_requests enable row level security;
alter table resident_profiles enable row level security;

-- Public read access for notices
create policy "Public can read notices" on notices for select using (true);
