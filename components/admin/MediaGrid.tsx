"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { ConfirmDialog, LoadingButton, useToast } from "@/components/admin/feedback";

type MediaFile = { name: string; url: string; createdAt: string | null };

export default function MediaGrid({ files }: { files: MediaFile[] }) {
  const router = useRouter();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const closeDialog = useCallback(() => setPending(null), []);

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Image link copied.");
    } catch {
      toast.error("Could not copy the link. Select it and copy manually.");
    }
  }

  async function confirmDelete() {
    if (!pending) return;
    const name = pending;
    setBusy(true);
    const { error } = await createSupabaseBrowserClient().storage.from("blog-covers").remove([name]);
    setBusy(false);
    setPending(null);
    if (error) {
      toast.error(`Could not delete "${name}": ${error.message}`);
      return;
    }
    toast.success(`Deleted "${name}".`);
    router.refresh();
  }

  if (files.length === 0) {
    return <p className="rounded-[20px] border border-dashed border-[#e5e1f5] p-10 text-center text-[15px] text-[#6e6982]">No images yet. Upload a cover image from a blog post.</p>;
  }

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {files.map((f) => (
          <div key={f.name} className="overflow-hidden rounded-[20px] border border-[#e5e1f5] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt={f.name} className="h-[160px] w-full object-cover" />
            <div className="space-y-3 p-4">
              <p className="truncate text-[14px] text-[#4d4a63]">{f.name}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => copy(f.url)} className="rounded-full border border-[#5B4FD6] px-4 py-1.5 text-[14px] font-semibold text-[#5B4FD6] hover:bg-[#ece9fd]">
                  Copy link
                </button>
                <LoadingButton busy={busy && pending === f.name} busyLabel="Deleting..." disabled={busy} onClick={() => setPending(f.name)} className="rounded-full border border-[#f3c4c4] bg-[#fdf0f0] px-4 py-1.5 text-[14px] font-semibold text-[#b42318]">
                  Delete
                </LoadingButton>
              </div>
            </div>
          </div>
        ))}
      </div>
      <ConfirmDialog
        open={pending !== null}
        title="Delete this image?"
        message={pending ? `"${pending}" will be removed. Posts using it will lose their cover image.` : ""}
        confirmLabel="Delete image"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={closeDialog}
      />
    </>
  );
}
