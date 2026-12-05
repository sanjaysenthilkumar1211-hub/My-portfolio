import { NextResponse } from "next/server";
import { retrieveKnowledge } from "@/lib/ai/knowledge-base";
import { enforceRateLimit, extractClientIp } from "@/lib/rate-limit";
import { parseBoundedJsonBody, validateNavigatorPayload } from "@/lib/validation";

const DEFAULT_MODEL = "gpt-4o-mini";
const MAX_BODY_BYTES = 16_384;

export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const model = process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;

  return NextResponse.json({
    configured: Boolean(apiKey),
    model: apiKey ? model : null,
  });
}

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rate = await enforceRateLimit(`navigator:${ip}`, {
    windowMs: 10 * 60 * 1000,
    maxRequests: 15,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        errorCode: "RATE_LIMITED",
        message: `Rate limit reached. Please try again in ${rate.retryAfterSeconds} seconds.`,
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
        errorCode: parsed.status === 413 ? "PAYLOAD_TOO_LARGE" : "INVALID_JSON",
        message: parsed.error,
      },
      { status: parsed.status }
    );
  }

  const validation = validateNavigatorPayload(parsed.data);
  if (!validation.ok || !validation.data) {
    return NextResponse.json(
      {
        errorCode: "VALIDATION_ERROR",
        message: validation.error ?? "Invalid question payload.",
      },
      { status: 400 }
    );
  }

  const latestQuestion =
    validation.data.messages[validation.data.messages.length - 1]?.content ?? "";
  const { chunks, suggestedRoutes } = retrieveKnowledge(latestQuestion, 6);

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        configured: false,
        errorCode: "AI_NOT_CONFIGURED",
        message:
          "SANJAY AI is unavailable because OPENAI_API_KEY is not configured on the server.",
        suggestedRoutes,
      },
      { status: 503 }
    );
  }

  const model = process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  const groundedContext = chunks
    .map((chunk) => `[${chunk.title} | Route: ${chunk.route}]\n${chunk.content}`)
    .join("\n\n---\n\n");

  const systemPrompt = [
    "You are SANJAY AI — PORTFOLIO NAVIGATOR, the official portfolio assistant for Sanjay S.",
    "STRICT GROUNDING RULES:",
    "1. Answer ONLY using the Approved Portfolio Context below.",
    "2. Never invent achievements, metrics, client names, deployment claims, GitHub repository URLs, or extra job titles.",
    "3. Keep these verified distinctions accurate:",
    "   - EdgeFusionNet is a simulation prototype (not a commercially deployed vehicle system).",
    "   - Automation and App Portfolios is a collection of automation practice and Flutter app builds.",
    "   - The 98% score is strictly Sanjay's Internshala Digital Marketing final assessment score.",
    "   - SHASTHI GURU Admission Consultant (20 May 2026 – 4 June 2026) is a formal resume role separate from broader entrepreneurial venture interests.",
    "4. If the context does not contain the answer, state clearly that this detail is not provided in Sanjay's verified portfolio.",
    "5. Keep answers concise, professional, and helpful, and mention relevant portfolio routes (e.g. /work/dai-2-0, /skills, /contact) when useful.",
    "",
    "APPROVED PORTFOLIO CONTEXT:",
    groundedContext,
  ].join("\n");

  try {
    const openAiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 450,
        messages: [
          { role: "system", content: systemPrompt },
          ...validation.data.messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        ],
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!openAiResponse.ok) {
      return NextResponse.json(
        {
          errorCode: "AI_UPSTREAM_ERROR",
          message: `AI provider returned status ${openAiResponse.status}. Please try again or use direct navigation below.`,
          suggestedRoutes,
        },
        { status: 502 }
      );
    }

    const payload = (await openAiResponse.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = payload.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        {
          errorCode: "AI_EMPTY_RESPONSE",
          message: "AI provider returned an empty response. Please try again.",
          suggestedRoutes,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      configured: true,
      reply,
      suggestedRoutes,
      model,
    });
  } catch {
    return NextResponse.json(
      {
        errorCode: "AI_NETWORK_ERROR",
        message: "Unable to reach the AI service right now. Please try again or browse the portfolio directly.",
        suggestedRoutes,
      },
      { status: 502 }
    );
  }
}
