"use client";

import { usePathname } from "next/navigation";
import SiteNav from "@/components/SiteNav";

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/features" || pathname === "/solutions" || pathname.startsWith("/blog")) return null; // these pages render their own header
  return <SiteNav active={pathname === "/privacy" ? "privacy" : undefined} />;
}
