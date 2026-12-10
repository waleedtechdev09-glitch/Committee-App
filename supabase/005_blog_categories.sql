-- Admin v5: blog categories managed from the admin.
-- Run once in the Supabase SQL editor, after 001 to 004.

create table if not exists public.blog_categories (
  name text primary key,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.blog_categories enable row level security;

create policy "blog categories readable by everyone" on public.blog_categories
  for select using (true);
create policy "admins manage blog categories" on public.blog_categories
  for all using (public.is_admin()) with check (public.is_admin());

-- Starting categories: the six the blog already uses.
insert into public.blog_categories (name, sort_order) values
  ('Committee Basics', 1),
  ('Committee Management', 2),
  ('Savings Traditions', 3),
  ('Record Keeping', 4),
  ('App Guides', 5),
  ('Financial Awareness', 6)
on conflict (name) do nothing;
