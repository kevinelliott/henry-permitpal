-- ============================================================
-- henry-permitpal schema
-- Run this in Supabase SQL editor
-- ============================================================

-- Permits table
create table if not exists permits (
  id uuid default gen_random_uuid() primary key,
  contractor_id uuid references auth.users(id) on delete cascade,
  homeowner_name text not null,
  homeowner_email text,
  address text not null,
  permit_type text not null default 'renovation',
  description text,
  status text not null default 'draft',
  token text unique not null,
  municipality text,
  permit_number text,
  estimated_start date,
  estimated_completion date,
  next_step text,
  contractor_notes text,
  contractor_name text,
  contractor_company text,
  contractor_phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Inspections table
create table if not exists inspections (
  id uuid default gen_random_uuid() primary key,
  permit_id uuid references permits(id) on delete cascade,
  inspection_type text not null,
  scheduled_date date,
  status text not null default 'scheduled',
  inspector_name text,
  result_notes text,
  created_at timestamptz default now()
);

-- RLS Policies
alter table permits enable row level security;
alter table inspections enable row level security;

-- Contractors can manage their own permits
create policy "Contractors manage own permits"
  on permits for all
  using (auth.uid() = contractor_id)
  with check (auth.uid() = contractor_id);

-- Public can read permits by token (no auth needed)
create policy "Public read by token"
  on permits for select
  using (true);

-- Contractors can manage inspections for their permits
create policy "Contractors manage inspections"
  on inspections for all
  using (
    exists (
      select 1 from permits
      where permits.id = inspections.permit_id
      and permits.contractor_id = auth.uid()
    )
  );

-- Public can read inspections
create policy "Public read inspections"
  on inspections for select
  using (true);

-- Auto-update updated_at on permits
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger permits_updated_at
  before update on permits
  for each row execute function update_updated_at();
