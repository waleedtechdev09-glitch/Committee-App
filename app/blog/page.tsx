import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import SiteNav from "@/components/SiteNav";
import BlogContent from "@/components/landing/BlogContent";
import AppFooter from "@/components/AppFooter";
import { getBlogCategories, getPublishedPosts } from "@/lib/blog-db";
import { getContent, navLabelsFrom } from "@/lib/content";

export const dynamic = "force-dynamic";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo");
  return { title: seo.blogTitle, description: seo.blogDescription };
}

const css = [
  ".lp-hover-card { transition: translate 0.35s ease, box-shadow 0.35s ease; }",
  ".lp-hover-card:hover { translate: 0 -8px; box-shadow: 0 20px 40px -24px rgba(91, 79, 214, 0.45); }",
].join("\n");

export default async function BlogPage() {
  const [posts, hero, categories, header] = await Promise.all([getPublishedPosts(), getContent("blogPage"), getBlogCategories(), getContent("header")]);
  return (
    <div className={`${manrope.variable} ${dmSans.variable} relative overflow-x-clip bg-[#fbfaff] text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />

      {/* Header */}
      <SiteNav active="blog" overlay labels={navLabelsFrom(header)} />

      {/* Background lines behind the hero, as on the other pages */}
      <img
        src="/landing/2376-1281.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 max-w-none -translate-x-1/2 opacity-60"
        style={{ width: 1500 }}
      />

      <div className="relative z-10">
        <BlogContent posts={posts} text={hero} categories={categories} />
        <AppFooter />
      </div>
    </div>
  );
}
