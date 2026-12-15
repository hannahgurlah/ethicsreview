-- Ethics Review System (UV ERC / IRB) Schema
-- Run this script in your Supabase Project > SQL Editor

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Profiles Table (synced with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  institution text default 'University of the Visayas Institutional Review Board',
  department text default 'General Research',
  role text not null default 'researcher' check (role in ('researcher', 'checker', 'accounting', 'reviewer', 'chair', 'admin')),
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
  status text not null default 'pending_checker' check (
    status in ('draft', 'submitted', 'pending_checker', 'approved_for_payment', 'payment_verified', 'under_review', 'revisions_required', 'approved', 'rejected')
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

-- Upgrade existing tables safely when re-running schema.sql
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('researcher', 'checker', 'accounting', 'reviewer', 'chair', 'admin'));

alter table public.protocols add column if not exists researcher_status text;
alter table public.protocols add column if not exists research_type text;
alter table public.protocols add column if not exists research_type_other text;
alter table public.protocols add column if not exists researchers jsonb default '[]'::jsonb;
alter table public.protocols add column if not exists adviser jsonb;
alter table public.protocols add column if not exists research_duration text;
alter table public.protocols add column if not exists duration_explanation text;
alter table public.protocols add column if not exists declaration_signed_name text;
alter table public.protocols add column if not exists declaration_signature_image text;
alter table public.protocols add column if not exists declaration_signed_at timestamptz;

alter table public.protocols alter column abstract drop not null;
alter table public.protocols alter column abstract set default '';
alter table public.protocols alter column study_population drop not null;
alter table public.protocols alter column study_population set default '';
alter table public.protocols alter column informed_consent_summary drop not null;
alter table public.protocols alter column informed_consent_summary set default '';
alter table public.protocols alter column data_protection_plan drop not null;
alter table public.protocols alter column data_protection_plan set default '';

alter table public.protocols drop constraint if exists protocols_review_type_check;
alter table public.protocols add constraint protocols_review_type_check
  check (review_type in ('exempt', 'expedited', 'full_board', 'not_applicable'));

alter table public.protocols drop constraint if exists protocols_status_check;
alter table public.protocols add constraint protocols_status_check
  check (status in ('draft', 'submitted', 'pending_checker', 'approved_for_payment', 'payment_verified', 'under_review', 'revisions_required', 'approved', 'rejected'));

-- Profiles Policies
drop policy if exists "Users can view all profiles" on public.profiles;
create policy "Users can view all profiles"
  on public.profiles for select
  to authenticated
  using (true);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid());

drop policy if exists "Admins can update any profile" on public.profiles;
create policy "Admins can update any profile"
  on public.profiles for update
  to authenticated
  using (public.current_user_role() = 'admin');

