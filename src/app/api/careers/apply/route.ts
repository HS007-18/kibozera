import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import {
  BRAND,
  CAREER_DOMAINS,
  CURRENT_STATUS_OPTIONS,
  HEARD_FROM_OPTIONS,
  INTERNSHIP_DURATIONS,
  MAX_RESUME_BYTES,
  QUALIFICATION_OPTIONS,
} from "@/data/site";

const MAX_REQUEST_BYTES = 6 * 1024 * 1024; // 6 MB envelope for 4 MB max resume
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

const domainTitles = CAREER_DOMAINS.map((d) => d.title) as [string, ...string[]];

const applicationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address must be 150 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number.")
    .max(20, "Contact number must be 20 characters or fewer."),
  gender: z.string().trim().max(20).optional().default(""),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(80, "Country must be 80 characters or fewer."),
  currentStatus: z.enum(CURRENT_STATUS_OPTIONS, {
    message: "Please select your current status.",
  }),
  qualification: z.enum(QUALIFICATION_OPTIONS, {
    message: "Please select your highest academic qualification.",
  }),
  college: z
    .string()
    .trim()
    .min(2, "Please enter your college or university name.")
    .max(160, "College / university name must be 160 characters or fewer."),
  domain: z.enum(domainTitles, {
    message: "Please select a valid internship domain.",
  }),
  skillLevel: z.string().trim().max(30).optional().default(""),
  duration: z.enum(INTERNSHIP_DURATIONS, {
    message: "Please select an internship duration.",
  }),
  openToFullTime: z.string().trim().max(10).optional().default(""),
  portfolioLink: z
    .string()
    .trim()
    .max(300, "Portfolio link must be 300 characters or fewer.")
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const parsed = new URL(val);
          return parsed.protocol === "https:" || parsed.protocol === "http:";
        } catch {
          return false;
        }
      },
      { message: "Portfolio link must be a valid http:// or https:// URL." }
    )
    .optional()
    .default(""),
  heardFrom: z.enum(HEARD_FROM_OPTIONS, {
    message: "Please tell us how you heard about us.",
  }),
  socialConnection: z.string().trim().max(30).optional().default(""),
  questions: z.string().trim().max(1500).optional().default(""),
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

function checkRateLimit(
  ip: string,
  now: number
): { allowed: boolean; retryAfterSec: number } {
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
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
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

function sanitizeFilename(rawName: string): string {
  const base = rawName.split(/[/\\]/).pop() ?? "resume";
  const cleaned = base
    .replace(/[\r\n\0-\x1F\x7F]+/g, "")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 100);
  return cleaned || "resume.pdf";
}

function detectFileTypeByMagicBytes(buffer: Buffer): "pdf" | "docx" | null {
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return "pdf";
  }
  if (
    buffer.length >= 4 &&
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    buffer[2] === 0x03 &&
    buffer[3] === 0x04
  ) {
    return "docx";
  }
  return null;
}

async function verifyTurnstile(
  token: string,
  secret: string,
  remoteIp: string
): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp !== "unknown") {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(5000),
    }
  );

  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

