import MediaGrid from "@/components/admin/MediaGrid";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.storage.from("blog-covers").list("", {
    limit: 200,
    sortBy: { column: "created_at", order: "desc" },
  });

  const files = (data ?? [])
    .filter((f) => f.name !== ".emptyFolderPlaceholder")
    .map((f) => ({
      name: f.name,
      url: supabase.storage.from("blog-covers").getPublicUrl(f.name).data.publicUrl,
      createdAt: f.created_at ?? null,
    }));

  return (
    <section>
      <h1 className="text-[40px] font-extrabold tracking-tight">Media Library</h1>
      <p className="mb-8 mt-1 text-[16px] text-[#6e6982]">Images uploaded for blog covers. Copy a link or delete an image that is no longer used.</p>
      {error && <p className="text-[15px] text-[#b42318]">Could not load images: {error.message}</p>}
      <MediaGrid files={files} />
    </section>
  );
}
