import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import HeroMotion from "@/components/landing/HeroMotion";
import SiteNav from "@/components/SiteNav";
import ScaleToWidth from "@/components/landing/ScaleToWidth";
import FaqSection from "@/components/landing/FaqSection";
import AppFooter from "@/components/AppFooter";
import { getContent, navLabelsFrom } from "@/lib/content";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Download Committee Record",
  description: "Download Committee Record for Android and iPhone to keep your savings committee records organized.",
};

const APP_NAME = "Committee Record";
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";
const APP_STORE_URL = "https://apps.apple.com/ae/app/committee-record-kameti/id6825810168";

type IconName = "users" | "sliders" | "layers" | "file" | "bell" | "grid";

const ICON_PATHS: Record<IconName, string> = {
  users: "M16 19v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 .01M22 19v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  file: "M14 2H6v20h12V8zM14 2v6h6M9 13h6M9 17h6",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a2 2 0 0 0 3.4 0",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
};

// Icons by position in the "Why choose" list (the text itself is editable in the admin).
const WHY_ICONS: IconName[] = ["file", "sliders", "users", "file", "bell", "grid"];

function Icon({ name }: { name: IconName }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ece9fd] text-[#5B4FD6]">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICON_PATHS[name]} />
      </svg>
    </span>
  );
}

const css = [
  "@media (prefers-reduced-motion: no-preference) {",
  "  @keyframes dl-from-left { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }",
  "  @keyframes dl-from-right { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }",
  "  .dl-left { animation: dl-from-left 1s ease-out both; }",
  "  .dl-right { animation: dl-from-right 1s ease-out both; }",
  "  [data-reveal]:not(.lp-in) .dl-left, [data-reveal]:not(.lp-in) .dl-right { animation-play-state: paused; }",
  "}",
  ".lp-hover-card { transition: translate 0.35s ease, box-shadow 0.35s ease; }",
  ".lp-hover-card:hover { translate: 0 -8px; box-shadow: 0 20px 40px -24px rgba(91, 79, 214, 0.45); }",
  ".lp-store-badge { transition: translate 0.3s ease, box-shadow 0.3s ease; }",
  ".lp-store-badge:hover { translate: 0 -4px; box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.55); }",
].join("\n");

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;
const body = { fontFamily: "var(--f-dmsans), sans-serif" } as const;

// Splits a title ending in the app name, so the app name can be drawn in the accent colour.
function AccentTitle({ text, className, style }: { text: string; className: string; style: React.CSSProperties }) {
  const name = APP_NAME;
  if (!text.endsWith(name)) return <h2 className={className} style={style}>{text}</h2>;
  return (
    <h2 className={className} style={style}>
      {text.slice(0, text.length - name.length)}
      <span className="text-[#5740d7]">{name}</span>
    </h2>
  );
}

