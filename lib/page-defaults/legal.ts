/* Default text of the Privacy Policy and Terms pages. Saved edits from /admin/content override these.
 *
 * Section bodies use a small plain-text format (see lib/legal-text.tsx):
 *   - blank line between paragraphs
 *   - "- " at the start of each line for a bullet list
 *   - "### " for a small heading
 *   - "> " for a highlighted note
 *   - **bold**, [link text](/path) and the placeholders {appName} and {email}
 * The section order and anchors are set by the page code. Last-updated date and contact email live in Settings. */

export const PRIVACY_DEFAULTS = {
  title: "Privacy policy",
  intro: "What we collect when you use {appName}, why we collect it, and the choices you have.",
  sections: [
    {
      title: "Who we are",
      body: `{appName} ("we", "us") is a mobile app that helps groups run a committee (also called a kameti or ROSCA): creating a committee, inviting members, tracking contributions and payment dates, and sharing updates. This policy explains how we handle your personal information.`,
    },
    {
      title: "Information we collect",
      body: `### Information you give us

- Account details: your name, phone number or email address, and profile photo or avatar.
- Committee details: committee names, contribution amounts, schedules, member lists, and join invites or requests.
- Payment records: which members have paid, are in a grace period, or are overdue. These are records you or your committee admin enter; we do not see your bank or wallet details.
- Messages and updates you post inside a committee.

### Information collected automatically

- Device information such as device model, operating system version, app version and language.
- Usage and diagnostic data such as crash reports and feature usage, used to keep the app stable.
- A push notification token so we can send you reminders.`,
    },
    {
      title: "How we use your information",
      body: `- To create your account and run the committees you create or join.
- To show you payment status, due dates and committee updates.
- To send reminders, invites and request notifications.
- To fix bugs, prevent misuse and improve the app.
- To respond to support requests and meet legal obligations.

We do not sell your personal information.`,
    },
    {
      title: "Who sees your data",
      body: `**Other committee members.** When you join a committee, other members and the admin can see your name, avatar and payment status in that committee. Joining a committee means you agree to this visibility.

**Service providers.** We use trusted providers for hosting, authentication, push notifications and analytics. They process data only on our instructions.

**Legal reasons.** We may disclose information if required by law or to protect the rights and safety of our users or the public.`,
    },
    {
      title: "Notifications",
      body: `With your permission, we send push notifications for payment due dates, invites, join requests and committee updates. You can turn these off at any time in your device settings.`,
    },
    {
      title: "Storage and retention",
      body: `We keep your information while your account is active. When you delete your account, we delete or anonymise your personal data within 30 days, except where we must keep it by law. Committee records that other members rely on (for example, past payment history) may be kept in anonymised form.`,
    },
    {
      title: "Security",
      body: `We use encryption in transit and access controls to protect your data. No system is completely secure, so please keep your device and login details safe.`,
    },
    {
      title: "Your choices",
      body: `- Access and correct your information in the app's profile settings.
- Delete your account and data from the app, or by contacting us.
- Turn off notifications or analytics from your device settings.`,
    },
    {
      title: "Children",
      body: `{appName} is not meant for anyone under 18. We do not knowingly collect information from children. If you believe a child has given us data, contact us and we will delete it.`,
    },
    {
      title: "Policy changes",
      body: `We may update this policy. If we make significant changes, we will notify you in the app or by email. The date at the top shows when it was last changed.`,
    },
    {
      title: "Contact us",
      body: `Questions or requests about your data? Email us at {email}. See also our [Terms & conditions](/terms).`,
    },
  ],
};

export const TERMS_DEFAULTS = {
  title: "Terms & conditions",
  intro: "The rules for using {appName}. Please read them before you create or join a committee.",
  sections: [
    {
      title: "Accepting these terms",
      body: `By creating an account or using {appName}, you agree to these terms and to our [Privacy policy](/privacy). If you do not agree, please do not use the app. You must be at least 18 years old to use it.`,
    },
    {
      title: "What the app does",
      body: `{appName} is a record-keeping and communication tool for groups that run a committee. It helps you create committees, invite members, track contributions and due dates, and share updates.

> **We are not a bank or payment provider.** The app does not hold, transfer or guarantee money. Payments happen between members outside the app, and the app only records what you or your admin enter.`,
    },
    {
      title: "Your account",
      body: `- Give accurate information and keep it up to date.
- Keep your login details private. You are responsible for activity on your account.
- Tell us right away if you think someone else is using your account.`,
    },
    {
      title: "Committees",
      body: `### Committee creators

If you create a committee, you are its admin. You are responsible for setting the rules, contribution amounts and schedule, approving join requests, and keeping records accurate and fair.

### Committee members

If you join a committee, you agree to its rules and to make your contributions on time. Members and the admin can see your name and payment status within that committee.

Any agreement between members is between those members only. We are not a party to it.`,
    },
    {
      title: "Payments and money",
      body: `- Statuses such as "paid", "grace" and "overdue" are records entered by users and are not proof of payment.
- We are not responsible for missed, late or disputed contributions, or for any loss between members.
- Resolve disputes directly with your committee admin and members. Only take part in committees with people you trust.`,
    },
    {
      title: "Acceptable use",
      body: `You agree not to:

- Use the app for fraud, scams or any illegal activity.
- Enter false payment records or impersonate another person.
- Harass, threaten or abuse other users.
- Try to break, reverse-engineer or overload the app or its security.
- Collect other users' information without their permission.`,
    },
    {
      title: "Your content",
      body: `You own what you add to the app, such as committee details and updates. You give us permission to store, display and process it only as needed to run the app for you and your committee members.`,
    },
    {
      title: "Suspension and deletion",
      body: `You can stop using the app and delete your account at any time. We may suspend or close accounts that break these terms or put other users at risk. Deleting your account does not cancel any commitments you made to other members.`,
    },
    {
      title: "Disclaimers",
      body: `The app is provided "as is" and "as available". We work to keep it reliable, but we cannot promise it will always be free of errors, interruptions or data loss.`,
    },
    {
      title: "Limit of liability",
      body: `To the fullest extent allowed by law, we are not liable for indirect or consequential losses, or for losses arising from dealings between committee members. Nothing in these terms limits liability that cannot be limited by law.`,
    },
    {
      title: "Governing law",
      body: `These terms are governed by the laws of Pakistan. Disputes will be handled by the courts of Pakistan.`,
    },
    {
      title: "Changes to these terms",
      body: `We may update these terms from time to time. If the changes are significant, we will tell you in the app. Continuing to use the app after a change means you accept the new terms.`,
    },
    {
      title: "Contact us",
      body: `Questions about these terms? Email {email}.`,
    },
  ],
};
