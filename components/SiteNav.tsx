import Link from "next/link";

/* Shared top navbar for the marketing and legal pages. Same design as the landing page header. */
export default function SiteNav({ active }: { active?: "features" | "privacy" }) {
  const link = (key: "features" | "privacy", href: string, label: string) => (
    <Link
      href={href}
      aria-current={active === key ? "page" : undefined}
      className={active === key ? "text-[#5B4FD6]" : "hover:text-[#5B4FD6]"}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 h-[70px] border-b border-[#ecebf3] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-full w-full items-center justify-between px-6 md:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-3 text-[15px] font-bold text-[#1d1a2e]">
          <img src="/landing/2370-470.png" alt="" className="h-10 w-10" />
          Committee Record
        </Link>
        <nav className="hidden items-center gap-10 text-[14px] font-medium text-[#4d4a63] md:flex">
          {link("features", "/features", "Features")}
          <Link href="/#reviews" className="hover:text-[#5B4FD6]">Reviews</Link>
          <Link href="/#faqs" className="hover:text-[#5B4FD6]">FAQs</Link>
          {link("privacy", "/privacy", "Privacy Policy")}
        </nav>
        <Link href="/#contact" className="rounded-full bg-[#5B4FD6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4a40c0]">
          Contact us →
        </Link>
      </div>
    </header>
  );
}
