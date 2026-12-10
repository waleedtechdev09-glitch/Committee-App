"use server";

import nodemailer from "nodemailer";
import { getSiteSettings } from "@/lib/settings";

export type ContactResult = { ok: true } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Sends a contact form message to the support address in Settings, with the visitor's email as reply-to.
// SMTP settings come from environment variables (see .env.local); nothing is stored in the database.
export async function sendContactMessage(formData: FormData): Promise<ContactResult> {
  // Hidden honeypot field: real visitors leave it empty, simple bots fill it in.
  if (String(formData.get("website") ?? "").trim() !== "") return { ok: true };

  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const from = String(formData.get("email") ?? "").trim().slice(0, 200);
  const subject = String(formData.get("subject") ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 150);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);

  if (!name || !subject || !message || !EMAIL_RE.test(from)) {
    return { ok: false, error: "Please fill in your name, a valid email, a subject and a message." };
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const fromEmail = process.env.SMTP_FROM_EMAIL;
  const fromName = process.env.SMTP_FROM_NAME ?? "Committee Record";
  if (!host || !user || !pass || !fromEmail) {
    console.error("Contact form: SMTP is not fully configured (check SMTP_PASS in .env.local).");
    return { ok: false, error: "We could not send your message right now. Please try again later." };
  }

  try {
    const s = await getSiteSettings();
    const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
    await transporter.sendMail({
      from: { name: fromName, address: fromEmail },
      to: s.email,
      replyTo: { name, address: from },
      subject: `[Contact form] ${subject}`,
      text: `Name: ${name}\nEmail: ${from}\n\n${message}\n`,
    });
    return { ok: true };
  } catch (err) {
    console.error("Contact form: failed to send email.", err instanceof Error ? err.message : err);
    return { ok: false, error: "We could not send your message. Please try again in a moment." };
  }
}
