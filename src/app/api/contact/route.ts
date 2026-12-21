import { NextResponse } from "next/server";
import { profile } from "@/lib/content";

/**
 * Contact form endpoint.
 * Forwards submissions to FormSubmit (free, no API key required).
 * NOTE: the first submission ever triggers a one-time activation
 * email to the owner's inbox — click it once and all future
 * messages deliver straight to the inbox.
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

    // NOTE: the classic (non-ajax) FormSubmit endpoint is used because the
    // /ajax/ variant stalls on some networks. It returns an HTML page;
    // any 2xx/3xx means the submission was accepted.
    const form = new URLSearchParams({
      name,
      email,
      message,
      _subject: `Portfolio inquiry — ${subject || "New message"} (from ${name})`,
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
      return NextResponse.json(
        { success: false, error: "send_failed" },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "server_error" },
      { status: 500 },
    );
  }
}