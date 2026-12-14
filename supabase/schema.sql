-- Ethics Review System (UV ERC / IRB) Schema
-- Run this script in your Supabase Project > SQL Editor

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Profiles Table (synced with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  institution text default 'University of the Visayas Ethics Review Committee',
  department text default 'General Research',
  role text not null default 'researcher' check (role in ('researcher', 'reviewer', 'chair', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. Protocols Table
create table if not exists public.protocols (
  id uuid primary key default gen_random_uuid(),
  protocol_code text not null unique,
  title text not null,
  principal_investigator_id uuid references public.profiles(id) on delete set null,
  pi_name text not null,
  pi_email text not null,
  department text not null,
  review_type text not null default 'expedited' check (review_type in ('exempt', 'expedited', 'full_board', 'not_applicable')),
  risk_level text not null default 'minimal' check (risk_level in ('minimal', 'moderate', 'high')),
  status text not null default 'submitted' check (
    status in ('draft', 'submitted', 'under_review', 'revisions_required', 'approved', 'rejected')
  ),
  researcher_status text,
  research_type text,
  research_type_other text,
  researchers jsonb default '[]'::jsonb,
  adviser jsonb,
  research_duration text,
  duration_explanation text,
  declaration_signed_name text,
  declaration_signature_image text,
  declaration_signed_at timestamptz,
  abstract text default '',
  study_population text default '',
  informed_consent_summary text default '',
  data_protection_plan text default '',
  funding_source text default 'Unfunded / Not Applicable',
  start_date date,
  end_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Protocol Reviewer Assignments
create table if not exists public.protocol_assignments (
  id uuid primary key default gen_random_uuid(),
  protocol_id uuid not null references public.protocols(id) on delete cascade,
  reviewer_id uuid not null references public.profiles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  due_date date,
  status text not null default 'pending' check (status in ('pending', 'completed')),
  unique (protocol_id, reviewer_id)
);

-- 4. Ethics Reviews Table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  protocol_id uuid not null references public.protocols(id) on delete cascade,
  reviewer_id uuid references public.profiles(id) on delete set null,
  reviewer_name text not null,
  recommendation text not null check (
    recommendation in ('approve', 'minor_revisions', 'major_revisions', 'reject')
  ),
  ethical_considerations text not null,
  risk_assessment text not null,
  consent_adequacy text not null,
  comments text not null,
  created_at timestamptz not null default now()
);

-- 5. Audit Logs Table
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  protocol_id uuid not null references public.protocols(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  actor_name text not null,
  action text not null,
  details text,
  created_at timestamptz not null default now()
);

-- Auto-update updated_at on protocols
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_protocols_updated_at on public.protocols;
create trigger set_protocols_updated_at
  before update on public.protocols
  for each row execute function public.handle_updated_at();

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'researcher')
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Enable Row-Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.protocols enable row level security;
alter table public.protocol_assignments enable row level security;
alter table public.reviews enable row level security;
alter table public.audit_logs enable row level security;

-- Helper function to check user role
create or replace function public.current_user_role()
returns text as $$
  select role from public.profiles where id = auth.uid();
$$ language sql security definer stable;

-- Profiles Policies
create policy "Users can view all profiles"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid());

-- Protocols Policies
create policy "Researchers view own protocols; reviewers/chairs/admins view all"
  on public.protocols for select
  to authenticated
  using (
    principal_investigator_id = auth.uid()
    or public.current_user_role() in ('reviewer', 'chair', 'admin')
  );

create policy "Authenticated users can submit protocols"
  on public.protocols for insert
  to authenticated
  with check (
    principal_investigator_id = auth.uid()
    or public.current_user_role() in ('chair', 'admin')
  );

create policy "PIs can update draft/revision protocols; chairs/admins can update any"
  on public.protocols for update
  to authenticated
  using (
    (principal_investigator_id = auth.uid() and status in ('draft', 'revisions_required'))
    or public.current_user_role() in ('chair', 'admin')
  );

-- Protocol Assignments Policies
create policy "Authenticated users can view assignments"
  on public.protocol_assignments for select
  to authenticated
  using (true);

create policy "Chairs and admins manage assignments"
  on public.protocol_assignments for all
  to authenticated
  using (public.current_user_role() in ('chair', 'admin'));

-- Reviews Policies
create policy "Reviewers, chairs, admins, and protocol PI can view reviews"
  on public.reviews for select
  to authenticated
  using (
    public.current_user_role() in ('reviewer', 'chair', 'admin')
    or exists (
      select 1 from public.protocols p
      where p.id = protocol_id and p.principal_investigator_id = auth.uid()
    )
  );

create policy "Reviewers, chairs, and admins can create reviews"
  on public.reviews for insert
  to authenticated
  with check (public.current_user_role() in ('reviewer', 'chair', 'admin'));

-- Audit Logs Policies
create policy "Authenticated users can view audit logs for accessible protocols"
  on public.audit_logs for select
  to authenticated
  using (
    public.current_user_role() in ('reviewer', 'chair', 'admin')
    or exists (
      select 1 from public.protocols p
      where p.id = protocol_id and p.principal_investigator_id = auth.uid()
    )
  );

create policy "Authenticated users can insert audit logs"
  on public.audit_logs for insert
  to authenticated
  with check (auth.uid() is not null);
