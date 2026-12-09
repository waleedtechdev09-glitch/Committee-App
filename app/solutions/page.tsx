import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import SiteNav from "@/components/SiteNav";
import ScaleToWidth from "@/components/landing/ScaleToWidth";
import FaqSection from "@/components/landing/FaqSection";
import CreationModes from "@/components/landing/CreationModes";
import { TraditionsSection } from "@/components/landing/FigmaLanding";
import AppDownloadCta from "@/components/AppDownloadCta";
import AppFooter from "@/components/AppFooter";

const SOLUTION_FAQS = [
  { q: "Who can use Committee Record?", a: "Committee Record is designed for adult committee organizers and members who need to maintain records for existing savings groups." },
  { q: "Can I keep personal committee records without an account?", a: "Yes. Only Me mode allows organizers to maintain personal committee records without creating an account or requiring members to register." },
  { q: "Can families use Committee Record?", a: "Yes. Adult family members can maintain existing committee records and review contribution information, member details and agreed payout schedules." },
  { q: "Is Committee Record suitable for workplace committees?", a: "Yes. Committee Record helps adult organizers maintain colleague information, contribution dates and receiving schedules for existing workplace savings committees." },
  { q: "What types of committee records does the app support?", a: "Committee Record supports Kameti, Bachat Committee and compatible rotating savings group records that follow its supported committee structure." },
  { q: "Can collection and payout frequencies be different?", a: "Yes. Committee Record provides separate collection and payout schedule settings to accommodate different contribution timings and receiving arrangements." },
  { q: "Does Committee Record hold or transfer money?", a: "No. Committee Record maintains committee records only. Members exchange money outside the application according to their own arrangements." },
  { q: "Are recorded payments proof of payment?", a: "No. Recorded payment statuses represent information entered into the application and do not independently confirm that money has been received." },
  { q: "What is the minimum age to use Committee Record?", a: "Users must be at least 18 years old according to the Committee Record Terms and Conditions." },
] as const;

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

const APP_NAME = "Committee Record";

export const metadata: Metadata = {
  title: "Solutions",
  description: `Solutions from ${APP_NAME} for personal records, families, friends, workplace savings committees and committee organizers.`,
};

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

const SOLUTIONS = [
  { id: "personal", icon: "file", title: "Personal Committee Records", body: "Maintain your committee records independently and keep member details organized without requiring participants to register." },
  { id: "family", icon: "users", title: "Family Savings Committees", body: "Keep family contribution records, member information and scheduled receiving dates together in one organized place." },
  { id: "friends", icon: "users", title: "Friends Savings Committees", body: "Maintain committee records for your adult friends and review their contributions and agreed receiving positions." },
  { id: "workplace", icon: "calendar", title: "Workplace Savings Committees", body: "Organize colleague information, collection schedules and payout dates for existing savings committees at your workplace." },
  { id: "organizers", icon: "sliders", title: "Solutions for Committee Organizers", body: "Maintain multiple committee records and review member information, payment statuses and important dates from one dashboard." },
  { id: "shared", icon: "layers", title: "Shared Committee Records", body: "Maintain shared records involving registered contacts and review committee information through the Public committee mode." },
] as const;

const PERSONAL = [
  { icon: "refresh", title: "Set Committee Details", body: "Enter the committee name, contribution amount and starting date to prepare a clear record of your savings committee." },
  { icon: "search", title: "Manage Multiple Committees", body: "Maintain separate records for different savings committees and review their details without mixing information between your groups." },
] as const;

const FAMILY = [
  { icon: "users", title: "Keep Family Contributions Together", body: "Record each family member's contributions in one place so everyone can see what has been paid and what is still due." },
  { icon: "calendar", title: "Track Family Receiving Dates", body: "Keep agreed receiving dates visible so family committees run smoothly from one cycle to the next." },
] as const;

const FRIENDS = [
  { icon: "refresh", title: "Keep Group Information Together", body: "Organize member details, contribution amounts and scheduled receiving positions without searching through old conversations or separate written records." },
  { icon: "search", title: "Maintain Shared Committee Records", body: "Use Public mode for existing groups of registered contacts who need access to relevant committee information and payment statuses." },
] as const;

const WORKPLACE = [
  { icon: "refresh", title: "Organize Colleague Records", body: "Keep committee member information and contribution records together without maintaining a separate register for every colleague in your group." },
  { icon: "search", title: "Review Collection and Payout Dates", body: "Check agreed collection dates and scheduled payout turns to keep workplace committee records organized throughout the committee cycle." },
  { icon: "clock", title: "Organize Receiving Schedules", body: "Maintain agreed receiving positions and review upcoming payout dates without repeatedly searching through separate committee registers or written schedules." },
] as const;

