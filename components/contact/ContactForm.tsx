"use client";

import { useState, type FormEvent } from "react";

// Opens the visitor's own email app, addressed to support, with their details filled in.
// Nothing is sent by the website itself, so no mail server or API key is needed.
export default function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = `Name: ${name}\nEmail: ${from}\n\n${message}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(`[Contact form] ${subject}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  const field =
    "mt-2 w-full rounded-xl border border-[#C9C5D6] bg-white px-4 py-3 text-[15px] text-[#201B35] placeholder:text-[#84828E] focus:border-[#5740D7] focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[14px] font-medium text-[#201B35]">
          Full name
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" className={field} />
        </label>
        <label className="block text-[14px] font-medium text-[#201B35]">
          Email
          <input
            required
            type="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="Enter email"
            className={field}
          />
        </label>
      </div>
      <label className="block text-[14px] font-medium text-[#201B35]">
        How can we help?
        <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject here" className={field} />
      </label>
      <label className="block text-[14px] font-medium text-[#201B35]">
        Message
        <textarea
          required
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your savings committee, group size, or the issue you ran into..."
          className={`${field} resize-y`}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-[#84828E]">Your email app opens with the message ready to send.</p>
        <button
          type="submit"
          className="rounded-full border border-[#5740D7] bg-[#EFEDFB] px-6 py-2.5 text-[14px] font-semibold text-[#38269D] hover:bg-[#E4E0FA]"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
