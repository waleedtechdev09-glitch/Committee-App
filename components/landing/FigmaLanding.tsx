import { Fragment } from "react";
import Link from "next/link";
import tree from "./landing-tree.json";
import { boxOverrides, headerTextOverrides, imageOverrides } from "./overrides";
import SiteNav, { type NavLabels } from "@/components/SiteNav";
import Reveal from "./Reveal";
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
function fitText(style: Style): Style {
  const fs = style.fontSize;
  if (typeof fs !== "string" || !fs.endsWith("px")) return style;
  return { ...style, fontSize: `calc(${parseFloat(fs)}px * var(--lp-fk, 1))` };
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
function Node({ n, inPhone = false }: { n: LNode; inPhone?: boolean }) {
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
        <div style={fitText({ ...n.s, ...extra }) as React.CSSProperties}>
          <CountUp to={50} suffix="K+" />
        </div>
      );
    }
    // One block holds all runs so they flow inline and wrap together
    const label = (
      <span style={{ display: "block" }}>
        {n.runs.map((r, i) =>
          r.s ? (
            <span key={i} style={fitText(r.s) as React.CSSProperties}>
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
  const children = n.c?.map((child, i) => <Node key={i} n={child} inPhone={inPhone || isPhoneBox(n) || (n.cls ?? "").includes("lp-card")} />);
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
function isPhoneBox(n: LNode): boolean {
  return n.k === "box" && typeof n.s.backgroundImage === "string" && /\.png/.test(n.s.backgroundImage) && parseFloat(String(n.s.height)) >= 400;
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
const heroChildren = (heroRest.c ?? [])
  .filter((c) => !escaped.includes(c))
  .map((c): LNode => (c.k === "box" ? { ...c, cls: parseFloat(String(c.s.left)) < 500 ? "lp-fade-left" : "lp-fade-right" } : c))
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

const sections = [heroFinal, ...modeSections].map(replaceFaq).map(replaceSharedBlocks).map(tagFloatImages);

// Replaces the text of any block that has a saved override (set in /admin/content/home-text).
function mapText(n: LNode, ov: Record<string, string>): LNode {
  if (n.k === "text") {
    const t = n.runs.map((r) => r.x).join("").trim();
    return t && ov[t] !== undefined ? { ...n, runs: [{ x: ov[t] }] } : n;
  }
  if (n.k === "img") return n;
  return { ...n, c: n.c?.map((c) => mapText(c, ov)) } as LNode;
}

export default function FigmaLanding({ overrides = {}, navLabels }: { overrides?: Record<string, string>; navLabels?: NavLabels }) {
  const view = Object.keys(overrides).length ? sections.map((s) => mapText(s, overrides)) : sections;
  return (
    <>
      <Reveal />
      <style dangerouslySetInnerHTML={{ __html: "@media (prefers-reduced-motion: no-preference) {\n  @keyframes lp-rise { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }\n  .lp-mock { animation: lp-rise 0.9s ease-out both; }\n  @keyframes lp-from-left { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }\n  @keyframes lp-from-right { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }\n  @keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }\n  .lp-float-a { animation: lp-float 5s ease-in-out infinite; }\n  .lp-float-b { animation: lp-float 6s ease-in-out 1.2s infinite; }\n  .lp-fade-left { animation: lp-from-left 1s ease-out both; }\n  .lp-fade-right { animation: lp-from-right 1s ease-out 0.15s both; }\n  .lp-card-left { animation: lp-from-left 1s ease-out both; }\n  .lp-card-right { animation: lp-from-right 1s ease-out both; }\n  [data-reveal]:not(.lp-in) { animation-play-state: paused; }\n}\n.lp-hover-card { transition: translate 0.35s ease, box-shadow 0.35s ease; }\n.lp-hover-card:hover { translate: 0 -8px; box-shadow: 0 20px 40px -24px rgba(91, 79, 214, 0.45); }\n.lp-store-badge { transition: translate 0.3s ease, box-shadow 0.3s ease; }\n.lp-store-badge:hover { translate: 0 -4px; box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.55); }\n.lp-cta-arrow { transition: translate 0.3s ease; }\n.lp-cta:hover .lp-cta-arrow { translate: 6px 0; }" }} />
      <SiteNav overlay labels={navLabels} />
      {/* The whole design scales to the browser width on desktop; background layers span the full frame. */}
      <ScaleToWidth designWidth={t.width} designHeight={t.height}>
        {t.children.map((child, i) =>
          child.k === "box" && child.s.width === "1440px" && child.s.background ? (
            <div
              key={"bg" + i}
              aria-hidden
              className="absolute left-0 right-0"
              style={{ top: child.s.top, height: child.s.height, background: child.s.background, pointerEvents: "none" }}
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
        <div className="relative" style={{ width: t.width, height: t.height }}>
          {view.map((child, i) => (
            <Node key={i} n={child} />
          ))}
        </div>
      </ScaleToWidth>
    </>
  );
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
