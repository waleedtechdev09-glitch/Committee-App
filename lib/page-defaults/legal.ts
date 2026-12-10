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
  title: "Privacy Policy",
  intro: `This {appName} Privacy Policy explains what information the app uses, why we use it and who can see it. It also explains how to manage phone contact permissions, change notification settings and request deletion.

{appName} is available on Google Play and the App Store. It helps organizers and members keep track of savings committees, also known as kameti. You can use it to record contributions, check payment dates and see whose turn is next.`,
  sections: [
    {
      title: "Information We Collect",
      body: `### Account Information

If you create an account, the information you provide may include your name, phone number, email address and a profile picture or avatar.

### Committee Information

Committee records can include the group name, member list, contribution amounts and payment schedule. When you use shared features, records can also include invitations, requests to join and updates you post within the committee.

### Payment Records

The app can show whether a contribution has been marked as paid, is still within a grace period or is overdue. You or your committee organizer enter these records. Payments take place outside the app, and we do not see your bank or wallet details.

### Device and app information

We may collect information such as your device model, operating system version, app version and language settings. We may also collect crash reports and information about which features people use.

### Notification Information

The app uses a push notification token to send reminders and updates to your device.`,
    },
    {
      title: "Phone Contacts and Permissions",
      body: `You can choose people from your phone contacts when you add members to a committee. In Only Me mode, the person you add can be someone without a {appName} account. In Public mode, you can add eligible contacts who already have an account.

You can review or change contact access in your phone's settings. The contact permission controls the app's access to your address book. To ask about contact details already entered in a committee record, email {email}.`,
    },
    {
      title: "Only Me & Public Mode",
      body: `**Only Me mode** lets you keep personal committee records without registering. You can record member details, contribution amounts and scheduled payout turns for your own reference.

**Public mode** lets you keep shared records with registered users. When you join a shared committee, the organizer and other members can see some of your information within that group. This includes your name, avatar and payment status.`,
    },
    {
      title: "How We Use Your Information",
      body: `We use account information to set up your profile and help you create or join committees. We use committee records to show due dates, payment statuses and updates. Invitations and requests help organizers manage who joins a shared committee.

We also use information to answer support requests, fix app problems, improve features and prevent misuse. Where necessary, we use it to meet legal obligations.`,
    },
    {
      title: "Who Can See Your Information",
      body: `**Committee members and organizers:** In Public mode, other members and the organizer can see your name, avatar and contribution status within the committee you have joined.

**Service providers:** We use providers to host the app's services, help users sign in, deliver push notifications and understand app usage. They handle information on our behalf for those purposes.

We may disclose information when required by law or when necessary to protect the rights and safety of users or the public. We do not sell your personal information.`,
    },
    {
      title: "Notifications",
      body: `With your permission, {appName} can notify you about upcoming contribution dates, committee invitations, join requests and other group updates. You can turn off app notifications in your device settings at any time.`,
    },
    {
      title: "Storage, Retention and Security",
      body: `We keep account information while your account is active. After you delete your account, we delete your personal information or remove details that identify you within 30 days. If the law requires us to keep particular information, we retain it as required.

Other members may still need a copy of past contribution history. We may keep shared committee records in a form that does not identify you.

We use encryption to protect information while it moves between your device and our services. We also use access controls to limit who can reach that information. Keep your login details private and contact us if you think someone has accessed your account.`,
    },
    {
      title: "Your Privacy Choices",
      body: `You can review or correct your account details in your profile settings. Use your device settings to manage permissions for contacts and notifications. For help accessing or correcting your personal information, email {email}.`,
    },
    {
      title: "Account and Data Deletion",
      body: `**Registered accounts:** You can request account and data deletion in the app or contact us at {email}. The retention section explains when we delete or anonymize information and when shared history may remain.

**Only Me records:** If you keep personal records without an account and need help removing them, contact us about the records you want to delete.`,
    },
    {
      title: "Age Eligibility",
      body: `You must be at least 18 years old to use {appName}. We do not knowingly collect personal information from anyone under 18. If you believe a person under 18 has provided us with personal information, email us so we can review and remove it. See our [Terms and Conditions](/terms).`,
    },
    {
      title: "Policy Updates and Contact",
      body: `We may update this policy when the app or our data practices change. If a change is significant, we will notify you in the app or by email.

For privacy questions, requests to correct your information or help with account deletion, email {email}.`,
    },
  ],
};

