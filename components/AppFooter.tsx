/* Dark footer shared by the landing page and the features page. The parent sets the size; this footer fills it. */
import Link from "next/link";
import { getContent } from "@/lib/content";

const APP_NAME = "Committee Record";
const year = 2026;

export default async function AppFooter() {
  const content = await getContent("footer");
  const columns = content.columns;
  return (
    <footer className="h-full w-full bg-[#28204d] px-6 py-10 text-[#c9c4e0]">
      <div className="mx-auto grid w-full max-w-[1340px] gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/landing/2370-470.png" alt="" className="h-[50px] w-[50px]" />
            <p className="text-[18px] font-bold text-white" style={{ fontFamily: "var(--f-manrope), sans-serif" }}>{APP_NAME}</p>
          </div>
          <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed">{content.tagline}</p>
        </div>
        {columns.map((col) => (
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
      <p className="mx-auto mt-8 w-full max-w-[1340px] border-t border-white/10 pt-5 text-center text-[13px]">© {year} {APP_NAME}. {content.copyright}</p>
    </footer>
  );
}
