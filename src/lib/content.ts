/**
 * All site copy lives here — edit this one file to update
 * the whole portfolio.
 */

/** Bump this each year (static so the page can be fully prerendered). */
export const copyrightYear = 2026;

export const profile = {
  name: "Ndubuisi Righteous",
  firstName: "Ndubuisi",
  role: "Full-Stack Developer",
  handAccent: "full-stack",
  bio: "I build full-stack web and mobile products with React, Node.js, TypeScript, Python and Supabase — and study cybersecurity at FUTO, so I build with security in mind from the start.",
  about:
    "I'm a full-stack developer based in Owerri, Nigeria, and a B.Tech Cybersecurity student at the Federal University of Technology Owerri (FUTO). I build products end to end — interfaces, APIs, databases, payments and bots — with React, Node.js, TypeScript, Python, Supabase and Firebase.",
  aboutExtra:
    "Founder of WaveX and creator of CRT Spotter, a Telegram bot that detects Weekly and Daily Candle Range Theory setups and sends plain-English alerts with chart images. When I'm not coding, you can find me exploring new technologies or sharing knowledge with the developer community.",
  location: "Owerri, Nigeria",
  email: "itzwright1@gmail.com",
  phone: "+234 708 946 4098",
  availability: "Open to internships, freelance & full-time roles",
  /**
   * Social profiles — drop the real URLs in `href` when you have them.
   * `tone` picks the icon's color from the site palette:
   * "ink" | "accent" | "pine" | "sun".
   * Entries whose href is still "#" are skipped by the SEO sameAs list
   * until you fill them in.
   */
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/WrightDevs", tone: "ink" },
    { id: "linkedin", label: "LinkedIn", href: "https://ng.linkedin.com/in/ndubuisi-righteous-1033a4369", tone: "pine" },
    { id: "x", label: "X (Twitter)", href: "https://x.com/_wri_ght", tone: "accent" },
    { id: "discord", label: "Discord", href: "https://discord.com/users/1295475057807720512", tone: "ink" },
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.link/luae7o", tone: "pine" },
    { id: "email", label: "Email", href: "mailto:itzwright1@gmail.com", tone: "ink" },
  ],
};

export const heroStats = [
  { value: "15", label: "Projects completed" },
  { value: "3", label: "Years experience" },
  { value: "20", label: "Happy clients" },
];

/** Hero postcard stack — featured work as "project polaroids" */
export const postcards = [
  {
    title: "Sabi — voice bookkeeping",
    tag: "AI · Gemini",
    art: "rings" as const,
    rotate: -7,
    depth: 14,
  },
  {
    title: "BLAC — streetwear & agency",
    tag: "E-commerce",
    art: "waves" as const,
    rotate: 4,
    depth: 26,
  },
  {
    title: "Kingdom Steward",
    tag: "PWA · Supabase",
    art: "grid" as const,
    rotate: -2,
    depth: 40,
  },
];

