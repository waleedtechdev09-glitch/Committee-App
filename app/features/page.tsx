import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import HeroMotion from "@/components/landing/HeroMotion";
import SiteNav from "@/components/SiteNav";
import ScaleToWidth from "@/components/landing/ScaleToWidth";
import FaqSection from "@/components/landing/FaqSection";
import CreationModes from "@/components/landing/CreationModes";
import AppDownloadCta from "@/components/AppDownloadCta";
import AppFooter from "@/components/AppFooter";
import { getContent, navLabelsFrom } from "@/lib/content";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

// Text comes from /admin/content/featuresPage; this page keeps the layout, icons and images.
export const dynamic = "force-dynamic";

const APP_NAME = "Committee Record";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo");
  return { title: seo.featuresTitle, description: seo.featuresDescription };
}

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";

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

// Icons by position in each list (the text itself is editable in the admin).
const TOOL_ICONS: IconName[] = ["file", "calendar", "users", "refresh", "sliders", "bell", "layers"];
const SETUP_ICONS: IconName[] = ["user", "calendar", "search"];
const MEMBER_ICONS: IconName[] = ["users", "user", "search"];
const TRACKING_ICONS: IconName[] = ["file", "refresh", "sliders"];
const OFFLINE_ICONS: IconName[] = ["file", "layers"];
const DASHBOARD_ICONS: IconName[] = ["refresh", "calendar", "search"];
const PAYOUT_IMAGES = ["/landing/2390-229.png", "/landing/2390-236.png"];

