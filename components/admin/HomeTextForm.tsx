"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { LoadingButton, useNotifier } from "@/components/admin/feedback";

type Block = { text: string; value: string };

const input = "mt-2 w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-2.5 text-[15px] text-[#1d1a2e] focus:border-[#5B4FD6] focus:outline-none";

export default function HomeTextForm({ blocks }: { blocks: Block[] }) {
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(blocks.map((b) => [b.text, b.value])));
  const [busy, setBusy] = useState(false);
  const setMessage = useNotifier();

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const supabase = createSupabaseBrowserClient();
    const toSave: { original: string; value: string; updated_at: string }[] = [];
    const toReset: string[] = [];
    for (const b of blocks) {
      const v = (values[b.text] ?? "").trim();
      if (!v || v === b.text) {
        // Back to the original text: remove any saved override.
        if (b.value !== b.text) toReset.push(b.text);
      } else if (v !== b.value) {
        toSave.push({ original: b.text, value: v, updated_at: new Date().toISOString() });
      }
    }
    const client = createSupabaseBrowserClient();
    let error = null;
    if (toSave.length) {
      ({ error } = await client.from("site_text").upsert(toSave));
    }
    if (!error && toReset.length) {
      ({ error } = await client.from("site_text").delete().in("original", toReset));
    }
    setBusy(false);
    if (error) {
      setMessage({ kind: "error", text: `Could not save: ${error.message}` });
      return;
    }
    setMessage({ kind: "ok", text: `Saved ${toSave.length} change(s)${toReset.length ? ` and reset ${toReset.length}` : ""}. Refresh the home page to see them.` });
    // Remember the saved values so the next save only sends new changes.
    for (const r of toSave) blocks.find((b) => b.text === r.original)!.value = r.value;
    for (const t of toReset) blocks.find((b) => b.text === t)!.value = t;
  }

  return (
    <form onSubmit={save} className="space-y-5">
      <div className="sticky top-0 z-10 -mx-2 flex items-center justify-between gap-4 rounded-[16px] border border-[#e5e1f5] bg-white/95 px-5 py-4 backdrop-blur">
        <p className="text-[15px] text-[#4d4a63]">{blocks.length} text blocks</p>
        <LoadingButton type="submit" busy={busy} busyLabel="Saving..." className="rounded-full bg-[#5B4FD6] px-6 py-2.5 text-[15px] font-semibold text-white hover:bg-[#4a40c0]">
          Save all changes
        </LoadingButton>
      </div>

      {blocks.map((b, i) => {
        const current = values[b.text] ?? "";
        const multiline = b.text.length > 70;
        return (
          <div key={b.text} className="rounded-[20px] border border-[#e5e1f5] bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor={`t${i}`} className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#7a7790]">Text {i + 1}</label>
              <button type="button" onClick={() => setValues({ ...values, [b.text]: b.text })} disabled={current === b.text} className="text-[13px] font-semibold text-[#5B4FD6] hover:underline disabled:text-[#b4b0c8] disabled:no-underline">
                Reset to original
              </button>
            </div>
            {multiline ? (
              <textarea id={`t${i}`} rows={3} value={current} onChange={(e) => setValues({ ...values, [b.text]: e.target.value })} className={input} />
            ) : (
              <input id={`t${i}`} value={current} onChange={(e) => setValues({ ...values, [b.text]: e.target.value })} className={input} />
            )}
          </div>
        );
      })}
    </form>
  );
}
