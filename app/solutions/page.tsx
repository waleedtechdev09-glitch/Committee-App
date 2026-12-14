import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import HeroMotion from "@/components/landing/HeroMotion";
import SiteNav from "@/components/SiteNav";
import ScaleToWidth from "@/components/landing/ScaleToWidth";
import FaqSection from "@/components/landing/FaqSection";
import CreationModes from "@/components/landing/CreationModes";
import { TraditionsSection, TraditionsSectionMobile } from "@/components/landing/FigmaLanding";
import AppDownloadCta from "@/components/AppDownloadCta";
import AppFooter from "@/components/AppFooter";
import { getContent, navLabelsFrom } from "@/lib/content";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

// Text comes from /admin/content/solutionsPage; this page keeps the layout, icons and anchors.
export const dynamic = "force-dynamic";

const APP_NAME = "Committee Record";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo");
  return { title: seo.solutionsTitle, description: seo.solutionsDescription };
}

type IconName = "calendar" | "users" | "file" | "refresh" | "bell" | "layers" | "sliders" | "clock" | "search" | "user";

const ICON_PATHS: Record<IconName, string> = {
  calendar: "M3 5h18v16H3zM16 3v4M8 3v4M3 10h18",
  users: "M16 19v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 .01M22 19v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  file: "M14 2H6v20h12V8zM14 2v6h6M9 13h6M9 17h6",
  refresh: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a2 2 0 0 0 3.4 0",
  layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 6v6l4 2",
  search: "M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16M21 21l-4.3-4.3",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0",
};

function Icon({ name }: { name: IconName }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ece9fd] text-[#5B4FD6]">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICON_PATHS[name]} />
      </svg>
    </span>
  );
}

// Icons and anchors by position (the text itself is editable in the admin).
const FINDER_ICONS: IconName[] = ["file", "users", "users", "calendar", "sliders", "layers"];
const FINDER_ANCHORS = ["personal", "family", "friends", "workplace", "organizers", "shared"];
const PERSONAL_ICONS: IconName[] = ["refresh", "search"];
const FAMILY_ICONS: IconName[] = ["users", "calendar"];
const FRIENDS_ICONS: IconName[] = ["refresh", "search"];
const WORKPLACE_ICONS: IconName[] = ["refresh", "search", "clock"];
const ORGANIZER_ICONS: IconName[] = ["refresh", "search"];
const PAPER_ICONS: IconName[] = ["refresh", "calendar", "file"];
const RELATED_ICONS: IconName[] = ["users", "calendar", "file", "bell"];

function withIcons<T extends object>(items: readonly T[], icons: IconName[]) {
  return items.map((item, i) => ({ ...item, icon: icons[i] ?? ("file" as IconName) }));
}

const css = [
  "@media (prefers-reduced-motion: no-preference) {",
  "  @keyframes fx-rise { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }",
  "  @keyframes fx-from-left { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }",
  "  @keyframes fx-from-right { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }",
  "  .fx-rise { animation: fx-rise 0.9s ease-out both; }",
  "  .fx-left { animation: fx-from-left 1s ease-out both; }",
  "  .fx-right { animation: fx-from-right 1s ease-out both; }",
  "  [data-reveal]:not(.lp-in) { animation-play-state: paused; }",
  "  [data-reveal]:not(.lp-in) .fx-left, [data-reveal]:not(.lp-in) .fx-right { animation-play-state: paused; }",
  "  @keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }",
  "  .lp-float-a { animation: lp-float 5s ease-in-out infinite; }",
  "  .lp-float-b { animation: lp-float 6s ease-in-out 1.2s infinite; }",
  "}",
  ".lp-hover-card { transition: translate 0.35s ease, box-shadow 0.35s ease; }",
  ".lp-hover-card:hover { translate: 0 -8px; box-shadow: 0 20px 40px -24px rgba(91, 79, 214, 0.45); }",
  ".lp-store-badge { transition: translate 0.3s ease, box-shadow 0.3s ease; }",
  ".lp-store-badge:hover { translate: 0 -4px; box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.55); }",
].join("\n");

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;

type CardItem = { icon: IconName; title: string; body: string };