export const TERMS_DEFAULTS = {
  title: "Terms and Conditions",
  intro: `These Terms and Conditions explain the rules for using {appName}. They cover account use, committee responsibilities and payment records. They also explain how to stop using the app or contact us.`,
  sections: [
    {
      title: "Using {appName}",
      body: `You must be at least 18 years old to use {appName}. These terms apply when you use the app to keep personal records, create an account or take part in a shared committee.

By using {appName}, you agree to these terms. If you do not agree, please stop using the app. Our [Privacy Policy](/privacy) explains how we handle personal information.`,
    },
    {
      title: "What the App Does",
      body: `{appName} helps you keep records for a savings committee, also called a kameti. You can record members, contribution amounts, due dates and payout schedules. You can also share updates in committees that use Public mode.

Members handle contributions and payouts outside the app. {appName} does not hold or transfer money, collect contributions or guarantee that anyone will receive a payout.`,
    },
    {
      title: "Your Account and Committee Modes",
      body: `**Only Me mode:** lets you manage personal committee records without creating an account. You can enter information about people who do not use the app. When adding someone, use only the information needed to manage the committee and respect their privacy.

**Public mode:** allows registered users to participate in shared committees. The organizer and other committee members can see your name and payment status within the committee. See the Privacy Policy for more about who can see your information.

If you register, provide accurate information and keep it up to date. Keep your login details private, use a strong password, and take reasonable steps to protect your account and the device you use to access it. If you think someone else has accessed your account, contact {email}. We use contact details you provide in support requests to respond to those requests, as explained in our Privacy Policy.`,
    },
    {
      title: "Organizer and Member Responsibilities",
      body: `**Organizers:** When you create a committee, you are responsible for its rules, contribution amounts and schedule. Explain these arrangements to members, handle requests to join and keep the committee records accurate. If the payout order changes, notify the affected people and update the record.

**Members:** Review the committee's rules before joining. Follow the contribution schedule you agree to and tell the organizer if a payment status or payout date looks wrong.

Committee agreements are made between the people involved. {appName} provides the tools to record those arrangements. The organizer and members are responsible for carrying them out.`,
    },
    {
      title: "Payments and Disputes",
      body: `A payment status in the app reflects what someone entered. For example, if the organizer marks a contribution as paid, that entry records the organizer's update. It does not verify that the recipient received the money.

Confirm payment directly with the person who received it and keep any receipt separately. If a contribution is late, a payout is missed or a record is disputed, raise the issue with the organizer and the members involved. They are responsible for resolving disputes about their committee arrangements.`,
    },
    {
      title: "Acceptable Use",
      body: `You must use {appName} lawfully and respect other users. You must not:

- Use the app for fraud, scams or other illegal activity.
- Enter false contribution records or impersonate someone.
- Harass, threaten or abuse another person.
- Collect or disclose other users' information without their permission.
- Attempt to bypass security, gain unauthorized access or disrupt the app.
- Reverse engineer the app where applicable law allows us to restrict it.`,
    },
    {
      title: "Your Content and Privacy",
      body: `You retain any rights you have in the content you add to {appName}. This can include committee details, contribution entries and updates you write.

You give us permission to store, process and display that content as needed to operate the app for you and the relevant committee members. You are responsible for making sure you have permission to add information about other people.`,
    },
    {
      title: "Suspension and Account Deletion",
      body: `You can stop using {appName} at any time. If you have an account, you can request deletion through the app or contact us at {email}. We use contact details you provide in a deletion request to process and respond to it, as explained in the Privacy Policy. The Privacy Policy also explains how we handle information after an account is deleted.

We may restrict, suspend or close an account if it breaks these terms or puts other users or the service at risk. Deleting an account or leaving a committee does not cancel any commitments you made to other members.`,
    },
    {
      title: "App Availability and Liability",
      body: `We provide {appName} as available. We work to keep the service reliable, but errors, interruptions and data loss can still occur.

To the extent permitted by law, we are not responsible for indirect or consequential losses or for losses arising from arrangements between committee members. This includes losses from missed or disputed contributions and payouts. Your rights and remedies under applicable law continue to apply.`,
    },
    {
      title: "Governing Law",
      body: `The laws of Pakistan govern these terms. Disputes arising under these terms will be handled by the courts of Pakistan, subject to any mandatory rights that apply.`,
    },
    {
      title: "Changes to These Terms",
      body: `We may update these terms when the app or its features change. If we make significant changes, we will notify you in the app. If you continue using {appName} after the updated terms take effect, you agree to the updated terms.`,
    },
    {
      title: "Contact Us",
      body: `For questions about these Terms and Conditions or help with your {appName} account, email {email}.`,
    },
  ],
};

