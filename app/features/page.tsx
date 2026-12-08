import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, DM_Sans } from "next/font/google";
import Reveal from "@/components/landing/Reveal";
import SiteNav from "@/components/SiteNav";

const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

const APP_NAME = "Committee Record";
const year = 2026;

export const metadata: Metadata = {
  title: "Features",
  description: `Features of ${APP_NAME}: committee creation, members, contributions, payout order, reminders and offline records.`,
};

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";
const APP_STORE_URL = "https://apps.apple.com/ae/app/committee-record-kameti/id6825810168";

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

const FAQS = [
  { q: "What features does Committee Record offer?", a: "Committee Record lets you create savings committees, add members, track contributions and payouts, review committee cycles, and receive payment reminders, all in one app." },
  { q: "Can I manage multiple committees in one app?", a: "Yes. Each committee keeps its own separate record, so you can manage several savings groups without mixing their information." },
  { q: "How does Only Me mode work?", a: "In Only Me mode you create a committee record yourself and add members from your contacts. Members do not need to register on Committee Record." },
  { q: "Who can I add in Public mode?", a: "In Public mode you can add contacts who are registered on Committee Record and who already use the application." },
  { q: "What is the difference between automatic and manual payout order?", a: "Automatic payout order assigns receiving positions for you. Manual payout order lets you set each member's position yourself, according to what your group agrees." },
  { q: "Can I track committee contributions and payments?", a: "Yes. You can review each member's contribution records, follow the current committee cycle and see upcoming payouts." },
  { q: "Does Committee Record send payment reminders?", a: "Yes. You receive reminders for upcoming contribution dates and scheduled payouts, so nothing is missed." },
  { q: "Can I access my committee records offline?", a: "Supported committee records can be viewed without an internet connection. Some shared features and online notifications still need an internet connection." },
  { q: "Does payout ordering mean automatic money transfers?", a: "No. Payout ordering only organises the receiving schedule. Committee Record does not transfer money between members." },
  { q: "Can I use Committee Record for Kameti and ROSCA records?", a: "Yes. Committee Record is designed for kameti, ROSCA and other savings committee records that follow a rotating contribution and payout arrangement." },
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
  "}",
].join("\n");

const heading = { fontFamily: "var(--f-manrope), sans-serif" } as const;

