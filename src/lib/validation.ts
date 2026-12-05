/**
 * Shared input sanitization, payload size guarding, and validation utilities.
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavigatorMessageInput {
  role: "user" | "assistant";
  content: string;
}

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  fieldErrors?: Record<string, string>;
  error?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Safely reads and parses a JSON request body while enforcing a strict maximum byte limit.
 */
export async function parseBoundedJsonBody(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; data: unknown } | { ok: false; status: 400 | 413; error: string }> {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: `Request payload exceeds the ${maxBytes}-byte limit.`,
    };
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, status: 400, error: "Unable to read request body." };
  }

  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: `Request payload exceeds the ${maxBytes}-byte limit.`,
    };
  }

  try {
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON request body." };
  }
}

/**
 * Removes ASCII control characters (except newlines/tabs) and trims whitespace.
 */
export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function validateContactPayload(body: unknown): ValidationResult<ContactPayload> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = body as Record<string, unknown>;
  const name = sanitizeText(raw.name, 100);
  const email = sanitizeText(raw.email, 160);
  const subject = sanitizeText(raw.subject, 160);
  const message = sanitizeText(raw.message, 2000);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please enter a message of at least 10 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      fieldErrors,
      error: "Please correct the highlighted fields.",
    };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

export function validateNavigatorPayload(
  body: unknown
): ValidationResult<{ messages: NavigatorMessageInput[] }> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = body as Record<string, unknown>;
  if (!Array.isArray(raw.messages) || raw.messages.length === 0) {
    return { ok: false, error: "Please provide a question to ask SANJAY AI." };
  }

  const sanitized: NavigatorMessageInput[] = [];
  for (const entry of raw.messages.slice(-10)) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    const role = item.role === "assistant" ? "assistant" : item.role === "user" ? "user" : null;
    const content = sanitizeText(item.content, 600);
    if (role && content.length > 0) {
      sanitized.push({ role, content });
    }
  }

  const lastMessage = sanitized[sanitized.length - 1];
  if (!lastMessage || lastMessage.role !== "user") {
    return { ok: false, error: "The latest message must be a non-empty user question." };
  }

  return { ok: true, data: { messages: sanitized } };
}
