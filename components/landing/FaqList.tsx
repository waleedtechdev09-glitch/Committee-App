/* FAQ accordion for the landing page. Each question opens its answer on click (native details/summary). */

const FAQS = [
  {
    q: "What is a committee management app?",
    a: "A committee management app helps organizers maintain savings committee records, manage members, track contributions and organize payout schedules digitally.",
  },
  {
    q: "What is Committee Record?",
    a: "Committee Record is a digital committee management app designed to simplify savings committee records, member management and contribution tracking.",
  },
  {
    q: "How does Committee Record work?",
    a: "Create a committee by entering its details, adding members and setting the payout order. Manage contribution records throughout the committee cycle.",
  },
  {
    q: "Can I manage multiple committees?",
    a: "Yes. Committee Record allows you to maintain multiple committee records and review their individual details from one organized dashboard.",
  },
  {
    q: "What is the difference between Only Me and Public mode?",
    a: "Only Me mode supports independent committee management. Public mode allows organizers to create committees involving registered Committee Record users.",
  },
  {
    q: "Do all committee members need to register?",
    a: "No. Members do not need to register in Only Me mode. Public mode requires the added members to be registered.",
  },
  {
    q: "Can I choose my committee payout order?",
    a: "Yes. Committee Record supports automatic and manual payout ordering to help organizers arrange member receiving positions.",
  },
  {
    q: "Can I track monthly committee contributions?",
    a: "Yes. You can maintain committee contribution records, review collection schedules and track important details throughout the committee cycle.",
  },
  {
    q: "Does Committee Record send payment reminders?",
    a: "Yes. Committee Record provides notifications about supported contribution dates, upcoming payouts and other important committee activities.",
  },
  {
    q: "Does Committee Record work without internet?",
    a: "Yes. Committee Record offers offline record management. Some shared features and online notifications may require an internet connection.",
  },
  {
    q: "Can I use Committee Record as a Kameti or ROSCA app?",
    a: "Yes. Committee Record helps maintain records for Kameti, ROSCA and other compatible rotating savings groups.",
  },
  {
    q: "Is Committee Record available on Android and iOS?",
    a: "Yes. Committee Record is available for download through Google Play and the Apple App Store.",
  },
];

const FONT = "var(--f-dmsans), sans-serif";

export type Faq = { q: string; a: string };

export default function FaqList({ items = FAQS }: { items?: readonly Faq[] }) {
  return (
    <div className="lp-faq flex w-full flex-col gap-[22px]">
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".lp-faq summary::-webkit-details-marker{display:none}" +
            ".lp-faq details[open] .lp-faq-icon{transform:rotate(45deg)}",
        }}
      />
      {items.map((f) => (
        <details key={f.q} className="rounded-[16px] bg-[#faf9ff]">
          <summary
            className="flex cursor-pointer list-none items-center justify-between px-8 py-5"
            style={{ fontFamily: FONT, fontSize: 16, fontWeight: 500, color: "#201b35" }}
          >
            {f.q}
            <span
              className="lp-faq-icon ml-6 inline-block"
              style={{ fontSize: 24, lineHeight: 1, transition: "transform 0.3s ease", color: "#201b35" }}
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="px-8 pb-6" style={{ fontFamily: FONT, fontSize: 15, lineHeight: 1.6, color: "#5f5c72" }}>
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}
