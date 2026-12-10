"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPublishDate, type BlogPost } from "@/lib/blog";
import type { ContentValues } from "@/lib/content";

export type BlogText = ContentValues<"blogPage">;

/* Blog hero, category filter, latest articles and article grid.
 * Search and category pills filter both article lists. */

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;
const ALL = "__all__";

function Cover({ url }: { url?: string | null }) {
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className="h-[170px] w-full object-cover" />;
  }
  // Placeholder cover when a post has no image.
  return <div className="h-[170px] w-full bg-gradient-to-br from-[#ece9fd] via-[#e2dcfb] to-[#cfc7f7]" aria-hidden="true" />;
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B4FD6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

function ArticleCard({ post, exploreLabel }: { post: BlogPost; exploreLabel: string }) {
  return (
    <article className="lp-hover-card flex flex-col overflow-hidden rounded-[20px] border border-[rgba(233,229,243,1)] bg-white">
      <Cover url={post.coverUrl} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[18px] font-bold" style={heading}>{post.title}</h3>
        {formatPublishDate(post.publishedAt) && <p className="mt-1 text-[13px] text-[#7a7790]">Published {formatPublishDate(post.publishedAt)}</p>}
        <p className="mt-2 text-[13px] leading-relaxed text-[#5f5c72]">{post.summary}</p>
        <Link href={`/blog/${post.slug}`} className="mt-6 inline-block w-fit rounded-full border border-[#5B4FD6] px-5 py-1.5 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
          {exploreLabel} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default function BlogContent({
  posts,
  text,
  categories,
}: {
  posts: BlogPost[];
  text: BlogText;
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(ALL);

  const matches = (p: BlogPost) => {
    const q = query.trim().toLowerCase();
    const okCategory = category === ALL || p.category === category;
    const okQuery = q === "" || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
    return okCategory && okQuery;
  };

  const latest = posts.filter((p) => p.featured).filter(matches);
  const articles = posts.filter((p) => !p.featured).filter(matches);
  const nothing = latest.length === 0 && articles.length === 0;

  return (
    <>
      {/* Hero */}
      <section className="px-6 pb-16 pt-[140px] text-center md:px-10 lg:px-16">
        <h1 className="text-[56px] font-extrabold leading-[64px] text-[#201b35]" style={heading}>{text.title}</h1>
        <p className="mx-auto mt-5 max-w-[760px] text-[16px] leading-[26px] text-[#6e6982]">
          {text.subtitle}
        </p>
        <label className="mx-auto mt-10 flex h-[52px] w-full max-w-[560px] items-center gap-3 rounded-full border border-[#e5e1f5] bg-white px-5 shadow-[0_8px_24px_-18px_rgba(32,27,53,0.35)] focus-within:border-[#5B4FD6]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={text.searchPlaceholder}
            className="h-full w-full bg-transparent text-[14px] text-[#1d1a2e] placeholder:text-[#9b97ae] focus:outline-none"
            aria-label={text.searchPlaceholder}
          />
        </label>
      </section>

      {/* Categories */}
      <section className="px-6 pb-16 md:px-10 lg:px-16">
        <p className="text-[14px] font-semibold text-[#1d1a2e]">{text.categoriesLabel}</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {[ALL, ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-2 text-[12px] transition-colors ${
                category === c
                  ? "border-[#5B4FD6] bg-[#5B4FD6] font-semibold text-white"
                  : "border-[#dcd8ee] bg-white text-[#4d4a63] hover:border-[#5B4FD6] hover:text-[#5B4FD6]"
              }`}
            >
              {c === ALL ? text.allCategories : c}
            </button>
          ))}
        </div>
      </section>

      {/* Latest articles */}
      {/* Latest articles and all articles share one grid, so every row fills
       * 3 columns and removing a post reflows the cards after it. */}
      {(latest.length > 0 || articles.length > 0) && (
        <section className="px-6 pb-24 md:px-10 lg:px-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.length > 0 && (
              <div className="col-span-full mb-4">
                <h2 className="text-[36px] font-extrabold tracking-tight" style={heading}>{text.latestTitle}</h2>
                <p className="mt-2 text-[15px] text-[#5f5c72]">{text.latestBody}</p>
              </div>
            )}
            {latest.map((p) => <ArticleCard key={p.slug} post={p} exploreLabel={text.exploreButton} />)}
            {articles.map((p) => <ArticleCard key={p.slug} post={p} exploreLabel={text.exploreButton} />)}
          </div>
        </section>
      )}

      {nothing && (
        <section className="px-6 pb-24 text-center md:px-10 lg:px-16">
          <p className="text-[15px] text-[#5f5c72]">{text.emptyMessage}</p>
        </section>
      )}
    </>
  );
}
