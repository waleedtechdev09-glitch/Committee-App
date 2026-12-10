import { CONTENT_TITLES, contentSections, type ContentKey } from "@/lib/content";
import { homeSections } from "@/lib/site-text";

// The Site Content tree shown in the admin sidebar: groups of pages, each page with its sections.
export type NavSection = { label: string; href: string };
export type NavPage = { title: string; href: string; sections: NavSection[] };
export type NavGroup = { title: string; pages: NavPage[] };

function pageFor(key: ContentKey, title: string = CONTENT_TITLES[key]): NavPage {
  return {
    title,
    href: `/admin/content/${key}`,
    sections: contentSections(key).map((s) => ({
      label: s.label,
      href: `/admin/content/${key}?section=${encodeURIComponent(s.label)}`,
    })),
  };
}

export function siteContentTree(): NavGroup[] {
  const home: NavPage = {
    title: "Home page text",
    href: "/admin/content/home-text",
    sections: homeSections().map((s) => ({ label: s.label, href: `/admin/content/home-text?section=${s.id}` })),
  };
  return [
    {
      title: "Every page",
      pages: [pageFor("header", "Header & Navigation"), pageFor("footer", "Footer"), pageFor("seo", "Page Titles & Descriptions")],
    },
    {
      title: "Home page",
      pages: [home, pageFor("landingFaq", "Home page FAQ"), pageFor("downloadCta", "Download Banner")],
    },
    {
      title: "Other pages",
      pages: [
        pageFor("featuresPage", "Features Page"),
        pageFor("solutionsPage", "Solutions Page"),
        pageFor("blogPage", "Blog Page"),
        pageFor("downloadPage", "Download Page"),
        pageFor("privacyPage", "Privacy Policy"),
        pageFor("termsPage", "Terms & Conditions"),
      ],
    },
  ];
}