function CardGrid({ items }: { items: ReadonlyArray<CardItem> }) {
  return (
    <div className={`mt-10 grid w-full gap-5 md:grid-cols-2 ${items.length > 2 ? "lg:grid-cols-3" : ""}`}>
      {items.map((c) => (
        <article key={c.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
          <Icon name={c.icon} />
          <h3 className="mt-5 text-[20px] font-bold" style={heading}>{c.title}</h3>
          <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{c.body}</p>
        </article>
      ))}
    </div>
  );
}

export default async function SolutionsPage() {
  const [T, H] = await Promise.all([getContent("solutionsPage"), getContent("header")]);
  const navLabels = navLabelsFrom(H);
  const finder = withIcons(T.finder.items, FINDER_ICONS).map((s, i) => ({ ...s, id: FINDER_ANCHORS[i] ?? `solution-${i + 1}` }));
  const personal = withIcons(T.personal.items, PERSONAL_ICONS);
  const family = withIcons(T.family.items, FAMILY_ICONS);
  const friends = withIcons(T.friends.items, FRIENDS_ICONS);
  const workplace = withIcons(T.workplace.items, WORKPLACE_ICONS);
  const organizers = withIcons(T.organizers.items, ORGANIZER_ICONS);
  const paper = withIcons(T.paper.items, PAPER_ICONS);
  const related = withIcons(T.related.items, RELATED_ICONS);

  return (
    <div className={`${manrope.variable} ${dmSans.variable} overflow-x-clip bg-[#fbfaff] text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />
      <HeroMotion />

      {/* Header */}
      <SiteNav active="solutions" overlay labels={navLabels} />

      {/* Hero: same layout as the Features hero (desktop and mobile), with solutions content */}
      <section className="relative z-0 -mt-[70px] overflow-x-clip">
        <div className="hidden min-[1440px]:block">
          <ScaleToWidth designWidth={1440} designHeight={803}>
            <div className="relative h-[803px] w-[1440px]">
              <img
                src="/landing/2376-1281.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute max-w-none"
                style={{ left: 448, top: 15, width: 1500 }}
              />
              <h1 className="hm-text hm-d1 absolute m-0 font-extrabold leading-[62px] text-[#201b35]" style={{ left: 55, top: 204, width: "calc(560px * var(--lp-fk, 1))", fontSize: "calc(56px * var(--lp-fk, 1))", ...heading }}>
                {T.hero.title}
              </h1>
              <p className="hm-text hm-d2 absolute m-0 leading-[24px] text-[#6e6982]" style={{ left: 55, top: 434, width: "calc(560px * var(--lp-fk, 1))", fontSize: "calc(16px * var(--lp-fk, 1))", fontFamily: "var(--f-dmsans), sans-serif" }}>
                {T.hero.body}
              </p>
              <div className="hm-text hm-d3 absolute flex flex-wrap items-center gap-3" style={{ left: 55, top: 570 }}>
                <a href="#explore" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">{T.hero.exploreButton}</a>
                <Link href="/features" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">{T.hero.featuresButton}</Link>
              </div>
              <div className="fx-right absolute h-[512px] w-[580px]" style={{ left: 808, top: 175 }}>
                <img src="/landing/2374-929.svg" alt="" aria-hidden="true" className="absolute h-[480px] w-[480px]" style={{ left: 38, top: 16 }} />
                <img src="/landing/top-phone.svg" alt={`${APP_NAME} app on phones`} className="hero-tilt absolute h-[512px] w-[501px] max-w-none" style={{ left: 27, top: 0 }} />
              </div>
            </div>
          </ScaleToWidth>
        </div>

        <div className="relative mx-auto flex w-full flex-col items-start gap-6 overflow-hidden px-6 pb-12 pt-[170px] text-left min-[1440px]:hidden">
          <div className="relative mx-auto mt-2 flex w-full max-w-[380px] items-center justify-center">
            <img src="/landing/2374-929.svg" alt="" aria-hidden="true" className="absolute w-[88%]" />
            <img src="/landing/top-phone.svg" alt={`${APP_NAME} app on phones`} className="relative w-[84%] max-w-full" />
          </div>
          <img src="/landing/2376-1281.svg" alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-10px] w-[190%] max-w-none -translate-x-1/2 opacity-60" />
          <h1 className="relative text-[34px] md:text-[40px] font-extrabold leading-[40px] md:leading-[46px] text-[#201b35]" style={heading}>
            {T.hero.title}
          </h1>
          <p className="relative max-w-[560px] text-[16px] leading-[24px] text-[#6e6982]" style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
            {T.hero.body}
          </p>
          <div className="relative grid w-full grid-cols-2 gap-3">
            <a href="#explore" className="flex h-[52px] items-center justify-center rounded-full bg-[#5B4FD6] px-4 text-[15px] font-semibold text-white hover:bg-[#4a40c0]">{T.hero.exploreButton}</a>
            <Link href="/features" className="flex h-[52px] items-center justify-center rounded-full bg-[#ece9fd] px-4 text-[15px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">{T.hero.featuresButton}</Link>
          </div>
        </div>
      </section>

      {/* Everything below the hero sits above the background lines */}
      <div className="relative z-10">
      {/* Solution finder */}
      <section id="explore" className="mx-auto w-full px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>
          {T.finder.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          {T.finder.body}
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {finder.map((s) => (
            <article key={s.id} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
              <Icon name={s.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{s.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{s.body}</p>
              <a href={`#${s.id}`} className="mt-6 inline-block rounded-full border border-[#5B4FD6] px-5 py-1.5 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                {T.finder.exploreButton}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Personal */}
      <section id="personal" className="mx-auto w-full scroll-mt-[90px] px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.personal.title}</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          {T.personal.body}
        </p>
        <CardGrid items={personal} />
      </section>

      {/* Family */}
      <section id="family" className="mx-auto w-full scroll-mt-[90px] px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.family.title}</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          {T.family.body}
        </p>
        <CardGrid items={family} />
      </section>

      {/* Friends */}
      <section id="friends" className="bg-[#f6f5fb] px-6 py-24 scroll-mt-[90px]">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.friends.title}</h2>
          <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
            {T.friends.body}
          </p>
          <CardGrid items={friends} />
        </div>
      </section>

      {/* Workplace */}
      <section id="workplace" className="mx-auto w-full scroll-mt-[90px] px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.workplace.title}</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          {T.workplace.body}
        </p>
        <CardGrid items={workplace} />
      </section>

      {/* Organizers */}
      <section id="organizers" className="bg-[#f6f5fb] px-6 py-24 scroll-mt-[90px]">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.organizers.title}</h2>
          <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
            {T.organizers.body}
          </p>
          <CardGrid items={organizers} />
        </div>
      </section>

      {/* Paper to digital */}
      <section className="mx-auto w-full px-6 pb-24 pt-24 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="" className="flex items-center justify-center">
            <img src="/landing/paper-register.svg" alt="A handwritten paper register beside the Committee Khata screen in Committee Record" className="fx-left w-full max-w-[520px]" />
          </div>
          <div>
            <h2 className="text-[34px] md:text-[40px] font-extrabold leading-[40px] md:leading-[46px] tracking-tight" style={heading}>{T.paper.title}</h2>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#5f5c72]">
              {T.paper.body}
            </p>
            <div className="mt-10 space-y-8">
              {paper.map((p) => (
                <div key={p.title} data-reveal="" className="flex gap-5">
                  <Icon name={p.icon} />
                  <div>
                    <h3 className="text-[18px] font-bold" style={heading}>{p.title}</h3>
                    <p className="mt-1.5 max-w-[480px] text-[13px] leading-relaxed text-[#5f5c72]">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Savings traditions: same design as the landing page */}
      <section className="w-full px-6 pb-24 md:px-10 lg:px-16">
        <div className="hidden min-[1440px]:block">
          <TraditionsSection />
        </div>
        <div className="min-[1440px]:hidden">
          <TraditionsSectionMobile />
        </div>
      </section>

      {/* Creation modes: same shared section as the features page */}
      <CreationModes />

      {/* Dark band: what the app does and does not do with money */}
      <section className="bg-[#2a2456] px-6 py-20 text-white">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[38px] md:leading-[48px] tracking-tight md:whitespace-nowrap" style={heading}>{T.darkBand.title}</h2>
          <p className="mx-auto mt-4 max-w-[800px] text-[15px] leading-relaxed text-[#c9c4e0]">
            {T.darkBand.body}
          </p>
        </div>
      </section>

      {/* Related features: phone image beside four feature points */}
      <section className="mx-auto w-full px-6 py-24 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
          <div data-reveal="" className="flex items-center justify-center">
            <img src="/landing/mobile.svg" alt="Committee Record app showing a list of committees" className="fx-right w-full max-w-[300px]" />
          </div>
          <div>
            <h2 className="text-[34px] md:text-[40px] font-extrabold leading-[40px] md:leading-[46px] tracking-tight" style={heading}>{T.related.title}</h2>
            <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-[#5f5c72]">
              {T.related.body}
            </p>
            <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {related.map((r) => (
                <div key={r.title} data-reveal="">
                  <Icon name={r.icon} />
                  <h3 className="mt-5 text-[18px] font-bold" style={heading}>{r.title}</h3>
                  <p className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-[#5f5c72]">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ: shared component, same as the landing and features pages */}
      <section className="w-full bg-white px-6 py-24 md:px-10 lg:px-16">
        <FaqSection title={T.faq.title} items={T.faq.items} />
      </section>

      {/* CTA: shared download panel */}
      <section className="w-full bg-white px-6 py-24 md:px-10 lg:px-16">
        <div className="min-[1440px]:h-[287px]">
          <AppDownloadCta />
        </div>
      </section>

      {/* Footer: shared footer */}
      <AppFooter />
      </div>
    </div>
  );
}
