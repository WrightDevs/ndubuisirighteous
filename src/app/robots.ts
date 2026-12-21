import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // everyone welcome — search engines AND AI crawlers
        userAgent: "*",
        allow: "/",
      },
      {
        // explicitly allow the major AI assistants & answer engines
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Googlebot",
          "GoogleOther",
          "Bingbot",
          "Applebot",
          "Applebot-Extended",
          "CCBot",
          "meta-externalagent",
          "MistralAI-User",
          "MistralAI-SearchBot",
        ],
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}