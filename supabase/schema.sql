-- Committee Record admin schema. Run this whole file once in the Supabase SQL editor.
-- Then create the admin user (Authentication > Users) and add their id:
--   insert into public.admins (user_id) values ('<admin-user-uuid>');

create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null default '',
  category text not null,
  featured boolean not null default false,
  published boolean not null default true,
  paragraphs jsonb not null default '[]'::jsonb,
  cover_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.admins enable row level security;
alter table public.blog_posts enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

-- Visitors see published posts; admins see everything and can change it.
create policy "blog posts readable when published" on public.blog_posts
  for select using (published or public.is_admin());
create policy "admins manage blog posts" on public.blog_posts
  for all using (public.is_admin()) with check (public.is_admin());

-- Seed: the nine posts that were in lib/blog.ts.
insert into public.blog_posts (slug, title, summary, category, featured, published, paragraphs) values
  ('what-is-savings-committees', 'What is Savings Committees', 'Understand the meaning of savings committees, member contributions and receiving turns within a traditional rotating savings arrangement.', 'Committee Basics', true, true, '["A savings committee is a group of people who agree to contribute a fixed amount at regular intervals. In each round, the collected amount goes to one member, and the cycle continues until every member has had a turn.","The arrangement depends on trust and clear records. Writing down who contributed, when they paid, and who receives next keeps the group organized and avoids confusion later."]'::jsonb),
  ('what-is-kameti', 'What is Kameti (Meaning & Background)', 'Discover the meaning of Kameti and its connection with traditional savings committees across different South Asian communities.', 'Savings Traditions', true, true, '["Kameti is a traditional savings arrangement commonly known in South Asia. Members contribute regularly, and each period the pooled amount goes to one member.","Kameti and similar arrangements, such as Bachat Committees, follow the same basic rhythm. Because the rules are usually agreed within the group, a clear record of dates, amounts and receiving positions helps everyone see the schedule."]'::jsonb),
  ('what-is-a-rosca', 'What is a ROSCA', 'Learn what rotating savings and credit associations are and understand the common terms used in these traditional savings groups.', 'Savings Traditions', true, true, '["A rotating savings and credit association (ROSCA) is a group where members contribute an agreed amount each period. The collected money goes to one member in each turn.","Common terms include contribution, cycle, turn and payout order. Knowing these terms makes it easier to keep records consistent across the whole group."]'::jsonb),
  ('digital-committee-khata', 'What is Digital Committees (khata)', 'Understand digital committee Khata and how electronic records differ from traditional handwritten registers used to maintain committee information.', 'Record Keeping', false, true, '["A committee khata is the register where members'' contributions and payouts are written down. A digital khata keeps the same information in an app instead of on paper.","Handwritten registers can be hard to search and easy to misplace. A digital record keeps member details, contribution history and payout order together, so an old entry can be found quickly."]'::jsonb),
  ('contribution-vs-payout', 'Contribution vs Payout', 'Explore the difference between member contributions and scheduled payouts to understand two important terms used in savings committees.', 'Committee Management', false, true, '["A contribution is the amount a member pays into the committee in each period. A payout is the amount a member receives when it is their turn.","Committee Record keeps contributions and payouts as separate records, so you can review what has been collected and who is scheduled to receive next. The app records these details but does not move money between members."]'::jsonb),
  ('collect-and-payout-frequency', 'Collect & Payout Frequency', 'Learn how collection frequency and payout frequency represent different schedules within the records of a traditional savings committee.', 'Committee Management', false, true, '["Collection frequency is how often members contribute, such as weekly or monthly. Payout frequency is how often a receiving turn takes place.","Many groups use the same schedule for both, but some follow different timings. Committee Record provides separate collection and payout schedule settings to match the arrangement your group has agreed."]'::jsonb),
  ('savings-committee-organizers', 'What is Savings Committees (for organizers)', 'Learn about committee organizer responsibilities and the importance of maintaining accurate records and clear information for adult members.', 'Committee Basics', false, true, '["An organizer keeps the group running. This usually means tracking contributions, reminding members of upcoming dates and keeping records accurate.","Clear records protect both the organizer and the members. When everyone can see the schedule and the payment history, questions are easier to answer."]'::jsonb),
  ('only-me-and-public-records', 'Only Me & Public Committee Records', 'Understand the differences between personal and shared committee records, member registration requirements and access to committee information.', 'App Guides', false, true, '["Only Me mode keeps committee records private to you. You can add members from your phone contacts without asking them to create an account.","Public mode is for registered Committee Record users who need access to shared committee information. Use it when the members of your group already use the app."]'::jsonb),
  ('committee-risks-traditional-way', 'Committee Risks of Traditional Way', 'Explore common payment risks, record keeping limitations and why digital records cannot guarantee that members meet their financial commitments.', 'Financial Awareness', false, true, '["Traditional savings committees depend on members paying on time. Common risks include late or missed contributions, disagreements about payout order and incomplete records.","Digital records make information easier to see, but they cannot guarantee that members will meet their commitments. Agreeing on rules in advance is still the most important step."]'::jsonb)
on conflict (slug) do nothing;
