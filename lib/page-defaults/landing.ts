/* Default text of the landing page FAQ and the download banner (shared with the features and solutions pages).
 * Saved edits from /admin/content/landingFaq and /admin/content/downloadCta override these. */

export const LANDING_FAQ_DEFAULTS = {
  title: "Frequently Asked Questions",
  items: [
    { q: "What is a committee management app?", a: "A committee management app helps organizers maintain savings committee records, manage members, track contributions and organize payout schedules digitally." },
    { q: "What is Committee Record?", a: "Committee Record is a digital committee management app designed to simplify savings committee records, member management and contribution tracking." },
    { q: "How does Committee Record work?", a: "Create a committee by entering its details, adding members and setting the payout order. Manage contribution records throughout the committee cycle." },
    { q: "Can I manage multiple committees?", a: "Yes. Committee Record allows you to maintain multiple committee records and review their individual details from one organized dashboard." },
    { q: "What is the difference between Only Me and Public mode?", a: "Only Me mode supports independent committee management. Public mode allows organizers to create committees involving registered Committee Record users." },
    { q: "Do all committee members need to register?", a: "No. Members do not need to register in Only Me mode. Public mode requires the added members to be registered." },
    { q: "Can I choose my committee payout order?", a: "Yes. Committee Record supports automatic and manual payout ordering to help organizers arrange member receiving positions." },
    { q: "Can I track monthly committee contributions?", a: "Yes. You can maintain committee contribution records, review collection schedules and track important details throughout the committee cycle." },
    { q: "Does Committee Record send payment reminders?", a: "Yes. Committee Record provides notifications about supported contribution dates, upcoming payouts and other important committee activities." },
    { q: "Does Committee Record work without internet?", a: "Yes. Committee Record offers offline record management. Some shared features and online notifications may require an internet connection." },
    { q: "Can I use Committee Record as a Kameti or ROSCA app?", a: "Yes. Committee Record helps maintain records for Kameti, ROSCA and other compatible rotating savings groups." },
    { q: "Is Committee Record available on Android and iOS?", a: "Yes. Committee Record is available for download through Google Play and the Apple App Store." },
  ],
};

// The banner's heading is split around the highlighted words: "{before} {highlight} {after}".
export const DOWNLOAD_CTA_DEFAULTS = {
  before: "Download Your",
  highlight: "Committee Management App",
  after: "Today!",
  body: "Make committee record management easier with Committee Record. Organize members, track contributions, arrange payout schedules and stay informed about important committee dates.",
};
