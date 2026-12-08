import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";

const recent = new Map<string, number>();
const MIN_FILL_MS = 3000;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Bots: honeypot filled or form submitted implausibly fast. Pretend success.
  if (data.website || Date.now() - data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const fingerprint = createHash("sha256").update(`${data.email}|${data.message}`).digest("hex");
  const seen = recent.get(fingerprint);
  if (seen && Date.now() - seen < 10 * 60_000) return NextResponse.json({ ok: true });

  try {
    await sendContactEmail(data);
    recent.set(fingerprint, Date.now());
    return NextResponse.json({ ok: true });
  } catch (e) {
    const notConfigured = e instanceof Error && e.message === "EMAIL_NOT_CONFIGURED";
    // Deliberately no logging of message contents or email addresses.
    console.error("contact_send_failed", notConfigured ? "not_configured" : "send_error");
    return NextResponse.json(
      { ok: false, error: "Your message could not be sent. Please email me directly instead." },
      { status: notConfigured ? 503 : 502 },
    );
  }
}
