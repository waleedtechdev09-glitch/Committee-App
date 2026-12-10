"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { LoadingButton, useNotifier } from "@/components/admin/feedback";

const label = "block text-[14px] font-semibold text-[#4d4a63]";
const input = "mt-2 w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-2.5 text-[15px] text-[#1d1a2e] focus:border-[#5B4FD6] focus:outline-none";

export default function SettingsForm({ initial }: { initial: { name: string; email: string; updated: string } }) {
  const [values, setValues] = useState(initial);
  const [busy, setBusy] = useState(false);
  const setMessage = useNotifier();

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await createSupabaseBrowserClient()
      .from("site_settings")
      .upsert({ id: 1, name: values.name.trim(), contact_email: values.email.trim(), last_updated: values.updated.trim() });
    setBusy(false);
    setMessage(error ? { kind: "error", text: `Could not save: ${error.message}` } : { kind: "ok", text: "Settings saved." });
  }

  return (
    <form onSubmit={save} className="max-w-[640px] space-y-6 rounded-[20px] border border-[#e5e1f5] bg-white p-6">
      <label className={label}>
        App name
        <input required value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} className={input} />
      </label>
      <label className={label}>
        Contact email
        <input type="email" required value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} className={input} />
      </label>
      <label className={label}>
        Last updated (shown on legal pages)
        <input required value={values.updated} onChange={(e) => setValues({ ...values, updated: e.target.value })} className={input} />
      </label>
      <LoadingButton type="submit" busy={busy} busyLabel="Saving..." className="rounded-full bg-[#5B4FD6] px-6 py-2.5 text-[15px] font-bold text-white hover:bg-[#4a40c0]">
        Save changes
      </LoadingButton>
    </form>
  );
}
