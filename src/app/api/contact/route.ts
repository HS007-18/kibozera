import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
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
    const smtpUser = process.env.EMAIL_USER?.trim();
    const smtpPass = process.env.EMAIL_PASS?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.zoho.in";
    const parsedPort = Number.parseInt(process.env.SMTP_PORT?.trim() || "465", 10);
    const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
    const emailTo = process.env.CONTACT_TO?.trim() || BRAND.email;

    let delivered = false;

    if (smtpUser && smtpPass) {
      const safeName = sanitizeHeaderValue(fullName);
      const safeProjectType = sanitizeHeaderValue(parsed.data.projectType);
      const safeReplyTo = sanitizeHeaderValue(workEmail);
      const subject = `[Kibozera Lead] ${safeProjectType} — ${safeName}`;

      const textBody = [
        `Name: ${fullName}`,
        `Email: ${workEmail}`,
        `Project Type: ${parsed.data.projectType}`,
        `Submitted At: ${leadPayload.submittedAt}`,
        "",
        "Project Summary:",
        summary,
      ].join("\n");

      const htmlBody = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #0f172a;">
          <h2 style="margin: 0 0 16px; padding-bottom: 12px; border-bottom: 2px solid #e2e8f0; font-size: 20px; color: #0f172a;">
            New Kibozera Website Inquiry
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; font-weight: 600; width: 130px; color: #475569;">Name</td>
              <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(fullName)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #475569;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(workEmail)}" style="color: #2563eb;">${escapeHtml(workEmail)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #475569;">Project Type</td>
              <td style="padding: 8px 0; font-weight: 600; color: #0f172a;">${escapeHtml(parsed.data.projectType)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #475569;">Submitted At</td>
              <td style="padding: 8px 0; color: #64748b;">${escapeHtml(leadPayload.submittedAt)}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border-left: 4px solid #0f172a; border-radius: 6px;">
            <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #475569;">Project Summary &amp; Timeline</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px; color: #0f172a;">${escapeHtml(summary)}</p>
          </div>
          <p style="margin: 24px 0 0; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
            Sent from kibozera.com contact form
          </p>
        </div>
      `;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      });

      await transporter.sendMail({
        from: `"Kibozera Website" <${smtpUser}>`,
        replyTo: safeReplyTo,
        to: emailTo,
        subject,
        text: textBody,
        html: htmlBody,
      });

      delivered = true;
    }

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
        if (!delivered) {
          return NextResponse.json(
            {
              error: `We could not deliver your brief right now. Please email ${BRAND.email} or call ${BRAND.phoneDisplay}.`,
            },
            { status: 502 }
          );
        }
      } else {
        delivered = true;
      }
    }

    if (!delivered) {
      if (process.env.NODE_ENV === "production") {
        console.error(
          "[Kibozera Lead API] Neither EMAIL_USER/EMAIL_PASS nor LEAD_WEBHOOK_URL is configured."
        );
        return NextResponse.json(
          {
            error: `Form delivery is temporarily unavailable. Please email ${BRAND.email} or call ${BRAND.phoneDisplay}.`,
          },
          { status: 503 }
        );
      }

      console.warn(
        "[Kibozera Lead API] SMTP (EMAIL_USER/EMAIL_PASS) and LEAD_WEBHOOK_URL are not set; logging inquiry locally:",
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