const ORGANIZERS = [
  { icon: "refresh", title: "Manage Multiple Committees", body: "Review ongoing and upcoming committees through one dashboard without mixing member information or contribution records between different savings groups." },
  { icon: "search", title: "Review Committee Payment Status", body: "Check recorded contribution statuses and upcoming payment dates to understand which committee records require your attention as an organizer." },
] as const;

const PAPER = [
  { icon: "refresh", title: "Digital Committee Khata", body: "Maintain member details, contribution records and payout information digitally instead of keeping important committee entries in separate paper registers." },
  { icon: "calendar", title: "Flexible Committee Scheduling", body: "Keep collection and payout schedules separate when your savings group follows different timings for member contributions and receiving turns." },
  { icon: "file", title: "Organized Contribution Records", body: "Review recorded payments alongside their committee details to keep track of contribution information throughout each savings group cycle." },
] as const;

const RELATED = [
  { icon: "users", title: "Member Management", body: "Keep participant details together and maintain organized member records for different types of savings committees." },
  { icon: "calendar", title: "Payout Scheduling", body: "Review scheduled receiving positions and maintain the payout order agreed upon by your committee members." },
  { icon: "file", title: "Contribution Tracking", body: "Maintain member contribution records and review payment information throughout the duration of your savings committee." },
  { icon: "bell", title: "Committee Reminders", body: "Stay informed about important contribution dates, upcoming receiving turns and relevant activities within your committees." },
] as const;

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