export default async function DownloadPage() {
  const [H, T] = await Promise.all([getContent("header"), getContent("downloadPage")]);
  const navLabels = navLabelsFrom(H);

  return (
    <div className={`${manrope.variable} ${dmSans.variable} bg-[#fbfaff] text-[#1d1a2e]`} style={body}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />
      <HeroMotion />

      <SiteNav active="download" overlay labels={navLabels} />

      {/* Hero: same positions, type and layout as the Features hero; the illustration is download.svg */}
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
              <p className="hm-text hm-d2 absolute m-0 leading-[24px] text-[#6e6982]" style={{ left: 55, top: 434, width: "calc(560px * var(--lp-fk, 1))", fontSize: "calc(16px * var(--lp-fk, 1))", ...body }}>
                {T.hero.body}
              </p>
              <div className="hm-text hm-d3 absolute flex flex-wrap items-center gap-3" style={{ left: 55, top: 570 }}>
                <Link href="/solutions" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">{T.hero.exploreButton}</Link>
                <Link href="/features" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">{T.hero.featuresButton}</Link>
              </div>
              <div className="dl-right absolute h-[512px] w-[580px]" style={{ left: 808, top: 175 }}>
                <img src="/landing/2374-929.svg" alt="" aria-hidden="true" className="absolute h-[480px] w-[480px]" style={{ left: 38, top: 16 }} />
                <img src="/landing/phone-download.svg" alt={`${APP_NAME} app on phones`} className="hero-tilt absolute h-[512px] w-[531px] max-w-none" style={{ left: 12, top: 0 }} />
              </div>
            </div>
          </ScaleToWidth>
        </div>

        <div className="relative mx-auto flex w-full flex-col items-start gap-6 overflow-hidden px-6 pb-12 pt-[170px] text-left min-[1440px]:hidden">
          <div className="relative mx-auto mt-2 flex w-full max-w-[380px] items-center justify-center">
            <img src="/landing/2374-929.svg" alt="" aria-hidden="true" className="absolute w-[88%]" />
            <img src="/landing/phone-download.svg" alt={`${APP_NAME} app on phones`} className="relative w-[84%] max-w-full" />
          </div>
          <img src="/landing/2376-1281.svg" alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-10px] w-[190%] max-w-none -translate-x-1/2 opacity-60" />
          <h1 className="relative text-[34px] md:text-[40px] font-extrabold leading-[40px] md:leading-[46px] text-[#201b35]" style={heading}>
            {T.hero.title}
          </h1>
          <p className="relative max-w-[560px] text-[16px] leading-[24px] text-[#6e6982]" style={body}>
            {T.hero.body}
          </p>
          <div className="relative grid w-full grid-cols-2 gap-3">
            <Link href="/solutions" className="flex h-[52px] items-center justify-center rounded-full bg-[#5B4FD6] px-4 text-[15px] font-semibold text-white hover:bg-[#4a40c0]">{T.hero.exploreButton}</Link>
            <Link href="/features" className="flex h-[52px] items-center justify-center rounded-full bg-[#ece9fd] px-4 text-[15px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">{T.hero.featuresButton}</Link>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        {/* Device download cards */}
        <section className="mx-auto w-full px-6 py-24 md:px-10 lg:px-16">
          <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight text-[#201b35]" style={heading}>
            {T.devices.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
            {T.devices.body}
          </p>
          <div className="mx-auto mt-12 grid w-full gap-6 md:grid-cols-2">
            <article className="lp-hover-card rounded-[20px] border border-[#ecebf3] bg-white p-8">
              <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
                <polygon points="4,3 20,12 4,21" fill="#2EC5F0" />
                <polygon points="4,3 15,9 12,12" fill="#34A853" />
                <polygon points="4,21 12,12 15,15" fill="#EA4335" />
                <polygon points="15,9 20,12 15,15 12,12" fill="#FBBC04" />
              </svg>
              <h3 className="mt-5 text-[22px] font-bold text-[#201b35]" style={heading}>{T.devices.androidTitle}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5f5c72]">{T.devices.androidBody}</p>
              <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full border border-[#5B4FD6] px-5 py-2 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                {T.devices.androidButton} <span aria-hidden="true">↗</span>
              </a>
            </article>
            <article className="lp-hover-card rounded-[20px] border border-[#ecebf3] bg-white p-8">
              <svg width="30" height="32" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#1d1a2e" d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.6-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-2.6-3.9zM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.6 2.8-1.4z" />
              </svg>
              <h3 className="mt-5 text-[22px] font-bold text-[#201b35]" style={heading}>{T.devices.iphoneTitle}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5f5c72]">{T.devices.iphoneBody}</p>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full border border-[#5B4FD6] px-5 py-2 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                {T.devices.iphoneButton} <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </section>

        {/* Why choose */}
        <section className="mx-auto w-full px-6 pb-24 md:px-10 lg:px-16">
          <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight text-[#201b35]" style={heading}>{T.why.title}</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-center text-[15px] text-[#5f5c72]">{T.why.body}</p>
          <div className="mx-auto mt-12 grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
            {T.why.items.map((item, i) => (
              <article key={item.title} className="lp-hover-card rounded-[20px] border border-[#ecebf3] bg-white p-7">
                <Icon name={WHY_ICONS[i] ?? "file"} />
                <h3 className="mt-5 text-[18px] font-bold text-[#201b35]" style={heading}>{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5f5c72]">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Requirements */}
        <section className="mx-auto w-full px-6 pb-24 md:px-10 lg:px-16">
          <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight text-[#201b35]" style={heading}>{T.requirements.title}</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-center text-[15px] text-[#5f5c72]">{T.requirements.body}</p>
          <div className="mx-auto mt-12 grid w-full gap-10 md:grid-cols-3">
            {T.requirements.items.map((r) => (
              <div key={r.title} className="text-center">
                <h3 className="text-[20px] font-bold text-[#201b35]" style={heading}>{r.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5f5c72]">
                  {r.body}
                  {r.linkText && (
                    <>
                      {" "}
                      <Link href="/terms" className="text-[#5B4FD6] underline">{r.linkText}</Link>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dark banner */}
        <section className="w-full bg-[#28204d] px-6 py-16 text-center text-white md:px-10 lg:px-16">
          <h2 className="text-[36px] font-extrabold tracking-tight" style={heading}>{T.banner.title}</h2>
          <p className="mx-auto mt-4 max-w-[860px] text-[15px] leading-relaxed text-[#d6d1ec]">{T.banner.body}</p>
        </section>

        {/* FAQ */}
        <section className="w-full bg-white px-6 py-24 md:px-10 lg:px-16">
          <FaqSection title={T.faq.title} items={T.faq.items} />
        </section>

        {/* Explore more */}
        <section className="w-full bg-white px-6 pb-24 md:px-10 lg:px-16">
          <div className="mx-auto max-w-[1200px] rounded-[20px] bg-[#eae5ff] px-6 py-16 text-center">
            <AccentTitle text={T.explore.title} className="text-[36px] font-extrabold tracking-tight text-[#201b35]" style={heading} />
            <p className="mx-auto mt-3 max-w-[760px] text-[17px] leading-[26px] text-[#6e6982]">{T.explore.body}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/features" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">{T.explore.featuresButton}</Link>
              <Link href="/solutions" className="inline-flex items-center justify-center rounded-full border border-[#5B4FD6] bg-white px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">{T.explore.solutionsButton}</Link>
            </div>
          </div>
        </section>

        <AppFooter />
      </div>
    </div>
  );
}
