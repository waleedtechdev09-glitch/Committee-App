"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { LoadingButton, useToast } from "@/components/admin/feedback";

export default function TogglePublishButton({ id, published, publishedAt, title }: { id: string; published: boolean; publishedAt?: string | null; title?: string }) {
  const router = useRouter();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    const { data, error } = await createSupabaseBrowserClient()
      .from("blog_posts")
      .update({ published: !published, updated_at: new Date().toISOString(), published_at: !published ? publishedAt ?? new Date().toISOString() : publishedAt ?? null })
      .eq("id", id)
      .select("id");
    setBusy(false);
    if (error) {
      toast.error(`Could not ${published ? "unpublish" : "publish"}: ${error.message}`);
      return;
    }
    if (!data || data.length === 0) {
      toast.error("Nothing was changed. Sign in as an admin (your user must be in the admins table) and try again.");
      return;
    }
    toast.success(`${title ? `"${title}" is` : "Post is"} ${published ? "now a draft" : "now published"}.`);
    router.refresh();
  }

  return (
    <LoadingButton busy={busy} busyLabel={published ? "Unpublishing..." : "Publishing..."} onClick={toggle} className="rounded-full border border-[#e5e1f5] px-4 py-1.5 text-[14px] font-semibold hover:border-[#5B4FD6]">
      {published ? "Unpublish" : "Publish"}
    </LoadingButton>
  );
}
