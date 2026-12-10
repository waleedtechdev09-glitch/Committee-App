import { notFound } from "next/navigation";
import BlogForm from "@/components/admin/BlogForm";
import { getBlogCategories } from "@/lib/blog-db";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const supabase = createSupabaseServerClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("id, slug, title, summary, category, featured, published, paragraphs, cover_url, published_at, created_at")
    .eq("id", params.id)
    .maybeSingle();
  if (!post) notFound();
  const categories = await getBlogCategories();

  return (
    <BlogForm
      categories={categories}
        initial={{
          id: post.id,
          slug: post.slug,
          title: post.title,
          summary: post.summary,
          category: post.category,
          featured: post.featured,
          published: post.published,
          paragraphs: (post.paragraphs as string[]) ?? [],
          coverUrl: post.cover_url ?? null,
          publishedAt: post.published_at ?? null,
          createdAt: post.created_at ?? null,
        }}
    />
  );
}
