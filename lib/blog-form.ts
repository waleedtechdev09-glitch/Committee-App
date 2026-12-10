// Shared types and defaults for the blog post form. Plain module so server pages can use EMPTY_POST.

export type BlogFormValues = {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  featured: boolean;
  published: boolean;
  paragraphs: string[];
  coverUrl: string | null;
  publishedAt: string | null;
  createdAt: string | null; // when the post was written (set by the database on insert)
};

export const EMPTY_POST: BlogFormValues = {
  slug: "",
  title: "",
  summary: "",
  category: "Committee Basics",
  featured: false,
  published: false,
  paragraphs: [],
  coverUrl: null,
  publishedAt: null,
  createdAt: null,
};


// Dates in the form are YYYY-MM-DD. They are stored at midday UTC so the day never shifts in another time zone.
export function isoToDateInput(iso: string | null | undefined): string {
  return iso ? iso.slice(0, 10) : "";
}

export function dateInputToIso(day: string): string {
  return `${day}T12:00:00Z`;
}

export function todayDateInput(): string {
  return new Date().toISOString().slice(0, 10);
}
