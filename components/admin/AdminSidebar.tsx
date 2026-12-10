"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import SignOutButton from "@/components/admin/SignOutButton";
import type { NavGroup, NavPage, NavSection } from "@/lib/admin-nav";

// Admin sidebar in the Committee Record theme: logo, the admin tabs with the Site Content tree
// (every page and its sections), then the site link and sign out.
const NAV = [
  { href: "/admin", label: "Dashboard", match: (p: string) => p === "/admin" },
  { href: "/admin/blog", label: "Blog Posts", match: (p: string) => p.startsWith("/admin/blog") },
  { href: "/admin/content", label: "Site Content", match: (p: string) => p.startsWith("/admin/content") || p.startsWith("/admin/settings") },
  { href: "/admin/media", label: "Media Library", match: (p: string) => p.startsWith("/admin/media") },
];

// A section link is active when the path matches and its ?section= value matches.
function sectionActive(section: NavSection, pathname: string, current: string | null) {
  const [path, query] = section.href.split("?");
  const wanted = query ? new URLSearchParams(query).get("section") : null;
  return pathname === path && wanted === current;
}

function PageItem({ page, pathname, current }: { page: NavPage; pathname: string; current: string | null }) {
  const active = pathname === page.href;
  const [open, setOpen] = useState(active);
  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  return (
    <li>
      <div className="flex items-center gap-1">
        <Link
          href={page.href}
          aria-current={active && !current ? "page" : undefined}
          className={`flex-1 rounded-[10px] px-3 py-2 text-[14px] font-semibold transition-colors ${
            active && !current ? "bg-[#ece9fd] text-[#5B4FD6]" : "text-[#4d4a63] hover:bg-[#f6f5fb] hover:text-[#1d1a2e]"
          }`}
        >
          {page.title}
        </Link>
        {page.sections.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={`${open ? "Hide" : "Show"} sections of ${page.title}`}
            className="rounded-[8px] px-2 py-1.5 text-[12px] text-[#7a7790] hover:bg-[#f6f5fb] hover:text-[#5B4FD6]"
          >
            {open ? "▾" : "▸"}
          </button>
        )}
      </div>
      {open && page.sections.length > 0 && (
        <ul className="ml-3 mt-1 flex flex-col gap-0.5 border-l border-[#ecebf3] pl-2">
          {page.sections.map((s) => {
            const on = sectionActive(s, pathname, current);
            return (
              <li key={s.href}>
                <Link
                  href={s.href}
                  aria-current={on ? "page" : undefined}
                  className={`block rounded-[8px] px-3 py-1.5 text-[13px] transition-colors ${
                    on ? "bg-[#ece9fd] font-semibold text-[#5B4FD6]" : "text-[#6e6982] hover:bg-[#f6f5fb] hover:text-[#1d1a2e]"
                  }`}
                >
                  {s.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

function ContentTree({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const current = useSearchParams().get("section");
  return (
    <div className="ml-2 mt-2 flex flex-col gap-4 border-l-2 border-[#ecebf3] pl-3">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="mb-1.5 px-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#9b97ae]">{g.title}</p>
          <ul className="flex flex-col gap-1">
            {g.pages.map((p) => (
              <PageItem key={p.href} page={p} pathname={pathname} current={current} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function AdminSidebar({ email, contentTree }: { email: string; contentTree: NavGroup[] }) {
  const pathname = usePathname();
  return (
    <aside
      style={{ fontFamily: "var(--f-dmsans), sans-serif" }}
      className="sticky top-0 flex h-screen w-[280px] shrink-0 flex-col border-r border-[#ecebf3] bg-white px-5 py-7"
    >
      <Link href="/admin" className="flex items-center gap-3 px-2" style={{ fontFamily: "var(--f-manrope), sans-serif" }}>
        <img src="/landing/2370-470.png" alt="" className="h-[44px] w-[44px]" />
        <span>
          <span className="block text-[17px] font-semibold text-[#1d1a2e]">Committee Record</span>
          <span className="block text-[13px] font-semibold text-[#5B4FD6]">Admin</span>
        </span>
      </Link>

      <nav className="mt-8 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
        {NAV.map((item) => {
          const active = item.match(pathname);
          return (
            <div key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-[12px] px-4 py-3 text-[15px] font-semibold transition-colors ${
                  active ? "bg-[#ece9fd] text-[#5B4FD6]" : "text-[#4d4a63] hover:bg-[#f6f5fb] hover:text-[#1d1a2e]"
                }`}
              >
                {item.label}
              </Link>
              {item.href === "/admin/content" && (
                <Suspense fallback={null}>
                  <ContentTree groups={contentTree} />
                </Suspense>
              )}
            </div>
          );
        })}
      </nav>

      <div className="mt-4 space-y-4 border-t border-[#ecebf3] pt-6">
        <Link href="/blog" target="_blank" className="block px-2 text-[15px] text-[#4d4a63] hover:text-[#5B4FD6]">View website ↗</Link>
        <p className="truncate px-2 text-[13px] text-[#7a7790]">{email}</p>
        <SignOutButton />
      </div>
    </aside>
  );
}
