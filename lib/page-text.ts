/* Generic text helpers for editable pages.
 * A page's defaults are a plain object whose leaves are strings (arrays of objects are allowed).
 * Saved overrides are stored flat, keyed by path: "hero.title", "items.0.title".
 * Only paths that exist as text in the defaults are applied, so stale rows can never break a page. */

export type TextFieldDef = { name: string; label: string; group: string; multiline?: boolean; hint?: string };

// Flatten a defaults object into { "path.to.leaf": "text" }.
export function flattenText(node: unknown, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof node === "string") {
    out[prefix] = node;
    return out;
  }
  const entries: [string, unknown][] = Array.isArray(node)
    ? node.map((v, i) => [String(i), v])
    : node && typeof node === "object"
      ? Object.entries(node)
      : [];
  for (const [key, value] of entries) {
    Object.assign(out, flattenText(value, prefix ? `${prefix}.${key}` : key));
  }
  return out;
}

// Returns a copy of the defaults with every saved override applied to the matching text.
export function applyOverrides<T>(defaults: T, overrides: Record<string, unknown>): T {
  const clone = JSON.parse(JSON.stringify(defaults)) as T;
  for (const [path, value] of Object.entries(overrides)) {
    if (typeof value !== "string") continue;
    const parts = path.split(".");
    let node: any = clone;
    for (let i = 0; i < parts.length - 1 && node && typeof node === "object"; i++) node = node[parts[i]];
    const last = parts[parts.length - 1];
    if (node && typeof node === "object" && typeof node[last] === "string") node[last] = value;
  }
  return clone;
}

// Human label for a path: "items.0.title" -> "Item 1 › Title".
export function labelFor(path: string): string {
  return path
    .split(".")
    .filter((seg) => seg !== "items")
    .map((seg) => {
      if (/^\d+$/.test(seg)) return `Item ${Number(seg) + 1}`;
      const words: Record<string, string> = { q: "Question", a: "Answer" };
      return words[seg] ?? seg.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
    })
    .join(" › ");
}

const GROUP_LABELS: Record<string, string> = {
  hero: "Hero (top of the page)",
  tools: "Tools",
  setup: "Setup",
  members: "Members",
  payouts: "Payouts",
  tracking: "Tracking",
  reminders: "Reminders",
  offline: "Offline",
  dashboard: "Dashboard",
  darkBand: "Dark band",
  finder: "Solution finder",
  personal: "Personal records",
  family: "Family committees",
  friends: "Friends committees",
  workplace: "Workplace committees",
  organizers: "Organizers",
  paper: "Paper to digital",
  related: "Related features",
  faq: "FAQ",
  seo: "Page titles and descriptions",
};

// Editor fields for every text leaf of a defaults object, grouped by section.
export function textFieldsFor(defaults: unknown): TextFieldDef[] {
  return Object.entries(flattenText(defaults)).map(([name, value]) => {
    const top = name.split(".")[0];
    const last = name.split(".").pop() ?? "";
    return {
      name,
      label: labelFor(name),
      group: GROUP_LABELS[top] ?? labelFor(top),
      multiline: /^(body|subtitle|intro|tagline|a|note|description)$/.test(last) || value.length > 110,
    };
  });
}
