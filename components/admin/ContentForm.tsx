"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { LoadingButton, useNotifier, useToast } from "@/components/admin/feedback";
import type { FieldDef } from "@/lib/content";

const label = "block text-[14px] font-semibold text-[#4d4a63]";
const input = "mt-2 w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-2.5 text-[15px] text-[#1d1a2e] focus:border-[#5B4FD6] focus:outline-none";

export default function ContentForm({
  sectionKey,
  fields,
  initial,
  defaults,
}: {
  sectionKey: string;
  fields: FieldDef[];
  initial: Record<string, string>;
  defaults: Record<string, string>;
}) {
  const [values, setValues] = useState(initial);
  const [busy, setBusy] = useState(false);
  const setMessage = useNotifier();
  const toast = useToast();

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const client = createSupabaseBrowserClient();
    // A section form only holds some of the page's fields, so start from the saved row and change just these fields.
    const { data: row, error: readError } = await client.from("site_content").select("content").eq("section_key", sectionKey).maybeSingle();
    if (readError) {
      setBusy(false);
      setMessage({ kind: "error", text: `Could not save: ${readError.message}` });
      return;
    }
    const next = { ...((row?.content ?? {}) as Record<string, string>) };
    // Store only the text that differs from the default, so later changes to the defaults still reach the site.
    for (const f of fields) {
      const value = values[f.name] ?? "";
      if (value !== (defaults[f.name] ?? "")) next[f.name] = value;
      else delete next[f.name];
    }
    const { error } = await client
      .from("site_content")
      .upsert({ section_key: sectionKey, content: next, updated_at: new Date().toISOString() });
    setBusy(false);
    setMessage(error ? { kind: "error", text: `Could not save: ${error.message}` } : { kind: "ok", text: "Saved. The website now shows this text." });
  }

  function resetField(name: string) {
    setValues((v) => ({ ...v, [name]: defaults[name] ?? "" }));
    toast.info("Reset to the original text. Save to apply.");
  }

  // Fields keep their order; a heading is shown whenever the group changes.
  let lastGroup = "";
  return (
    <form onSubmit={save} className="max-w-[760px] space-y-6 rounded-[20px] border border-[#e5e1f5] bg-white p-6">
      {fields.map((f) => {
        const heading = f.group && f.group !== lastGroup ? f.group : null;
        lastGroup = f.group ?? lastGroup;
        return (
          <div key={f.name}>
            {heading && (
              <h2 className="mb-4 mt-2 border-t border-[#ecebf3] pt-6 text-[14px] font-bold uppercase tracking-[0.12em] text-[#7a7790] first:mt-0 first:border-0 first:pt-0">{heading}</h2>
            )}
            <div className="flex items-center justify-between">
              <label htmlFor={f.name} className={label}>{f.label}</label>
              <button type="button" onClick={() => resetField(f.name)} className="text-[13px] font-semibold text-[#7a7790] hover:text-[#5B4FD6]">Reset to default</button>
            </div>
            {f.multiline ? (
              <textarea id={f.name} rows={4} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} className={input} />
            ) : (
              <input id={f.name} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} className={input} />
            )}
            {f.hint && <p className="mt-1 text-[13px] text-[#7a7790]">{f.hint}</p>}
          </div>
        );
      })}
      <LoadingButton type="submit" busy={busy} busyLabel="Saving..." className="rounded-full bg-[#5B4FD6] px-6 py-2.5 text-[15px] font-bold text-white hover:bg-[#4a40c0]">
        Save changes
      </LoadingButton>
    </form>
  );
}
