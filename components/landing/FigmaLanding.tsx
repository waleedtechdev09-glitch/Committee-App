import { Fragment } from "react";
import Link from "next/link";
import tree from "./landing-tree.json";
import { boxOverrides, headerTextOverrides, imageOverrides } from "./overrides";
import SiteNav, { type NavLabels } from "@/components/SiteNav";
import Reveal from "./Reveal";
import HeroMotion from "./HeroMotion";
import CountUp from "./CountUp";
import ScaleToWidth from "./ScaleToWidth";
import FaqSection from "./FaqSection";
import AppDownloadCta from "@/components/AppDownloadCta";
import AppFooter from "@/components/AppFooter";

/* Renders the layout generated from the Figma "Committee" frame by scripts/figma-to-landing.mjs.
 * Regenerate with: FIGMA_TOKEN=... node scripts/figma-to-landing.mjs */

type Style = Record<string, string | number>;
type Run = { x: string; s?: Style };
type LNode =
  | { k: "box"; s: Style; c?: LNode[]; cls?: string }
  | { k: "text"; s: Style; runs: Run[]; inHeader?: boolean }
  | { k: "img"; s: Style; src: string }
  // A hand-built block (the FAQ accordion) placed at the position of a generated box.
  | { k: "custom"; s: Style; c?: LNode[]; cls?: string; kind?: "faq" | "cta" | "footer" };

// Font sizes are written relative to the --lp-fk factor set by ScaleToWidth, so text grows less than the layout.
function fitText(style: Style, floor = true): Style {
  const fs = style.fontSize;
  if (typeof fs !== "string" || !fs.endsWith("px")) return style;
  // Text never drops below 12px on screen, so small labels stay readable at every width.
  const size = parseFloat(fs);
  const scaled = `calc(${size}px * var(--lp-fk, 1))`;
  return { ...style, fontSize: floor ? `max(12px, ${scaled})` : scaled };
}
// Text boxes get the same factor on width, so lines wrap as they do in the design.
function fitTextBox(style: Style): Style {
  const s = fitText(style);
  const w = style.width;
  if (typeof w !== "string" || !w.endsWith("px")) return s;
  return { ...s, width: `calc(${parseFloat(w)}px * var(--lp-fk, 1))` };
}

// Store badges link to the app. Keyed by the badge image file.
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elexoft.committeerecord";
const APP_STORE_URL = "https://apps.apple.com/ae/app/committee-record-kameti/id6825810168";
const STORE_LINKS: Record<string, { href: string; label: string }> = {
  "2370-154.png": { href: PLAY_URL, label: "Get it on Google Play" },
  "2396-1002.png": { href: PLAY_URL, label: "Get it on Google Play" },
  "2370-155.png": { href: APP_STORE_URL, label: "Download on the App Store" },
  "2396-1003.png": { href: APP_STORE_URL, label: "Download on the App Store" },
};
function storeLink(n: LNode): { href: string; label: string } | undefined {
  if (n.k !== "box" || typeof n.s.backgroundImage !== "string") return undefined;
  const m = n.s.backgroundImage.match(/(?:2370-15[45]|2396-100[23])\.png/);
  return m ? STORE_LINKS[m[0]] : undefined;
}

// Navbar items that have a page. Other navbar items get the pointer cursor only.
const HEADER_LINKS: Record<string, string> = {
  Features: "/features",
  Solutions: "/solutions",
  "Privacy Policy": "/privacy",
};

