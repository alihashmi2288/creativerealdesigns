import { NextResponse } from "next/server";

/**
 * Emails contact, proposal and newsletter submissions to the studio via Resend.
 * Needs RESEND_API_KEY and LEADS_FROM_EMAIL (see .env.example). Until both are
 * set it answers 503, so the forms offer email instead of claiming success.
 */
const TO = process.env.LEADS_TO_EMAIL || "hello@creativerealmdesigns.com";
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const LIMITS = {
  name: 120,
  email: 200,
  service: 160,
  budget: 80,
  website: 300,
  message: 5000,
} as const;
const KINDS: Record<string, string> = {
  contact: "New inquiry",
  proposal: "New quote request",
  newsletter: "Newsletter signup",
};

const fail = (status: number) => NextResponse.json({ ok: false }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail(400);
  }
  if (!body || typeof body !== "object") return fail(400);

  // Hidden field only bots fill in: accept quietly, send nothing.
  if (body.company_fax) return NextResponse.json({ ok: true });

  const subject = typeof body.kind === "string" ? KINDS[body.kind] : undefined;
  const fields = Object.fromEntries(
    Object.entries(LIMITS).map(([key, max]) => {
      const value = body[key];
      return [key, typeof value === "string" ? value.trim().slice(0, max) : ""];
    })
  ) as Record<keyof typeof LIMITS, string>;

  if (!subject || !EMAIL.test(fields.email)) return fail(400);
  if (body.kind !== "newsletter" && !fields.name) return fail(400);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEADS_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Lead not sent: RESEND_API_KEY or LEADS_FROM_EMAIL is missing.");
    return fail(503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [TO],
        reply_to: fields.email,
        subject: `${subject}: ${fields.name || fields.email}`.replace(/[\r\n]+/g, " "),
        text: Object.entries(fields)
          .filter(([, value]) => value)
          .map(([key, value]) => `${key}: ${value}`)
          .join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Lead not sent: Resend answered", response.status);
      return fail(502);
    }
  } catch {
    console.error("Lead not sent: Resend could not be reached.");
    return fail(502);
  }
  return NextResponse.json({ ok: true });
}
