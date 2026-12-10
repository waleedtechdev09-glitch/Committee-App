import { createSupabasePublicClient } from "@/lib/supabase/public";
import { applyOverrides, textFieldsFor } from "@/lib/page-text";
import { FEATURES_DEFAULTS } from "@/lib/page-defaults/features";
import { SOLUTIONS_DEFAULTS } from "@/lib/page-defaults/solutions";
import { PRIVACY_DEFAULTS, TERMS_DEFAULTS } from "@/lib/page-defaults/legal";
import { DOWNLOAD_CTA_DEFAULTS, LANDING_FAQ_DEFAULTS } from "@/lib/page-defaults/landing";
import { DOWNLOAD_PAGE_DEFAULTS } from "@/lib/page-defaults/download";

/* Editable page content. Each section has defaults (the text the site shows today) and,
 * once saved in /admin/content, a row in site_content that stores only the changed text, by path
 * (for example "hero.title" or "items.0.title"). Missing rows show the defaults. */

export type FieldDef = { name: string; label: string; group?: string; multiline?: boolean; hint?: string };

export const CONTENT_DEFAULTS = {
  footer: {
    tagline: "Your digital committee management app for organized savings group records.",
    copyright: "All rights reserved.",
    columns: [
      {
        title: "Features",
        links: [
          { label: "Committee Management", href: "/features" },
          { label: "Member Management", href: "/features" },
          { label: "Contribution Tracking", href: "/features" },
          { label: "Payout Scheduling", href: "/features" },
          { label: "Payment Reminders", href: "/features" },
          { label: "Offline Tracking", href: "/features" },
        ],
      },
      {
        title: "Explore",
        links: [
          { label: "How It Works", href: "/" },
          { label: "Committee Modes Savings", href: "/features" },
          { label: "Traditions", href: "/" },
          { label: "FAQs", href: "/#faqs" },
          { label: "Download App", href: "/" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms and Conditions", href: "/terms" },
        ],
      },
    ],
  },
  landingFaq: LANDING_FAQ_DEFAULTS,
  seo: {
    homeTitle: "Committee Record – Committee Management App",
    homeDescription: "Digital committee management app for savings groups: create committees, manage members, track contributions and payout schedules.",
    featuresTitle: "Features",
    featuresDescription: "Features of Committee Record: committee creation, members, contributions, payout order, reminders and offline records.",
    solutionsTitle: "Solutions",
    solutionsDescription: "Solutions from Committee Record for personal records, families, friends, workplace savings committees and committee organizers.",
    blogTitle: "Blog",
    blogDescription: "Committee Savings Blogs: guides on Kameti, savings committees, ROSCA, digital record keeping and traditional savings groups.",
    privacyTitle: "Privacy policy",
    privacyDescription: "How {appName} collects, uses and protects your information.",
    termsTitle: "Terms & conditions",
    termsDescription: "The terms for using {appName}.",
  },
  downloadCta: DOWNLOAD_CTA_DEFAULTS,
  header: {
    buttonLabel: "Contact us",
    navFeatures: "Features",
    navSolutions: "Solutions",
    navBlog: "Blog",
    navDownload: "Download",
    navPrivacy: "Privacy Policy",
  },
  blogPage: {
    title: "Committee Savings Blogs",
    subtitle:
      "Explore articles about Kameti, savings committees, digital record keeping and traditional savings groups. Understand important committee concepts through simple guides and clear explanations.",
    searchPlaceholder: "Search blogs...",
    allCategories: "All Categories",
    categoriesLabel: "Categories",
    latestTitle: "Latest Articles",
    latestBody: "Discover useful articles about savings committee terminology, traditional savings arrangements and digital committee records.",
    exploreButton: "Explore",
    emptyMessage: "No articles match your search. Try a different word or category.",
  },
  blogPost: {
    breadcrumbHome: "Home",
    breadcrumbBlogs: "Blogs",
    writtenBy: "Written by",
    author: "Committee Record Team",
    minRead: "min read",
    backButton: "Back to all articles",
    othersTitle: "News & Articles",
    seeMore: "See more",
    ctaTitle: "Manage committees with Committee Record",
    ctaBody: "Keep committee details, contributions and payout schedules organized in one simple app.",
  },
  featuresPage: FEATURES_DEFAULTS,
  solutionsPage: SOLUTIONS_DEFAULTS,
  privacyPage: PRIVACY_DEFAULTS,
  termsPage: TERMS_DEFAULTS,
  downloadPage: DOWNLOAD_PAGE_DEFAULTS,
} as const;

export type ContentKey = keyof typeof CONTENT_DEFAULTS;

// Titles of the editor pages, shown on /admin/content/[key].
export const CONTENT_TITLES: Record<ContentKey, string> = {
  footer: "Footer",
  header: "Header & Navigation",
  blogPage: "Blog Page",
  blogPost: "Blog Post Page",
  featuresPage: "Features Page",
  solutionsPage: "Solutions Page",
  landingFaq: "Landing Page FAQ",
  seo: "Page Titles & Descriptions",
  downloadCta: "Download Banner",
  privacyPage: "Privacy Policy Page",
  termsPage: "Terms & Conditions Page",
  downloadPage: "Download Page",
};

// Fields the admin editor shows for each section. Sections with a hand-written list keep its labels and hints;
// the others get one field per text, generated from the defaults.
const HAND_WRITTEN_FIELDS: Partial<Record<ContentKey, FieldDef[]>> = {
  footer: [
    { name: "tagline", label: "Footer tagline", group: "Tagline and copyright", multiline: true },
    { name: "copyright", label: "Copyright text (after the year and app name)", group: "Tagline and copyright" },
  ],
  header: [
    { name: "navFeatures", label: "Menu: Features", group: "Menu links" },
    { name: "navSolutions", label: "Menu: Solutions", group: "Menu links" },
    { name: "navBlog", label: "Menu: Blog", group: "Menu links" },
    { name: "navDownload", label: "Menu: Download", group: "Menu links" },
    { name: "navPrivacy", label: "Menu: Privacy Policy", group: "Menu links" },
    { name: "buttonLabel", label: "Header button label", group: "Button", hint: "The button at the right of the navbar." },
  ],
  blogPage: [
    { name: "title", label: "Blog page title", group: "Hero (top of the page)" },
    { name: "subtitle", label: "Blog page subtitle", group: "Hero (top of the page)", multiline: true },
    { name: "searchPlaceholder", label: "Search box placeholder", group: "Search and categories" },
    { name: "allCategories", label: "\"All\" category button", group: "Search and categories" },
    { name: "categoriesLabel", label: "Categories heading", group: "Search and categories" },
    { name: "latestTitle", label: "Latest articles heading", group: "Latest articles" },
    { name: "latestBody", label: "Latest articles intro", group: "Latest articles", multiline: true },
    { name: "exploreButton", label: "Article button label", group: "Article cards" },
    { name: "emptyMessage", label: "Message when nothing matches", group: "Article cards", multiline: true },
  ],
};

// Hand-written fields keep their labels; every other text in the section gets a generated field.
export function contentFields(key: ContentKey): FieldDef[] {
  const hand = HAND_WRITTEN_FIELDS[key] ?? [];
  const handNames = new Set(hand.map((f) => f.name));
  return [...hand, ...textFieldsFor(CONTENT_DEFAULTS[key]).filter((f) => !handNames.has(f.name))];
}

// The sections of a page, as the admin sidebar lists them: the field groups of its editor, in order.
// A section's fields are the ones whose group matches its label.
export function contentSections(key: ContentKey): { label: string }[] {
  const seen = new Set<string>();
  const out: { label: string }[] = [];
  for (const f of contentFields(key)) {
    const label = f.group ?? "Text";
    if (!seen.has(label)) {
      seen.add(label);
      out.push({ label });
    }
  }
  return out;
}

export type ContentValues<K extends ContentKey> = (typeof CONTENT_DEFAULTS)[K];

// Public read: saved values over the defaults. Falls back to the defaults if the database cannot be read.
export async function getContent<K extends ContentKey>(key: K): Promise<ContentValues<K>> {
  const defaults = CONTENT_DEFAULTS[key];
  try {
    const { data, error } = await createSupabasePublicClient()
      .from("site_content")
      .select("content")
      .eq("section_key", key)
      .maybeSingle();
    if (error || !data || typeof data.content !== "object" || data.content === null) return defaults;
    return applyOverrides(defaults, data.content as Record<string, unknown>);
  } catch {
    return defaults;
  }
}

// Navbar labels for SiteNav, from the saved header section.
export function navLabelsFrom(h: ContentValues<"header">) {
  return { features: h.navFeatures, solutions: h.navSolutions, blog: h.navBlog, download: h.navDownload ?? "Download", privacy: h.navPrivacy, button: h.buttonLabel };
}
