import Link from "next/link";
import HomeTextForm from "@/components/admin/HomeTextForm";
import { homeSections } from "@/lib/site-text";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

// /admin/content/home-text lists every home section; ?section=ID edits only that section's text.
export default async function HomeTextPage({ searchParams }: { searchParams: { section?: string } }) {
  const sections = homeSections();
  const current = searchParams.section ? sections.find((s) => s.id === searchParams.section) : undefined;
  if (searchParams.section && !current) {
    return (
      <section>
        <Link href="/admin/content" className="text-[15px] font-semibold text-[#6e6982] hover:text-[#5B4FD6]">← Site Content</Link>
        <h1 className="mt-3 text-[40px] font-extrabold tracking-tight">Section not found</h1>
      </section>
    );
  }

  const shown = current ? [current] : sections;
  const texts = shown.flatMap((s) => s.texts);

  const supabase = createSupabaseServerClient();
  const { data } = await supabase.from("site_text").select("original, value");
  const saved = new Map((data ?? []).map((r) => [r.original as string, r.value as string]));
  const blocks = texts.map((text) => ({ text, value: saved.get(text) ?? text }));

  return (
    <section>
      <Link href="/admin/content" className="text-[15px] font-semibold text-[#6e6982] hover:text-[#5B4FD6]">← Site Content</Link>
      {current ? (
        <>
          <p className="mt-3 text-[15px] font-semibold text-[#7a7790]">
            <Link href="/admin/content/home-text" className="hover:text-[#5B4FD6]">Home page</Link> ›
          </p>
          <h1 className="mt-1 text-[40px] font-extrabold tracking-tight">{current.label}</h1>
          <p className="mb-8 mt-1 text-[16px] text-[#6e6982]">
            Only the text in this section of the home page. Change a box and save; the website shows the new text. Use "Reset" to go back to the original.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-3 text-[40px] font-extrabold tracking-tight">Home page text</h1>
          <p className="mb-6 mt-1 text-[16px] text-[#6e6982]">
            Every heading and paragraph on the home page, grouped by section. Open a section to edit only its text. Use "Reset" to go back to the original.
          </p>
          <div className="mb-8 flex flex-wrap gap-2">
            {sections.map((s, i) => (
              <Link
                key={s.id}
                href={`/admin/content/home-text?section=${s.id}`}
                className="rounded-full border border-[#e5e1f5] bg-white px-4 py-1.5 text-[14px] font-semibold text-[#4d4a63] hover:border-[#5B4FD6] hover:text-[#5B4FD6]"
              >
                {i + 1}. {s.label}
              </Link>
            ))}
          </div>
        </>
      )}
      <HomeTextForm blocks={blocks} />
    </section>
  );
}
