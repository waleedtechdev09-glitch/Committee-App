"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Shared top navbar for the features, legal and other inner pages.
 * Matches the landing page header: same logo, link sizes, and Contact us button with arrow.
 * With `overlay`, it is fixed over the page: transparent at the top (so background lines show through),
 * and tinted once the page is scrolled, like the landing header. */
export type NavLabels = { features: string; solutions: string; blog: string; download: string; privacy: string; button: string };

const DEFAULT_LABELS: NavLabels = { features: "Features", solutions: "Solutions", blog: "Blog", download: "Download", privacy: "Privacy Policy", button: "Contact us" };

export default function SiteNav({
  active,
  overlay = false,
  labels = DEFAULT_LABELS,
}: {
  active?: "features" | "solutions" | "blog" | "download" | "privacy";
  overlay?: boolean;
  labels?: NavLabels;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const linkClass = (key: "features" | "solutions" | "blog" | "download" | "privacy") =>
    active === key ? "text-[#5B4FD6]" : "text-[#4d4a63] hover:text-[#5B4FD6]";
  const transparent = overlay && !scrolled;

  return (
    <header
      style={{ fontFamily: "var(--f-dmsans), sans-serif" }}
      className={`${overlay ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 h-[70px] border-b border-[#ecebf3] transition-colors duration-200 ${
        transparent ? "bg-transparent" : "bg-[#fbfaff]/95 backdrop-blur"
      }`}
    >
      <div className="relative mx-auto flex h-full w-full items-center justify-between px-6 md:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-3 text-[18px] font-semibold text-[#1d1a2e]" style={{ fontFamily: "var(--f-manrope), sans-serif" }}>
          <img src="/landing/2370-470.png" alt="" className="h-[50px] w-[50px]" />
          Committee Record
        </Link>
        <nav className="hidden items-center gap-[60px] text-[14px] md:flex">
          <Link href="/features" className={linkClass("features")} aria-current={active === "features" ? "page" : undefined}>
            {labels.features}
          </Link>
          <Link href="/solutions" className={linkClass("solutions")} aria-current={active === "solutions" ? "page" : undefined}>
            {labels.solutions}
          </Link>
          <Link href="/blog" className={linkClass("blog")} aria-current={active === "blog" ? "page" : undefined}>{labels.blog}</Link>
          <Link href="/download" className={linkClass("download")} aria-current={active === "download" ? "page" : undefined}>{labels.download}</Link>
        </nav>
        <Link
          href="/#contact"
          className="group flex h-[41px] w-[131px] items-center justify-center gap-2 rounded-full bg-[#5B4FD6] text-[14px] font-semibold text-white hover:bg-[#4a40c0]"
        >
          {labels.button}
          <img
            src="/landing/2370-89.svg"
            alt=""
            aria-hidden="true"
            className="h-[14px] w-[14px] transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </Link>
      </div>
    </header>
  );
}
