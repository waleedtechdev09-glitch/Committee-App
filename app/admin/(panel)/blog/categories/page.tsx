import Link from "next/link";
import CategoryManager from "@/components/admin/CategoryManager";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const supabase = createSupabaseServerClient();
  const [{ data: categories }, { data: posts }] = await Promise.all([
    supabase.from("blog_categories").select("name, sort_order").order("sort_order", { ascending: true }).order("name", { ascending: true }),
    supabase.from("blog_posts").select("category"),
  ]);
  const counts: Record<string, number> = {};
  (posts ?? []).forEach((p) => {
    counts[p.category as string] = (counts[p.category as string] ?? 0) + 1;
  });
  const rows = (categories ?? []).map((c) => ({ name: c.name as string, posts: counts[c.name as string] ?? 0 }));

  return (
    <section>
      <Link href="/admin/blog" className="text-[15px] font-semibold text-[#6e6982] hover:text-[#5B4FD6]">← Blog Posts</Link>
      <h1 className="mt-3 text-[40px] font-extrabold tracking-tight">Blog categories</h1>
      <p className="mb-8 mt-1 text-[16px] text-[#6e6982]">New categories appear in the filter on the blog page and in the post form.</p>
      <CategoryManager initial={rows} />
    </section>
  );
}