function CardGrid({ items }: { items: ReadonlyArray<{ icon: IconName; title: string; body: string }> }) {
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

export default function SolutionsPage() {
  return (
    <div className={`${manrope.variable} ${dmSans.variable} bg-[#fbfaff] text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />

      {/* Header */}
      <SiteNav active="solutions" overlay />

      {/* Hero: same layout as the Features hero (desktop and mobile), with solutions content */}
      <section className="relative z-0 -mt-[70px] overflow-x-clip">
        <div className="hidden lg:block">
          <ScaleToWidth designWidth={1440} designHeight={803}>
            <div className="relative h-[803px] w-[1440px]">
              <img
                src="/landing/2376-1281.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute max-w-none"
                style={{ left: 448, top: 15, width: 1500 }}
              />
              <h1 className="fx-left absolute m-0 font-extrabold leading-[62px] text-[#201b35]" style={{ left: 55, top: 204, width: "calc(560px * var(--lp-fk, 1))", fontSize: "calc(56px * var(--lp-fk, 1))", ...heading }}>
                Committee Savings Solutions for Every Group
              </h1>
              <p className="fx-left absolute m-0 leading-[24px] text-[#6e6982]" style={{ left: 55, top: 434, width: "calc(560px * var(--lp-fk, 1))", fontSize: "calc(16px * var(--lp-fk, 1))", fontFamily: "var(--f-dmsans), sans-serif" }}>
                Committee Record offers committee savings solutions for personal records, families, friends and workplace groups. Keep member details, contribution records and payout schedules organized without relying on separate notebooks or scattered messages.
              </p>
              <div className="fx-left absolute flex flex-wrap items-center gap-3" style={{ left: 55, top: 570 }}>
                <a href="#explore" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">Explore Solutions</a>
                <Link href="/features" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">View Features</Link>
              </div>
              <div className="fx-right absolute h-[512px] w-[580px]" style={{ left: 808, top: 175 }}>
                <img src="/landing/2374-929.svg" alt="" aria-hidden="true" className="absolute h-[480px] w-[480px]" style={{ left: 38, top: 16 }} />
                <img src="/landing/2385-4.png" alt={`${APP_NAME} app on phones`} className="absolute h-[512px] w-[501px] max-w-none" style={{ left: 27, top: 0 }} />
              </div>
            </div>
          </ScaleToWidth>
        </div>

        <div className="relative mx-auto flex w-full flex-col items-center gap-10 px-6 pb-16 pt-[120px] text-center lg:hidden">
          <h1 className="text-[44px] font-extrabold leading-[52px] text-[#201b35]" style={heading}>
            Committee Savings Solutions for Every Group
          </h1>
          <p className="max-w-[560px] text-[16px] leading-[24px] text-[#6e6982]" style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
            Committee Record offers committee savings solutions for personal records, families, friends and workplace groups. Keep member details, contribution records and payout schedules organized without relying on separate notebooks or scattered messages.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="#explore" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">Explore Solutions</a>
            <Link href="/features" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">View Features</Link>
          </div>
          <img src="/landing/2385-4.png" alt={`${APP_NAME} app on phones`} className="w-[300px] max-w-full" />
        </div>
      </section>

      {/* Everything below the hero sits above the background lines */}
      <div className="relative z-10">
      {/* Solution finder */}
      <section id="explore" className="mx-auto w-full px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>
          Find the Right Solution for Your Committee
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          Different savings groups have different record keeping needs. Committee Record provides a simple way to maintain committee information based on how your group works.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <article key={s.id} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
              <Icon name={s.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{s.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{s.body}</p>
              <a href={`#${s.id}`} className="mt-6 inline-block rounded-full border border-[#5B4FD6] px-5 py-1.5 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                Explore
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Personal */}
      <section id="personal" className="mx-auto w-full scroll-mt-[90px] px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Manage Personal Committee Records</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          You may prefer to maintain committee records yourself without asking every member to install an application. Committee Record provides an independent record keeping option.
        </p>
        <CardGrid items={PERSONAL} />
      </section>

      {/* Family */}
      <section id="family" className="mx-auto w-full scroll-mt-[90px] px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Organize Family Savings Committees</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Family committees often run on trust and regular contributions. Keep every family member&apos;s records and receiving dates in one organized place.
        </p>
        <CardGrid items={FAMILY} />
      </section>

      {/* Friends */}
      <section id="friends" className="bg-[#f6f5fb] px-6 py-24 scroll-mt-[90px]">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Simplify Committee Records Among Friends</h2>
          <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
            Keeping committee information in group messages can make important details difficult to find. Maintain a separate record of your group&apos;s contributions and receiving schedules.
          </p>
          <CardGrid items={FRIENDS} />
        </div>
      </section>

      {/* Workplace */}
      <section id="workplace" className="mx-auto w-full scroll-mt-[90px] px-6 pb-24 md:px-10 lg:px-16">
        <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Manage Workplace Savings Committee Records</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          You may prefer to maintain committee records yourself without asking every member to install an application. Committee Record provides an independent record keeping option.
        </p>
        <CardGrid items={WORKPLACE} />
      </section>

      {/* Organizers */}
      <section id="organizers" className="bg-[#f6f5fb] px-6 py-24 scroll-mt-[90px]">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Record Management Solutions for Committee Organizers</h2>
          <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
            Managing several committees means keeping track of more members, contributions and receiving dates. Committee Record helps organizers maintain separate records for each group.
          </p>
          <CardGrid items={ORGANIZERS} />
        </div>
      </section>

      {/* Paper to digital */}
      <section className="mx-auto w-full px-6 pb-24 pt-24 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="" className="flex items-center justify-center">
            <img src="/landing/paper-register.svg" alt="A handwritten paper register beside the Committee Khata screen in Committee Record" className="fx-left w-full max-w-[520px]" />
          </div>
          <div>
            <h2 className="text-[40px] font-extrabold leading-[46px] tracking-tight" style={heading}>Move from Paper Registers to Digital Committee Records</h2>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#5f5c72]">
              Finding an old payment entry in a handwritten register can take time. Committee Record offers a digital alternative for keeping your committee information organized.
            </p>
            <div className="mt-10 space-y-8">
              {PAPER.map((p) => (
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
        <TraditionsSection />
      </section>

      {/* Creation modes: same shared section as the features page */}
      <CreationModes />

      {/* Dark band: what the app does and does not do with money */}
      <section className="bg-[#2a2456] px-6 py-20 text-white">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 className="text-[40px] font-extrabold leading-[48px] tracking-tight md:whitespace-nowrap" style={heading}>Keep Committee Records Without Handling Money</h2>
          <p className="mx-auto mt-4 max-w-[800px] text-[15px] leading-relaxed text-[#c9c4e0]">
            Committee Record is a record keeping application. It does not hold, transfer or guarantee funds. Members exchange money outside the app. Recorded payment statuses help organize committee information but do not serve as proof that a payment has been received.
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
            <h2 className="text-[40px] font-extrabold leading-[46px] tracking-tight" style={heading}>Explore Related Committee Management Features</h2>
            <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-[#5f5c72]">
              Find the tools that support your committee record management needs. Each feature helps organize a different part of your existing savings arrangement.
            </p>
            <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {RELATED.map((r) => (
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
        <FaqSection items={SOLUTION_FAQS} />
      </section>

      {/* CTA: shared download panel */}
      <section className="w-full bg-white px-6 py-24 md:px-10 lg:px-16">
        <div className="h-[287px]">
          <AppDownloadCta />
        </div>
      </section>

      {/* Footer: shared footer */}
      <AppFooter />
      </div>
    </div>
  );
}
