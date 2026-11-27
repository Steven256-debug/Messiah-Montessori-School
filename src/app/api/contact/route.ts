import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(
  process.env.RESEND_API_KEY || "re_dummy_key_for_tests"
);

// Bounded in-memory rate limiting
const rateLimit = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 3;
const MAX_RATE_LIMIT_ENTRIES = 1000;

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 4000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim().slice(0, 64) || "127.0.0.1";
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp.slice(0, 64);
    }
  }

  return "127.0.0.1";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  // Prune expired entries before evaluating to bound memory usage
  for (const [key, entry] of rateLimit.entries()) {
    if (now - entry.timestamp > RATE_LIMIT_WINDOW) {
      rateLimit.delete(key);
    }
  }

  const windowData = rateLimit.get(ip);

  if (!windowData) {
    if (rateLimit.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = rateLimit.keys().next().value;
      if (oldestKey !== undefined) {
        rateLimit.delete(oldestKey);
      }
    }
    rateLimit.set(ip, { count: 1, timestamp: now });
    return false;
  }

  if (windowData.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  windowData.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Malformed JSON payload." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Malformed JSON payload." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = body as Record<string, unknown>;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const cleanName = name.replace(/[\r\n]+/g, " ").trim();
    const cleanEmail = email.replace(/[\r\n]+/g, "").trim();
    const cleanSubject = subject.replace(/[\r\n]+/g, " ").trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (
      cleanName.length > MAX_NAME_LENGTH ||
      cleanEmail.length > MAX_EMAIL_LENGTH ||
      cleanSubject.length > MAX_SUBJECT_LENGTH ||
      cleanMessage.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed character limit." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@<>()[\]\\,;:\s@"]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY && process.env.NODE_ENV !== "test") {
      console.error("RESEND_API_KEY is not configured in environment.");
      return NextResponse.json(
        { error: "Email delivery service is not configured." },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessageHtml = escapeHtml(cleanMessage).replace(/\r?\n/g, "<br/>");

    const { error } = await resend.emails.send({
      from: "Messiah Montessori <onboarding@resend.dev>",
      to: ["messiahmontesorri07@gmail.com"],
      replyTo: cleanEmail,
      subject: `New Contact Form Submission: ${cleanSubject}`,
      html: `
        <h2>New Message from ${safeName}</h2>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessageHtml}</p>
      `,
    });

    if (error) {
      console.error("Error sending email:", error);
      return NextResponse.json(
        { error: "Failed to send message. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Something went wrong while sending your message." },
      { status: 500 }
    );
  }
}
