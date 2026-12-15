import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BRAND, PROJECT_TYPES } from "@/data/site";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

const contactPayloadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(150, "Email address must be 150 characters or fewer."),
  projectType: z.enum(PROJECT_TYPES, {
    message: "Please select a valid project type.",
  }),
  summary: z
    .string()
    .trim()
    .min(10, "Please share a brief project summary and timeline (at least 10 characters).")
    .max(3000, "Project summary must be 3,000 characters or fewer."),
  website_url: z.string().max(500).optional().default(""),
  cfTurnstileToken: z.string().max(4096).optional().default(""),
});

function extractClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSec: number } {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 1000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }

  const existing = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(ip, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  rateLimitStore.set(ip, existing);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeInput(value: string): string {
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

async function verifyTurnstile(
  token: string,
  secret: string,
  remoteIp: string
): Promise<boolean> {
  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (remoteIp !== "unknown") {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export async function POST(request: NextRequest) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const parsedLength = Number(contentLengthHeader);
      if (Number.isFinite(parsedLength) && parsedLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Request payload exceeds maximum allowed size." },
          { status: 413 }
        );
      }
    }

    const clientIp = extractClientIp(request);
    const rateCheck = checkRateLimit(clientIp, Date.now());
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes before trying again." },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSec),
          },
        }
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload exceeds maximum allowed size." },
        { status: 413 }
      );
    }

    let rawJson: unknown;
    try {
      rawJson = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    // Silent honeypot drop for automated bots
    if (
      typeof rawJson === "object" &&
      rawJson !== null &&
      "website_url" in rawJson &&
      typeof (rawJson as Record<string, unknown>).website_url === "string" &&
      ((rawJson as Record<string, unknown>).website_url as string).trim().length > 0
    ) {
      return NextResponse.json(
        {
          success: true,
          message: "Thank you. Your project brief has been received. We will reply within one business day.",
        },
        { status: 200 }
      );
    }

    const parsed = contactPayloadSchema.safeParse(rawJson);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Please review the form fields and try again.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const fullName = sanitizeInput(parsed.data.fullName);
    const workEmail = sanitizeInput(parsed.data.workEmail);
    const summary = sanitizeInput(parsed.data.summary);

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid full name." },
        { status: 400 }
      );
    }

    if (summary.length < 10) {
      return NextResponse.json(
        { error: "Please share a valid project summary and timeline (at least 10 characters)." },
        { status: 400 }
      );
    }

    // Server-side Turnstile verification when configured
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
    if (turnstileSecret) {
      if (!parsed.data.cfTurnstileToken) {
        return NextResponse.json(
          { error: "Please complete the verification check before submitting." },
          { status: 400 }
        );
      }

      const verified = await verifyTurnstile(
        parsed.data.cfTurnstileToken,
        turnstileSecret,
        clientIp
      );
      if (!verified) {
        return NextResponse.json(
          { error: "Verification failed. Please reload and try again." },
          { status: 403 }
        );
      }
    }

    const leadPayload = {
      fullName,
      workEmail,
      projectType: parsed.data.projectType,
      summary,
      source: "kibozera.com",
      contactEmail: BRAND.email,
      contactPhone: BRAND.phoneDisplay,
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Kibozera-Web/1.0",
        },
        body: JSON.stringify(leadPayload),
        signal: AbortSignal.timeout(8000),
      });

      if (!webhookResponse.ok) {
        console.error(
          `[Kibozera Lead API] Webhook returned status ${webhookResponse.status}`
        );
        return NextResponse.json(
          {
            error: `We could not deliver your brief right now. Please email ${BRAND.email} or call ${BRAND.phoneDisplay}.`,
          },
          { status: 502 }
        );
      }
    } else {
      console.info(
        "[Kibozera Lead API] Validated project brief received (LEAD_WEBHOOK_URL not configured):",
        JSON.stringify(leadPayload)
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you. Your project brief has been received. We will reply within one business day.",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[Kibozera Lead API Error]", error);
    return NextResponse.json(
      {
        error: `Unexpected server error. Please email ${BRAND.email} or call ${BRAND.phoneDisplay}.`,
      },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json(
    { error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}
