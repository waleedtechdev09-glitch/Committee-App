"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms & conditions" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/") return null; // the landing page renders its own header
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bar backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-text">
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-brand to-brand2 text-base font-extrabold text-white shadow-mark">
            {site.name[0]}
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <nav aria-label="Legal pages" className="flex gap-1 rounded-full bg-track p-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold sm:px-4 ${
                  active ? "bg-surface text-accent shadow-pill" : "text-text2 hover:text-text"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
