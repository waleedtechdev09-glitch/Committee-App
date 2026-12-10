"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { LoadingButton, useToast } from "@/components/admin/feedback";

export default function SignOutButton() {
  const router = useRouter();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    const { error } = await createSupabaseBrowserClient().auth.signOut();
    if (error) {
      setBusy(false);
      toast.error(`Could not sign out: ${error.message}`);
      return;
    }
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <LoadingButton busy={busy} busyLabel="Signing out..." onClick={signOut} className="rounded-full border border-[#5B4FD6] px-5 py-2 text-[15px] font-semibold text-[#5B4FD6] hover:bg-[#f1eefd]">
      Sign out
    </LoadingButton>
  );
}
