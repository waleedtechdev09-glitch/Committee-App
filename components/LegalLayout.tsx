import type { ReactNode } from "react";
import { site } from "@/lib/site";

export type LegalSection = { id: string; title: string; content: ReactNode };

type Props = { title: string; intro: string; sections: LegalSection[] };

export default function LegalLayout({ title, intro, sections }: Props) {
  return (
    <>
      <div className="mx-auto max-w-[1080px] px-6 pb-6 pt-9 sm:pt-14">
        <h1 className="mb-3 text-[clamp(32px,5vw,48px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
          {title}
        </h1>
        <p className="max-w-[60ch] text-lg text-text2">{intro}</p>
        <span className="mt-5 inline-block rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent">
          Last updated: {site.updated}
        </span>
      </div>

      <div className="mx-auto grid max-w-[1080px] items-start gap-6 px-6 pb-20 pt-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
        <aside aria-label="On this page" className="sticky top-[88px] hidden flex-col gap-0.5 text-sm md:flex">
          <b className="mb-2 text-[13px] font-semibold text-text3">On this page</b>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="border-l-2 border-line px-3 py-1.5 text-text2 hover:border-accent hover:text-accent"
            >
              {s.title}
            </a>
          ))}
        </aside>

        <article className="legal rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-12">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className={i > 0 ? "mt-10 border-t border-line pt-10" : ""}
            >
              <h2>{`${i + 1}. ${s.title}`}</h2>
              {s.content}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
