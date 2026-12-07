// Converts a Figma frame into a positioned layout tree + exported assets.
//
// Usage (token is read from the environment, never stored in the repo):
//   FIGMA_TOKEN=... node scripts/figma-to-landing.mjs
//
// Writes:
//   components/landing/landing-tree.json   layout tree (positions, colours, fonts, text runs)
//   public/landing/*.png | *.svg           exported images and vector icons

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const FILE_KEY = "AjPkGJpdREOPDjDcZivYcN";
const ROOT_ID = "2370:6"; // "Committee" landing frame (1440 wide)
const TOKEN = process.env.FIGMA_TOKEN;
if (!TOKEN) {
  console.error("Set FIGMA_TOKEN in the environment first.");
  process.exit(1);
}

const ROOT_DIR = process.cwd(); // run from the project root
const PUBLIC_DIR = path.join(ROOT_DIR, "public", "landing");
const TREE_FILE = path.join(ROOT_DIR, "components", "landing", "landing-tree.json");

const api = async (url) => {
  const res = await fetch(url, { headers: { "X-Figma-Token": TOKEN } });
  if (!res.ok) throw new Error(`Figma API ${res.status} for ${url}`);
  return res.json();
};

const VECTOR_TYPES = new Set(["VECTOR", "GROUP", "BOOLEAN_OPERATION", "ELLIPSE", "LINE", "STAR", "REGULAR_POLYGON"]);
const FONT_VARS = {
  Manrope: "var(--f-manrope), sans-serif",
  "DM Sans": "var(--f-dmsans), sans-serif",
  "Plus Jakarta Sans": "var(--f-jakarta), sans-serif",
  Inter: "var(--font-inter), sans-serif",
};
const fontFamily = (name) => FONT_VARS[name] ?? "var(--font-inter), sans-serif"; // SF Pro etc. fall back to Inter

const px = (v) => `${round(v)}px`;
const round = (v) => Math.round(v * 100) / 100;
const rgba = (c, opacity = 1) =>
  `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${round((c.a ?? 1) * opacity)})`;
const visible = (p) => p.visible !== false;

const jobs = new Map(); // assetName -> { id, format }
const assetFor = (id, format) => {
  const name = `${id.replace(":", "-")}.${format}`;
  jobs.set(name, { id, format });
  return `/landing/${name}`;
};

const subtreeHas = (n, pred) => pred(n) || (n.children ?? []).some((c) => visible(c) && subtreeHas(c, pred));
const hasText = (n) => subtreeHas(n, (x) => x.type === "TEXT");
const hasImage = (n) => subtreeHas(n, (x) => (x.fills ?? []).some((f) => visible(f) && f.type === "IMAGE"));

function fillBackground(node) {
  const fills = (node.fills ?? []).filter(visible).filter((f) => f.type !== "IMAGE");
  if (!fills.length) return null;
  const layers = fills.map((f) => {
    if (f.type === "SOLID") return rgba(f.color, f.opacity ?? 1);
    if (f.type === "GRADIENT_LINEAR" && f.gradientHandlePositions) {
      const [h0, h1] = f.gradientHandlePositions;
      const w = node.size?.x ?? node.absoluteBoundingBox.width;
      const h = node.size?.y ?? node.absoluteBoundingBox.height;
      const dx = (h1.x - h0.x) * w;
      const dy = (h1.y - h0.y) * h;
      const angle = round((Math.atan2(dx, -dy) * 180) / Math.PI);
      const stops = f.gradientStops.map((s) => `${rgba(s.color)} ${round(s.position * 100)}%`).join(", ");
      return `linear-gradient(${angle}deg, ${stops})`;
    }
    return null;
  }).filter(Boolean);
  return layers.length ? layers.reverse().join(", ") : null;
}

