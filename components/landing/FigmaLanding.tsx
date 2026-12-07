import { Fragment } from "react";
import tree from "./landing-tree.json";
import { boxOverrides, headerTextOverrides, imageOverrides } from "./overrides";
import FixedHeader from "./FixedHeader";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

/* Renders the layout generated from the Figma "Committee" frame by scripts/figma-to-landing.mjs.
 * Regenerate with: FIGMA_TOKEN=... node scripts/figma-to-landing.mjs */

type Style = Record<string, string | number>;
type Run = { x: string; s?: Style };
type LNode =
  | { k: "box"; s: Style; c?: LNode[]; cls?: string }
  | { k: "text"; s: Style; runs: Run[] }
  | { k: "img"; s: Style; src: string };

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

// inPhone: this node sits inside a phone, so it moves with that phone and gets no animation of its own.
function Node({ n, inPhone = false }: { n: LNode; inPhone?: boolean }) {
  if (n.k === "text") {
    const text = n.runs.map((r) => r.x).join("");
    const isHeader = parseFloat(String(n.s.top)) < 100;
    const extra = isHeader ? headerTextOverrides[text] : undefined;
    // The "50K+" stat counts up when it scrolls into view.
    if (text === "50K+") {
      return (
        <div style={{ ...n.s, ...extra } as React.CSSProperties}>
          <CountUp to={50} suffix="K+" />
        </div>
      );
    }
    return (
      <div style={{ ...n.s, ...extra } as React.CSSProperties}>
        {/* One block holds all runs so they flow inline and wrap together */}
        <span style={{ display: "block" }}>
          {n.runs.map((r, i) =>
            r.s ? (
              <span key={i} style={r.s as React.CSSProperties}>
                {r.x}
              </span>
            ) : (
              <span key={i}>{r.x}</span>
            ),
          )}
        </span>
      </div>
    );
  }
  if (n.k === "img") {
    const extra = imageOverrides[n.src];
    const isMockup = !inPhone && /.png$/.test(n.src);
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={n.src} alt="" className={isMockup ? "lp-mock" : undefined} data-reveal={isMockup ? "" : undefined} style={{ ...n.s, ...extra } as React.CSSProperties} />;
  }
  const extra = boxOverrides[`${String(n.s.width)}|${String(n.s.height)}`];
  const isMockupBox = !inPhone && isPhoneBox(n);
  const cls = [isMockupBox ? "lp-mock" : "", n.cls ?? ""].filter(Boolean).join(" ") || undefined;
  const children = n.c?.map((child, i) => <Node key={i} n={child} inPhone={inPhone || isPhoneBox(n) || (n.cls ?? "").includes("lp-card")} />);
  const style = { ...n.s, ...extra } as React.CSSProperties;
  const store = storeLink(n);
  if (store) {
    return (
      <a href={store.href} target="_blank" rel="noopener noreferrer" aria-label={store.label} className={cls} style={style}>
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

// The 90px header sits at the top of the hero. It is lifted out so it can stay fixed while scrolling.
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
  ["Contribution Records", "lp-float-a"],
  ["Committee Cycle", "lp-float-b"],
  ["Upcoming Payouts", "lp-float-a"],
];
function tagFloatCards(n: LNode): LNode {
  if (n.k !== "box") return n;
  if (n.s.width === "434px" && n.s.height === "208px") {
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
const sections = [heroFinal, ...modeSections];

export default function FigmaLanding() {
  return (
    <>
      <Reveal />
      <style dangerouslySetInnerHTML={{ __html: "@media (prefers-reduced-motion: no-preference) {\n  @keyframes lp-rise { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }\n  .lp-mock { animation: lp-rise 0.9s ease-out both; }\n  @keyframes lp-from-left { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }\n  @keyframes lp-from-right { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }\n  @keyframes lp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }\n  .lp-float-a { animation: lp-float 5s ease-in-out infinite; }\n  .lp-float-b { animation: lp-float 6s ease-in-out 1.2s infinite; }\n  .lp-fade-left { animation: lp-from-left 1s ease-out both; }\n  .lp-fade-right { animation: lp-from-right 1s ease-out 0.15s both; }\n  .lp-card-left { animation: lp-from-left 1s ease-out both; }\n  .lp-card-right { animation: lp-from-right 1s ease-out both; }\n  [data-reveal]:not(.lp-in) { animation-play-state: paused; }\n}" }} />
      {header && (
        <FixedHeader>
          <div className="relative mx-auto" style={{ width: 1440, height: 90 }}>
            <Node n={header} />
          </div>
        </FixedHeader>
      )}
      {/* Full-width container: background layers span the whole page width (no 100vw, so no scrollbar gap) */}
      <div className="relative w-full" style={{ height: t.height }}>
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
        <div className="relative mx-auto" style={{ width: t.width, height: t.height }}>
          {sections.map((child, i) => (
            <Node key={i} n={child} />
          ))}
        </div>
      </div>
    </>
  );
}
