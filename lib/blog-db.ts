import { createSupabasePublicClient } from "@/lib/supabase/public";
import type { BlogPost } from "@/lib/blog";

type Row = {
  slug: string;
  title: string;
  summary: string;
  category: BlogPost["category"];
  featured: boolean;
  paragraphs: unknown;
  cover_url: string | null;
  published_at: string | null;
};

const COLUMNS = "slug, title, summary, category, featured, paragraphs, cover_url, published_at";

function toPost(row: Row): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    featured: row.featured,
    paragraphs: Array.isArray(row.paragraphs) ? (row.paragraphs as string[]) : [],
    coverUrl: row.cover_url,
    publishedAt: row.published_at,
  };
}

// Category names for the blog filter and the post form, in the order the admin set them.
// Falls back to the built-in list if the database cannot be read.
export async function getBlogCategories(): Promise<string[]> {
  try {
    const { data, error } = await createSupabasePublicClient()
      .from("blog_categories")
      .select("name")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });
    if (error || !data) return FALLBACK_CATEGORIES;
    return data.map((r) => r.name as string);
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

const FALLBACK_CATEGORIES = [
  "Committee Basics",
  "Committee Management",
  "Savings Traditions",
  "Record Keeping",
  "App Guides",
  "Financial Awareness",
];

// Published posts for the public blog.
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const { data, error } = await createSupabasePublicClient()
    .from("blog_posts")
    .select(COLUMNS)
    .eq("published", true)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load blog posts: ${error.message}`);
  return (data as Row[]).map(toPost);
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const { data, error } = await createSupabasePublicClient()
    .from("blog_posts")
    .select(COLUMNS)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw new Error(`Could not load post: ${error.message}`);
  return data ? toPost(data as Row) : null;
}