export default function FeaturesPage() {
  return (
    <div className={`${manrope.variable} ${dmSans.variable} bg-white text-[#1d1a2e]`} style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Reveal />

      {/* Header */}
      <SiteNav active="features" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background lines, same asset and placement as the landing page hero */}
        <img
          src="/landing/2376-1281.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute w-[1940px] max-w-none"
          style={{ left: "calc(50% - 720px + 208px)", top: "-465px" }}
        />
        <div className="relative mx-auto grid w-full md:px-10 lg:px-16 items-center gap-10 px-6 pb-16 pt-14 md:grid-cols-2">
          <div className="fx-left" data-reveal="">
            <h1 className="text-[52px] font-bold leading-[1.08] tracking-tight" style={heading}>
              Committee Management App Features
            </h1>
            <p className="mt-6 max-w-[500px] text-[15px] leading-relaxed text-[#5f5c72]">
              Explore Committee Record features that help you create savings committees, manage members, track contributions and organize payout schedules. Access the tools you need to maintain your committee records in one simple application.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#5B4FD6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4a40c0]">
                Download App
              </a>
              <a href="#explore" className="rounded-full bg-[#ece9fd] px-6 py-3 text-sm font-semibold text-[#5B4FD6] hover:bg-[#ddd8fb]">
                Explore Features
              </a>
            </div>
          </div>
          <div className="relative flex justify-center fx-rise" data-reveal="">
            <div className="absolute -right-10 top-6 h-[420px] w-[420px] rounded-full bg-[#f1eefd]" aria-hidden="true" />
            <img src="/landing/2394-779.png" alt={`${APP_NAME} dashboard on a phone`} className="relative w-[230px] -rotate-6 drop-shadow-xl" />
            <img src="/landing/2394-782.png" alt={`${APP_NAME} create committee screen on a phone`} className="relative -ml-16 mt-16 w-[230px] rotate-6 drop-shadow-xl" />
          </div>
        </div>
      </section>

      {/* Tools grid */}
      <section id="explore" className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-center text-[34px] font-bold tracking-tight" style={heading}>
          Explore Our Committee Management Tools
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          Discover the features of Committee Record that make everyday committee management easier. From setting up a committee to reviewing its progress, find the tools you need in one place.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TOOLS.map((t) => (
            <article key={t.title} data-reveal="" className="rounded-[16px] border border-[#ecebf3] bg-white p-7 shadow-[0_8px_30px_-22px_rgba(29,26,46,0.35)]">
              <Icon name={t.icon} />
              <h3 className="mt-5 text-[16px] font-bold" style={heading}>{t.title}</h3>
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
        <h2 className="text-[30px] font-bold tracking-tight" style={heading}>Create and Organize Your Savings Committees</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Set up your committee with the details agreed upon by your group. Committee Record helps you organize important information before the committee cycle begins.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SETUP.map((s) => (
            <article key={s.title} data-reveal="" className="rounded-[16px] border border-[#ecebf3] bg-white p-7">
              <Icon name={s.icon} />
              <h3 className="mt-5 text-[16px] font-bold" style={heading}>{s.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Creation modes */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-center text-[34px] font-bold tracking-tight" style={heading}>Choose Your Committee Creation Mode</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          Committee Record offers two creation modes for different record management needs. Choose between managing records independently and adding registered platform members.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {MODES.map((m, i) => (
            <div key={m.title} className="text-center">
              <div className="flex h-[360px] items-end justify-center rounded-[20px] bg-[#f6f5fb] pt-8" data-reveal="">
                <img src={m.src} alt={m.title} className={`${i === 0 ? "fx-left" : "fx-right"} h-[330px] w-auto`} />
              </div>
              <h3 className="mt-6 text-[20px] font-bold" style={heading}>{m.title}</h3>
              <p className="mx-auto mt-3 max-w-[420px] text-[13px] leading-relaxed text-[#5f5c72]">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Members band */}
      <section className="bg-[#f6f5fb] px-6 py-24">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-center text-[34px] font-bold tracking-tight" style={heading}>Keep Your Committee Members Organized</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-center text-[15px] text-[#5f5c72]">
            Keep every committee detail organized, from the first contribution to the final payout.
          </p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {MEMBERS.map((m) => (
              <div key={m.title} className="text-center" data-reveal="">
                <div className="mx-auto mb-5 flex justify-center"><Icon name={m.icon} /></div>
                <h3 className="text-[16px] font-bold" style={heading}>{m.title}</h3>
                <p className="mx-auto mt-3 max-w-[300px] text-[13px] leading-relaxed text-[#5f5c72]">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payout schedule */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 py-24">
        <h2 className="text-center text-[34px] font-bold tracking-tight" style={heading}>Customize Your Committee Payout Schedule</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          Organize the order in which committee members are scheduled to receive their payouts. Choose between automatic and manual ordering based on your group's arrangement.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PAYOUTS.map((p, i) => (
            <div key={p.title} className="text-center">
              <div className="flex h-[360px] items-end justify-center rounded-[20px] bg-[#f6f5fb] pt-8" data-reveal="">
                <img src={p.src} alt={p.title} className={`${i === 0 ? "fx-left" : "fx-right"} h-[330px] w-auto`} />
              </div>
              <h3 className="mt-6 text-[20px] font-bold" style={heading}>{p.title}</h3>
              <p className="mx-auto mt-3 max-w-[420px] text-[13px] leading-relaxed text-[#5f5c72]">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracking */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[30px] font-bold tracking-tight" style={heading}>Track Committee Contributions &amp; Payments</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Maintain organized records throughout your committee cycle. Review member contributions, collection information and scheduled payouts using the committee contribution tracking feature.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TRACKING.map((t) => (
            <article key={t.title} data-reveal="" className="rounded-[16px] border border-[#ecebf3] bg-white p-7">
              <Icon name={t.icon} />
              <h3 className="mt-5 text-[16px] font-bold" style={heading}>{t.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Reminders band */}
      <section className="bg-[#f6f5fb] px-6 py-24">
        <div className="mx-auto w-full md:px-10 lg:px-16">
          <h2 className="text-center text-[34px] font-bold tracking-tight" style={heading}>Stay Informed with Committee Payment Reminders</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
            Keep track of important committee dates with helpful notifications. Receive reminders about upcoming contributions, payout schedules and other committee activities.
          </p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {REMINDERS.map((r) => (
              <div key={r.title} data-reveal="">
                <p className="text-[11px] font-bold tracking-[0.1em] text-[#5B4FD6]">{r.step}</p>
                <h3 className="mt-2 text-[16px] font-bold" style={heading}>{r.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offline */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 py-24">
        <h2 className="text-center text-[34px] font-bold tracking-tight" style={heading}>Access Committee Records Without Internet</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] text-[#5f5c72]">
          An internet connection is not always available when you need to check your records. Committee Record offers an offline first experience for supported record management activities.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {OFFLINE.map((o) => (
            <article key={o.title} data-reveal="" className="rounded-[16px] border border-[#ecebf3] bg-white p-7">
              <Icon name={o.icon} />
              <h3 className="mt-5 text-[16px] font-bold" style={heading}>{o.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{o.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-[#7a7790]">Some shared features and online notifications may require an internet connection.</p>
      </section>

      {/* Dashboard */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 pb-24">
        <h2 className="text-[30px] font-bold tracking-tight" style={heading}>View Your Committee Management Dashboard</h2>
        <p className="mt-3 max-w-[720px] text-[15px] text-[#5f5c72]">
          Get a clear overview of your savings committees from one dashboard. Check active groups, review upcoming committees and access important contribution information.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DASHBOARD.map((d) => (
            <article key={d.title} data-reveal="" className="rounded-[16px] border border-[#ecebf3] bg-white p-7">
              <Icon name={d.icon} />
              <h3 className="mt-5 text-[16px] font-bold" style={heading}>{d.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{d.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Dark intro band (separate section) */}
      <section className="bg-[#2a2456] px-6 py-20 text-white">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="text-[34px] font-bold tracking-tight" style={heading}>Manage Different Types of Savings Committees</h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[14px] leading-relaxed text-[#c9c4e0]">
            Committee Record supports record management for comparable traditional savings groups. Use its features to maintain kameti, ROSCA or savings circle records that follow a rotating contribution and payout arrangement. Organized records help you review committee progress but do not guarantee that members will meet their obligations.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-[760px]">
          <h3 className="text-center text-[30px] font-bold tracking-tight text-[#1d1a2e]" style={heading}>Frequently Asked Questions</h3>
          <div className="mt-10 divide-y divide-[#ecebf3] rounded-[16px] border border-[#ecebf3] bg-white text-[#1d1a2e]">
            {FAQS.map((f) => (
              <details key={f.q} className="group px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold">
                  {f.q}
                  <span className="text-xl leading-none text-[#5B4FD6] group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[13px] leading-relaxed text-[#5f5c72]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full md:px-10 lg:px-16 px-6 py-24">
        <div className="rounded-[24px] bg-[#f1eefd] px-8 py-16 text-center">
          <h2 className="text-[34px] font-bold tracking-tight" style={heading}>
            Download <span className="text-[#5B4FD6]">{APP_NAME}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[15px] text-[#5f5c72]">
            Explore all Committee Record features in your phone, keep your committee members, contribution records and payout schedules organized in one app.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play">
              <img src="/landing/2396-1002.png" alt="Get it on Google Play" className="h-[46px] w-auto" />
            </a>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store">
              <img src="/landing/2396-1003.png" alt="Download on the App Store" className="h-[46px] w-auto" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2a2456] px-6 py-14 text-[#c9c4e0]">
        <div className="mx-auto grid w-full md:px-10 lg:px-16 gap-10 md:grid-cols-4">
          <div>
            <p className="text-[15px] font-bold text-white" style={heading}>{APP_NAME}</p>
            <p className="mt-3 max-w-[260px] text-[13px] leading-relaxed">Your digital committee management app for organized savings group records.</p>
          </div>
          <div>
            <p className="text-[13px] font-bold text-white">Features</p>
            <ul className="mt-3 space-y-2 text-[13px]">
              <li>Committee Management</li><li>Member Management</li><li>Contribution Tracking</li><li>Payout Scheduling</li><li>Payment Reminders</li><li>Offline Tracking</li>
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-bold text-white">Explore</p>
            <ul className="mt-3 space-y-2 text-[13px]">
              <li><Link href="/" className="hover:text-white">How it works</Link></li>
              <li><Link href="/" className="hover:text-white">Committee modes</Link></li>
              <li><Link href="/" className="hover:text-white">Savings traditions</Link></li>
              <li><Link href="/" className="hover:text-white">FAQs</Link></li>
              <li><Link href="/" className="hover:text-white">Download app</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-bold text-white">Legal</p>
            <ul className="mt-3 space-y-2 text-[13px]">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-center text-[12px]">© {year} {APP_NAME}. All rights reserved.</p>
      </footer>
    </div>
  );
}