function withIcons<T extends object>(items: readonly T[], icons: IconName[]) {
  return items.map((item, i) => ({ ...item, icon: icons[i] ?? "file" as IconName }));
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

export default async function FeaturesPage() {
  const [T, H] = await Promise.all([getContent("featuresPage"), getContent("header")]);
  const navLabels = navLabelsFrom(H);
  const tools = withIcons(T.tools.items, TOOL_ICONS);
  const setup = withIcons(T.setup.items, SETUP_ICONS);
  const members = withIcons(T.members.items, MEMBER_ICONS);
  const tracking = withIcons(T.tracking.items, TRACKING_ICONS);
  const offline = withIcons(T.offline.items, OFFLINE_ICONS);
  const dashboard = withIcons(T.dashboard.items, DASHBOARD_ICONS);
  const payouts = T.payouts.items.map((item, i) => ({ ...item, src: PAYOUT_IMAGES[i] ?? PAYOUT_IMAGES[0] }));

  return (
    <div className={`${manrope.variable} ${dmSans.variable} bg-[#fbfaff] text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />
      <HeroMotion />

      {/* Header */}
      <SiteNav active="features" overlay labels={navLabels} />

      {/* Hero: same positions, type and imagery as the landing page hero (desktop); stacked on mobile */}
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
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">{T.hero.downloadButton}</a>
                <a href="#explore" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">{T.hero.exploreButton}</a>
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
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="flex h-[52px] items-center justify-center rounded-full bg-[#5B4FD6] px-4 text-[15px] font-semibold text-white hover:bg-[#4a40c0]">{T.hero.downloadButton}</a>
            <a href="#explore" className="flex h-[52px] items-center justify-center rounded-full bg-[#ece9fd] px-4 text-[15px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">{T.hero.exploreButton}</a>
          </div>
        </div>
      </section>

      {/* Everything below the hero sits above the background lines */}
      <div className="relative z-10">
      {/* Tools grid */}
      <section id="explore" className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>
          {T.tools.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          {T.tools.body}
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {tools.map((t) => (
            <article key={t.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
              <Icon name={t.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{t.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{t.body}</p>
              <a href="#explore" className="mt-6 inline-block rounded-full border border-[#5B4FD6] px-5 py-1.5 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                {T.tools.cardButton}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Setup */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.setup.title}</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          {T.setup.body}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {setup.map((s) => (
            <article key={s.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7">
              <Icon name={s.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{s.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Creation modes: shared section */}
      <CreationModes />

      {/* Members band */}
      <section className="bg-[#f6f5fb] px-6 py-24">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.members.title}</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-center text-[15px] text-[#5f5c72]">
            {T.members.body}
          </p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {members.map((m) => (
              <div key={m.title} className="text-center" data-reveal="">
                <h3 className="text-[20px] font-bold" style={heading}>{m.title}</h3>
                <p className="mx-auto mt-3 max-w-[300px] text-[13px] leading-relaxed text-[#5f5c72]">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payout schedule */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-20 pt-24">
        <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.payouts.title}</h2>
        <p className="mx-auto mt-4 max-w-[1065px] text-center text-[20px] leading-[26px] text-[#6e6982]">
          {T.payouts.body}
        </p>
        <div className="mt-12 hidden min-[1440px]:block">
          <ScaleToWidth designWidth={1440} designHeight={620}>
            <div className="relative h-[620px] w-[1440px]">
              {payouts.map((p, i) => (
                <div key={p.title} className="absolute" style={{ left: 136 + i * 598, top: 0, width: 570 }}>
                  <div className="relative h-[495px] w-[570px] overflow-hidden rounded-[36px] bg-[#ece9fd]" data-reveal="">
                    <img src={p.src} alt={p.title} className={`${i === 0 ? "fx-left" : "fx-right"} absolute left-[147px] top-[36px] h-[550px] w-[275px] max-w-none`} />
                  </div>
                  <h3 className="mt-[23px] text-center text-[28px] font-extrabold leading-[38px]" style={heading}>{p.title}</h3>
                  <p className="mx-auto mt-3 max-w-[570px] text-center text-[16px] leading-[21px] text-[#6e6982]">{p.body}</p>
                </div>
              ))}
            </div>
          </ScaleToWidth>
        </div>
        <div className="mt-12 grid gap-10 min-[1440px]:hidden">
          {payouts.map((p, i) => (
            <div key={p.title} className="text-center">
              <div className="relative mx-auto h-[495px] w-full max-w-[570px] overflow-hidden rounded-[36px] bg-[#ece9fd]" data-reveal="">
                <img src={p.src} alt={p.title} className={`${i === 0 ? "fx-left" : "fx-right"} absolute left-[calc(50%-137.5px)] top-[36px] h-[550px] w-[275px] max-w-none`} />
              </div>
              <h3 className="mt-[23px] text-[28px] font-extrabold leading-[38px]" style={heading}>{p.title}</h3>
              <p className="mx-auto mt-3 max-w-[570px] text-[16px] leading-[21px] text-[#6e6982]">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracking */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.tracking.title}</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          {T.tracking.body}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {tracking.map((t) => (
            <article key={t.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7">
              <Icon name={t.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{t.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Reminders band */}
      <section className="bg-[#f6f5fb] px-6 py-24">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.reminders.title}</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
            {T.reminders.body}
          </p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {T.reminders.items.map((r) => (
              <div key={r.title} data-reveal="">
                <p className="text-[12px] font-bold tracking-[0.1em] text-[#5B4FD6]">{r.step}</p>
                <h3 className="mt-2 text-[20px] font-bold" style={heading}>{r.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offline */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 py-24">
        <h2 className="text-center text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.offline.title}</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          {T.offline.body}
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {offline.map((o) => (
            <article key={o.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7">
              <Icon name={o.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{o.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{o.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-[#7a7790]">{T.offline.note}</p>
      </section>

      {/* Dashboard */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.dashboard.title}</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          {T.dashboard.body}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dashboard.map((d) => (
            <article key={d.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7">
              <Icon name={d.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{d.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{d.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Dark intro band (separate section) */}
      <section className="bg-[#2a2456] px-6 py-20 text-white">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-tight" style={heading}>{T.darkBand.title}</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[14px] leading-relaxed text-[#c9c4e0]">
            {T.darkBand.body}
          </p>
        </div>
      </section>

      {/* FAQ: shared component, same as the landing page */}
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
