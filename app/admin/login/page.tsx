"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

const input = "mt-2 w-full rounded-[12px] border border-[#e5e1f5] bg-[#fbfaff] px-4 py-3 text-[15px] text-[#1d1a2e] placeholder:text-[#9b97ae] focus:border-[#5B4FD6] focus:outline-none";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await createSupabaseBrowserClient().auth.signInWithPassword({ email, password });
    if (error) {
      setError("Email or password is incorrect.");
      setBusy(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbfaff] px-6 text-[#1d1a2e]" style={{ fontFamily: "var(--f-dmsans), sans-serif" }}>
      <form onSubmit={onSubmit} className="w-full max-w-[400px] rounded-[20px] border border-[#e5e1f5] bg-white p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3">
          <img src="/landing/2370-470.png" alt="" className="h-[44px] w-[44px]" />
          <div>
            <p className="text-[18px] font-semibold text-[#1d1a2e]" style={{ fontFamily: "var(--f-manrope), sans-serif" }}>Committee Record</p>
            <p className="text-[14px] text-[#5B4FD6]">Admin sign in</p>
          </div>
        </div>
        <p className="mt-5 text-[15px] text-[#6e6982]">Sign in to manage the website and blog.</p>
        <label className="mt-7 block text-[14px] font-semibold text-[#4d4a63]">
          Email
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </label>
        <label className="mt-5 block text-[14px] font-semibold text-[#4d4a63]">
          Password
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </label>
        {error && <p role="alert" className="mt-4 text-[14px] text-[#b42318]">{error}</p>}
        <button type="submit" disabled={busy} className="mt-7 w-full rounded-full bg-[#5B4FD6] py-3 text-[15px] font-bold text-white hover:bg-[#4a40c0] disabled:opacity-60">
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
