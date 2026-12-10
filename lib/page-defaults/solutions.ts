/* Default text of the Solutions page (/solutions). Saved edits from /admin/content/solutionsPage override these.
 * Icons, anchors and images stay in the page code; only text lives here. Item order must match the page. */

export const SOLUTIONS_DEFAULTS = {
  hero: {
    title: "Committee Savings Solutions for Every Group",
    body: "Committee Record offers committee savings solutions for personal records, families, friends and workplace groups. Keep member details, contribution records and payout schedules organized without relying on separate notebooks or scattered messages.",
    exploreButton: "Explore Solutions",
    featuresButton: "View Features",
  },
  finder: {
    title: "Find the Right Solution for Your Committee",
    body: "Different savings groups have different record keeping needs. Committee Record provides a simple way to maintain committee information based on how your group works.",
    exploreButton: "Explore",
    items: [
      { title: "Personal Committee Records", body: "Maintain your committee records independently and keep member details organized without requiring participants to register." },
      { title: "Family Savings Committees", body: "Keep family contribution records, member information and scheduled receiving dates together in one organized place." },
      { title: "Friends Savings Committees", body: "Maintain committee records for your adult friends and review their contributions and agreed receiving positions." },
      { title: "Workplace Savings Committees", body: "Organize colleague information, collection schedules and payout dates for existing savings committees at your workplace." },
      { title: "Solutions for Committee Organizers", body: "Maintain multiple committee records and review member information, payment statuses and important dates from one dashboard." },
      { title: "Shared Committee Records", body: "Maintain shared records involving registered contacts and review committee information through the Public committee mode." },
    ],
  },
  personal: {
    title: "Manage Personal Committee Records",
    body: "You may prefer to maintain committee records yourself without asking every member to install an application. Committee Record provides an independent record keeping option.",
    items: [
      { title: "Set Committee Details", body: "Enter the committee name, contribution amount and starting date to prepare a clear record of your savings committee." },
      { title: "Manage Multiple Committees", body: "Maintain separate records for different savings committees and review their details without mixing information between your groups." },
    ],
  },
  family: {
    title: "Organize Family Savings Committees",
    body: "Family committees often run on trust and regular contributions. Keep every family member's records and receiving dates in one organized place.",
    items: [
      { title: "Keep Family Contributions Together", body: "Record each family member's contributions in one place so everyone can see what has been paid and what is still due." },
      { title: "Track Family Receiving Dates", body: "Keep agreed receiving dates visible so family committees run smoothly from one cycle to the next." },
    ],
  },
  friends: {
    title: "Simplify Committee Records Among Friends",
    body: "Keeping committee information in group messages can make important details difficult to find. Maintain a separate record of your group's contributions and receiving schedules.",
    items: [
      { title: "Keep Group Information Together", body: "Organize member details, contribution amounts and scheduled receiving positions without searching through old conversations or separate written records." },
      { title: "Maintain Shared Committee Records", body: "Use Public mode for existing groups of registered contacts who need access to relevant committee information and payment statuses." },
    ],
  },
  workplace: {
    title: "Manage Workplace Savings Committee Records",
    body: "You may prefer to maintain committee records yourself without asking every member to install an application. Committee Record provides an independent record keeping option.",
    items: [
      { title: "Organize Colleague Records", body: "Keep committee member information and contribution records together without maintaining a separate register for every colleague in your group." },
      { title: "Review Collection and Payout Dates", body: "Check agreed collection dates and scheduled payout turns to keep workplace committee records organized throughout the committee cycle." },
      { title: "Organize Receiving Schedules", body: "Maintain agreed receiving positions and review upcoming payout dates without repeatedly searching through separate committee registers or written schedules." },
    ],
  },
  organizers: {
    title: "Record Management Solutions for Committee Organizers",
    body: "Managing several committees means keeping track of more members, contributions and receiving dates. Committee Record helps organizers maintain separate records for each group.",
    items: [
      { title: "Manage Multiple Committees", body: "Review ongoing and upcoming committees through one dashboard without mixing member information or contribution records between different savings groups." },
      { title: "Review Committee Payment Status", body: "Check recorded contribution statuses and upcoming payment dates to understand which committee records require your attention as an organizer." },
    ],
  },
  paper: {
    title: "Move from Paper Registers to Digital Committee Records",
    body: "Finding an old payment entry in a handwritten register can take time. Committee Record offers a digital alternative for keeping your committee information organized.",
    items: [
      { title: "Digital Committee Khata", body: "Maintain member details, contribution records and payout information digitally instead of keeping important committee entries in separate paper registers." },
      { title: "Flexible Committee Scheduling", body: "Keep collection and payout schedules separate when your savings group follows different timings for member contributions and receiving turns." },
      { title: "Organized Contribution Records", body: "Review recorded payments alongside their committee details to keep track of contribution information throughout each savings group cycle." },
    ],
  },
  darkBand: {
    title: "Keep Committee Records Without Handling Money",
    body: "Committee Record is a record keeping application. It does not hold, transfer or guarantee funds. Members exchange money outside the app. Recorded payment statuses help organize committee information but do not serve as proof that a payment has been received.",
  },
  related: {
    title: "Explore Related Committee Management Features",
    body: "Find the tools that support your committee record management needs. Each feature helps organize a different part of your existing savings arrangement.",
    items: [
      { title: "Member Management", body: "Keep participant details together and maintain organized member records for different types of savings committees." },
      { title: "Payout Scheduling", body: "Review scheduled receiving positions and maintain the payout order agreed upon by your committee members." },
      { title: "Contribution Tracking", body: "Maintain member contribution records and review payment information throughout the duration of your savings committee." },
      { title: "Committee Reminders", body: "Stay informed about important contribution dates, upcoming receiving turns and relevant activities within your committees." },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      { q: "Who can use Committee Record?", a: "Committee Record is designed for adult committee organizers and members who need to maintain records for existing savings groups." },
      { q: "Can I keep personal committee records without an account?", a: "Yes. Only Me mode allows organizers to maintain personal committee records without creating an account or requiring members to register." },
      { q: "Can families use Committee Record?", a: "Yes. Adult family members can maintain existing committee records and review contribution information, member details and agreed payout schedules." },
      { q: "Is Committee Record suitable for workplace committees?", a: "Yes. Committee Record helps adult organizers maintain colleague information, contribution dates and receiving schedules for existing workplace savings committees." },
      { q: "What types of committee records does the app support?", a: "Committee Record supports Kameti, Bachat Committee and compatible rotating savings group records that follow its supported committee structure." },
      { q: "Can collection and payout frequencies be different?", a: "Yes. Committee Record provides separate collection and payout schedule settings to accommodate different contribution timings and receiving arrangements." },
      { q: "Does Committee Record hold or transfer money?", a: "No. Committee Record maintains committee records only. Members exchange money outside the application according to their own arrangements." },
      { q: "Are recorded payments proof of payment?", a: "No. Recorded payment statuses represent information entered into the application and do not independently confirm that money has been received." },
      { q: "What is the minimum age to use Committee Record?", a: "Users must be at least 18 years old according to the Committee Record Terms and Conditions." },
    ],
  },
};
