"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked; the address is still visible on the page.
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F7F6FB] px-4 py-3">
      <span className="truncate text-[14px] text-[#201B35]">{email}</span>
      <button type="button" onClick={copy} className="shrink-0 text-[13px] font-semibold text-[#5740D7] hover:text-[#38269D]">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