/** Marquee: tools & technologies */
export const clients: { name: string; glyph: string }[][] = [
  [
    { name: "HTML5", glyph: "M4 3l1.6 18L12 23l6.4-2L20 3H4zm13.1 5H9.9l.2 3h6.8l-.5 6.1-4.4 1.2-4.4-1.2-.2-3h3l.1 1.6 1.5.4 1.5-.4.2-2.7H8.6L8.1 5h9.4l-.4 3z" },
    { name: "CSS3", glyph: "M4 3l1.6 18L12 23l6.4-2L20 3H4zm13.1 3l-.2 2H10l.2 3h6.4l-.4 6.1-4.2 1.4-4.2-1.4-.2-3h3l.1 1.6 1.3.4 1.3-.4.2-2.6H8.4L8 6h9.1z" },
    { name: "JavaScript", glyph: "M3 3h18v18H3V3zm13.7 13.7c-.1-.9-.7-1.6-2.2-2.3-.5-.2-1.1-.4-1.1-.9s.4-.7.9-.7c.4 0 .8.1 1.1.7l1.5-1c-.4-.7-1.1-1.2-2.3-1.2v-1.3h-2.2v1.3c-1.4.3-2.3 1.2-2.3 2.6 0 1.4 1 2.1 2.4 2.7.9.4 1.2.6 1.2 1.1 0 .4-.4.7-1 .7-.7 0-1.1-.3-1.5-1l-1.6 1.1c.4.9 1.3 1.5 2.7 1.5v1.3h2.2v-1.4c1.5-.3 2.4-1.2 2.4-2.6v-.3z" },
    { name: "TypeScript", glyph: "M3 3h18v18H3V3zm10 8v2h-3v8H8v-8H5v-2h8zm1.5 7.6c.6.4 1.4.7 2.3.7 1.3 0 2.2-.6 2.2-1.6 0-.9-.6-1.4-1.9-1.9-1-.4-1.6-.7-1.6-1.3 0-.6.6-1.1 1.5-1.1.8 0 1.4.3 1.9.6l.5-1.5c-.6-.3-1.3-.5-2.3-.5-1.9 0-3.1 1-3.1 2.4 0 1.2.9 1.9 2.1 2.3 1 .4 1.4.7 1.4 1.3 0 .5-.5.9-1.3.9-.8 0-1.6-.3-2.2-.7l-.5 1.6z" },
    { name: "React", glyph: "M12 10.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM12 7c2.6 0 5 .3 6.8.9 1.4.4 2.2 1.1 2.2 1.1" },
    { name: "Node.js", glyph: "M12 2l8.7 5v10L12 22l-8.7-5V7L12 2zm0 4L7 9v6l5 3 5-3V9l-5-3z" },
    { name: "MongoDB", glyph: "M12 2c3 4.5 5 7.5 5 11a5 5 0 0 1-10 0c0-3.5 2-6.5 5-11zm0 19v-4" },
  ],
  [
    { name: "Python", glyph: "M12 2c-2 0-4 .5-4 2v3h4v1H5c-2 0-3 1.5-3 4s1 4 3 4h2v-3c0-2 1.5-3 3-3h6c1.5 0 3-1 3-3V4c0-1.5-2-2-4-2h-3zm-1 2.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 22c2 0 4-.5 4-2v-3h-4v-1h7c2 0 3-1.5 3-4s-1-4-3-4h-2v3c0 2-1.5 3-3 3H9c-1.5 0-3 1-3 3v3c0 1.5 2 2 4 2h2zm1-2.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" },
    { name: "Supabase", glyph: "M13 2L4 14h7l-1 8 9-12h-7l1-8z" },
    { name: "Firebase", glyph: "M4 18l2.5-15L10 8l3-3 7 13-8 4-8-4zm6-10l-2.5 10L12 20l4.5-2L10 8z" },
    { name: "Bootstrap", glyph: "M5 3h9.5A4.5 4.5 0 0 1 17 11a4.5 4.5 0 0 1 1 8.9C17.4 20.6 16.4 21 15 21H5V3zm4 3v4h5a2 2 0 0 0 0-4H9zm0 7v4h5.5a2 2 0 0 0 0-4H9z" },
    { name: "Render", glyph: "M5 4h6a7 7 0 0 1 7 7v0h-4a3 3 0 0 0-3-3H5V4zm0 8h6a3 3 0 0 1 3 3v5h-4v-5h-5v-3z" },
    { name: "Git", glyph: "M12 2l10 10-10 10L2 12 12 2zm0 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" },
    { name: "Figma", glyph: "M8 2h4v6H8a3 3 0 0 1 0-6zm4 0h4a3 3 0 0 1 0 6h-4V2zm0 6h4a3 3 0 1 1-4 2.8V8zM8 8h4v6H8a3 3 0 0 1 0-6zm0 6h4v3a3 3 0 1 1-4-3z" },
  ],
];

export const capabilities = {
  frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Bootstrap", "Firebase"],
  backend: ["Node.js", "Python", "MongoDB", "Supabase"],
  tools: ["Git", "Figma", "Responsive Design", "Performance", "Render", "React Native / Expo", "AI Integration (Gemini)"],
  bots: ["Telegram Bot Creation", "Discord Bot Creation"],
};

/** Bento featured case-study fan cards */
export const caseSheets = [
  { title: "Voice in", note: "Gemini · speech-to-text" },
  { title: "Ledger out", note: "Zod · PostgreSQL" },
  { title: "Shipped", note: "Vercel · Expo EAS" },
];

