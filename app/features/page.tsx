import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import SiteNav from "@/components/SiteNav";
import ScaleToWidth from "@/components/landing/ScaleToWidth";
import FaqSection from "@/components/landing/FaqSection";

const FEATURE_FAQS = [
  { q: "What features does Committee Record offer?", a: "Committee Record offers committee creation, member management, contribution tracking, payout ordering, payment reminders and offline access to supported records." },
  { q: "Can I manage multiple committees in one app?", a: "Yes. Committee Record lets you maintain separate records for multiple savings committees and review their details from one dashboard." },
  { q: "How does Only Me mode work?", a: "Only Me mode allows you to create and manage committee records independently without requiring added members to register." },
  { q: "Who can I add in Public mode?", a: "Public mode allows you to add eligible contacts who are already registered on the Committee Record platform." },
  { q: "What is the difference between automatic and manual payout order?", a: "Automatic ordering assigns member receiving positions through the application. Manual ordering allows the organizer to choose each member's position." },
  { q: "Can I track committee contributions and payments?", a: "Yes. You can review member contribution records, collection schedules and committee progress throughout the duration of your savings committee." },
  { q: "Does Committee Record send payment reminders?", a: "Yes. Committee Record provides notifications about supported contribution dates, scheduled payouts and other important committee activities." },
  { q: "Can I access my committee records offline?", a: "Yes. Committee Record provides offline access to supported records. Some shared features and online notifications may require internet connectivity." },
  { q: "Does payout ordering mean automatic money transfers?", a: "Payout ordering determines when each committee member is scheduled to receive funds. Setting a receiving order does not itself transfer money." },
  { q: "Can I use Committee Record for Kameti and ROSCA records?", a: "Yes. Committee Record helps manage records for Kameti, ROSCA and compatible savings groups that follow its supported committee structure." },
] as const;
import AppDownloadCta from "@/components/AppDownloadCta";
import AppFooter from "@/components/AppFooter";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

const APP_NAME = "Committee Record";

export const metadata: Metadata = {
  title: "Features",
  description: `Features of ${APP_NAME}: committee creation, members, contributions, payout order, reminders and offline records.`,
};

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

const TOOLS = [
  { icon: "file", title: "Committee Creation and Management", body: "Create savings committees with your preferred contribution amounts, starting dates & collection schedules." },
  { icon: "calendar", title: "Flexible Committee Modes", body: "Choose Only Me or Public mode based on how you want to manage committee records." },
  { icon: "users", title: "Committee Member Management", body: "Add committee members from your contacts and keep their information organized." },
  { icon: "refresh", title: "Committee Payout Scheduling", body: "Arrange member receiving positions using automatic or manual payout ordering options." },
  { icon: "sliders", title: "Contribution and Payment Tracking", body: "Review member contributions, committee cycles and upcoming payouts throughout your savings journey." },
  { icon: "bell", title: "Committee Payment Reminders", body: "Receive notifications about contribution dates, scheduled payouts and important committee activities." },
  { icon: "layers", title: "Offline Committee Tracking", body: "Access supported committee records even when an internet connection is unavailable." },
] as const;

const SETUP = [
  { icon: "user", title: "Set Committee Details", body: "Enter the committee name, contribution amount and starting date to prepare a clear record of your savings committee." },
  { icon: "calendar", title: "Choose Collection Frequency", body: "Select your preferred collection frequency and organise contribution dates according to the payment schedule agreed by your group." },
  { icon: "search", title: "Manage Multiple Committees", body: "Maintain separate records for different savings committees and review their details without mixing information between your groups." },
] as const;

const MODES = [
  { src: "/landing/2385-165.png", title: "Only Me Mode", body: "Create committee records independently and add members from your contacts without requiring them to register on the Committee Record platform." },
  { src: "/landing/2385-170.png", title: "Public Mode", body: "Create committees involving registered Committee Record users and add eligible members from your contacts who already use the application." },
] as const;

const MEMBERS = [
  { icon: "users", title: "Add Members from Contacts", body: "Select participants directly from your contact list in Only Me mode without entering their contact information manually." },
  { icon: "user", title: "Add Registered Members", body: "Choose contacts who are registered on Committee Record when adding participants to a committee in Public mode." },
  { icon: "search", title: "Review Member Details", body: "Access participant information from your committee records and keep important member details together throughout the committee cycle." },
] as const;

const PAYOUTS = [
  { src: "/landing/2390-229.png", title: "Automatic Payout Order", body: "Allow Committee Record to assign receiving positions automatically without having to arrange each committee member's position individually." },
  { src: "/landing/2390-236.png", title: "Manual Payout Order", body: "Choose each member's receiving position manually and arrange the payout order according to the schedule agreed by your group." },
] as const;

