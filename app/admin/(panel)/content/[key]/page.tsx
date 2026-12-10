import Link from "next/link";
import { notFound } from "next/navigation";
import ContentForm from "@/components/admin/ContentForm";
import { CONTENT_DEFAULTS, CONTENT_TITLES, contentFields, contentSections, type ContentKey } from "@/lib/content";
import { flattenText } from "@/lib/page-text";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

// /admin/content/[key] edits the whole page; /admin/content/[key]?section=Name edits one section of it.
export default async function ContentEditorPage({
  params,
  searchParams,
}: {
  params: { key: string };
  searchParams: { section?: string };
}) {
  const key = params.key as ContentKey;
  if (!(key in CONTENT_DEFAULTS)) notFound();

  const sectionName = searchParams.section;
  const allFields = contentFields(key);
  const fields = sectionName ? allFields.filter((f) => (f.group ?? "Text") === sectionName) : allFields;
  if (sectionName && fields.length === 0) notFound();

  const supabase = createSupabaseServerClient();
  const { data } = await supabase.from("site_content").select("content").eq("section_key", key).maybeSingle();
  const defaults = flattenText(CONTENT_DEFAULTS[key]);
  const saved = (data?.content ?? {}) as Record<string, string>;
  const values = Object.fromEntries(fields.map((f) => [f.name, typeof saved[f.name] === "string" ? saved[f.name] : defaults[f.name] ?? ""]));

  const title = CONTENT_TITLES[key];
  const sections = contentSections(key);
  return (
    <section>
      <Link href="/admin/content" className="text-[15px] font-semibold text-[#6e6982] hover:text-[#5B4FD6]">← Site Content</Link>
      {sectionName ? (
        <>
          <p className="mt-3 text-[15px] font-semibold text-[#7a7790]">
            <Link href={`/admin/content/${key}`} className="hover:text-[#5B4FD6]">{title}</Link> ›
          </p>
          <h1 className="mt-1 text-[40px] font-extrabold tracking-tight">{sectionName}</h1>
          <p className="mb-8 mt-1 text-[16px] text-[#6e6982]">
            Only the text in this section. Saving keeps the other sections of this page as they are. Use "Reset to default" to go back to the original.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-3 text-[40px] font-extrabold tracking-tight">{title}</h1>
          <p className="mb-6 mt-1 text-[16px] text-[#6e6982]">Changes appear on the website after you save. Use "Reset to default" to go back to the original text.</p>
          <div className="mb-8 flex flex-wrap gap-2">
            {sections.map((s) => (
              <Link
                key={s.label}
                href={`/admin/content/${key}?section=${encodeURIComponent(s.label)}`}
                className="rounded-full border border-[#e5e1f5] bg-white px-4 py-1.5 text-[14px] font-semibold text-[#4d4a63] hover:border-[#5B4FD6] hover:text-[#5B4FD6]"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </>
      )}
      <ContentForm sectionKey={key} fields={fields} initial={values} defaults={defaults} />
    </section>
  );
}
