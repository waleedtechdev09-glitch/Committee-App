import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import SiteNav from "@/components/SiteNav";
import AppFooter from "@/components/AppFooter";
import { BLOG_POSTS, getPost, readTime } from "@/lib/blog";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";
const APP_STORE_URL = "https://apps.apple.com/ae/app/committee-record-kameti/id6825810168";

const css = [
  ".lp-hover-card { transition: translate 0.35s ease, box-shadow 0.35s ease; }",
  ".lp-hover-card:hover { translate: 0 -8px; box-shadow: 0 20px 40px -24px rgba(91, 79, 214, 0.45); }",
  ".lp-store-badge { transition: translate 0.3s ease, box-shadow 0.3s ease; }",
  ".lp-store-badge:hover { translate: 0 -4px; box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.55); }",
].join("\n");

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Blog" };
  return { title: post.title, description: post.summary };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className={`${manrope.variable} ${dmSans.variable} relative overflow-x-clip bg-[#fbfaff] text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />

      <SiteNav active="blog" overlay />

      <div className="relative z-10 mx-auto w-full px-6 pb-24 pt-[120px] md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Article */}
          <article className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[14px] text-[#6e6982]">
              <Link href="/" className="hover:text-[#5B4FD6]">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/blog" className="hover:text-[#5B4FD6]">Blogs</Link>
              <span aria-hidden="true">›</span>
              <span className="text-[#1d1a2e]">{post.title}</span>
            </nav>

            <p className="mt-10 text-[13px] font-bold uppercase tracking-[0.08em] text-[#5B4FD6]">{post.category}</p>
            <span className="mt-2 block h-[3px] w-[52px] rounded-full bg-[#5B4FD6]" aria-hidden="true" />

            <h1 className="mt-6 text-[44px] font-extrabold leading-[52px] tracking-tight text-[#201b35] md:text-[52px] md:leading-[60px]" style={heading}>
              {post.title}
            </h1>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e1f5] pb-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ece9fd] text-[15px] font-bold text-[#5B4FD6]" style={heading}>C</span>
                <p className="text-[14px] text-[#6e6982]">
                  Written by <span className="font-semibold text-[#1d1a2e]">Committee Record Team</span>
                </p>
              </div>
              <p className="flex items-center gap-2 text-[14px] text-[#6e6982]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B4FD6" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {readTime(post)} min read
              </p>
            </div>

            {/* Hero image: app screen, on the site's lavender panel */}
            <div data-reveal="" className="mt-10 flex h-[340px] items-center justify-center overflow-hidden rounded-[28px] border border-[rgba(233,229,243,1)] bg-[#ece9fd]">
              <img src="/landing/2385-4.png" alt={`${post.title} illustration`} className="h-full w-auto object-contain py-6" />
            </div>

            <div className="mt-10 space-y-6 text-[17px] leading-[30px] text-[#4d4a63]">
              <p className="text-[19px] leading-[30px] text-[#1d1a2e]">{post.summary}</p>
              {post.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-12">
              <Link href="/blog" className="inline-flex items-center justify-center rounded-full border border-[#5B4FD6] px-6 py-2.5 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                Back to all articles
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-[110px] lg:self-start">
            <div className="rounded-[24px] border border-[rgba(233,229,243,1)] bg-white p-6 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
              <h2 className="text-[22px] font-bold" style={heading}>News &amp; Articles</h2>
              <div className="mt-5 space-y-4">
                {others.map((o) => (
                  <div key={o.slug} className="flex gap-4 rounded-[16px] border border-[#efedf7] bg-[#fbfaff] p-3">
                    <div className="h-[72px] w-[84px] shrink-0 rounded-[12px] bg-gradient-to-br from-[#ece9fd] to-[#cfc7f7]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold leading-snug text-[#1d1a2e]">{o.title}</p>
                      <Link href={`/blog/${o.slug}`} className="mt-1.5 inline-block text-[12px] font-semibold text-[#5B4FD6] underline underline-offset-4">
                        See more
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-[#2a2456] p-6 text-white shadow-[0_20px_40px_-26px_rgba(42,36,86,0.7)]">
              <h2 className="text-[22px] font-bold" style={heading}>
                Manage committees with <span className="text-[#c4b5fd]">Committee Record</span>
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#c9c4e0]">
                Keep committee details, contributions and payout schedules organized in one simple app.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className="lp-store-badge inline-block">
                  <img src="/landing/2370-154.png" alt="" className="h-[44px] w-auto" />
                </a>
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className="lp-store-badge inline-block">
                  <img src="/landing/2370-155.png" alt="" className="h-[44px] w-auto" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <AppFooter />
    </div>
  );
}
