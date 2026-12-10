"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { ConfirmDialog, useToast } from "@/components/admin/feedback";

export default function DeletePostButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  async function remove() {
    setBusy(true);
    // Ask for the deleted row back: if row-level security blocks the delete, Supabase returns no error and no rows.
    const { data, error } = await createSupabaseBrowserClient().from("blog_posts").delete().eq("id", id).select("id");
    setBusy(false);
    if (error) {
      toast.error(`Could not delete "${title}": ${error.message}`);
      return;
    }
    if (!data || data.length === 0) {
      toast.error(`"${title}" was not deleted. Sign in as an admin (your user must be in the admins table) and try again.`);
      setOpen(false);
      return;
    }
    setOpen(false);
    toast.success(`Deleted "${title}".`);
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} disabled={busy} className="rounded-full border border-[#f3c4c4] bg-[#fdf0f0] px-4 py-1.5 text-[14px] font-semibold text-[#b42318] hover:bg-[#fbe2e2] disabled:opacity-60">
        Delete
      </button>
      <ConfirmDialog
        open={open}
        title="Delete this post?"
        message={`"${title}" will be removed from the website and the admin. This cannot be undone.`}
        confirmLabel="Delete post"
        busy={busy}
        onConfirm={remove}
        onCancel={close}
      />
    </>
  );
}
