"use client";

import Link from "next/link";
import { useState } from "react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory, type BlogPost } from "@/lib/blog";

/* Blog hero, category filter, latest articles and article grid.
 * Search and category pills filter both article lists. */

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;
const ALL: BlogCategory = "All Categories";

function Cover() {
  // Placeholder cover until article photos are added.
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

function ArticleCard({ post }: { post: BlogPost }) {
  return (
    <article className="lp-hover-card flex flex-col overflow-hidden rounded-[20px] border border-[rgba(233,229,243,1)] bg-white">
      <Cover />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[18px] font-bold" style={heading}>{post.title}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#5f5c72]">{post.summary}</p>
        <Link href={`/blog/${post.slug}`} className="mt-6 inline-block w-fit rounded-full border border-[#5B4FD6] px-5 py-1.5 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
          Explore <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default function BlogContent() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BlogCategory>(ALL);

  const matches = (p: BlogPost) => {
    const q = query.trim().toLowerCase();
    const okCategory = category === ALL || p.category === category;
    const okQuery = q === "" || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
    return okCategory && okQuery;
  };

  const latest = BLOG_POSTS.filter((p) => p.featured).filter(matches);
  const articles = BLOG_POSTS.filter((p) => !p.featured).filter(matches);
  const nothing = latest.length === 0 && articles.length === 0;

  return (
    <>
      {/* Hero */}
      <section className="px-6 pb-16 pt-[140px] text-center md:px-10 lg:px-16">
        <h1 className="text-[56px] font-extrabold leading-[64px] text-[#201b35]" style={heading}>Committee Savings Blogs</h1>
        <p className="mx-auto mt-5 max-w-[760px] text-[16px] leading-[26px] text-[#6e6982]">
          Explore articles about Kameti, savings committees, digital record keeping and traditional savings groups. Understand important committee concepts through simple guides and clear explanations.
        </p>
        <label className="mx-auto mt-10 flex h-[52px] w-full max-w-[560px] items-center gap-3 rounded-full border border-[#e5e1f5] bg-white px-5 shadow-[0_8px_24px_-18px_rgba(32,27,53,0.35)] focus-within:border-[#5B4FD6]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blogs..."
            className="h-full w-full bg-transparent text-[14px] text-[#1d1a2e] placeholder:text-[#9b97ae] focus:outline-none"
            aria-label="Search blogs"
          />
        </label>
      </section>

      {/* Categories */}
      <section className="px-6 pb-16 md:px-10 lg:px-16">
        <p className="text-[14px] font-semibold text-[#1d1a2e]">Categories</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {BLOG_CATEGORIES.map((c) => (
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
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Latest articles */}
      {latest.length > 0 && (
        <section className="px-6 pb-20 md:px-10 lg:px-16">
          <h2 className="text-[36px] font-extrabold tracking-tight" style={heading}>Latest Articles</h2>
          <p className="mt-2 text-[15px] text-[#5f5c72]">
            Discover useful articles about savings committee terminology, traditional savings arrangements and digital committee records.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => <ArticleCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}

      {/* All articles */}
      {articles.length > 0 && (
        <section className="px-6 pb-24 md:px-10 lg:px-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((p) => <ArticleCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}

      {nothing && (
        <section className="px-6 pb-24 text-center md:px-10 lg:px-16">
          <p className="text-[15px] text-[#5f5c72]">No articles match your search. Try a different word or category.</p>
        </section>
      )}
    </>
  );
}
