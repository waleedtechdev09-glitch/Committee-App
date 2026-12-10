import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const card = "rounded-[20px] border border-[#e5e1f5] bg-white p-6";

export default async function DashboardPage() {
  const supabase = createSupabaseServerClient();
  const [published, drafts, featured, settings] = await Promise.all([
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", false),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("featured", true),
    supabase.from("site_settings").select("id", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "Published posts", value: published.count ?? 0 },
    { label: "Draft posts", value: drafts.count ?? 0 },
    { label: "Featured posts", value: featured.count ?? 0 },
    { label: "Site settings saved", value: settings.count ?? 0 },
  ];

  const actions = [
    { href: "/admin/blog/new", title: "Write a blog post", body: "Create an article with a cover image and paragraphs." },
    { href: "/admin/settings", title: "Edit site content", body: "Change the app name, contact email and last-updated date." },
    { href: "/admin/media", title: "Manage images", body: "View uploaded cover images, copy their links or delete them." },
  ];

  return (
    <section>
      <h1 className="text-[40px] font-extrabold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-[16px] text-[#6e6982]">Manage your blog, website content and images.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={card}>
            <p className="text-[15px] text-[#6e6982]">{s.label}</p>
            <p className="mt-2 text-[36px] font-extrabold">{s.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-4 mt-12 text-[20px] font-bold">Quick actions</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {actions.map((a) => (
          <Link key={a.href} href={a.href} className={`${card} transition-colors hover:border-[#5B4FD6]`}>
            <p className="text-[17px] font-bold text-[#5B4FD6]">{a.title} →</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#6e6982]">{a.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
