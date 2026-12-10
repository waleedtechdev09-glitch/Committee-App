import Link from "next/link";
import type { ReactNode } from "react";
import Note from "@/components/Note";

/* Renders the plain-text format used by the legal pages (see lib/page-defaults/legal.ts).
 * Only the markup listed there is understood; everything else is shown as plain text, so no HTML is ever injected. */

export type LegalVars = { appName: string; email: string };

// Replaces {appName} in plain text (titles, intros).
export function fillPlain(text: string, vars: LegalVars): string {
  return text.replace(/\{appName\}/g, vars.appName).replace(/\{email\}/g, vars.email);
}

// Inline markup: **bold**, [text](/path or https://...), {email} and {appName}.
function inline(text: string, vars: LegalVars, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\{(email|appName)\}/g;
  let last = 0;
  let n = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) {
      out.push(<strong key={k}>{m[1]}</strong>);
    } else if (m[2] !== undefined) {
      out.push(m[3].startsWith("/") ? <Link key={k} href={m[3]}>{m[2]}</Link> : <a key={k} href={m[3]} rel="noopener noreferrer">{m[2]}</a>);
    } else if (m[4] === "email") {
      out.push(<a key={k} href={`mailto:${vars.email}`}>{vars.email}</a>);
    } else {
      out.push(<span key={k}>{vars.appName}</span>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Turns a section body into paragraphs, lists, headings and notes.
export function renderLegal(text: string, vars: LegalVars): ReactNode[] {
  const blocks = text
    .replace(/\r/g, "")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, bi) => {
    const lines = block.split("\n").map((l) => l.trim());
    const key = `b${bi}`;

    if (lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={key}>
          {lines.map((l, li) => (
            <li key={li}>{inline(l.slice(2), vars, `${key}-${li}`)}</li>
          ))}
        </ul>
      );
    }
    if (lines.every((l) => l.startsWith("> "))) {
      return (
        <Note key={key}>
          <p>{inline(lines.map((l) => l.slice(2)).join(" "), vars, key)}</p>
        </Note>
      );
    }
    if (lines.length === 1 && lines[0].startsWith("### ")) {
      return <h3 key={key}>{inline(lines[0].slice(4), vars, key)}</h3>;
    }
    return <p key={key}>{inline(lines.join(" "), vars, key)}</p>;
  });
}
