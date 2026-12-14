import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import AppFooter from "@/components/AppFooter";
import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch with the Committee Record support team.",
};

export const dynamic = "force-dynamic";

const card = "rounded-2xl border border-line bg-white p-6 shadow-card";
const iconBox = "flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFEDFB] text-[#5740D7]";

export default async function ContactPage() {
  const s = await getSiteSettings();

  return (
    <div id="contact-page" className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1080px] px-6 pb-10 pt-10 sm:pt-16">
        <span className="inline-block rounded-full bg-[#5740D7]/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-wide text-[#5740D7]">
          Contact support
        </span>
        <h1 className="mt-5 text-[clamp(36px,5vw,52px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#201B35]">
          Get in Touch
        </h1>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.6] text-[#6E6982]">
          Have a question about setting up a savings committee, organizing payout schedules, or tracking member
          contributions? Send our team a message and we will respond within one business day.
        </p>

        <div className="mt-12 grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section className={`${card} min-w-0 p-8`}>
            <h2 className="text-[22px] font-bold tracking-tight text-[#201B35]">Send Us a Message</h2>
            <p className="mb-6 mt-1 text-[14px] text-[#6E6982]">
              Share a few details about your committee or question so we can route you to the right specialist.
            </p>
            <ContactForm email={s.email} />
          </section>

          <div className="flex flex-col gap-6">
            <section className={card}>
              <div className="flex items-start gap-4">
                <span className={iconBox} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#201B35]">Email Support</h3>
                  <p className="text-[14px] text-[#6E6982]">Direct help for organizers and members</p>
                </div>
              </div>
              <div className="mt-5">
                <CopyEmail email={s.email} />
              </div>
            </section>

            <section className={card}>
              <div className="flex items-start gap-4">
                <span className={iconBox} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#201B35]">Support Hours</h3>
                  <p className="text-[14px] text-[#6E6982]">Mon–Fri, 9:00 AM – 6:00 PM</p>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#6E6982]">
                Inquiries about active payout cycles or offline record sync are prioritized during business hours.
              </p>
            </section>

            <section className={card}>
              <span className={iconBox} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
                  <path d="M4 19V5" />
                </svg>
              </span>
              <h3 className="mt-4 text-[16px] font-semibold text-[#201B35]">Explore Committee Tools</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#6E6982]">
                Review guides on setting contribution amounts, choosing Only Me or Public modes, and managing
                multiple committees.{" "}
                <Link href="/features" className="font-semibold text-[#38269D] underline underline-offset-4">
                  See features
                </Link>
              </p>
            </section>
          </div>
        </div>
      </div>

      <AppFooter />
    </div>
  );
}
