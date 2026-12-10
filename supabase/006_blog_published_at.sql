-- Admin v6: the date a blog post was first published.
-- Run once in the Supabase SQL editor, after 001 to 005.

alter table public.blog_posts add column if not exists published_at timestamptz;

-- Posts that are already published get their creation date.
update public.blog_posts set published_at = created_at where published and published_at is null;