// inPhone: this node sits inside a phone, so it moves with that phone and gets no animation of its own.
function Node({ n, inPhone = false, decor = false }: { n: LNode; inPhone?: boolean; decor?: boolean }) {
  if (n.k === "custom") {
    const content = n.kind === "cta" ? <AppDownloadCta /> : n.kind === "footer" ? <AppFooter /> : <FaqSection />;
    return <div style={n.s as React.CSSProperties}>{content}</div>;
  }
  if (n.k === "text") {
    const text = n.runs.map((r) => r.x).join("");
    // Only the navbar's text (marked in markHeader) gets the header overrides; other text near the top, such as the footer, does not.
    const isHeader = n.inHeader === true;
    // FAQ questions (20px, ending in "?") are shown at 16px.
    const isFaqQuestion = /\?$/.test(text.trim()) && n.s.fontSize === "20px";
    // FAQ answers (20px, wide answer box) are shown at 12px too.
    const isFaqAnswer = n.s.fontSize === "20px" && n.s.width === "962px";
    // Footer link groups (18px, 208px wide) are shown at 14px.
    const isFooterLinks = n.s.fontSize === "18px" && n.s.width === "208px" && n.s.top === "39px";
    const extra = isHeader
      ? headerTextOverrides[text]
      : isFaqQuestion || isFaqAnswer
        ? { fontSize: "12px" }
        : isFooterLinks
          ? { fontSize: "16px" }
          : undefined;
    // The "50K+" stat counts up when it scrolls into view.
    if (text === "50K+") {
      return (
        <div style={fitText({ ...n.s, ...extra }, !decor) as React.CSSProperties}>
          <CountUp to={50} suffix="K+" />
        </div>
      );
    }
    // One block holds all runs so they flow inline and wrap together
    const label = (
      <span style={{ display: "block" }}>
        {n.runs.map((r, i) =>
          r.s ? (
            <span key={i} style={fitText(r.s, !decor) as React.CSSProperties}>
              {r.x}
            </span>
          ) : (
            <span key={i}>{r.x}</span>
          ),
        )}
      </span>
    );
    // Navbar items are navigation: they get a pointer cursor, and the ones with a page are real links.
    const link = isHeader ? HEADER_LINKS[text] : undefined;
    if (link) {
      return (
        <Link href={link} className="cursor-pointer" style={fitText({ ...n.s, ...extra }) as React.CSSProperties}>
          {label}
        </Link>
      );
    }
    return (
      <div className={isHeader ? "cursor-pointer" : undefined} style={fitTextBox({ ...n.s, ...extra }) as React.CSSProperties}>
        {label}
      </div>
    );
  }
  if (n.k === "img") {
    const extra = imageOverrides[n.src];
    const isMockup = !inPhone && /.png$/.test(n.src);
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={n.src} alt="" className={(n as { cls?: string }).cls ?? (isMockup ? "lp-mock" : undefined)} data-reveal={isMockup ? "" : undefined} style={fitText({ ...n.s, ...extra }) as React.CSSProperties} />;
  }
  const extra = boxOverrides[`${String(n.s.width)}|${String(n.s.height)}`];
  const isMockupBox = !inPhone && isPhoneBox(n);
  // The "Contact us" button is navigation, so its box gets the pointer cursor too.
  const navButton = textOf(n).trim() === "Contact us" ? "cursor-pointer" : "";
  const cls = [isMockupBox ? "lp-mock" : "", n.cls ?? "", navButton].filter(Boolean).join(" ") || undefined;
  const isFloat = (n.cls ?? "").includes("lp-float");
  const children = n.c?.map((child, i) => <Node key={i} n={child} inPhone={inPhone || isPhoneBox(n) || (n.cls ?? "").includes("lp-card")} decor={decor || isFloat} />);
  const style = { ...n.s, ...extra } as React.CSSProperties;
  const store = storeLink(n);
  if (store) {
    return (
      <a href={store.href} target="_blank" rel="noopener noreferrer" aria-label={store.label} className={["lp-store-badge", cls].filter(Boolean).join(" ")} style={style}>
        {children}
      </a>
    );
  }
  return (
    <div className={cls} data-reveal={isMockupBox || (n.cls ?? "").includes("lp-card") ? "" : undefined} style={style}>
      {children}
    </div>
  );
}

type Tree = { width: number; height: number; background: string; children: LNode[] };
const t = tree as unknown as Tree;

// The header sits at the top of the hero. It is lifted out so it can stay fixed while scrolling.
// Text of a node, used to find the floating hero cards.
function textOf(n: LNode): string {
  if (n.k === "text") return n.runs.map((r) => r.x).join("");
  if (n.k === "box") return (n.c ?? []).map(textOf).join(" ");
  return "";
}

// Marks the innermost box whose text contains `phrase` with the class `cls`.
function tagCard(n: LNode, phrase: string, cls: string): { node: LNode; done: boolean } {
  if (n.k !== "box" || !textOf(n).includes(phrase)) return { node: n, done: false };
  let done = false;
  const kids = (n.c ?? []).map((k) => {
    const r = tagCard(k, phrase, cls);
    if (r.done) done = true;
    return r.node;
  });
  return done ? { node: { ...n, c: kids }, done: true } : { node: { ...n, c: kids, cls }, done: true };
}

// Marks the nearest box with a background around the image `src` with the class `cls`.
function tagByImage(n: LNode, src: string, cls: string): { node: LNode; found: boolean; tagged: boolean } {
  if (n.k === "img") return { node: n, found: n.src === src, tagged: false };
  if (n.k === "text") return { node: n, found: false, tagged: false };
  // Phone screenshots are usually background images on boxes: tag that box itself (the phone, not the card)
  if (typeof n.s.backgroundImage === "string" && n.s.backgroundImage.includes(src)) {
    return { node: { ...n, c: (n.c ?? []).map((k) => tagByImage(k, src, cls).node), cls }, found: true, tagged: true };
  }
  let found = false;
  let tagged = false;
  const kids = (n.c ?? []).map((k) => {
    const r = tagByImage(k, src, cls);
    if (r.found) found = true;
    if (r.tagged) tagged = true;
    return r.node;
  });
  if (found && !tagged && n.s.background) return { node: { ...n, c: kids, cls }, found: true, tagged: true };
  return { node: { ...n, c: kids }, found, tagged };
}

// A phone screenshot is a PNG background on a tall box. Store badges and logos are short, so they are excluded.
const CIRCLE_SRC = "/landing/2374-929.svg";

function isPhoneBox(n: LNode): boolean {
  return n.k === "box" && typeof n.s.backgroundImage === "string" && /\.png|top-phone\.svg/.test(n.s.backgroundImage) && parseFloat(String(n.s.height)) >= 400;
}

// Gives every untagged phone screenshot in a section alternating left/right fades.
function tagPhones(n: LNode, state: { i: number }): LNode {
  if (n.k !== "box") return n;
  // Stacked screenshots (a phone frame plus its screen) sit in a wrapper without a background.
  // Animate the wrapper as one phone and remove the separate tags from the screenshots inside it.
  if (!n.s.background && (n.c ?? []).filter(isPhoneBox).length >= 2) {
    const phoneKids = (n.c ?? []).filter(isPhoneBox);
    const existing = phoneKids.map((k) => k.k === "box" ? k.cls : undefined).find(Boolean);
    let cls = existing;
    if (!cls) {
      state.i += 1;
      cls = state.i % 2 === 1 ? "lp-card-left" : "lp-card-right";
    }
    return { ...n, cls, c: (n.c ?? []).map((k) => (isPhoneBox(k) ? { ...k, cls: undefined } : k)) };
  }
  // A phone is tagged as a whole; its children are not visited, so nested screens are not tagged separately.
  if (isPhoneBox(n)) {
    if (n.cls) return n;
    state.i += 1;
    return { ...n, cls: state.i % 2 === 1 ? "lp-card-left" : "lp-card-right" };
  }
  return { ...n, c: (n.c ?? []).map((k) => tagPhones(k, state)) };
}

