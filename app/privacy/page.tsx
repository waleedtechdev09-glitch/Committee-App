import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects your information.`,
};

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    content: (
      <p>
        {site.name} (&quot;we&quot;, &quot;us&quot;) is a mobile app that helps groups run a committee (also called a
        kameti or ROSCA): creating a committee, inviting members, tracking contributions and payment dates, and
        sharing updates. This policy explains how we handle your personal information.
      </p>
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    content: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>Account details: your name, phone number or email address, and profile photo or avatar.</li>
          <li>Committee details: committee names, contribution amounts, schedules, member lists, and join invites or requests.</li>
          <li>Payment records: which members have paid, are in a grace period, or are overdue. These are records you or your committee admin enter; we do not see your bank or wallet details.</li>
          <li>Messages and updates you post inside a committee.</li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>Device information such as device model, operating system version, app version and language.</li>
          <li>Usage and diagnostic data such as crash reports and feature usage, used to keep the app stable.</li>
          <li>A push notification token so we can send you reminders.</li>
        </ul>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use your information",
    content: (
      <>
        <ul>
          <li>To create your account and run the committees you create or join.</li>
          <li>To show you payment status, due dates and committee updates.</li>
          <li>To send reminders, invites and request notifications.</li>
          <li>To fix bugs, prevent misuse and improve the app.</li>
          <li>To respond to support requests and meet legal obligations.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: "share",
    title: "Who sees your data",
    content: (
      <>
        <p>
          <strong>Other committee members.</strong> When you join a committee, other members and the admin can see
          your name, avatar and payment status in that committee. Joining a committee means you agree to this
          visibility.
        </p>
        <p>
          <strong>Service providers.</strong> We use trusted providers for hosting, authentication, push
          notifications and analytics. They process data only on our instructions.
        </p>
        <p>
          <strong>Legal reasons.</strong> We may disclose information if required by law or to protect the rights and
          safety of our users or the public.
        </p>
      </>
    ),
  },
  {
    id: "notify",
    title: "Notifications",
    content: (
      <p>
        With your permission, we send push notifications for payment due dates, invites, join requests and committee
        updates. You can turn these off at any time in your device settings.
      </p>
    ),
  },
  {
    id: "retain",
    title: "Storage and retention",
    content: (
      <p>
        We keep your information while your account is active. When you delete your account, we delete or anonymise
        your personal data within 30 days, except where we must keep it by law. Committee records that other members
        rely on (for example, past payment history) may be kept in anonymised form.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <p>
        We use encryption in transit and access controls to protect your data. No system is completely secure, so
        please keep your device and login details safe.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your choices",
    content: (
      <ul>
        <li>Access and correct your information in the app&apos;s profile settings.</li>
        <li>Delete your account and data from the app, or by contacting us.</li>
        <li>Turn off notifications or analytics from your device settings.</li>
      </ul>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <p>
        {site.name} is not meant for anyone under 18. We do not knowingly collect information from children. If you
        believe a child has given us data, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Policy changes",
    content: (
      <p>
        We may update this policy. If we make significant changes, we will notify you in the app or by email. The
        date at the top shows when it was last changed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        Questions or requests about your data? Email us at <a href={`mailto:${site.email}`}>{site.email}</a>. See
        also our <Link href="/terms">Terms &amp; conditions</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy policy"
      intro={`What we collect when you use ${site.name}, why we collect it, and the choices you have.`}
      sections={sections}
    />
  );
}
