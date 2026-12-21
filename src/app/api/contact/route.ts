import { NextResponse } from "next/server";
import { profile } from "@/lib/content";

/**
 * Contact form endpoint — multi-provider, chosen by environment variables:
 *
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  → message via your Telegram bot
 *   DISCORD_WEBHOOK_URL                    → rich embed into a Discord channel
 *   WEB3FORMS_ACCESS_KEY                   → forwards to Web3Forms (email)
 *   RESEND_API_KEY                         → sends email via Resend
 *   (fallback)                             → FormSubmit (no key, but blocks
 *                                            some datacenter IPs)
 *
 * Set any of these in Vercel → Project → Settings → Environment Variables.
 */

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();
    const honey = String(body._honey ?? "");

    // silently drop bot submissions
    if (honey) return NextResponse.json({ success: true });

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "missing_fields" },
        { status: 400 },
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "invalid_email" },
        { status: 400 },
      );
    }
    if (message.length > 4000) {
      return NextResponse.json(
        { success: false, error: "message_too_long" },
        { status: 400 },
      );
    }

    const title = `Portfolio inquiry — ${subject || "New message"}`;
    const text = `From: ${name} (${email})\n\n${message}`;

    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChat = process.env.TELEGRAM_CHAT_ID;
    const discordUrl = process.env.DISCORD_WEBHOOK_URL;
    const web3forms = process.env.WEB3FORMS_ACCESS_KEY;
    const resendKey = process.env.RESEND_API_KEY;

    // ---------- Telegram ----------
    if (tgToken && tgChat) {
      const res = await fetch(
        `https://api.telegram.org/bot${tgToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: tgChat,
            text: `📬 *${title}*\n\n${text}`,
            parse_mode: "Markdown",
          }),
          signal: AbortSignal.timeout(10000),
        },
      );
      if (!res.ok) {
        console.error("[contact] telegram failed:", res.status, await res.text().catch(() => ""));
        return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
      }
      return NextResponse.json({ success: true, via: "telegram" });
    }

    // ---------- Discord webhook ----------
    if (discordUrl) {
      const res = await fetch(discordUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "Portfolio Contact",
          embeds: [
            {
              title,
              description: message.slice(0, 3800),
              color: 0xf04d1d,
              footer: { text: `from ${name} · ${email}` },
            },
          ],
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        console.error("[contact] discord failed:", res.status);
        return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
      }
      return NextResponse.json({ success: true, via: "discord" });
    }

    // ---------- Web3Forms ----------
    if (web3forms) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3forms,
          name,
          email,
          subject: title,
          message,
          from: "portfolio-website",
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        console.error("[contact] web3forms failed:", res.status);
        return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
      }
      return NextResponse.json({ success: true, via: "web3forms" });
    }

    // ---------- Resend ----------
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [profile.email],
          reply_to: email,
          subject: title,
          text,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        console.error("[contact] resend failed:", res.status, await res.text().catch(() => ""));
        return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
      }
      return NextResponse.json({ success: true, via: "resend" });
    }

    // ---------- Fallback: FormSubmit ----------
    const form = new URLSearchParams({
      name,
      email,
      message,
      _subject: title,
      _template: "table",
      _captcha: "false",
    });
    const res = await fetch(`https://formsubmit.co/${profile.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "portfolio-contact-form",
      },
      body: form.toString(),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      console.error("[contact] formsubmit failed:", res.status);
      return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
    }
    return NextResponse.json({ success: true, via: "formsubmit" });
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return NextResponse.json(
      { success: false, error: "server_error" },
      { status: 500 },
    );
  }
}