-- Protocols Policies
drop policy if exists "Researchers view own protocols; reviewers/chairs/admins view all" on public.protocols;
drop policy if exists "Researchers view own protocols; staff/reviewers view all" on public.protocols;
create policy "Researchers view own protocols; staff/reviewers view all"
  on public.protocols for select
  to authenticated
  using (
    principal_investigator_id = auth.uid()
    or lower(pi_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    or public.current_user_role() in ('checker', 'accounting', 'reviewer', 'chair', 'admin')
  );

drop policy if exists "Authenticated users can submit protocols" on public.protocols;
create policy "Authenticated users can submit protocols"
  on public.protocols for insert
  to authenticated
  with check (
    principal_investigator_id = auth.uid()
    or public.current_user_role() in ('checker', 'chair', 'admin')
  );

drop policy if exists "PIs can update draft/revision protocols; chairs/admins can update any" on public.protocols;
drop policy if exists "PIs can update draft/payment_verified/revision protocols; staff can update any" on public.protocols;
create policy "PIs can update draft/payment_verified/revision protocols; staff can update any"
  on public.protocols for update
  to authenticated
  using (
    (
      (
        principal_investigator_id = auth.uid()
        or lower(pi_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      )
      and status in ('draft', 'payment_verified', 'revisions_required')
    )
    or public.current_user_role() in ('checker', 'accounting', 'chair', 'admin')
  );

drop policy if exists "Admins can delete protocols" on public.protocols;
create policy "Admins can delete protocols"
  on public.protocols for delete
  to authenticated
  using (public.current_user_role() = 'admin');

-- Protocol Assignments Policies
drop policy if exists "Authenticated users can view assignments" on public.protocol_assignments;
create policy "Authenticated users can view assignments"
  on public.protocol_assignments for select
  to authenticated
  using (true);

drop policy if exists "Chairs and admins manage assignments" on public.protocol_assignments;
create policy "Chairs and admins manage assignments"
  on public.protocol_assignments for all
  to authenticated
  using (public.current_user_role() in ('chair', 'admin'));

-- Reviews Policies
drop policy if exists "Reviewers, chairs, admins, and protocol PI can view reviews" on public.reviews;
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

drop policy if exists "Reviewers, chairs, and admins can create reviews" on public.reviews;
create policy "Reviewers, chairs, and admins can create reviews"
  on public.reviews for insert
  to authenticated
  with check (public.current_user_role() in ('reviewer', 'chair', 'admin'));

-- Audit Logs Policies
drop policy if exists "Authenticated users can view audit logs for accessible protocols" on public.audit_logs;
create policy "Authenticated users can view audit logs for accessible protocols"
  on public.audit_logs for select
  to authenticated
  using (
    public.current_user_role() in ('checker', 'accounting', 'reviewer', 'chair', 'admin')
    or exists (
      select 1 from public.protocols p
      where p.id = protocol_id and p.principal_investigator_id = auth.uid()
    )
  );

-- Backfill any existing auth.users missing from public.profiles
insert into public.profiles (id, full_name, email, role)
select
  u.id,
  coalesce(u.raw_user_meta_data->>'full_name', split_part(u.email, '@', 1)),
  u.email,
  coalesce(u.raw_user_meta_data->>'role', 'researcher')
from auth.users u
on conflict (id) do nothing;

drop policy if exists "Authenticated users can insert audit logs" on public.audit_logs;
create policy "Authenticated users can insert audit logs"
  on public.audit_logs for insert
  to authenticated
  with check (auth.uid() is not null);

-- Public Initial Research Form Submission RPC (allows unauthenticated or signed-in PIs)
create or replace function public.submit_initial_protocol(payload jsonb)
returns public.protocols
language plpgsql
security definer
set search_path = public
as $$
declare
  new_proto public.protocols;
begin
  insert into public.protocols (
    protocol_code,
    principal_investigator_id,
    title,
    pi_name,
    pi_email,
    department,
    review_type,
    risk_level,
    status,
    researcher_status,
    research_type,
    research_type_other,
    researchers,
    adviser,
    research_duration,
    duration_explanation,
    declaration_signed_name,
    declaration_signature_image,
    declaration_signed_at,
    abstract,
    study_population,
    informed_consent_summary,
    data_protection_plan,
    funding_source,
    start_date,
    end_date
  )
  values (
    payload->>'protocol_code',
    coalesce((payload->>'principal_investigator_id')::uuid, auth.uid()),
    payload->>'title',
    payload->>'pi_name',
    payload->>'pi_email',
    coalesce(payload->>'department', 'General Research'),
    coalesce(payload->>'review_type', 'expedited'),
    coalesce(payload->>'risk_level', 'minimal'),
    'pending_checker',
    payload->>'researcher_status',
    payload->>'research_type',
    payload->>'research_type_other',
    coalesce(payload->'researchers', '[]'::jsonb),
    payload->'adviser',
    payload->>'research_duration',
    payload->>'duration_explanation',
    payload->>'declaration_signed_name',
    payload->>'declaration_signature_image',
    (payload->>'declaration_signed_at')::timestamptz,
    coalesce(payload->>'abstract', ''),
    coalesce(payload->>'study_population', ''),
    coalesce(payload->>'informed_consent_summary', ''),
    coalesce(payload->>'data_protection_plan', ''),
    coalesce(payload->>'funding_source', 'Unfunded / Not Applicable'),
    nullif(payload->>'start_date', '')::date,
    nullif(payload->>'end_date', '')::date
  )
  returning * into new_proto;

  insert into public.audit_logs (
    protocol_id,
    actor_id,
    actor_name,
    action,
    details
  )
  values (
    new_proto.id,
    new_proto.principal_investigator_id,
    coalesce(payload->>'actor_name', new_proto.pi_name),
    'Initial Research Form Submitted',
    format('Submitted for %s review (%s). Pending Checker approval to pay.', replace(new_proto.review_type, '_', ' '), new_proto.protocol_code)
  );

  return new_proto;
end;
$$;

grant execute on function public.submit_initial_protocol(jsonb) to anon, authenticated;

insert into public.profiles (id, full_name, email, role)
select
  u.id,
  coalesce(u.raw_user_meta_data->>'full_name', 'UV IRB Super Admin'),
  u.email,
  'admin'
from auth.users u
where lower(u.email) = 'admin@uv.edu.ph'
on conflict (id) do update
set role = 'admin';

update auth.users
set raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
where lower(email) = 'admin@uv.edu.ph';