function shadows(node) {
  const list = (node.effects ?? []).filter((e) => e.visible !== false && (e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW"));
  if (!list.length) return null;
  return list
    .map((e) => `${e.type === "INNER_SHADOW" ? "inset " : ""}${px(e.offset.x)} ${px(e.offset.y)} ${px(e.radius)} ${px(e.spread ?? 0)} ${rgba(e.color)}`)
    .join(", ");
}

function borders(node) {
  const stroke = (node.strokes ?? []).find((s) => visible(s) && s.type === "SOLID");
  if (!stroke || !node.strokeWeight) return {};
  const color = rgba(stroke.color, stroke.opacity ?? 1);
  const w = node.individualStrokeWeights;
  if (w) {
    return {
      borderTop: `${px(w.top)} solid ${color}`,
      borderRight: `${px(w.right)} solid ${color}`,
      borderBottom: `${px(w.bottom)} solid ${color}`,
      borderLeft: `${px(w.left)} solid ${color}`,
    };
  }
  return { border: `${px(node.strokeWeight)} solid ${color}` };
}

function radius(node) {
  if (node.rectangleCornerRadii) {
    const [tl, tr, br, bl] = node.rectangleCornerRadii;
    return { borderRadius: `${px(tl)} ${px(tr)} ${px(br)} ${px(bl)}` };
  }
  if (node.cornerRadius) return { borderRadius: px(node.cornerRadius) };
  return {};
}

function textStyle(node) {
  const base = node.style;
  const overrides = node.styleOverrideTable ?? {};
  const baseFill = (node.fills ?? []).find((f) => visible(f) && f.type === "SOLID");
  const toStyle = (s, fill) => {
    const out = {};
    if (s.fontFamily) out.fontFamily = fontFamily(s.fontFamily);
    if (s.fontSize) out.fontSize = px(s.fontSize);
    if (s.fontWeight) out.fontWeight = s.fontWeight;
    if (s.lineHeightPx) out.lineHeight = px(s.lineHeightPx);
    if (s.letterSpacing) out.letterSpacing = px(s.letterSpacing);
    if (s.italic) out.fontStyle = "italic";
    if (s.textDecoration === "UNDERLINE") out.textDecoration = "underline";
    if (s.textDecoration === "STRIKETHROUGH") out.textDecoration = "line-through";
    if (s.textCase === "UPPER") out.textTransform = "uppercase";
    if (s.textCase === "LOWER") out.textTransform = "lowercase";
    if (s.textCase === "TITLE") out.textTransform = "capitalize";
    if (fill) out.color = rgba(fill.color, fill.opacity ?? 1);
    return out;
  };
  const baseStyle = toStyle(base, baseFill);
  // Split characters into runs that share one style override.
  const chars = [...node.characters];
  const idx = node.characterStyleOverrides ?? [];
  const runs = [];
  let cur = null;
  chars.forEach((ch, i) => {
    const o = idx[i] ?? 0;
    if (!cur || cur.o !== o) {
      cur = { o, x: "" };
      runs.push(cur);
    }
    cur.x += ch;
  });
  const outRuns = runs.map((r) => {
    if (r.o === 0 || !overrides[r.o]) return { x: r.x };
    const ov = overrides[r.o];
    const fill = (ov.fills ?? []).find((f) => visible(f) && f.type === "SOLID");
    const merged = { ...base, ...ov };
    return { x: r.x, s: toStyle(merged, fill ?? baseFill) };
  });
  return { baseStyle, runs: outRuns, align: base.textAlignHorizontal, vAlign: base.textAlignVertical };
}

const ALIGN = { LEFT: "left", CENTER: "center", RIGHT: "right", JUSTIFIED: "justify" };
const V_ALIGN = { TOP: "flex-start", CENTER: "center", BOTTOM: "flex-end" };

function boxStyle(node, parentBox, sizeOverride) {
  const box = node.absoluteBoundingBox;
  const w = sizeOverride?.x ?? box.width;
  const h = sizeOverride?.y ?? box.height;
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  const left = cx - w / 2 - parentBox.x;
  const top = cy - h / 2 - parentBox.y;
  const style = {
    position: "absolute",
    left: px(left),
    top: px(top),
    width: px(w),
    height: px(h),
  };
  if (node.rotation) style.transform = `rotate(${round(-node.rotation)}deg)`;
  if (node.opacity !== undefined && node.opacity < 1) style.opacity = node.opacity;
  return { style, w, h };
}

function convert(node, parentBox) {
  if (!visible(node)) return null;
  const box = node.absoluteBoundingBox;
  if (!box) return null;
  // Vectors with no visible fill or stroke draw nothing in Figma; skip them.
  if (node.type === "VECTOR" && !(node.fills ?? []).some(visible) && !(node.strokes ?? []).some(visible)) return null;

  // Text leaves
  if (node.type === "TEXT") {
    const { style, w, h } = boxStyle(node, parentBox);
    const { baseStyle, runs, align, vAlign } = textStyle(node);
    return {
      k: "text",
      s: {
        ...style,
        ...baseStyle,
        textAlign: ALIGN[align] ?? "left",
        // Auto-width text never wraps; fixed-width text wraps inside its box.
        whiteSpace: node.style.textAutoResize === "WIDTH_AND_HEIGHT" || node.style.textAutoResize === "WIDTH" ? "pre" : "pre-wrap",
        margin: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: V_ALIGN[vAlign] ?? "flex-start",
        overflow: "visible",
      },
      runs,
      nodeId: node.id,
      name: node.name,
      w,
      h,
    };
  }

  // Vector-only subtrees become exported SVG icons
  if (VECTOR_TYPES.has(node.type) && !hasText(node) && !hasImage(node)) {
    const { style } = boxStyle(node, parentBox);
    // Figma bakes layer opacity into exported SVGs, so drop the CSS opacity to avoid applying it twice.
    delete style.opacity;
    // Exported SVGs already contain the node rotation inside their bounding box, so no CSS transform.
    delete style.transform;
    const src = assetFor(node.id, "svg");
    return { k: "img", s: style, src, alt: "", name: node.name };
  }

  const { style, w, h } = boxStyle(node, parentBox, node.size);
  const imageFill = (node.fills ?? []).find((f) => visible(f) && f.type === "IMAGE");
  const bg = fillBackground(node);
  Object.assign(style, radius(node), borders(node));
  if (bg) style.background = bg;
  const sh = shadows(node);
  if (sh) style.boxShadow = sh;
  if (node.clipsContent) style.overflow = "hidden";
  if (node.effects?.some((e) => e.visible !== false && e.type === "LAYER_BLUR")) {
    style.filter = `blur(${px(node.effects.find((e) => e.type === "LAYER_BLUR").radius)})`;
  }

  if (imageFill) {
    const src = assetFor(node.id, "png");
    style.backgroundImage = `url(${src})`;
    style.backgroundSize = "100% 100%";
    style.backgroundRepeat = "no-repeat";
  }

  const myBox = { x: box.x, y: box.y };
  const children = (node.children ?? [])
    .map((c) => convert(c, { x: node.absoluteBoundingBox.x, y: node.absoluteBoundingBox.y }))
    .filter(Boolean);

  // Keep the element's own box origin for its children
  return {
    k: "box",
    s: style,
    c: children,
    name: node.name,
    nodeId: node.id,
    _w: w,
    _h: h,
    _origin: myBox,
  };
}

// Strip internal fields after conversion
function clean(n) {
  if (!n) return n;
  if (n.k === "box") {
    const out = { k: n.k, s: n.s };
    if (n.c?.length) out.c = n.c.map(clean);
    return out;
  }
  if (n.k === "text") {
    return { k: "text", s: n.s, runs: n.runs };
  }
  return { k: n.k, s: n.s, src: n.src };
}

async function exportAssets() {
  await mkdir(PUBLIC_DIR, { recursive: true });
  const byFormat = { png: [], svg: [] };
  for (const { id, format } of jobs.values()) byFormat[format].push(id);
  for (const [format, ids] of Object.entries(byFormat)) {
    const CHUNK = 40;
    for (let i = 0; i < ids.length; i += CHUNK) {
      const slice = ids.slice(i, i + CHUNK);
      const scaleParam = format === "png" ? "&scale=2" : "";
      const data = await api(
        `https://api.figma.com/v1/images/${FILE_KEY}?ids=${encodeURIComponent(slice.join(","))}&format=${format}${scaleParam}`,
      );
      for (const id of slice) {
        const url = data.images[id];
        if (!url) {
          console.warn(`no export for ${id}`);
          continue;
        }
        const res = await fetch(url);
        const buf = Buffer.from(await res.arrayBuffer());
        await writeFile(path.join(PUBLIC_DIR, `${id.replace(":", "-")}.${format}`), buf);
      }
      console.log(`exported ${Math.min(i + CHUNK, ids.length)}/${ids.length} ${format}`);
    }
  }
}

async function main() {
  const doc = await api(`https://api.figma.com/v1/files/${FILE_KEY}/nodes?ids=${ROOT_ID}`);
  const root = doc.nodes[ROOT_ID].document;
  const rootBox = root.absoluteBoundingBox;

  const top = (root.children ?? []).map((c) => convert(c, { x: rootBox.x, y: rootBox.y })).filter(Boolean);
  const tree = {
    width: rootBox.width,
    height: rootBox.height,
    background: fillBackground(root) ?? "#ffffff",
    children: top.map(clean),
  };

  if (process.env.SKIP_EXPORT) console.log("SKIP_EXPORT set: reusing existing assets");
  else await exportAssets();
  await mkdir(path.dirname(TREE_FILE), { recursive: true });
  await writeFile(TREE_FILE, JSON.stringify(tree));
  console.log(`wrote ${TREE_FILE} (${top.length} top-level nodes, ${jobs.size} assets)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
