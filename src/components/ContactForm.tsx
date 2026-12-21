"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Contact form — posts to /api/contact (a Vercel serverless function
 * that forwards to FormSubmit). No backend keys needed.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, _honey: honey }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("sent");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field =
    "h-11 w-full rounded-[12px] border border-line bg-page px-3.5 text-[15px] text-ink placeholder:text-faint focus:border-accent transition-colors";

  return (
    <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2">
      {/* honeypot — humans never see or fill this */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="cf-name" className="sr-only">
          Your name
        </label>
        <input
          id="cf-name"
          className={field}
          placeholder="Your name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="cf-email" className="sr-only">
          Your email
        </label>
        <input
          id="cf-email"
          type="email"
          className={field}
          placeholder="Your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-subject" className="sr-only">
          Subject
        </label>
        <input
          id="cf-subject"
          className={field}
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="sr-only">
          Your message
        </label>
        <textarea
          id="cf-message"
          rows={5}
          className="w-full resize-y rounded-[12px] border border-line bg-page px-3.5 py-3 text-[15px] text-ink placeholder:text-faint transition-colors focus:border-accent"
          placeholder="Your message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2" aria-live="polite">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold text-white transition-[background-color,transform,opacity] duration-200 hover:bg-accent-deep active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <span
                aria-hidden
                className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
                style={{ animation: "ring-spin 0.8s linear infinite" }}
              />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </>
          )}
        </button>

        {status === "sent" && (
          <p className="m-0 text-[13.5px] font-medium text-pine" role="status">
            Message sent — I&apos;ll get back to you within a day. ✓
          </p>
        )}
        {status === "error" && (
          <p className="m-0 text-[13.5px] font-medium text-accent-deep" role="alert">
            Hmm, that didn&apos;t go through. Email me directly at{" "}
            <a href="mailto:itzwright1@gmail.com" className="underline underline-offset-2">
              itzwright1@gmail.com
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}