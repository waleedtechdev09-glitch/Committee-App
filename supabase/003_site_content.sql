-- Admin v3: editable page content (footer, header, blog page text, ...).
-- Run once in the Supabase SQL editor, after 001 and 002. Each row is one editable section.

create table if not exists public.site_content (
  section_key text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

create policy "site content readable by everyone" on public.site_content
  for select using (true);
create policy "admins manage site content" on public.site_content
  for all using (public.is_admin()) with check (public.is_admin());
