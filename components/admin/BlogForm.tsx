"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { LoadingButton, Spinner, useNotifier } from "@/components/admin/feedback";
import { dateInputToIso, isoToDateInput, todayDateInput, type BlogFormValues } from "@/lib/blog-form";
import { formatPublishDate } from "@/lib/blog";

const MAX_COVER_BYTES = 5 * 1024 * 1024;

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const label = "block text-[14px] font-semibold text-[#4d4a63]";
const input = "mt-2 w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-2.5 text-[15px] text-[#1d1a2e] placeholder:text-[#9b97ae] focus:border-[#5B4FD6] focus:outline-none";
const panel = "rounded-[20px] border border-[#e5e1f5] bg-white p-6";

export default function BlogForm({ initial, categories }: { initial: BlogFormValues; categories: string[] }) {
  // Keep the post's current category in the list even if it was removed from the categories page.
  const options = categories.includes(initial.category) || !initial.category ? categories : [...categories, initial.category];
  const router = useRouter();
  const [values, setValues] = useState<BlogFormValues>(initial);
  const [paragraphText, setParagraphText] = useState(initial.paragraphs.join("\n\n"));
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [action, setAction] = useState<null | "draft" | "publish" | "upload">(null);
  // Dates chosen in the Dates panel (YYYY-MM-DD). Written on defaults to today for a new post.
  const [writtenDate, setWrittenDate] = useState(isoToDateInput(initial.createdAt) || todayDateInput());
  const [publishedDate, setPublishedDate] = useState(isoToDateInput(initial.publishedAt));
  const busy = action !== null;
  const setMessage = useNotifier();

  const set = <K extends keyof BlogFormValues>(key: K, value: BlogFormValues[K]) => setValues((v) => ({ ...v, [key]: value }));

  async function uploadCover(file: File) {
    if (!file.type.startsWith("image/")) {
      setMessage({ kind: "error", text: "Choose an image file (JPG, PNG or WebP)." });
      return;
    }
    if (file.size > MAX_COVER_BYTES) {
      setMessage({ kind: "error", text: "Image is larger than 5 MB. Please choose a smaller file." });
      return;
    }
    setAction("upload");
    const supabase = createSupabaseBrowserClient();
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
    const path = `${Date.now()}-${safeName}`;
    const { error } = await supabase.storage.from("blog-covers").upload(path, file, { cacheControl: "3600", contentType: file.type });
    if (error) {
      setAction(null);
      setMessage({ kind: "error", text: `Could not upload image: ${error.message}` });
      return;
    }
    const { data } = supabase.storage.from("blog-covers").getPublicUrl(path);
    set("coverUrl", data.publicUrl);
    setAction(null);
    setMessage({ kind: "ok", text: "Image uploaded." });
  }

  async function save(publish: boolean) {
    setAction(publish ? "publish" : "draft");
    const paragraphs = paragraphText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    const slug = values.slug || slugify(values.title);
    const row = {
      slug,
      title: values.title.trim(),
      summary: values.summary.trim(),
      category: values.category,
      featured: values.featured,
      published: publish,
      paragraphs,
      cover_url: values.coverUrl,
      updated_at: new Date().toISOString(),
      // The first publish sets the date; drafts and later changes keep it.
      created_at: writtenDate ? dateInputToIso(writtenDate) : undefined,
      // Publishing with no date picked uses today; drafts keep the date that was picked before.
      published_at: publish ? dateInputToIso(publishedDate || todayDateInput()) : publishedDate ? dateInputToIso(publishedDate) : null,
    };
    const supabase = createSupabaseBrowserClient();
    const { error } = values.id
      ? await supabase.from("blog_posts").update(row).eq("id", values.id)
      : await supabase.from("blog_posts").insert(row);
    setAction(null);
    if (error) {
      setMessage({ kind: "error", text: error.message.includes("duplicate") ? "Another post already uses this slug." : `Could not save: ${error.message}` });
      return;
    }
    setMessage({ kind: "ok", text: publish ? "Post published." : "Draft saved." });
    router.replace("/admin/blog");
    router.refresh();
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[40px] font-extrabold tracking-tight">{values.id ? "Edit post" : "New blog post"}</h1>
          <p className="mt-1 text-[15px] text-[#6e6982]">{values.published ? "Published: visible on the website" : "Draft: not visible on the website"}{values.publishedAt && formatPublishDate(values.publishedAt) ? ` · First published ${formatPublishDate(values.publishedAt)}` : ""}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin/blog" className="px-3 text-[15px] font-semibold text-[#4d4a63] hover:text-[#1d1a2e]">← All posts</Link>
          <LoadingButton busy={action === "draft"} busyLabel="Saving..." disabled={busy} onClick={() => save(false)} className="rounded-full border border-[#e5e1f5] px-5 py-2.5 text-[15px] font-bold hover:border-[#5B4FD6]">Save draft</LoadingButton>
          <LoadingButton busy={action === "publish"} busyLabel="Publishing..." disabled={busy} onClick={() => save(true)} className="rounded-full bg-[#5B4FD6] px-5 py-2.5 text-[15px] font-bold text-white hover:bg-[#4a40c0]">Publish</LoadingButton>
        </div>
      </div>


      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <div className={`${panel} space-y-5`}>
            <label className={label}>
              Title
              <input value={values.title} onChange={(e) => {
                const title = e.target.value;
                setValues((v) => ({ ...v, title, slug: slugTouched ? v.slug : slugify(title) }));
              }} placeholder="Title of the article" className={input} />
            </label>
            <label className={label}>
              Slug (URL)
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[15px] text-[#7a7790]">/blog/</span>
                <input value={values.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} className={`${input} mt-0`} />
              </div>
            </label>
            <label className={label}>
              Excerpt (shown on blog cards)
              <textarea rows={3} value={values.summary} onChange={(e) => set("summary", e.target.value)} className={input} />
            </label>
          </div>

          <div className={`${panel}`}>
            <label className={label}>
              Article body
              <textarea rows={18} value={paragraphText} onChange={(e) => setParagraphText(e.target.value)} placeholder={"Write your article. Leave a blank line between paragraphs."} className={`${input} font-mono text-[14px] leading-relaxed`} />
            </label>
          </div>
        </div>

        <aside className="space-y-6">
          <div className={panel}>
            <p className={label}>Cover image</p>
            <div className="mt-2 flex h-[160px] items-center justify-center overflow-hidden rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff]">
              {values.coverUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={values.coverUrl} alt="Cover preview" className="h-full w-full object-cover" />
              ) : (
                <span className="text-[14px] text-[#7a7790]">No image</span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <label className="cursor-pointer rounded-full border border-[#5B4FD6] px-4 py-1.5 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ece9fd]">
                {action === "upload" && <Spinner className="mr-2" />}
                {action === "upload" ? "Uploading..." : values.coverUrl ? "Replace image" : "Upload image"}
                <input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadCover(file);
                  e.target.value = "";
                }} />
              </label>
              {values.coverUrl && <button type="button" onClick={() => set("coverUrl", null)} className="text-[14px] font-semibold text-[#b42318]">Remove</button>}
            </div>
          </div>

          <div className={`${panel} space-y-4`}>
            <p className={label}>Dates</p>
            <div className="space-y-2 text-[15px] text-[#4d4a63]">
              <label className="block">
                <span className="font-semibold text-[#1d1a2e]">Written on</span>
                <input type="date" value={writtenDate} onChange={(e) => setWrittenDate(e.target.value)} disabled={busy} className={`${input} mt-1.5`} />
              </label>
              <label className="block">
                <span className="font-semibold text-[#1d1a2e]">Published on</span>
                <input type="date" value={publishedDate} onChange={(e) => setPublishedDate(e.target.value)} disabled={busy} className={`${input} mt-1.5`} />
                <span className="mt-1 block text-[13px] text-[#7a7790]">{publishedDate ? "" : "Leave empty to use today when you publish."}</span>
              </label>
            </div>
          </div>

          <div className={`${panel} space-y-5`}>
            <label className={label}>
              Category
              <select value={values.category} onChange={(e) => set("category", e.target.value)} className={input}>
                {options.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-3 text-[15px] text-[#4d4a63]">
              <input type="checkbox" checked={values.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4 accent-[#5B4FD6]" />
              Show under Latest Articles
            </label>
          </div>
        </aside>
      </div>
    </form>
  );
}
