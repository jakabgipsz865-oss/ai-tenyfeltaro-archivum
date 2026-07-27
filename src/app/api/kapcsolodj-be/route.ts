import { NextRequest, NextResponse } from "next/server";

// Minimal server-side contract for the "Kapcsolódj be" form.
//
// This endpoint is intentionally NOT wired to a real email or database
// service yet. It validates the payload and reports whether a delivery
// channel is configured, so the client can be fully honest with the user
// instead of faking a successful submission.
//
// To activate real delivery later: set CONTACT_FORM_WEBHOOK_URL (a
// server-side secret, e.g. a Resend/Formspree/Zapier endpoint) in the
// Vercel Environment Variables, and extend the `configured` branch below
// to forward the payload. Never expose that URL as NEXT_PUBLIC_*.

interface ContactPayload {
  name?: string;
  email?: string;
  involvement?: string;
  message?: string;
  consent?: boolean;
  // Honeypot field — real users never fill this in; bots often do.
  company?: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (payload.company) {
    return NextResponse.json({ status: "ok" }, { status: 200 });
  }

  const errors: Record<string, string> = {};
  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = "A név mező kitöltése kötelező.";
  }
  if (!payload.email || !isValidEmail(payload.email.trim())) {
    errors.email = "Érvényes e-mail-címet adj meg.";
  }
  if (!payload.involvement) {
    errors.involvement = "Válaszd ki, hogyan szeretnél bekapcsolódni.";
  }
  if (!payload.consent) {
    errors.consent = "Az adatkezelési tájékoztató elfogadása kötelező.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "validation_failed", fields: errors }, { status: 422 });
  }

  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json({ status: "not_configured" }, { status: 200 });
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        involvement: payload.involvement,
        message: payload.message ?? "",
        submittedAt: new Date().toISOString(),
        source: "ai-tenyfeltaro-archivum-web / kapcsolodj-be",
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json({ status: "delivery_failed" }, { status: 502 });
    }

    return NextResponse.json({ status: "sent" }, { status: 200 });
  } catch {
    return NextResponse.json({ status: "delivery_failed" }, { status: 502 });
  }
}
