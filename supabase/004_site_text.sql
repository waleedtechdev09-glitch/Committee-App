-- Admin v4: editable text on the home page.
-- Run once in the Supabase SQL editor, after 001 to 003.
-- Each row replaces one text block (keyed by its original text) on the home page.

create table if not exists public.site_text (
  original text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_text enable row level security;

create policy "site text readable by everyone" on public.site_text
  for select using (true);
create policy "admins manage site text" on public.site_text
  for all using (public.is_admin()) with check (public.is_admin());