export const metrics = [
  { value: "98", suffix: "+", label: "Avg. Lighthouse score" },
  { value: "100", suffix: "%", label: "Responsive builds" },
  { value: "24", suffix: "h", label: "Reply time, always" },
];

export const processSteps = [
  { step: "01", title: "Understand", desc: "We talk through the goal, the users, and what success looks like." },
  { step: "02", title: "Build in the open", desc: "Clean, commented code with progress you can see as it grows." },
  { step: "03", title: "Launch & polish", desc: "Testing, performance passes, and support after going live." },
];

export type Project = {
  title: string;
  desc: string;
  tags: string[];
  demo?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Sabi",
    desc: "AI-powered, voice-first bookkeeping for Nigerian traders and small businesses. Sales, expenses, purchases, and customer debts are recorded by voice or text — natural language becomes structured transactions, with revenue, debt, and profit monitored in real time.",
    tags: ["React", "TypeScript", "Next.js", "Gemini AI", "Supabase", "React Native", "Expo", "PWA"],
    demo: "https://sabi-livid.vercel.app",
    featured: true,
  },
  {
    title: "CRT Spotter",
    desc: "A Telegram bot that detects Weekly and Daily Candle Range Theory setups across forex pairs and metals, then sends plain-English alerts with chart images. Detection and alerts only — I do all analysis and entries myself.",
    tags: ["Python", "Telegram Bot", "Market Data APIs", "SQLite"],
  },
  {
    title: "SwiftSend AI",
    desc: "A Solana remittance agent built for Hack4FUTO — natural-language instructions become on-chain transfers via Jupiter swaps.",
    tags: ["Solana", "Jupiter", "AI Agent"],
    demo: "https://swiftsend-ai-pitch.vercel.app",
  },
  {
    title: "Kingdom Steward",
    desc: "A giving and pledge-tracking PWA with role hierarchy, Paystack subaccounts and Espees API splits, an SQL schema secured by Supabase RLS, and an NDPA-aligned privacy policy.",
    tags: ["PWA", "Supabase", "Paystack", "Vanilla JS"],
    demo: "https://kistew.vercel.app",
  },
  {
    title: "BLAC",
    desc: "A streetwear store and models agency with a Supabase-backed catalog, Flutterwave checkout, Resend transactional emails, an admin CMS, and SEO & security audits.",
    tags: ["E-commerce", "Supabase", "Flutterwave", "CMS"],
    demo: "https://blacagency.org",
  },
  {
    title: "LodgeLink",
    desc: "A student housing platform connecting students with verified room providers.",
    tags: [],
    demo: "https://lodgelink.store",
  },
  {
    title: "Crack My Password",
    desc: "A password entropy and encryption teaching tool demonstrating AES-256-GCM with realistic crack-time estimation.",
    tags: ["Next.js", "AES-256-GCM", "Security"],
  },
  {
    title: "Shibuya Street",
    desc: "An anime streetwear store built on a Supabase and Paystack commerce pipeline.",
    tags: ["Supabase", "Paystack"],
  },
  {
    title: "Queststreams",
    desc: "Website and domain infrastructure engineered on Cloudflare for speed and resilience.",
    tags: ["Cloudflare", "Infrastructure"],
  },
  {
    title: "Browser Streaming System",
    desc: "An embedded browser experience exploring Scramjet and Wisp for remote-streamed browsing.",
    tags: ["Scramjet", "Wisp", "Streaming"],
  },
];

/** "Currently" board — click a pill to mark it done */
export const currently = [
  {
    id: "react",
    label: "Building CRT Spotter alerts",
    done: "CRT Spotter live",
    anim: "bars" as const,
  },
  {
    id: "portfolio",
    label: "Rebuilding this portfolio",
    done: "Portfolio live",
    anim: "ring" as const,
  },
  {
    id: "open-source",
    label: "Contributing to open source",
    done: "First PRs merged",
    anim: "dots" as const,
  },
  {
    id: "bots",
    label: "Building Telegram & Discord bots",
    done: "Bots are live",
    anim: "wave" as const,
  },
];

export const contact = {
  heading: "Let's work together.",
  sub: "Have a project in mind or just want to say hi? My inbox is always open — I'll get back to you within a day.",
  cta: "Send Message",
};