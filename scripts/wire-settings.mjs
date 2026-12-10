// One-off edit script: legal pages read name, email and last-updated from the database settings.
// Works on LF text; the files are converted back to CRLF afterwards.
import fs from "node:fs";

const FILES = ["components/LegalLayout.tsx", "app/privacy/page.tsx", "app/terms/page.tsx"];

function read(path) {
  return fs.readFileSync(path, "utf8").replace(/\r\n/g, "\n");
}

function edit(s, path, pairs) {
  for (const [from, to] of pairs) {
    if (!s.includes(from)) throw new Error(`${path}: missing text: ${from.slice(0, 70)}`);
    s = s.replace(from, to);
  }
  return s;
}

function wrapSections(s, path) {
  const startMarker = "const sections: LegalSection[] = [";
  const endMarker = "];\n\nexport default function";
  const start = s.indexOf(startMarker);
  const end = s.indexOf(endMarker);
  if (start < 0 || end < 0) throw new Error(`${path}: section markers not found`);
  const body = s.slice(start + startMarker.length, end);
  const replacement = `function buildSections(site: SiteSettings): LegalSection[] {\n  return [${body}];\n}\n\nexport default function`;
  return s.slice(0, start) + replacement + s.slice(end + endMarker.length);
}

// Legal layout: "Last updated" comes from the page, not from the static file.
let layout = read("components/LegalLayout.tsx");
layout = edit(layout, "components/LegalLayout.tsx", [
  ['import { site } from "@/lib/site";\n', ""],
  ["type Props = { title: string; intro: string; sections: LegalSection[] };", "type Props = { title: string; intro: string; updated: string; sections: LegalSection[] };"],
  ["export default function LegalLayout({ title, intro, sections }: Props) {", "export default function LegalLayout({ title, intro, updated, sections }: Props) {"],
  ["Last updated: {site.updated}", "Last updated: {updated}"],
]);
fs.writeFileSync("components/LegalLayout.tsx", layout);

// Privacy page.
let privacy = read("app/privacy/page.tsx");
privacy = wrapSections(privacy, "app/privacy/page.tsx");
privacy = edit(privacy, "app/privacy/page.tsx", [
  ['import { site } from "@/lib/site";', 'import { site } from "@/lib/site";\nimport { getSiteSettings, type SiteSettings } from "@/lib/settings";'],
  ["export default function PrivacyPage() {\n  return (\n    <LegalLayout\n      title=\"Privacy policy\"\n      intro={`What we collect when you use ${site.name}, why we collect it, and the choices you have.`}\n      sections={sections}\n    />\n  );\n}",
    "export default async function PrivacyPage() {\n  const s = await getSiteSettings();\n  return (\n    <LegalLayout\n      title=\"Privacy policy\"\n      intro={`What we collect when you use ${s.name}, why we collect it, and the choices you have.`}\n      updated={s.updated}\n      sections={buildSections(s)}\n    />\n  );\n}"],
]);
fs.writeFileSync("app/privacy/page.tsx", privacy);

// Terms page: the terms default export was already updated by hand, so only the section wrapping and import remain.
let terms = read("app/terms/page.tsx");
terms = wrapSections(terms, "app/terms/page.tsx");
terms = edit(terms, "app/terms/page.tsx", [
  ['import { site } from "@/lib/site";', 'import { site } from "@/lib/site";\nimport { getSiteSettings, type SiteSettings } from "@/lib/settings";'],
]);
fs.writeFileSync("app/terms/page.tsx", terms);

// Restore CRLF line endings.
for (const f of FILES) {
  fs.writeFileSync(f, read(f).replace(/\n/g, "\r\n"));
}
console.log("legal pages updated");
