import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ContentKey } from "@/lib/content";

export const dynamic = "force-dynamic";

type Card = { title: string; body: string; key?: ContentKey; href?: string };
type Group = { title: string; cards: Card[] };

// Mirrors the page sections of the public site. Cards with a key are editable now; the others are coming in later steps.
const GROUPS: Group[] = [
  {
    title: "Every page",
    cards: [
      { key: "header", title: "Header & Navigation", body: "Menu links and the button at the right of the navbar (every page)." },
      { key: "footer", title: "Footer", body: "Footer tagline and copyright text (every page)." },
      { key: "seo", title: "SEO: Page Titles & Descriptions", body: "Browser tab titles and search descriptions for each page." },
    ],
  },
  {
    title: "Home page",
    cards: [
      { title: "Home page text", body: "Every heading and paragraph on the home page, in page order. Use Reset to go back to the original.", href: "/admin/content/home-text" },
      { key: "landingFaq", title: "Home page FAQ", body: "The title, questions and answers of the FAQ on the home page." },
      { key: "downloadCta", title: "Download Banner", body: "The Download Your Committee Management App panel (home, features and solutions pages)." },
    ],
  },
  {
    title: "Other pages",
    cards: [
      { key: "featuresPage", title: "Features Page", body: "Every heading, paragraph, card and FAQ on /features." },
      { key: "solutionsPage", title: "Solutions Page", body: "Every heading, paragraph, solution card, paper-register block and FAQ on /solutions." },
      { key: "blogPage", title: "Blog Page", body: "Title and subtitle on /blog." },
    ],
  },
  {
    title: "Legal pages",
    cards: [
      { key: "privacyPage", title: "Privacy Policy", body: "Title, intro and every section on /privacy. Date and contact email are in Settings." },
      { key: "termsPage", title: "Terms & Conditions", body: "Title, intro and every section on /terms. Date and contact email are in Settings." },
    ],
  },
];

function Badge({ kind }: { kind: "default" | "customised" | "soon" }) {
  const styles = {
    default: "bg-[#1b2c52] text-[#6e6982]",
    customised: "bg-[#ece9fd] text-[#5B4FD6]",
    soon: "bg-[#f1f0f5] text-[#7a7790]",
  };
  const text = { default: "Default", customised: "Customised", soon: "Not editable yet" };
  return <span className={`shrink-0 rounded-full px-3 py-1 text-[13px] font-semibold ${styles[kind]}`}>{text[kind]}</span>;
}

export default async function ContentIndexPage() {
  const supabase = createSupabaseServerClient();
  const { data: rows } = await supabase.from("site_content").select("section_key, updated_at");
  const saved = new Map((rows ?? []).map((r) => [r.section_key as string, r.updated_at as string]));

  return (
    <section>
      <h1 className="text-[40px] font-extrabold tracking-tight">Site Content</h1>
      <p className="mt-1 text-[16px] text-[#6e6982]">Edit the text, links and images on every page. The design stays the same; only the content changes.</p>

      <div className="mt-6 rounded-[12px] border border-[#e5e1f5] bg-[#f6f5fb] px-5 py-4 text-[15px] text-[#4d4a63]">
        Formatting tip: plain text is shown as written. Line breaks are kept in multi-line fields.
      </div>

      {GROUPS.map((g) => (
        <div key={g.title} className="mt-10">
          <h2 className="mb-4 text-[14px] font-bold uppercase tracking-[0.12em] text-[#7a7790]">{g.title}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {g.cards.map((c) => {
              const editable = Boolean(c.key);
              const href = c.href ?? (editable && c.key ? `/admin/content/${c.key}` : undefined);
              const updated = c.key ? saved.get(c.key) : undefined;
              const kind = editable ? (updated ? "customised" : "default") : c.href ? "default" : "soon";
              const body = (
                <div className={`flex h-full flex-col rounded-[20px] border border-[#e5e1f5] bg-white p-6 ${href ? "transition-colors hover:border-[#5B4FD6]" : "opacity-75"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[17px] font-bold">{c.title}</p>
                    <Badge kind={kind} />
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#6e6982]">{c.body}</p>
                  {updated && <p className="mt-3 text-[13px] text-[#7a7790]">Last saved {new Date(updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>}
                </div>
              );
              return href ? (
                <Link key={c.title} href={href}>{body}</Link>
              ) : (
                <div key={c.title}>{body}</div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
