"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { ConfirmDialog, LoadingButton, useToast } from "@/components/admin/feedback";

type Row = { name: string; posts: number };

export default function CategoryManager({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const toast = useToast();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<Row | null>(null);
  const closeDialog = useCallback(() => setPending(null), []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const clean = name.trim().replace(/\s+/g, " ");
    if (!clean) return;
    if (initial.some((r) => r.name.toLowerCase() === clean.toLowerCase())) {
      toast.error("That category already exists.");
      return;
    }
    setBusy(true);
    const supabase = createSupabaseBrowserClient();
    const sortOrder = Math.max(0, ...initial.map((_, i) => i + 1)) + 1;
    const { error } = await supabase.from("blog_categories").insert({ name: clean, sort_order: sortOrder });
    setBusy(false);
    if (error) {
      toast.error(`Could not add "${clean}": ${error.message}`);
      return;
    }
    setName("");
    toast.success(`Added "${clean}". It now shows on the blog page.`);
    router.refresh();
  }

  // Opens the confirmation for a row; rows that still have posts are refused with a message.
  function askDelete(row: Row) {
    if (row.posts > 0) {
      toast.error(`"${row.name}" is used by ${row.posts} post(s). Move those posts to another category first.`);
      return;
    }
    setPending(row);
  }

  async function confirmDelete() {
    if (!pending) return;
    const row = pending;
    setBusy(true);
    const { error } = await createSupabaseBrowserClient().from("blog_categories").delete().eq("name", row.name);
    setBusy(false);
    setPending(null);
    if (error) {
      toast.error(`Could not delete "${row.name}": ${error.message}`);
      return;
    }
    toast.success(`Deleted the category "${row.name}".`);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="flex flex-wrap items-end gap-3 rounded-[20px] border border-[#e5e1f5] bg-white p-5">
        <label className="min-w-[260px] flex-1 text-[14px] font-semibold text-[#4d4a63]">
          New category name
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="e.g. Kameti Tips" className="mt-2 w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-2.5 text-[15px] text-[#1d1a2e] focus:border-[#5B4FD6] focus:outline-none" />
        </label>
        <LoadingButton type="submit" busy={busy} busyLabel="Adding..." disabled={!name.trim()} className="rounded-full bg-[#5B4FD6] px-6 py-2.5 text-[15px] font-semibold text-white hover:bg-[#4a40c0]">
          Add category
        </LoadingButton>
      </form>

      <div className="overflow-hidden rounded-[20px] border border-[#e5e1f5] bg-white">
        {initial.map((row) => (
          <div key={row.name} className="flex items-center justify-between gap-4 border-b border-[#f0eef7] px-5 py-4 last:border-b-0">
            <div>
              <p className="text-[16px] font-semibold text-[#1d1a2e]">{row.name}</p>
              <p className="text-[14px] text-[#7a7790]">{row.posts} post{row.posts === 1 ? "" : "s"}</p>
            </div>
            <button type="button" onClick={() => askDelete(row)} disabled={busy} className="rounded-full border border-[#f3c4c4] bg-[#fdf0f0] px-4 py-1.5 text-[14px] font-semibold text-[#b42318] hover:bg-[#fbe2e2] disabled:opacity-60">
              Delete
            </button>
          </div>
        ))}
        {initial.length === 0 && <p className="px-5 py-8 text-center text-[15px] text-[#6e6982]">No categories yet.</p>}
      </div>

      <ConfirmDialog
        open={pending !== null}
        title="Delete this category?"
        message={pending ? `The category "${pending.name}" will be removed from the blog filter and the post form.` : ""}
        confirmLabel="Delete category"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={closeDialog}
      />
    </div>
  );
}
