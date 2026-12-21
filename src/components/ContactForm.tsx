"use client";

import { useState } from "react";
import { profile } from "@/lib/content";

/**
 * Static-site friendly contact form: composes a mailto: link so the
 * visitor's email client opens with everything pre-filled. No backend.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const subj = encodeURIComponent(subject || `Project inquiry from ${name || "a visitor"}`);
    window.location.href = `mailto:${profile.email}?subject=${subj}&body=${body}`;
    setSent(true);
  }

  const field =
    "h-11 w-full rounded-[12px] border border-line bg-page px-3.5 text-[15px] text-ink placeholder:text-faint focus:border-accent transition-colors";

  return (
    <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2">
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
          className="w-full rounded-[12px] border border-line bg-page px-3.5 py-3 text-[15px] text-ink placeholder:text-faint focus:border-accent transition-colors resize-y"
          placeholder="Your message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-accent-deep active:scale-[0.97]"
        >
          Send Message
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
        {sent && (
          <p className="m-0 text-[13.5px] font-medium text-pine" role="status">
            Your email app should be open — hit send and I&apos;ll reply within a day.
          </p>
        )}
      </div>
    </form>
  );
}