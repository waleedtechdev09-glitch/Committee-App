/* Default text of the Features page (/features). Saved edits from /admin/content/featuresPage override these.
 * Icons and images stay in the page code; only text lives here. Item order must match the page. */

export const FEATURES_DEFAULTS = {
  hero: {
    title: "Committee Management App Features",
    body: "Explore Committee Record features that help you create savings committees, manage members, track contributions and organize payout schedules. Access the tools you need to maintain your committee records in one simple application.",
    downloadButton: "Download App",
    exploreButton: "Explore Features",
  },
  tools: {
    title: "Explore Our Committee Management Tools",
    body: "Discover the features of Committee Record that make everyday committee management easier. From setting up a committee to reviewing its progress, find the tools you need in one place.",
    cardButton: "Explore",
    items: [
      { title: "Committee Creation and Management", body: "Create savings committees with your preferred contribution amounts, starting dates & collection schedules." },
      { title: "Flexible Committee Modes", body: "Choose Only Me or Public mode based on how you want to manage committee records." },
      { title: "Committee Member Management", body: "Add committee members from your contacts and keep their information organized." },
      { title: "Committee Payout Scheduling", body: "Arrange member receiving positions using automatic or manual payout ordering options." },
      { title: "Contribution and Payment Tracking", body: "Review member contributions, committee cycles and upcoming payouts throughout your savings journey." },
      { title: "Committee Payment Reminders", body: "Receive notifications about contribution dates, scheduled payouts and important committee activities." },
      { title: "Offline Committee Tracking", body: "Access supported committee records even when an internet connection is unavailable." },
    ],
  },
  setup: {
    title: "Create and Organize Your Savings Committees",
    body: "Set up your committee with the details agreed upon by your group. Committee Record helps you organize important information before the committee cycle begins.",
    items: [
      { title: "Set Committee Details", body: "Enter the committee name, contribution amount and starting date to prepare a clear record of your savings committee." },
      { title: "Choose Collection Frequency", body: "Select your preferred collection frequency and organise contribution dates according to the payment schedule agreed by your group." },
      { title: "Manage Multiple Committees", body: "Maintain separate records for different savings committees and review their details without mixing information between your groups." },
    ],
  },
  members: {
    title: "Keep Your Committee Members Organized",
    body: "Keep every committee detail organized, from the first contribution to the final payout.",
    items: [
      { title: "Add Members from Contacts", body: "Select participants directly from your contact list in Only Me mode without entering their contact information manually." },
      { title: "Add Registered Members", body: "Choose contacts who are registered on Committee Record when adding participants to a committee in Public mode." },
      { title: "Review Member Details", body: "Access participant information from your committee records and keep important member details together throughout the committee cycle." },
    ],
  },
  payouts: {
    title: "Customize Your Committee Payout Schedule",
    body: "Organize your committee receiving schedule with automatic and manual payout ordering. Choose the option that suits your group’s agreed contribution and payout arrangement.",
    items: [
      { title: "Automatic Payout Order", body: "Allow Committee Record to assign receiving positions automatically without having to arrange each committee member's position individually." },
      { title: "Manual Payout Order", body: "Choose each member's receiving position manually and arrange the payout order according to the schedule agreed by your group." },
    ],
  },
  tracking: {
    title: "Track Committee Contributions & Payments",
    body: "Maintain organized records throughout your committee cycle. Review member contributions, collection information and scheduled payouts using the committee contribution tracking feature.",
    items: [
      { title: "Contribution Records", body: "Review member contribution details and maintain organised payment records throughout the duration of your savings committee." },
      { title: "Committee Cycles", body: "Check the current committee cycle and follow its progress without searching through separate notebooks or messages." },
      { title: "Upcoming Payouts", body: "View upcoming payout information and check which committee member is scheduled to receive the collected amount next." },
    ],
  },
  reminders: {
    title: "Stay Informed with Committee Payment Reminders",
    body: "Keep track of important committee dates with helpful notifications. Receive reminders about upcoming contributions, payout schedules and other committee activities.",
    items: [
      { step: "STEP 01", title: "Contribution Reminders", body: "Receive reminders about upcoming contribution dates and stay informed about your scheduled committee payments." },
      { step: "STEP 02", title: "Payout Reminders", body: "Keep track of upcoming payout dates and stay updated about your committee's receiving schedule." },
      { step: "STEP 03", title: "Committee Updates", body: "Receive important notifications about relevant committee activities and updates related to your savings groups." },
    ],
  },
  offline: {
    title: "Access Committee Records Without Internet",
    body: "An internet connection is not always available when you need to check your records. Committee Record offers an offline first experience for supported record management activities.",
    items: [
      { title: "Offline Record Access", body: "Review supported committee records without relying on a continuous internet connection to access your savings group information." },
      { title: "Records on the Go", body: "Access supported committee details while travelling or spending time in places where internet connectivity is limited." },
    ],
    note: "Some shared features and online notifications may require an internet connection.",
  },
  dashboard: {
    title: "View Your Committee Management Dashboard",
    body: "Get a clear overview of your savings committees from one dashboard. Check active groups, review upcoming committees and access important contribution information.",
    items: [
      { title: "Ongoing Committees", body: "View your active savings committees and access their contribution information, member details and current committee progress." },
      { title: "Upcoming Committees", body: "Review committees that have not started yet and check their scheduled starting dates and important setup details." },
      { title: "Next Contribution", body: "Check your next contribution amount and scheduled payment date without searching through multiple committee records." },
    ],
  },
  darkBand: {
    title: "Manage Different Types of Savings Committees",
    body: "Committee Record supports record management for comparable traditional savings groups. Use its features to maintain kameti, ROSCA or savings circle records that follow a rotating contribution and payout arrangement. Organized records help you review committee progress but do not guarantee that members will meet their obligations.",
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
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
    ],
  },
};