const TRACKING = [
  { icon: "file", title: "Contribution Records", body: "Review member contribution details and maintain organised payment records throughout the duration of your savings committee." },
  { icon: "refresh", title: "Committee Cycles", body: "Check the current committee cycle and follow its progress without searching through separate notebooks or messages." },
  { icon: "sliders", title: "Upcoming Payouts", body: "View upcoming payout information and check which committee member is scheduled to receive the collected amount next." },
] as const;

const REMINDERS = [
  { step: "STEP 01", title: "Contribution Reminders", body: "Receive reminders about upcoming contribution dates and stay informed about your scheduled committee payments." },
  { step: "STEP 02", title: "Payout Reminders", body: "Keep track of upcoming payout dates and stay updated about your committee's receiving schedule." },
  { step: "STEP 03", title: "Committee Updates", body: "Receive important notifications about relevant committee activities and updates related to your savings groups." },
] as const;

const OFFLINE = [
  { icon: "file", title: "Offline Record Access", body: "Review supported committee records without relying on a continuous internet connection to access your savings group information." },
  { icon: "layers", title: "Records on the Go", body: "Access supported committee details while travelling or spending time in places where internet connectivity is limited." },
] as const;

const DASHBOARD = [
  { icon: "refresh", title: "Ongoing Committees", body: "View your active savings committees and access their contribution information, member details and current committee progress." },
  { icon: "calendar", title: "Upcoming Committees", body: "Review committees that have not started yet and check their scheduled starting dates and important setup details." },
  { icon: "search", title: "Next Contribution", body: "Check your next contribution amount and scheduled payment date without searching through multiple committee records." },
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

export default function FeaturesPage() {
  return (
    <div className={`${manrope.variable} ${dmSans.variable} bg-[#fbfaff] text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />

      {/* Header */}
      <SiteNav active="features" overlay />

      {/* Hero: same positions, type and imagery as the landing page hero (desktop); stacked on mobile */}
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
                Committee Management App Features
              </h1>
              <p className="fx-left absolute m-0 leading-[24px] text-[#6e6982]" style={{ left: 55, top: 434, width: "calc(560px * var(--lp-fk, 1))", fontSize: "calc(16px * var(--lp-fk, 1))", fontFamily: "var(--f-dmsans), sans-serif" }}>
                Explore Committee Record features that help you create savings committees, manage members, track contributions and organize payout schedules. Access the tools you need to maintain your committee records in one simple application.
              </p>
              <div className="fx-left absolute flex flex-wrap items-center gap-3" style={{ left: 55, top: 570 }}>
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">Download App</a>
                <a href="#explore" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">Explore Features</a>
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
            Committee Management App Features
          </h1>
          <p className="max-w-[560px] text-[16px] leading-[24px] text-[#6e6982]" style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
            Explore Committee Record features that help you create savings committees, manage members, track contributions and organize payout schedules. Access the tools you need to maintain your committee records in one simple application.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#5B4FD6] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#4a40c0]">Download App</a>
            <a href="#explore" className="inline-flex items-center justify-center rounded-full bg-[#ece9fd] px-7 py-3 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">Explore Features</a>
          </div>
          <img src="/landing/2385-4.png" alt={`${APP_NAME} app on phones`} className="w-[300px] max-w-full" />
        </div>
      </section>

      {/* Everything below the hero sits above the background lines */}
      <div className="relative z-10">
      {/* Tools grid */}
      <section id="explore" className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>
          Explore Our Committee Management Tools
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          Discover the features of Committee Record that make everyday committee management easier. From setting up a committee to reviewing its progress, find the tools you need in one place.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TOOLS.map((t) => (
            <article key={t.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
              <Icon name={t.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{t.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{t.body}</p>
              <a href="#explore" className="mt-6 inline-block rounded-full border border-[#5B4FD6] px-5 py-1.5 text-[13px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
                Explore
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Setup */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Create and Organize Your Savings Committees</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Set up your committee with the details agreed upon by your group. Committee Record helps you organize important information before the committee cycle begins.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SETUP.map((s) => (
            <article key={s.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7">
              <Icon name={s.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{s.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Creation modes */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-20">
        <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>Choose Your Committee Creation Mode</h2>
        <p className="mx-auto mt-4 max-w-[1065px] text-center text-[20px] leading-[26px] text-[#6e6982]">
          Committee Record offers two creation modes for different record management needs. Choose between managing records independently and adding registered platform members.
        </p>
        <div className="mt-12 hidden lg:block">
          <ScaleToWidth designWidth={1440} designHeight={620}>
            <div className="relative h-[620px] w-[1440px]">
              {MODES.map((m, i) => (
                <div key={m.title} className="absolute" style={{ left: 136 + i * 598, top: 0, width: 570 }}>
                  <div className="relative h-[495px] w-[570px] overflow-hidden rounded-[36px] bg-[#ece9fd]" data-reveal="">
                    <img src={m.src} alt={m.title} className={`${i === 0 ? "fx-left" : "fx-right"} absolute left-[147px] top-[36px] h-[550px] w-[275px] max-w-none`} />
                  </div>
                  <h3 className="mt-[23px] text-center text-[28px] font-extrabold leading-[38px]" style={heading}>{m.title}</h3>
                  <p className="mx-auto mt-3 max-w-[570px] text-center text-[16px] leading-[21px] text-[#6e6982]">{m.body}</p>
                </div>
              ))}
            </div>
          </ScaleToWidth>
        </div>
        <div className="mt-12 grid gap-10 lg:hidden">
          {MODES.map((m, i) => (
            <div key={m.title} className="text-center">
              <div className="relative mx-auto h-[495px] w-full max-w-[570px] overflow-hidden rounded-[36px] bg-[#ece9fd]" data-reveal="">
                <img src={m.src} alt={m.title} className={`${i === 0 ? "fx-left" : "fx-right"} absolute left-[calc(50%-137.5px)] top-[36px] h-[550px] w-[275px] max-w-none`} />
              </div>
              <h3 className="mt-[23px] text-[28px] font-extrabold leading-[38px]" style={heading}>{m.title}</h3>
              <p className="mx-auto mt-3 max-w-[570px] text-[16px] leading-[21px] text-[#6e6982]">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Members band */}
      <section className="bg-[#f6f5fb] px-6 py-24">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>Keep Your Committee Members Organized</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-center text-[15px] text-[#5f5c72]">
            Keep every committee detail organized, from the first contribution to the final payout.
          </p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {MEMBERS.map((m) => (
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
        <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>Customize Your Committee Payout Schedule</h2>
        <p className="mx-auto mt-4 max-w-[1065px] text-center text-[20px] leading-[26px] text-[#6e6982]">
          Organize your committee receiving schedule with automatic and manual payout ordering. Choose the option that suits your group’s agreed contribution and payout arrangement.
        </p>
        <div className="mt-12 hidden lg:block">
          <ScaleToWidth designWidth={1440} designHeight={620}>
            <div className="relative h-[620px] w-[1440px]">
              {PAYOUTS.map((p, i) => (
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
        <div className="mt-12 grid gap-10 lg:hidden">
          {PAYOUTS.map((p, i) => (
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
        <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Track Committee Contributions &amp; Payments</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Maintain organized records throughout your committee cycle. Review member contributions, collection information and scheduled payouts using the committee contribution tracking feature.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TRACKING.map((t) => (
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
          <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>Stay Informed with Committee Payment Reminders</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
            Keep track of important committee dates with helpful notifications. Receive reminders about upcoming contributions, payout schedules and other committee activities.
          </p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {REMINDERS.map((r) => (
              <div key={r.title} data-reveal="">
                <p className="text-[11px] font-bold tracking-[0.1em] text-[#5B4FD6]">{r.step}</p>
                <h3 className="mt-2 text-[20px] font-bold" style={heading}>{r.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offline */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 py-24">
        <h2 className="text-center text-[40px] font-extrabold tracking-tight" style={heading}>Access Committee Records Without Internet</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          An internet connection is not always available when you need to check your records. Committee Record offers an offline first experience for supported record management activities.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {OFFLINE.map((o) => (
            <article key={o.title} data-reveal="" className="lp-hover-card rounded-[20px] border border-[rgba(233,229,243,1)] bg-white p-7">
              <Icon name={o.icon} />
              <h3 className="mt-5 text-[20px] font-bold" style={heading}>{o.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{o.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-[#7a7790]">Some shared features and online notifications may require an internet connection.</p>
      </section>

      {/* Dashboard */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>View Your Committee Management Dashboard</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Get a clear overview of your savings committees from one dashboard. Check active groups, review upcoming committees and access important contribution information.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DASHBOARD.map((d) => (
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
          <h2 className="text-[40px] font-extrabold tracking-tight" style={heading}>Manage Different Types of Savings Committees</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[14px] leading-relaxed text-[#c9c4e0]">
            Committee Record supports record management for comparable traditional savings groups. Use its features to maintain kameti, ROSCA or savings circle records that follow a rotating contribution and payout arrangement. Organized records help you review committee progress but do not guarantee that members will meet their obligations.
          </p>
        </div>
      </section>

      {/* FAQ: shared component, same as the landing page */}
      <section className="w-full bg-white px-6 py-24 md:px-10 lg:px-16">
        <FaqSection items={FEATURE_FAQS} />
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
