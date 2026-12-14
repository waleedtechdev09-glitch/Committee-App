import type { ReactNode } from "react";
import type { LegalSection } from "@/components/LegalLayout";
import PolicyToc from "@/components/PolicyToc";

type Props = { title: string; intro: ReactNode; updated: string; sections: LegalSection[] };


// Layout for the privacy policy, following the approved design: large title, intro,
// a sticky "On this page" list on the left and the policy text on the right.
export default function PolicyLayout({ title, intro, updated, sections }: Props) {
  return (
    <div id="privacy-page" className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1080px] px-6 pb-4 pt-10 sm:pt-16">
        <h1
         
          className="text-[clamp(36px,5vw,52px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#201B35]"
        >
          {title}
        </h1>
        <div className="mt-6 max-w-[80ch] text-[17px] leading-[1.6] text-[#6E6982] [&_p]:mb-4 [&_p:last-child]:mb-0">
          {intro}
        </div>
        <p className="mt-5 text-[13px] text-[#A4A2B3]">Last updated: {updated}</p>
      </div>

      <div className="mx-auto grid max-w-[1080px] items-start gap-10 px-6 pb-20 pt-10 md:grid-cols-[240px_minmax(0,1fr)] md:gap-16">
        <aside className="sticky top-[88px] hidden md:block">
          <PolicyToc items={sections.map((s) => ({ id: s.id, title: s.title }))} />
        </aside>

        <article className="min-w-0">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className={`scroll-mt-28 ${i > 0 ? "mt-12 border-t border-[rgba(27,26,38,0.08)] pt-12" : ""}`}
            >
              <h2 className="mb-4 text-[24px] font-bold leading-snug tracking-tight text-[#201B35]">
                {s.title}
              </h2>
              <div
                className="max-w-[70ch] text-[16px] leading-[1.7] text-[#6E6982] [&_a]:text-[#38269D] [&_a]:underline [&_a]:underline-offset-4 [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-[16px] [&_h3]:font-semibold [&_h3]:text-[#38269D] [&_h3:first-child]:mt-0 [&_li]:mb-1.5 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-[#38269D] [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-[#5B4FD6]"
              >
                {s.content}
              </div>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
