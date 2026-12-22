import type { Metadata } from "next";
import { Young_Serif, Gabarito, Caveat } from "next/font/google";
import { profile, capabilities } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young",
});

const gabarito = Gabarito({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-gabarito",
});

const caveat = Caveat({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-caveat",
});

const title = "Ndubuisi Righteous — Frontend Developer | React, TypeScript & Web Experiences";
const description =
  "Ndubuisi Righteous is a frontend developer from Owerri, Nigeria, crafting beautiful, responsive web experiences with HTML, CSS, JavaScript, TypeScript, React, Node.js, Python, MongoDB and Supabase. Explore his projects, skills, and contact details.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Ndubuisi Righteous",
  },
  description,
  keywords: [
    "Ndubuisi Righteous",
    "Ndubuisi Righteous portfolio",
    "Ndubuisi Righteous frontend developer",
    "WrightDevs",
    "frontend developer Nigeria",
    "frontend developer Owerri",
    "React developer portfolio",
    "TypeScript developer",
    "JavaScript developer",
    "Node.js developer",
    "web developer Nigeria",
    "responsive web design",
    "Telegram bot developer",
    "Discord bot developer",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    title,
    description,
    url: siteUrl,
    siteName: "Ndubuisi Righteous — Portfolio",
    locale: "en_US",
    firstName: "Ndubuisi",
    lastName: "Righteous",
    gender: "male",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ndubuisi Righteous — Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@_wri_ght",
    images: ["/og-image.png"],
  },
  other: {
    // help AI crawlers and old browsers attribute the work
    "about": profile.role,
  },
};

/** Person structured data — the block Google & AI assistants read to answer "who is…" */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: [
    "WrightDevs",
    "itzwright",
    "iamwright",
    "_wri_ght",
    "iamwright_bot",
    "Righteous Ndubuisi",
  ],
  jobTitle: profile.role,
  description,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  sameAs: profile.socials
    .filter((s) => s.href.startsWith("http"))
    .map((s) => s.href),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Owerri",
    addressRegion: "Imo",
    addressCountry: "NG",
  },
  knowsAbout: [
    ...capabilities.frontend,
    ...capabilities.backend,
    ...capabilities.tools,
    "Telegram Bot Development",
    "Discord Bot Development",
    "React Native",
    "Expo",
    "Gemini AI Integration",
    "Voice-First Interfaces",
    "Solana",
    "Paystack",
    "Flutterwave",
    "Progressive Web Apps",
    "Cloudflare",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Freelance",
  },
  knowsLanguage: ["English"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${gabarito.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-page text-ink">
        {/* apply saved/system theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}