import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";
import Note from "@/components/Note";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: `The terms for using ${site.name}.`,
};

const sections: LegalSection[] = [
  {
    id: "accept",
    title: "Accepting these terms",
    content: (
      <p>
        By creating an account or using {site.name}, you agree to these terms and to our{" "}
        <Link href="/privacy">Privacy policy</Link>. If you do not agree, please do not use the app. You must be at
        least 18 years old to use it.
      </p>
    ),
  },
  {
    id: "service",
    title: "What the app does",
    content: (
      <>
        <p>
          {site.name} is a record-keeping and communication tool for groups that run a committee. It helps you create
          committees, invite members, track contributions and due dates, and share updates.
        </p>
        <Note>
          <p>
            <strong>We are not a bank or payment provider.</strong> The app does not hold, transfer or guarantee
            money. Payments happen between members outside the app, and the app only records what you or your admin
            enter.
          </p>
        </Note>
      </>
    ),
  },
  {
    id: "account",
    title: "Your account",
    content: (
      <ul>
        <li>Give accurate information and keep it up to date.</li>
        <li>Keep your login details private. You are responsible for activity on your account.</li>
        <li>Tell us right away if you think someone else is using your account.</li>
      </ul>
    ),
  },
  {
    id: "committees",
    title: "Committees",
    content: (
      <>
        <h3>Committee creators</h3>
        <p>
          If you create a committee, you are its admin. You are responsible for setting the rules, contribution
          amounts and schedule, approving join requests, and keeping records accurate and fair.
        </p>
        <h3>Committee members</h3>
        <p>
          If you join a committee, you agree to its rules and to make your contributions on time. Members and the
          admin can see your name and payment status within that committee.
        </p>
        <p>Any agreement between members is between those members only. We are not a party to it.</p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Payments and money",
    content: (
      <ul>
        <li>Statuses such as &quot;paid&quot;, &quot;grace&quot; and &quot;overdue&quot; are records entered by users and are not proof of payment.</li>
        <li>We are not responsible for missed, late or disputed contributions, or for any loss between members.</li>
        <li>Resolve disputes directly with your committee admin and members. Only take part in committees with people you trust.</li>
      </ul>
    ),
  },
  {
    id: "conduct",
    title: "Acceptable use",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use the app for fraud, scams or any illegal activity.</li>
          <li>Enter false payment records or impersonate another person.</li>
          <li>Harass, threaten or abuse other users.</li>
          <li>Try to break, reverse-engineer or overload the app or its security.</li>
          <li>Collect other users&apos; information without their permission.</li>
        </ul>
      </>
    ),
  },
  {
    id: "content",
    title: "Your content",
    content: (
      <p>
        You own what you add to the app, such as committee details and updates. You give us permission to store,
        display and process it only as needed to run the app for you and your committee members.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and deletion",
    content: (
      <p>
        You can stop using the app and delete your account at any time. We may suspend or close accounts that break
        these terms or put other users at risk. Deleting your account does not cancel any commitments you made to
        other members.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimers",
    content: (
      <p>
        The app is provided &quot;as is&quot; and &quot;as available&quot;. We work to keep it reliable, but we cannot
        promise it will always be free of errors, interruptions or data loss.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limit of liability",
    content: (
      <p>
        To the fullest extent allowed by law, we are not liable for indirect or consequential losses, or for losses
        arising from dealings between committee members. Nothing in these terms limits liability that cannot be
        limited by law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    content: <p>These terms are governed by the laws of Pakistan. Disputes will be handled by the courts of Pakistan.</p>,
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. If the changes are significant, we will tell you in the app.
        Continuing to use the app after a change means you accept the new terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & conditions"
      intro={`The rules for using ${site.name}. Please read them before you create or join a committee.`}
      sections={sections}
    />
  );
}
