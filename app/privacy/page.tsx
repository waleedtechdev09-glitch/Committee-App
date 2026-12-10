import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";
import AppFooter from "@/components/AppFooter";
import type { LegalSection } from "@/components/LegalLayout";
import { getSiteSettings } from "@/lib/settings";
import { getContent } from "@/lib/content";
import { fillPlain, renderLegal } from "@/lib/legal-text";

export async function generateMetadata(): Promise<Metadata> {
  const [seo, s] = await Promise.all([getContent("seo"), getSiteSettings()]);
  const vars = { appName: s.name, email: s.email };
  return { title: fillPlain(seo.privacyTitle, vars), description: fillPlain(seo.privacyDescription, vars) };
}

// Text comes from /admin/content/privacyPage. Anchors for the "On this page" list are set here, in section order.
const SECTION_IDS = ["collect", "contacts", "mode", "use", "share", "notify", "retain", "rights", "deletion", "children", "contact"];

export const dynamic = "force-dynamic";

export default async function PrivacyPage() {
  const [s, T] = await Promise.all([getSiteSettings(), getContent("privacyPage")]);
  const vars = { appName: s.name, email: s.email };
  const sections: LegalSection[] = T.sections.map((sec, i) => ({
    id: SECTION_IDS[i] ?? `section-${i + 1}`,
    title: fillPlain(sec.title, vars),
    content: renderLegal(sec.body, vars),
  }));
  const intro = renderLegal(T.intro, vars);
  return (
    <>
      <PolicyLayout title={fillPlain(T.title, vars)} intro={intro} updated={s.updated} sections={sections} />
      <AppFooter />
    </>
  );
}
