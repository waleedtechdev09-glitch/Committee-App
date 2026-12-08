/* Dark footer shared by the landing page and the features page. The parent sets the size; this footer fills it. */
import Link from "next/link";

const APP_NAME = "Committee Record";
const year = 2026;

const COLUMNS = [
  {
    title: "Features",
    links: [
      { label: "Committee Management", href: "/features" },
      { label: "Member Management", href: "/features" },
      { label: "Contribution Tracking", href: "/features" },
      { label: "Payout Scheduling", href: "/features" },
      { label: "Payment Reminders", href: "/features" },
      { label: "Offline Tracking", href: "/features" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "How It Works", href: "/" },
      { label: "Committee Modes Savings", href: "/features" },
      { label: "Traditions", href: "/" },
      { label: "FAQs", href: "/#faqs" },
      { label: "Download App", href: "/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
];

export default function AppFooter() {
  return (
    <footer className="h-full w-full bg-[#28204d] px-6 py-10 text-[#c9c4e0]">
      <div className="mx-auto grid w-full max-w-[1340px] gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/landing/2370-470.png" alt="" className="h-[50px] w-[50px]" />
            <p className="text-[18px] font-bold text-white" style={{ fontFamily: "var(--f-manrope), sans-serif" }}>{APP_NAME}</p>
          </div>
          <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed">Your digital committee management app for organized savings group records.</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-[18px] font-bold text-white">{col.title}</p>
            <ul className="mt-4 space-y-3 text-[15px]">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 w-full max-w-[1340px] border-t border-white/10 pt-5 text-center text-[13px]">© {year} {APP_NAME}. All rights reserved.</p>
    </footer>
  );
}