type BoxNode = Extract<LNode, { k: "box" }>;
const hero = t.children[0] as BoxNode;
const header = hero.c?.find((c): c is BoxNode => c.k === "box" && c.s.height === "90px" && c.s.width === "1440px");
const heroRest: BoxNode = header ? { ...hero, c: hero.c!.filter((c) => c !== header) } : hero;

// Background lines are lifted out of the hero so they can run across the full browser width.
// They are still clipped to the hero height.
const ESCAPE_SRC = "/landing/2376-1281.svg";
const escaped = (heroRest.c ?? []).filter((c) => c.k === "img" && c.src === ESCAPE_SRC);
// The full-width background layer already paints the hero colour, so drop the hero box background
// here; otherwise it would cover the lines band.
const { background: _heroBg, ...heroStyle } = heroRest.s;
// Hero text block fades in from the left; the phone block fades in from the right.
// The phone picture inside the right-hand block gets the pointer-tilt class.
const tiltPhone = (b: BoxNode): BoxNode => ({
  ...b,
  c: b.c?.map((ch): LNode => (ch.k === "box" && String(ch.s.backgroundImage ?? "").includes("top-phone") ? { ...ch, cls: "hero-tilt" } : ch)),
});
const heroChildren = (heroRest.c ?? [])
  .filter((c) => !escaped.includes(c))
  .map((c): LNode => (c.k === "box" ? (parseFloat(String(c.s.left)) < 500 ? { ...c, cls: "lp-fade-left" } : tiltPhone({ ...c, cls: "lp-fade-right" })) : c))
  .map((c) => tagCard(tagCard(c, "Contribution recorded", "lp-float-a").node, "Upcoming payout", "lp-float-b").node);
const heroFinal: BoxNode = { ...heroRest, s: heroStyle, c: heroChildren };
const heroHeight = parseFloat(String(hero.s.height));
// The two mode cards in "Manage Committees Your Way": Only Me fades in from the left, Public from the right.
// Every two-card section: the first card fades in from the left, the second from the right.
const CARD_PAIRS: [string, string][] = [
  ["/landing/2385-165.png", "/landing/2385-170.png"], // Manage Committees Your Way
  ["/landing/2390-221.png", "/landing/2389-196.png"], // Manage Registered Members / Add Members from Contacts
  ["/landing/2390-229.png", "/landing/2390-236.png"], // Automatic / Manual Payout Order
];
// Dark info cards that float up and down slowly, found by their title.
const FLOAT_CARDS: [string, string][] = [
  ["Contribution Records", "lp-hover-card"],
  ["Committee Cycle", "lp-hover-card"],
  ["Upcoming Payouts", "lp-hover-card"],
  // Dashboard cards: lift and shadow on hover.
  ["Ongoing Committees", "lp-hover-card"],
  ["Upcoming Committees", "lp-hover-card"],
  ["Next Contribution", "lp-hover-card"],
  // "Why Choose" cards and the offline cards.
  ["Easy Committee Management", "lp-hover-card"],
  ["Flexible Committee Modes", "lp-hover-card"],
  ["Custom Payout Order", "lp-hover-card"],
  ["Offline Record Management", "lp-hover-card"],
  ["Helpful Payment Reminders", "lp-hover-card"],
  ["Multiple Committee Tracking", "lp-hover-card"],
  ["Offline Record Access", "lp-hover-card"],
  ["Manage Records on the Go", "lp-hover-card"],
];
function tagFloatCards(n: LNode): LNode {
  if (n.k !== "box") return n;
  if ((n.s.width === "434px" && n.s.height === "208px") || (n.s.width === "658px" && n.s.height === "168px")) {
    const hit = FLOAT_CARDS.find(([phrase]) => textOf(n).includes(phrase));
    if (hit) return { ...n, cls: hit[1] };
  }
  return { ...n, c: (n.c ?? []).map(tagFloatCards) };
}

const modeSections = t.children.slice(1).map((s) => {
  const paired = CARD_PAIRS.reduce<LNode>(
    (node, [left, right]) => tagByImage(tagByImage(node, left, "lp-card-left").node, right, "lp-card-right").node,
    s,
  );
  return tagPhones(tagFloatCards(paired), { i: 0 });
});
// Contact us button: the arrow sits closer to the text, and moves forward when the button is hovered.
// Marks every text node in the navbar so the header overrides apply only there.
function markHeader(n: LNode): LNode {
  if (n.k === "text") return { ...n, inHeader: true };
  if (n.k === "img") return n;
  return { ...n, c: (n.c ?? []).map(markHeader) };
}

