"use client";

import { useState, type FormEvent } from "react";
import { sendContactMessage } from "@/app/contact/actions";

type Status = { kind: "idle" } | { kind: "sent" } | { kind: "error"; message: string };

// Sends the message through the server action, which emails the support address.
export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setPending(true);
    setStatus({ kind: "idle" });
    const result = await sendContactMessage(new FormData(form));
    setPending(false);
    if (result.ok) {
      form.reset();
      setStatus({ kind: "sent" });
    } else {
      setStatus({ kind: "error", message: result.error });
    }
  }

  const field =
    "mt-2 w-full rounded-xl border border-[#C9C5D6] bg-white px-4 py-3 text-[15px] text-[#201B35] placeholder:text-[#84828E] focus:border-[#5740D7] focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {/* Honeypot: hidden from people, filled in by simple bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[14px] font-medium text-[#201B35]">
          Full name
          <input required name="name" placeholder="Enter name" className={field} />
        </label>
        <label className="block text-[14px] font-medium text-[#201B35]">
          Email
          <input required type="email" name="email" placeholder="Enter email" className={field} />
        </label>
      </div>
      <label className="block text-[14px] font-medium text-[#201B35]">
        How can we help?
        <input required name="subject" placeholder="Subject here" className={field} />
      </label>
      <label className="block text-[14px] font-medium text-[#201B35]">
        Message
        <textarea
          required
          name="message"
          rows={7}
          placeholder="Tell us about your savings committee, group size, or the issue you ran into..."
          className={`${field} resize-y`}
        />
      </label>

      {status.kind === "sent" && (
        <p role="status" className="rounded-xl bg-[#EFEDFB] px-4 py-3 text-[14px] text-[#38269D]">
          Thanks. Your message has been sent and we will reply by email.
        </p>
      )}
      {status.kind === "error" && (
        <p role="alert" className="rounded-xl bg-[#FDECEC] px-4 py-3 text-[14px] text-[#9B1C1C]">
          {status.message}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-[#84828E]">Typical response time: under 24 hours on business days.</p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-full border border-[#5740D7] bg-[#EFEDFB] px-6 py-2.5 text-[14px] font-semibold text-[#38269D] hover:bg-[#E4E0FA] disabled:opacity-60"
        >
          {pending ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
