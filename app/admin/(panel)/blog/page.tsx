import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import DeletePostButton from "@/components/admin/DeletePostButton";
import TogglePublishButton from "@/components/admin/TogglePublishButton";
import { formatPublishDate } from "@/lib/blog";

export const dynamic = "force-dynamic";

type SearchParams = { status?: string; q?: string };

const TABS = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "drafts", label: "Drafts" },
];

export default async function BlogListPage({ searchParams }: { searchParams: SearchParams }) {
  const status = searchParams.status ?? "all";
  const q = (searchParams.q ?? "").trim();

  let query = createSupabaseServerClient()
    .from("blog_posts")
    .select("id, slug, title, category, featured, published, cover_url, updated_at, published_at")
    .order("updated_at", { ascending: false });
  if (status === "published") query = query.eq("published", true);
  if (status === "drafts") query = query.eq("published", false);
  if (q) query = query.ilike("title", `%${q}%`);
  const { data: posts, error } = await query;

  const tabHref = (key: string) => `/admin/blog?status=${key}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  return (
    <section>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[40px] font-extrabold tracking-tight">Blog Posts</h1>
          <p className="mt-1 text-[16px] text-[#6e6982]">Create, edit, publish or remove articles shown on /blog.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/blog/categories" className="rounded-full border border-[#5B4FD6] px-5 py-2.5 text-[15px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">Categories</Link>
        <Link href="/admin/blog/new"className="rounded-full bg-[#5B4FD6] px-5 py-2.5 text-[15px] font-bold text-white hover:bg-[#4a40c0]">+ New post</Link>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <div className="flex rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] p-1">
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={tabHref(t.key)}
              className={`rounded-[8px] px-4 py-2 text-[15px] font-medium ${status === t.key ? "bg-[#ece9fd] text-[#5B4FD6]" : "text-[#4d4a63] hover:text-[#1d1a2e]"}`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        <form className="min-w-[240px] flex-1 md:max-w-[360px]">
          <input type="hidden" name="status" value={status} />
          <input name="q" defaultValue={q} placeholder="Search by title..." className="w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-2.5 text-[15px] placeholder:text-[#7a7790] focus:border-[#5B4FD6] focus:outline-none" />
        </form>
      </div>

      {error && <p className="mt-6 text-[15px] text-[#b42318]">Could not load posts: {error.message}</p>}

      <div className="mt-6 space-y-3">
        {(posts ?? []).map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-4 rounded-[20px] border border-[#e5e1f5] bg-white p-4">
            <div className="h-[64px] w-[96px] shrink-0 overflow-hidden rounded-[10px] bg-[#fbfaff]">
              {p.cover_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.cover_url} alt="" className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate text-[16px] font-bold">{p.title}</p>
                <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${p.published ? "bg-[#e6f6ee] text-[#1f7a4d]" : "bg-[#fff4e0] text-[#9a5b00]"}`}>
                  {p.published ? "Published" : "Draft"}
                </span>
                {p.featured && <span className="rounded-full bg-[#ece9fd] px-2.5 py-0.5 text-[12px] font-bold text-[#5B4FD6]">Featured</span>}
              </div>
              <p className="mt-1 truncate text-[14px] text-[#7a7790]">/blog/{p.slug} · {p.category}{p.published_at && formatPublishDate(p.published_at) ? ` · Published ${formatPublishDate(p.published_at)}` : ""}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/admin/blog/${p.id}`} className="rounded-full border border-[#e5e1f5] px-4 py-1.5 text-[14px] font-semibold hover:border-[#5B4FD6]">Edit</Link>
              {p.published && (
                <Link href={`/blog/${p.slug}`} target="_blank" className="px-3 py-1.5 text-[14px] font-semibold text-[#4d4a63] hover:text-[#5B4FD6]">View ↗</Link>
              )}
              <TogglePublishButton id={p.id} published={p.published} publishedAt={p.published_at} title={p.title} />
              <DeletePostButton id={p.id} title={p.title} />
            </div>
          </div>
        ))}
        {!error && (posts ?? []).length === 0 && (
          <p className="rounded-[20px] border border-dashed border-[#e5e1f5] p-10 text-center text-[15px] text-[#6e6982]">No posts match this view.</p>
        )}
      </div>
    </section>
  );
}
