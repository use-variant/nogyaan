-- Run this in Supabase SQL Editor before going live on Vercel.
-- Safe to re-run (uses IF NOT EXISTS).

create table if not exists public.waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  kind text not null check (kind in ('waitlist', 'founding')),
  email text not null,
  name text not null default '',
  studio_name text not null default '',
  plan_interest text not null default 'studio',
  currency text not null default 'usd',
  local_client text not null default 'Claude Code',
  ad_volume text not null default '',
  connect_via text not null default '',
  contact_handle text not null default '',
  notes text not null default '',
  source_page text not null default '',
  constraint waitlist_leads_email_kind_key unique (email, kind)
);

-- Automatically maintain updated_at on repeat submissions
create or replace function public.set_waitlist_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_waitlist_updated_at on public.waitlist_leads;
create trigger trg_waitlist_updated_at
  before update on public.waitlist_leads
  for each row execute function public.set_waitlist_updated_at();

-- Enable RLS so anon browser keys cannot read private lead emails directly.
-- Server routes use SUPABASE_SERVICE_ROLE_KEY strictly on the server.
alter table public.waitlist_leads enable row level security;

grant usage on schema public to service_role;
grant select, insert, update, delete on table public.waitlist_leads to service_role;
