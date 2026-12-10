"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/features" || pathname === "/solutions" || pathname === "/download" || pathname === "/privacy" || pathname === "/terms" || pathname === "/contact" || pathname.startsWith("/blog") || pathname.startsWith("/admin")) return null; // these pages render their own footer
  return (
    <footer className="border-t border-line px-6 pb-10 pt-7 text-center text-sm text-text3">
      <Link href="/privacy" className="mx-2 text-text2 hover:text-accent">Privacy policy</Link>
      <Link href="/terms" className="mx-2 text-text2 hover:text-accent">Terms &amp; conditions</Link>
      <p className="mt-2">© {site.year} {site.name}. All rights reserved.</p>
    </footer>
  );
}
