import { NextResponse } from "next/server";
import { profile } from "@/content";
import { enforceRateLimit, extractClientIp } from "@/lib/rate-limit";
import { parseBoundedJsonBody, validateContactPayload } from "@/lib/validation";

const MAX_BODY_BYTES = 8_192;

function buildMailtoFallback(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const subjectText = encodeURIComponent(
    data.subject || `Portfolio enquiry from ${data.name}`
  );
  const bodyText = encodeURIComponent(
    `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
  );
  return `mailto:${profile.email}?subject=${subjectText}&body=${bodyText}`;
}

export async function GET() {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  return NextResponse.json({
    emailConfigured: Boolean(resendKey && fromEmail),
    fallbackEmail: profile.email,
  });
}

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rate = await enforceRateLimit(`contact:${ip}`, {
    windowMs: 15 * 60 * 1000,
    maxRequests: 8,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        delivered: false,
        errorCode: "RATE_LIMITED",
        message: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const parsed = await parseBoundedJsonBody(request, MAX_BODY_BYTES);
  if (!parsed.ok) {
    return NextResponse.json(
      {
        delivered: false,
        errorCode: parsed.status === 413 ? "PAYLOAD_TOO_LARGE" : "INVALID_JSON",
        message: parsed.error,
      },
      { status: parsed.status }
    );
  }

  const validation = validateContactPayload(parsed.data);
  if (!validation.ok || !validation.data) {
    return NextResponse.json(
      {
        delivered: false,
        errorCode: "VALIDATION_ERROR",
        message: validation.error ?? "Validation failed.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const fallbackMailto = buildMailtoFallback(validation.data);
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;

  if (!resendKey || !fromEmail) {
    return NextResponse.json(
      {
        delivered: false,
        errorCode: "EMAIL_NOT_CONFIGURED",
        message:
          "Server email delivery is not configured (RESEND_API_KEY / CONTACT_FROM_EMAIL missing). Use the pre-filled email draft button below to send directly.",
        fallbackMailto,
      },
      { status: 503 }
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: validation.data.email,
        subject:
          validation.data.subject || `Portfolio Enquiry from ${validation.data.name}`,
        text: [
          `From: ${validation.data.name} <${validation.data.email}>`,
          `Subject: ${validation.data.subject || "(No subject)"}`,
          "",
          validation.data.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          delivered: false,
          errorCode: "EMAIL_DELIVERY_FAILED",
          message:
            "Email provider could not deliver the message. Use the mailto link below to send directly.",
          fallbackMailto,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      message: "Your message has been delivered to Sanjay.",
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        errorCode: "EMAIL_NETWORK_ERROR",
        message:
          "Network error while contacting the email service. Use the mailto link below as a direct fallback.",
        fallbackMailto,
      },
      { status: 502 }
    );
  }
}