function getStringField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function POST(request: NextRequest) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const parsedLength = Number(contentLengthHeader);
      if (Number.isFinite(parsedLength) && parsedLength > MAX_REQUEST_BYTES) {
        return NextResponse.json(
          { error: "Application payload is too large. Resume must be 4 MB or smaller." },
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
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        }
      );
    }

    const formData = await request.formData();

    // Silent honeypot drop
    if (getStringField(formData, "website_url").trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Your internship application has been received.",
        },
        { status: 200 }
      );
    }

    const rawFields = {
      fullName: getStringField(formData, "fullName"),
      email: getStringField(formData, "email"),
      phone: getStringField(formData, "phone"),
      gender: getStringField(formData, "gender"),
      country: getStringField(formData, "country"),
      currentStatus: getStringField(formData, "currentStatus"),
      qualification: getStringField(formData, "qualification"),
      college: getStringField(formData, "college"),
      domain: getStringField(formData, "domain"),
      skillLevel: getStringField(formData, "skillLevel"),
      duration: getStringField(formData, "duration"),
      openToFullTime: getStringField(formData, "openToFullTime"),
      portfolioLink: getStringField(formData, "portfolioLink"),
      heardFrom: getStringField(formData, "heardFrom"),
      socialConnection: getStringField(formData, "socialConnection"),
      questions: getStringField(formData, "questions"),
      website_url: getStringField(formData, "website_url"),
      cfTurnstileToken: getStringField(formData, "cfTurnstileToken"),
    };

    const parsed = applicationSchema.safeParse(rawFields);
    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message ??
        "Please review the form fields and try again.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    // Validate compulsory resume file
    const resumeEntry = formData.get("resume");
    if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
      return NextResponse.json(
        { error: "Please upload your resume (PDF or DOCX, max 4 MB)." },
        { status: 400 }
      );
    }

    if (resumeEntry.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { error: "Resume file must be 4 MB or smaller." },
        { status: 400 }
      );
    }

    const safeFilename = sanitizeFilename(resumeEntry.name);
    const lowerName = safeFilename.toLowerCase();
    const isAllowedExt = lowerName.endsWith(".pdf") || lowerName.endsWith(".docx");
    if (!isAllowedExt) {
      return NextResponse.json(
        { error: "Only PDF and DOCX resume files are accepted." },
        { status: 400 }
      );
    }

    const resumeBuffer = Buffer.from(await resumeEntry.arrayBuffer());
    const detectedType = detectFileTypeByMagicBytes(resumeBuffer);
    if (!detectedType) {
      return NextResponse.json(
        { error: "Invalid file contents. Please upload a valid PDF or DOCX resume." },
        { status: 400 }
      );
    }

    if (
      (detectedType === "pdf" && !lowerName.endsWith(".pdf")) ||
      (detectedType === "docx" && !lowerName.endsWith(".docx"))
    ) {
      return NextResponse.json(
        { error: "Resume file extension does not match its contents." },
        { status: 400 }
      );
    }

    const resumeMime =
      detectedType === "pdf"
        ? "application/pdf"
        : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    // Turnstile verification when configured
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

    const data = parsed.data;
    const clean = {
      fullName: sanitizeInput(data.fullName),
      email: sanitizeInput(data.email),
      phone: sanitizeInput(data.phone),
      gender: sanitizeInput(data.gender) || "Not specified",
      country: sanitizeInput(data.country),
      currentStatus: data.currentStatus,
      qualification: data.qualification,
      college: sanitizeInput(data.college),
      domain: data.domain,
      skillLevel: sanitizeInput(data.skillLevel) || "Not specified",
      duration: data.duration,
      openToFullTime: sanitizeInput(data.openToFullTime) || "Not specified",
      portfolioLink: sanitizeInput(data.portfolioLink) || "Not provided",
      heardFrom: data.heardFrom,
      socialConnection: sanitizeInput(data.socialConnection) || "Not specified",
      questions: sanitizeInput(data.questions) || "None",
      submittedAt: new Date().toISOString(),
    };

    const smtpUser = process.env.EMAIL_USER?.trim();
    const smtpPass = process.env.EMAIL_PASS?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.zoho.in";
    const parsedPort = Number.parseInt(process.env.SMTP_PORT?.trim() || "465", 10);
    const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
    const emailTo = process.env.CONTACT_TO?.trim() || BRAND.email;

    if (smtpUser && smtpPass) {
      const subject = `[Kibozera Internship] ${sanitizeHeaderValue(clean.domain)} — ${sanitizeHeaderValue(clean.fullName)}`;

      const textBody = [
        "New Kibozera Internship Application",
        "",
        `Full Name: ${clean.fullName}`,
        `Email: ${clean.email}`,
        `Phone: ${clean.phone}`,
        `Gender: ${clean.gender}`,
        `Country: ${clean.country}`,
        "",
        `Current Status: ${clean.currentStatus}`,
        `Qualification: ${clean.qualification}`,
        `College / University: ${clean.college}`,
        "",
        `Preferred Domain: ${clean.domain}`,
        `Skill Level: ${clean.skillLevel}`,
        `Duration: ${clean.duration}`,
        `Open to Full-Time: ${clean.openToFullTime}`,
        "",
        `Portfolio / Profile Link: ${clean.portfolioLink}`,
        `Resume Attachment: ${safeFilename} (${resumeBuffer.length} bytes)`,
        "",
        `Heard From: ${clean.heardFrom}`,
        `Social Connection: ${clean.socialConnection}`,
        `Questions: ${clean.questions}`,
        `Submitted At: ${clean.submittedAt}`,
      ].join("\n");

      const row = (label: string, value: string) => `
        <tr>
          <td style="padding: 8px 0; font-weight: 600; width: 170px; color: #475569; vertical-align: top;">${label}</td>
          <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(value)}</td>
        </tr>`;

      const htmlBody = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #0f172a;">
          <h2 style="margin: 0 0 16px; padding-bottom: 12px; border-bottom: 2px solid #e2e8f0; font-size: 20px; color: #0f172a;">
            New Internship Application
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            ${row("Full Name", clean.fullName)}
            <tr>
              <td style="padding: 8px 0; font-weight: 600; width: 170px; color: #475569;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(clean.email)}" style="color: #2563eb;">${escapeHtml(clean.email)}</a></td>
            </tr>
            ${row("Contact Number", clean.phone)}
            ${row("Gender", clean.gender)}
            ${row("Country", clean.country)}
            ${row("Current Status", clean.currentStatus)}
            ${row("Qualification", clean.qualification)}
            ${row("College / University", clean.college)}
            ${row("Preferred Domain", clean.domain)}
            ${row("Skill Level", clean.skillLevel)}
            ${row("Duration", clean.duration)}
            ${row("Open to Full-Time", clean.openToFullTime)}
            ${row("Portfolio / Link", clean.portfolioLink)}
            ${row("Resume Attached", safeFilename)}
            ${row("Heard From", clean.heardFrom)}
            ${row("Social Connection", clean.socialConnection)}
            ${row("Submitted At", clean.submittedAt)}
          </table>
          <div style="margin-top: 20px; padding: 14px 16px; background-color: #f8fafc; border-left: 4px solid #0f172a; border-radius: 6px;">
            <p style="margin: 0 0 6px; font-size: 13px; font-weight: 600; color: #475569;">Applicant Questions</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px; color: #0f172a;">${escapeHtml(clean.questions)}</p>
          </div>
          <p style="margin: 24px 0 0; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
            Sent from kibozera.com/careers/apply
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
        socketTimeout: 15000,
      });

      await transporter.sendMail({
        from: `"Kibozera Careers" <${smtpUser}>`,
        replyTo: sanitizeHeaderValue(clean.email),
        to: emailTo,
        subject,
        text: textBody,
        html: htmlBody,
        attachments: [
          {
            filename: safeFilename,
            content: resumeBuffer,
            contentType: resumeMime,
          },
        ],
      });
    } else {
      if (process.env.NODE_ENV === "production") {
        console.error(
          "[Kibozera Careers API] EMAIL_USER/EMAIL_PASS are not configured."
        );
        return NextResponse.json(
          {
            error: `Application delivery is temporarily unavailable. Please email ${BRAND.email} with your resume.`,
          },
          { status: 503 }
        );
      }

      console.warn(
        "[Kibozera Careers API] SMTP not configured; logging application locally:",
        JSON.stringify({ ...clean, resumeFilename: safeFilename, resumeBytes: resumeBuffer.length })
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for applying. Your application and resume have been sent to our team.",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[Kibozera Careers API Error]", error);
    return NextResponse.json(
      {
        error: `Unexpected server error. Please email ${BRAND.email} with your resume.`,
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
