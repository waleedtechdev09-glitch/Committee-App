-- Admin v2: blog cover images and editable site settings.
-- Run this once in the Supabase SQL editor, after supabase/schema.sql.

-- 1. Cover image for each blog post (the public URL of the uploaded file).
alter table public.blog_posts add column if not exists cover_url text;

-- 2. Site settings: one row, edited from /admin/settings.
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  name text not null,
  contact_email text not null,
  last_updated text not null
);

alter table public.site_settings enable row level security;

create policy "site settings readable by everyone" on public.site_settings
  for select using (true);
create policy "admins manage site settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Starting values: the same ones that were in lib/site.ts.
insert into public.site_settings (id, name, contact_email, last_updated)
values (1, 'Committee App', 'support@yourdomain.com', '16 October 2026')
on conflict (id) do nothing;

-- 3. Storage bucket for blog cover images. Anyone can view; only admins upload, replace or delete.
insert into storage.buckets (id, name, public)
values ('blog-covers', 'blog-covers', true)
on conflict (id) do nothing;

create policy "blog covers are public" on storage.objects
  for select using (bucket_id = 'blog-covers');
create policy "admins upload blog covers" on storage.objects
  for insert with check (bucket_id = 'blog-covers' and public.is_admin());
create policy "admins replace blog covers" on storage.objects
  for update using (bucket_id = 'blog-covers' and public.is_admin());
create policy "admins delete blog covers" on storage.objects
  for delete using (bucket_id = 'blog-covers' and public.is_admin());
