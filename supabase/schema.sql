-- URL shortener schema
-- Run this in the Supabase SQL Editor (Dashboard -> SQL Editor -> New query).

create table if not exists public.links (
  id          bigint generated always as identity primary key,
  short_code  text not null unique,
  long_url    text not null,
  created_at  timestamptz not null default now()
);

-- Enable Row-Level Security.
alter table public.links enable row level security;

-- No-auth app: allow anyone (anon role) to read and create links.
create policy "Public can read links"
  on public.links for select
  to anon
  using (true);

create policy "Public can create links"
  on public.links for insert
  to anon
  with check (true);
