"use client";

import { usePathname } from "next/navigation";
import SiteNav, { type NavLabels } from "@/components/SiteNav";

export default function SiteHeader({ labels }: { labels?: NavLabels }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/features" || pathname === "/solutions" || pathname === "/download" || pathname.startsWith("/blog") || pathname.startsWith("/admin")) return null; // these pages render their own header
  return <SiteNav active={pathname === "/privacy" ? "privacy" : undefined} labels={labels} />;
}
