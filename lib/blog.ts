// Blog posts shared by the blog list and the post pages.
// Body text is draft copy: review it before publishing.

export const BLOG_CATEGORIES = [
  "All Categories",
  "Committee Basics",
  "Committee Management",
  "Savings Traditions",
  "Record Keeping",
  "App Guides",
  "Financial Awareness",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string; // one of the categories in blog_categories (see lib/blog-db.ts)
  featured: boolean;
  paragraphs: string[];
  coverUrl?: string | null;
  publishedAt?: string | null; // when the post was first published (ISO date)
};

// "9 December 2026", or null when there is no date.
export function formatPublishDate(iso?: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-is-savings-committees",
    title: "What is Savings Committees",
    summary: "Understand the meaning of savings committees, member contributions and receiving turns within a traditional rotating savings arrangement.",
    category: "Committee Basics",
    featured: true,
    paragraphs: [
      "A savings committee is a group of people who agree to contribute a fixed amount at regular intervals. In each round, the collected amount goes to one member, and the cycle continues until every member has had a turn.",
      "The arrangement depends on trust and clear records. Writing down who contributed, when they paid, and who receives next keeps the group organized and avoids confusion later.",
    ],
  },
  {
    slug: "what-is-kameti",
    title: "What is Kameti (Meaning & Background)",
    summary: "Discover the meaning of Kameti and its connection with traditional savings committees across different South Asian communities.",
    category: "Savings Traditions",
    featured: true,
    paragraphs: [
      "Kameti is a traditional savings arrangement commonly known in South Asia. Members contribute regularly, and each period the pooled amount goes to one member.",
      "Kameti and similar arrangements, such as Bachat Committees, follow the same basic rhythm. Because the rules are usually agreed within the group, a clear record of dates, amounts and receiving positions helps everyone see the schedule.",
    ],
  },
  {
    slug: "what-is-a-rosca",
    title: "What is a ROSCA",
    summary: "Learn what rotating savings and credit associations are and understand the common terms used in these traditional savings groups.",
    category: "Savings Traditions",
    featured: true,
    paragraphs: [
      "A rotating savings and credit association (ROSCA) is a group where members contribute an agreed amount each period. The collected money goes to one member in each turn.",
      "Common terms include contribution, cycle, turn and payout order. Knowing these terms makes it easier to keep records consistent across the whole group.",
    ],
  },
  {
    slug: "digital-committee-khata",
    title: "What is Digital Committees (khata)",
    summary: "Understand digital committee Khata and how electronic records differ from traditional handwritten registers used to maintain committee information.",
    category: "Record Keeping",
    featured: false,
    paragraphs: [
      "A committee khata is the register where members' contributions and payouts are written down. A digital khata keeps the same information in an app instead of on paper.",
      "Handwritten registers can be hard to search and easy to misplace. A digital record keeps member details, contribution history and payout order together, so an old entry can be found quickly.",
    ],
  },
  {
    slug: "contribution-vs-payout",
    title: "Contribution vs Payout",
    summary: "Explore the difference between member contributions and scheduled payouts to understand two important terms used in savings committees.",
    category: "Committee Management",
    featured: false,
    paragraphs: [
      "A contribution is the amount a member pays into the committee in each period. A payout is the amount a member receives when it is their turn.",
      "Committee Record keeps contributions and payouts as separate records, so you can review what has been collected and who is scheduled to receive next. The app records these details but does not move money between members.",
    ],
  },
  {
    slug: "collect-and-payout-frequency",
    title: "Collect & Payout Frequency",
    summary: "Learn how collection frequency and payout frequency represent different schedules within the records of a traditional savings committee.",
    category: "Committee Management",
    featured: false,
    paragraphs: [
      "Collection frequency is how often members contribute, such as weekly or monthly. Payout frequency is how often a receiving turn takes place.",
      "Many groups use the same schedule for both, but some follow different timings. Committee Record provides separate collection and payout schedule settings to match the arrangement your group has agreed.",
    ],
  },
  {
    slug: "savings-committee-organizers",
    title: "What is Savings Committees (for organizers)",
    summary: "Learn about committee organizer responsibilities and the importance of maintaining accurate records and clear information for adult members.",
    category: "Committee Basics",
    featured: false,
    paragraphs: [
      "An organizer keeps the group running. This usually means tracking contributions, reminding members of upcoming dates and keeping records accurate.",
      "Clear records protect both the organizer and the members. When everyone can see the schedule and the payment history, questions are easier to answer.",
    ],
  },
  {
    slug: "only-me-and-public-records",
    title: "Only Me & Public Committee Records",
    summary: "Understand the differences between personal and shared committee records, member registration requirements and access to committee information.",
    category: "App Guides",
    featured: false,
    paragraphs: [
      "Only Me mode keeps committee records private to you. You can add members from your phone contacts without asking them to create an account.",
      "Public mode is for registered Committee Record users who need access to shared committee information. Use it when the members of your group already use the app.",
    ],
  },
  {
    slug: "committee-risks-traditional-way",
    title: "Committee Risks of Traditional Way",
    summary: "Explore common payment risks, record keeping limitations and why digital records cannot guarantee that members meet their financial commitments.",
    category: "Financial Awareness",
    featured: false,
    paragraphs: [
      "Traditional savings committees depend on members paying on time. Common risks include late or missed contributions, disagreements about payout order and incomplete records.",
      "Digital records make information easier to see, but they cannot guarantee that members will meet their commitments. Agreeing on rules in advance is still the most important step.",
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function readTime(post: BlogPost): number {
  const words = post.paragraphs.join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