function tagCta(n: LNode): LNode {
  if (n.k !== "box") return n;
  const isButton = n.s.width === "154px" && n.s.height === "48px";
  const isArrow = n.s.width === "20px" && n.s.height === "20px" && String(n.s.transform ?? "").includes("rotate");
  const s = isArrow ? { ...n.s, left: "68px" } : n.s;
  return { ...n, s, cls: isButton ? "lp-cta" : isArrow ? "lp-cta-arrow" : n.cls, c: (n.c ?? []).map(tagCta) };
}

// Replaces the generated FAQ question list (the 1012x1117 box in the 1340x1202 FAQ container) with the accordion.
function replaceFaq(n: LNode): LNode {
  if (n.k !== "box") return n;
  if (n.s.width === "1340px" && n.s.height === "1202px") {
    // The whole FAQ block (heading + accordion) becomes the shared FaqSection component.
    return { k: "custom", s: n.s, kind: "faq" };
  }
  return { ...n, c: (n.c ?? []).map(replaceFaq) };
}

// The three dark dashboard cards (Contribution Records, Committee Cycle, Upcoming Payouts) are images. They float.
const FLOAT_IMAGES: Record<string, string> = {
  "/landing/2392-326.svg": "lp-float-a",
  "/landing/2392-388.svg": "lp-float-b",
  "/landing/2392-444.svg": "lp-float-a",
};
function tagFloatImages(n: LNode): LNode {
  if (n.k === "img") {
    const cls = FLOAT_IMAGES[n.src];
    return cls ? ({ ...n, cls } as LNode) : n;
  }
  if (n.k === "text") return n;
  return { ...n, c: (n.c ?? []).map(tagFloatImages) };
}

// The download panel and the footer are shared components too (their layers and background band stay in the tree).
function replaceSharedBlocks(n: LNode): LNode {
  if (n.k !== "box") return n;
  if (n.s.width === "1257px" && n.s.height === "287px") return { k: "custom", s: n.s, kind: "cta" };
  if (n.s.width === "1440px" && n.s.height === "403px" && n.s.background) return { k: "custom", s: n.s, kind: "footer" };
  return n;
}

const sectionsUntrimmed = [heroFinal, ...modeSections].map(replaceFaq).map(replaceSharedBlocks).map(tagFloatImages);
// Space under the three-step section (desktop frame): its panel is shorter and everything below it moves up.
const STEPS_TRIM = 60;
const stepsTop = (() => {
  const steps = sectionsUntrimmed.find((s) => textOf(s).includes("Simple Steps"));
  return steps ? parseFloat(String(steps.s.top)) : Infinity;
})();
const trimmedTop = (top: number) => (top > stepsTop ? top - STEPS_TRIM : top);
const sections: LNode[] = sectionsUntrimmed.map((s) => {
  const top = parseFloat(String(s.s.top));
  if (top === stepsTop) return { ...s, s: { ...s.s, height: `${parseFloat(String(s.s.height)) - STEPS_TRIM}px` } } as LNode;
  if (top > stepsTop) return { ...s, s: { ...s.s, top: `${trimmedTop(top)}px` } } as LNode;
  return s;
});

// Replaces the text of any block that has a saved override (set in /admin/content/home-text).
function mapText(n: LNode, ov: Record<string, string>): LNode {
  if (n.k === "text") {
    const t = n.runs.map((r) => r.x).join("").trim();
    return t && ov[t] !== undefined ? { ...n, runs: [{ x: ov[t] }] } : n;
  }
  if (n.k === "img") return n;
  return { ...n, c: n.c?.map((c) => mapText(c, ov)) } as LNode;
}

// Tablet and mobile (below 1440px, where the desktop frame does not fit): the same sections, text and images,
// stacked as one column in reading order. Phone mockup text is left out, since it is part of the screenshots.
type Block =
  | { kind: "text"; x: number; y: number; h: number; w: number; node: Extract<LNode, { k: "text" }> }
  // backdrop: a lavender circle shown behind the image on mobile (the hero phone).
  | { kind: "img"; x: number; y: number; h: number; w: number; src: string; backdrop?: string }
  | { kind: "store"; x: number; y: number; h: number; w: number; href: string; label: string; src: string }
  | { kind: "custom"; x: number; y: number; h: number; w: number; which: "cta" | "footer" | "faq" }
  | { kind: "band"; x: number; y: number; h: number; w: number; bg: string; radius?: string; items: Block[]; phone?: boolean }
  | { kind: "card"; x: number; y: number; h: number; w: number; src: string; items: Block[] }
  | { kind: "stores"; x: number; y: number; h: number; w: number; items: Block[] }
  // A row of narrow columns (such as the hero stats) kept side by side on mobile.
  | { kind: "grid"; x: number; y: number; h: number; w: number; cols: Block[][] }
  // Wider columns (such as the three steps) kept together: each column stacks as one unit.
  | { kind: "group"; x: number; y: number; h: number; w: number; cols: Block[][] };

const num = (v: unknown) => (typeof v === "number" ? v : parseFloat(String(v ?? ""))) || 0;
const isSolidColor = (bg: unknown): bg is string => typeof bg === "string" && !/url\(|gradient|transparent|,\s*0\)/.test(bg);

function hasText(blocks: Block[]): boolean {
  return blocks.some(
    (b) =>
      b.kind === "text" ||
      (b.kind === "band" && hasText(b.items)) ||
      ((b.kind === "grid" || b.kind === "group") && b.cols.some(hasText)),
  );
}

