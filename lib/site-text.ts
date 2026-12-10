import landingTree from "@/components/landing/landing-tree.json";
import { createSupabasePublicClient } from "@/lib/supabase/public";

/* Editable text for the home page. The home layout stores each text block as-is; a saved override
 * replaces a block's text wherever it appears. Keys are the original texts. */

type TextNode = { k: string; s?: { width?: string; height?: string; background?: string; top?: string }; runs?: { x: string }[]; inHeader?: boolean; c?: TextNode[] };

// Sections the page draws with their own components (FAQ accordion, download banner, footer).
// Their text is not taken from the layout, so it is not editable here yet.
function isComponentSection(n: TextNode): boolean {
  const { width, height, background } = n.s ?? {};
  if (width === "1340px" && height === "1202px") return true; // FAQ
  if (width === "1257px" && height === "287px") return true; // download banner
  if (width === "1440px" && height === "403px" && background) return true; // footer
  return false;
}

// Text of a block as the layout stores it (runs joined).
export function blockText(n: { runs?: { x: string }[] }): string {
  return (n.runs ?? []).map((r) => r.x).join("");
}

export type HomeSection = { id: string; label: string; texts: string[] };

// The home page split into its sections (the top-level blocks of the layout, in page order).
// Each section's label is its heading. Texts are listed once, under the first section that uses them.
// The FAQ and download banner are left out: they have their own editors.
export function homeSections(): HomeSection[] {
  const seen = new Set<string>();
  const top = (n: TextNode) => parseFloat(n.s?.top ?? "0");
  const roots = [...(landingTree.children as TextNode[])].sort((a, b) => top(a) - top(b));
  const sections: HomeSection[] = [];
  roots.forEach((root, index) => {
    if (isComponentSection(root)) return;
    const texts: string[] = [];
    const walk = (n: TextNode) => {
      if (isComponentSection(n)) return;
      if (n.k === "text" && !n.inHeader) {
        const t = blockText(n).trim();
        // Skip empty texts, pure numbers and the animated stat, which the page renders as a counter.
        if (t && !/^[\d\s.,+%KkMm]+$/.test(t) && !seen.has(t)) {
          seen.add(t);
          texts.push(t);
        }
      }
      (n.c ?? []).forEach(walk);
    };
    walk(root);
    if (texts.length === 0) return;
    const heading = texts.find((t) => t.length > 12) ?? texts[0];
    sections.push({ id: String(index), label: heading.length > 70 ? `${heading.slice(0, 67)}...` : heading, texts });
  });
  return sections;
}

// Every editable text block on the home page, in page order, without duplicates.
export function homeTextBlocks(): string[] {
  return homeSections().flatMap((s) => s.texts);
}

// Saved overrides: original text -> new text. Empty on error, so the page shows the default text.
export async function getHomeTextOverrides(): Promise<Record<string, string>> {
  try {
    const { data, error } = await createSupabasePublicClient().from("site_text").select("original, value");
    if (error || !data) return {};
    return Object.fromEntries(data.map((r) => [r.original as string, r.value as string]));
  } catch {
    return {};
  }
}
