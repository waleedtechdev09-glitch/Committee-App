import type { Metadata } from "next";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";
import { getSiteSettings } from "@/lib/settings";
import { getContent } from "@/lib/content";
import { fillPlain, renderLegal } from "@/lib/legal-text";

export async function generateMetadata(): Promise<Metadata> {
  const [seo, s] = await Promise.all([getContent("seo"), getSiteSettings()]);
  const vars = { appName: s.name, email: s.email };
  return { title: fillPlain(seo.termsTitle, vars), description: fillPlain(seo.termsDescription, vars) };
}

// Text comes from /admin/content/termsPage. Anchors for the "On this page" list are set here, in section order.
const SECTION_IDS = ["accept", "service", "account", "committees", "payments", "conduct", "content", "termination", "disclaimer", "liability", "law", "changes", "contact"];

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  const [s, T] = await Promise.all([getSiteSettings(), getContent("termsPage")]);
  const vars = { appName: s.name, email: s.email };
  const sections: LegalSection[] = T.sections.map((sec, i) => ({
    id: SECTION_IDS[i] ?? `section-${i + 1}`,
    title: fillPlain(sec.title, vars),
    content: renderLegal(sec.body, vars),
  }));
  return <LegalLayout title={fillPlain(T.title, vars)} intro={fillPlain(T.intro, vars)} updated={s.updated} sections={sections} />;
}