function toBlocks(n: LNode, ox: number, oy: number, inPhone: boolean): Block[] {
  const x = ox + num(n.s.left);
  const y = oy + num(n.s.top);
  const w = num(n.s.width);
  const h = num(n.s.height);
  if (n.k === "custom") return [{ kind: "custom", x, y, h, w, which: n.kind ?? "faq" }];
  // The floating hero info cards ("Upcoming payout", "Contribution recorded") are desktop-only decoration.
  if (n.k === "box" && /\blp-float-[ab]\b/.test(n.cls ?? "")) return [];
  if (n.k === "img") {
    // Background lines, full-width decoration and large decorative SVG blobs are left out of the stack.
    if (n.src === ESCAPE_SRC || w > 1000 || (n.src.endsWith(".svg") && w >= 400)) return [];
    return [{ kind: "img", x, y, h, w, src: n.src }];
  }
  if (n.k === "text") {
    const txt = n.runs.map((r) => r.x).join("").trim();
    return !n.inHeader && !inPhone && txt ? [{ kind: "text", x, y, h, w, node: n }] : [];
  }
  const store = storeLink(n);
  if (store) {
    const src = String(n.s.backgroundImage).match(/\/landing\/[^"')]+\.png/)?.[0] ?? "";
    return [{ kind: "store", x, y, h, w, href: store.href, label: store.label, src }];
  }
  // Phone screenshots are background images on tall boxes. On mobile they are shown as images, not dropped.
  if (!inPhone && isPhoneBox(n)) {
    const src = String(n.s.backgroundImage).match(/\/landing\/[^"')]+\.(png|svg)/)?.[0];
    if (src) return [{ kind: "img", x, y, h, w, src }];
  }
  const phone = inPhone || isPhoneBox(n);
  // A row of three or more narrow columns that all start at the same height (the hero stats) stays a row on mobile.
  const rowKids = n.c ?? [];
  if (!phone && rowKids.length >= 2 && rowKids.every((k) => k.k === "box")) {
    const tops = rowKids.map((k) => num(k.s.top));
    const widths = rowKids.map((k) => num(k.s.width));
    if (Math.max(...tops) - Math.min(...tops) <= 2) {
      const cols = rowKids.map((k) => toBlocks(k, x, y, false));
      if (cols.every(hasText)) {
        // Narrow columns stay side by side; wider ones (such as the three steps) stack as whole groups, one per column.
        if (widths.every((cw) => cw > 0 && cw <= 300)) return [{ kind: "grid", x, y, h, w, cols }];
        return [{ kind: "group", x, y, h, w, cols }];
      }
    }
  }
  const allKids = n.c ?? [];
  // A wrapper holding a phone frame and its screen: keep only the larger screenshot so they do not stack.
  const phoneKids = !inPhone && !n.s.background ? allKids.filter(isPhoneBox) : [];
  const kids =
    phoneKids.length >= 2
      ? [...allKids.filter((k) => !phoneKids.includes(k)), phoneKids.reduce((a, b) => (num(b.s.width) * num(b.s.height) > num(a.s.width) * num(a.s.height) ? b : a))]
      : allKids;
  // On large screens the hero phone sits on a lavender circle. Mobile keeps that circle as a backdrop behind the phone.
  const hasCircle = kids.some((k) => k.k === "img" && k.src === CIRCLE_SRC);
  const childBlocks = kids
    .flatMap((c) => toBlocks(c, x, y, phone))
    .map((b): Block => (hasCircle && b.kind === "img" && b.src.includes("top-phone") ? { ...b, backdrop: CIRCLE_SRC } : b));
  // A coloured panel keeps its colour, so its text stays readable once it is stacked.
  // Panels with no text are decoration (such as the lavender circle behind the hero), so they are dropped.
  // A coloured panel that holds a phone screenshot (the mode cards) is kept too, so the screenshot keeps its panel.
  const holdsPhone = childBlocks.some((b) => b.kind === "img" && b.w >= 200);
  if (!phone && isSolidColor(n.s.background) && kids.length && (hasText(childBlocks) || holdsPhone)) {
    return [{ kind: "band", x, y, h, w, bg: n.s.background, radius: n.s.borderRadius as string | undefined, items: childBlocks, phone: holdsPhone }];
  }
  return childBlocks;
}

function mobileFont(px: number) {
  // Mobile text never goes below 12px, so small labels stay readable.
  if (px > 0 && px < 12) return 12;
  if (px >= 60) return 40;
  if (px >= 36) return 34;
  if (px >= 28) return 26;
  if (px >= 20) return 18;
  if (px >= 15) return 15;
  return px;
}

const RUN_STYLE_KEYS = ["color", "fontWeight", "fontStyle", "fontFamily", "textDecoration"];
function runStyle(s?: Style): React.CSSProperties {
  const out: Record<string, string | number> = {};
  for (const k of RUN_STYLE_KEYS) if (s && s[k] !== undefined) out[k] = s[k];
  return out as React.CSSProperties;
}

// Dark cards are an SVG background with text placed over it. Text and small images that sit inside a card's
// bounds are grouped with that card, so they stay on its dark background instead of landing on the white page.
function groupCards(blocks: Block[]): Block[] {
  const cards = blocks.filter((b): b is Extract<Block, { kind: "img" }> => b.kind === "img" && b.src.endsWith(".svg") && !b.src.includes("top-phone") && b.w >= 150 && b.h >= 100);
  if (!cards.length) return blocks;
  const inside = (b: Block, c: Extract<Block, { kind: "img" }>) =>
    b.x >= c.x - 2 && b.x + b.w <= c.x + c.w + 2 && b.y >= c.y - 2 && b.y + b.h <= c.y + c.h + 2;
  const taken = new Set<Block>();
  const out: Block[] = [];
  for (const b of blocks) {
    if (taken.has(b)) continue;
    const card = cards.find((c) => c === b);
    if (!card) {
      out.push(b);
      continue;
    }
    const items = blocks.filter((o) => o !== card && (o.kind === "text" || o.kind === "img") && inside(o, card));
    items.forEach((o) => taken.add(o));
    out.push({ kind: "card", x: card.x, y: card.y, h: card.h, w: card.w, src: card.src, items });
  }
  return out.filter((b) => !taken.has(b));
}

// Store badges that follow each other are shown side by side in one row, not stacked.
function groupStores(sorted: Block[]): Block[] {
  const out: Block[] = [];
  for (const b of sorted) {
    const last = out[out.length - 1];
    if (b.kind === "store" && last && last.kind === "stores") {
      last.items.push(b);
    } else if (b.kind === "store") {
      out.push({ kind: "stores", x: b.x, y: b.y, h: b.h, w: b.w, items: [b] });
    } else {
      out.push(b);
    }
  }
  return out;
}

function Flow({ blocks, depth, center = false }: { blocks: Block[]; depth: number; center?: boolean }) {
  const items = groupStores([...groupCards(blocks)].sort((a, b) => a.y - b.y || a.x - b.x));
  let bottom: number | null = null;
  return (
    <>
      {items.map((b, i) => {
        const gap = bottom === null ? 0 : Math.min(64, Math.max(0, (b.y - bottom) * 0.6));
        const fontPx = b.kind === "text" ? num(b.node.s.fontSize) : 0;
        bottom = Math.max(bottom ?? 0, b.y + (b.kind === "text" ? b.h || fontPx * 1.5 : b.h));
        if (b.kind === "text") {
          const n = b.node;
          const size = mobileFont(fontPx);
          // Headings and wide centred lines stay centred; small text in narrow columns (such as the three steps) reads left.
          // These headings and text blocks are left-aligned on mobile.
          // Headings and descriptions shown centred on mobile.
          const txt = n.runs.map((r) => r.x).join("");
          const forcedCentre = ["Create a Savings", "Manage All Your Committees", "Keep your committee records organized", "Manage Committees Your Way", "Committee Record offers two", "Add & Manage Committee Members", "Keep your committee members organized", "Flexible Committee", "Organize your committee receiving schedule", "Track Committee Contributions", "Keep track of member contributions", "Stay Updated with", "Keeping track of different committee dates", "One Committee Management App", "Savings committees are known by", "Why Choose Committee Record", "Committee Record combines essential"].some((p) => txt.includes(p));
          // Headings and descriptions kept left-aligned on mobile.
          const leftHeading = ["Kameti and Bachat", "Traditional savings arrangements commonly", "ROSCA and Savings", "A Rotating Savings and Credit", "Susu, Tanda", "Traditional savings arrangements known across"].some((p) => txt.includes(p));
          // The "Committee Dashboard" caption under its phone is centred.
          const centreCaption = ["Committee Dashboard", "Create Committee", "Add Members", "Payout Order", "Notifications", "Committee Progress"].includes(n.runs.map((r) => r.x).join("").trim());
          const centred = centreCaption || forcedCentre || (!leftHeading && (center || (b.w > 0 && Math.abs(b.x + b.w / 2 - 720) < 240 && (size >= 26 || b.w >= 600))));
          return (
            <div
              key={i}
              style={{
                // The "Create a Savings Committee" heading gets space below it, before its subtitle.
                marginBottom: n.runs.map((r) => r.x).join("").includes("Create a Savings") ? 20 : n.runs.map((r) => r.x).join("").includes("Who Is Committee Record") ? 40 : undefined,
                // The "Committee Record is designed for people who" description gets space above it, below the phone.
                ...(n.runs.map((r) => r.x).join("").includes("Committee Record is designed for") ? { paddingTop: 40 } : {}),
                ...(n.runs.map((r) => r.x).join("").includes("Committee Record combines essential") ? { paddingTop: 16 } : {}),
                // Section headings (large text after other content) get extra space above them.
                // "Manage Committees Your Way" follows the steps panel, which already has its own space, so it gets none.
                marginTop: /Susu, Tanda/.test(n.runs.map((r) => r.x).join(""))
                  ? gap + 64
                  : /ROSCA and Savings/.test(n.runs.map((r) => r.x).join(""))
                    ? gap + 64
                    : /Kameti and Bachat/.test(n.runs.map((r) => r.x).join(""))
                    ? gap + 88
                    : gap > 0 && size >= 26
                    ? gap + (n.runs.map((r) => r.x).join("").trim() === "Manage Committees Your Way" ? 0 : 48)
                    : gap,
                fontSize: size || undefined,
                lineHeight: `${Math.round(size * (size >= 26 ? 1.15 : 1.5))}px`,
                fontWeight: n.s.fontWeight as React.CSSProperties["fontWeight"],
                fontFamily: n.s.fontFamily as string | undefined,
                color: n.s.color as string | undefined,
                textAlign: centred ? "center" : "left",
                // The hero heading gets space above it (below the phone) and below it (before the copy).
                ...(/^Committee Management App for Group Savings$/.test(n.runs.map((r) => r.x).join("").trim()) ? { marginTop: 40, marginBottom: 40 } : {}),
              }}
            >
              {n.runs.map((r, j) => (
                <span key={j} style={runStyle(r.s)}>{r.x}</span>
              ))}
            </div>
          );
        }
        if (b.kind === "img" && b.backdrop) {
          return (
            <div key={i} className="relative mx-auto" style={{ marginTop: gap, width: 420, maxWidth: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.backdrop} alt="" aria-hidden="true" className="pointer-events-none absolute" style={{ left: "6.5%", top: "3%", width: "83%" }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} alt="" loading="lazy" className="relative mx-auto block h-auto" style={{ width: "86%" }} />
            </div>
          );
        }
        if (b.kind === "img") {
          const small = b.w > 0 && b.w < 120;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={b.src}
              alt=""
              loading="lazy"
              // Small icons sit on the left, like the card text; large images are centred.
              className={small ? "block h-auto" : "mx-auto block h-auto max-w-full"}
              style={{ marginTop: gap, width: small ? b.w : "100%", maxWidth: small ? b.w : Math.min(b.w || 420, 420) }}
            />
          );
        }
        if (b.kind === "group") {
          // The three-step group gets space below it on mobile, before the next section.
          const isSteps = b.cols.some((col) => col.some((c) => c.kind === "text" && c.node.runs.map((r) => r.x).join("").includes("Enter Committee Details")));
          return (
            <div key={i} style={{ marginTop: gap, marginBottom: isSteps ? 64 : undefined }}>
              {b.cols.map((col, j) => (
                <div key={j} style={{ marginTop: j === 0 ? 0 : 36 }}>
                  <Flow blocks={col} depth={depth + 1} />
                </div>
              ))}
            </div>
          );
        }
        if (b.kind === "grid") {
          return (
            <div key={i} className="grid gap-3" style={{ marginTop: gap + 10, gridTemplateColumns: `repeat(${b.cols.length}, minmax(0, 1fr))` }}>
              {b.cols.map((col, j) => (
                <div key={j}>
                  <Flow blocks={col} depth={depth + 1} center />
                </div>
              ))}
            </div>
          );
        }
        if (b.kind === "stores") {
          return (
            <div key={i} className="flex flex-wrap items-center justify-center gap-3" style={{ marginTop: gap + 24 }}>
              {b.items.map((s, j) =>
                s.kind === "store" ? (
                  <a key={j} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt="" className="block" style={{ width: 160, height: 48, objectFit: "contain" }} />
                  </a>
                ) : null,
              )}
            </div>
          );
        }
        if (b.kind === "store") {
          return (
            <a key={i} href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.label} className="mx-auto block w-fit" style={{ marginTop: gap }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} alt="" className="block" style={{ width: 160, height: 48, objectFit: "contain" }} />
            </a>
          );
        }
        if (b.kind === "card") {
          // Items are placed by their position inside the card, as percentages, so they scale with the image.
          const pct = (v: number, total: number) => `${(v / total) * 100}%`;
          return (
            <div key={i} className="relative mx-auto" style={{ marginTop: gap, width: Math.min(b.w, 420), maxWidth: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} alt="" loading="lazy" className="block h-auto w-full" />
              {b.items.map((it, j) =>
                it.kind === "text" ? (
                  <div
                    key={j}
                    className="absolute"
                    style={{
                      left: pct(it.x - b.x, b.w),
                      top: pct(it.y - b.y, b.h),
                      width: pct(it.w, b.w),
                      // Single-line labels keep one line, so they are not squeezed by the desktop width.
                      whiteSpace: it.h <= num(it.node.s.fontSize) * 1.8 ? "nowrap" : undefined,
                      fontSize: mobileFont(num(it.node.s.fontSize)) || undefined,
                      lineHeight: 1.3,
                      fontWeight: it.node.s.fontWeight as React.CSSProperties["fontWeight"],
                      fontFamily: it.node.s.fontFamily as string | undefined,
                      color: it.node.s.color as string | undefined,
                    }}
                  >
                    {it.node.runs.map((r, k) => (
                      <span key={k} style={runStyle(r.s)}>{r.x}</span>
                    ))}
                  </div>
                ) : it.kind === "img" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={j}
                    src={it.src}
                    alt=""
                    className="absolute"
                    style={{ left: pct(it.x - b.x, b.w), top: pct(it.y - b.y, b.h), width: pct(it.w, b.w) }}
                  />
                ) : null,
              )}
            </div>
          );
        }
        if (b.kind === "custom") {
          const content = b.which === "cta" ? <AppDownloadCta /> : b.which === "footer" ? <AppFooter /> : <FaqSection />;
          return (
            <div key={i} className="relative left-1/2 w-screen -translate-x-1/2" style={{ marginTop: gap }}>
              {content}
            </div>
          );
        }
        return (
          // Phone cards use a light tint so the panel shows against the white page.
          <div key={i} className={depth === 0 ? "-mx-6 px-6 py-10" : "p-5"} style={{ marginTop: gap, background: b.phone && /251, 250, 255/.test(b.bg) ? "#f1eefc" : b.bg, borderRadius: b.radius }}>
            <Flow blocks={b.items} depth={depth + 1} />
          </div>
        );
      })}
    </>
  );
}

// Desktop only: extra space above the "Manage All Your Committees in One Place" section. Everything from that
// section down moves by the same amount. The mobile flow is not affected.
const DESKTOP_HEADING_GAP = 60;
const headingTop = parseFloat(
  String(sectionsUntrimmed.find((s) => textOf(s).includes("Manage All Your Committees in One Place"))?.s.top ?? Infinity),
);
const desktopShiftFor = (top: number) => (top >= headingTop ? DESKTOP_HEADING_GAP : 0);
const desktopTop = (top: number) => trimmedTop(top) + desktopShiftFor(trimmedTop(top));
function shiftDesktop(n: LNode): LNode {
  const top = parseFloat(String(n.s.top));
  const d = desktopShiftFor(top);
  return d ? ({ ...n, s: { ...n.s, top: `${top + d}px` } } as LNode) : n;
}

export default function FigmaLanding({ overrides = {}, navLabels }: { overrides?: Record<string, string>; navLabels?: NavLabels }) {
  const view = Object.keys(overrides).length ? sections.map((s) => mapText(s, overrides)) : sections;
  const stacked = view.flatMap((s) => toBlocks(s, 0, 0, false));
  return (
    <>
      <Reveal />
      <HeroMotion />
      <style dangerouslySetInnerHTML={{ __html: "@media (prefers-reduced-motion: no-preference) {\n  @keyframes lp-rise { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }\n  .lp-mock { animation: lp-rise 0.9s ease-out both; }\n  @keyframes lp-from-left { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }\n  @keyframes lp-from-right { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }\n  @keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }\n  .lp-float-a { animation: lp-float 5s ease-in-out infinite; }\n  .lp-float-b { animation: lp-float 6s ease-in-out 1.2s infinite; }\n  .lp-fade-left { animation: lp-from-left 1s ease-out both; }\n  .lp-fade-right { animation: lp-from-right 1s ease-out 0.15s both; }\n  .lp-card-left { animation: lp-from-left 1s ease-out both; }\n  .lp-card-right { animation: lp-from-right 1s ease-out both; }\n  [data-reveal]:not(.lp-in) { animation-play-state: paused; }\n}\n.lp-hover-card { transition: translate 0.35s ease, box-shadow 0.35s ease; }\n.lp-hover-card:hover { translate: 0 -8px; box-shadow: 0 20px 40px -24px rgba(91, 79, 214, 0.45); }\n.lp-store-badge { transition: translate 0.3s ease, box-shadow 0.3s ease; }\n.lp-store-badge:hover { translate: 0 -4px; box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.55); }\n.lp-cta-arrow { transition: translate 0.3s ease; }\n.lp-cta:hover .lp-cta-arrow { translate: 6px 0; }" }} />
      <SiteNav overlay labels={navLabels} />
      {/* The whole design scales to the browser width on desktop; background layers span the full frame. */}
      <div className="hidden min-[1440px]:block">
      <ScaleToWidth designWidth={t.width} designHeight={t.height - STEPS_TRIM + DESKTOP_HEADING_GAP}>
        {t.children.map((child, i) =>
          child.k === "box" && child.s.width === "1440px" && child.s.background ? (
            <div
              key={"bg" + i}
              aria-hidden
              className="absolute left-0 right-0"
              style={{
                top: `${desktopTop(parseFloat(String(child.s.top)))}px`,
                height: `${parseFloat(String(child.s.height)) - (parseFloat(String(child.s.top)) === stepsTop ? STEPS_TRIM : 0)}px`,
                background: child.s.background,
                pointerEvents: "none",
              }}
            />
          ) : null,
        )}
        {/* Full-width band for the hero background lines, clipped to the hero height */}
        <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: heroHeight }}>
          {escaped.map((n, i) =>
            n.k === "img" ? (
              <Node
                key={"esc" + i}
                n={{ ...n, s: { ...n.s, left: `calc(50% - 720px + ${String(n.s.left)})` } }}
              />
            ) : null,
          )}
        </div>
        <div className="relative" style={{ width: t.width, height: t.height - STEPS_TRIM + DESKTOP_HEADING_GAP }}>
          {view.map((child, i) => (
            <Node key={i} n={shiftDesktop(child)} />
          ))}
        </div>
      </ScaleToWidth>
      </div>
      <div className="px-6 pb-4 pt-[110px] min-[1440px]:hidden">
        <Flow blocks={stacked} depth={0} />
      </div>
    </>
  );
}

// Mobile and tablet version of the same section: its text, cards and images stacked in one column.
export function TraditionsSectionMobile() {
  const section = t.children[6] as BoxNode;
  const node = tagFloatImages({ ...section, s: { ...section.s, left: "0px", top: "0px" } });
  return <Flow blocks={toBlocks(node, 0, 0, false)} depth={0} />;
}

// The "One Committee Management App for Different Savings Traditions" section, rendered exactly as on the landing page.
// Used by the Solutions page so both pages show the same design.
export function TraditionsSection() {
  const section = t.children[6] as BoxNode;
  const node = tagFloatImages({ ...section, s: { ...section.s, left: "0px", top: "0px" } });
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "@keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }\n.lp-float-a { animation: lp-float 5s ease-in-out infinite; }\n.lp-float-b { animation: lp-float 6s ease-in-out 1.2s infinite; }" }} />
      <ScaleToWidth designWidth={parseFloat(String(section.s.width))} designHeight={parseFloat(String(section.s.height))}>
        <div className="relative" style={{ width: parseFloat(String(section.s.width)), height: parseFloat(String(section.s.height)) }}>
          <Node n={node} />
        </div>
      </ScaleToWidth>
    </>
  );
}
