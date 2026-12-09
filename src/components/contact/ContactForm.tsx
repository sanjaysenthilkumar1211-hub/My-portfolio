"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/content";
import { validateContactPayload } from "@/lib/validation";
import { Button } from "@/components/ui/Button";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Validated contact form wired to POST /api/contact.
 * Reports delivery ONLY when the configured server email provider succeeds;
 * otherwise surfaces a transparent limitation notice with a pre-filled mailto fallback.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null);
  const [deliveredMessage, setDeliveredMessage] = useState<string | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<{
    message: string;
    mailto: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data: { emailConfigured?: boolean }) => {
        if (active) setEmailConfigured(Boolean(data.emailConfigured));
      })
      .catch(() => {
        if (active) setEmailConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDeliveredMessage(null);
    setFallbackNotice(null);
    setServerError(null);

    const validation = validateContactPayload({ name, email, subject, message });
    if (!validation.ok || !validation.data) {
      setErrors((validation.fieldErrors as FormErrors) ?? {});
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const data = (await response.json()) as {
        delivered?: boolean;
        errorCode?: string;
        message?: string;
        fieldErrors?: FormErrors;
        fallbackMailto?: string;
      };

      if (response.status === 400 && data.fieldErrors) {
        setErrors(data.fieldErrors);
        setServerError(data.message ?? "Please review the form inputs.");
        return;
      }

      if (response.ok && data.delivered) {
        setDeliveredMessage(data.message ?? "Your message has been delivered to Sanjay.");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (data.fallbackMailto) {
        setFallbackNotice({
          message:
            data.message ??
            "Direct server email delivery is not configured. Use the pre-filled email draft link below.",
          mailto: data.fallbackMailto,
        });
        return;
      }

      setServerError(data.message ?? "Unable to process your message right now.");
    } catch {
      setServerError("Network error while submitting the form. Please try emailing directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="rounded-xl border border-border bg-background/70 px-4 py-3 text-xs leading-relaxed text-ink-muted">
        {emailConfigured === true ? (
          <span>
            Direct email delivery is active. Messages are validated and sent securely to{" "}
            <strong className="font-medium text-primary">{profile.email}</strong>.
          </span>
        ) : emailConfigured === false ? (
          <span>
            Server email delivery (<code className="text-primary">RESEND_API_KEY</code>) is
            not configured yet. Submitting validates your inputs and provides a pre-filled{" "}
            <code className="text-primary">mailto:</code> draft to{" "}
            <strong className="font-medium text-primary">{profile.email}</strong>.
          </span>
        ) : (
          <span>Checking contact delivery configuration...</span>
        )}
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-xs font-semibold text-primary uppercase">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          className="mt-1.5 w-full rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm text-primary placeholder:text-secondary focus:border-accent focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-xs font-semibold text-primary uppercase">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          className="mt-1.5 w-full rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm text-primary placeholder:text-secondary focus:border-accent focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-semibold text-primary uppercase">
          Subject (Optional)
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Role, project collaboration, or enquiry"
          className="mt-1.5 w-full rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm text-primary placeholder:text-secondary focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-primary uppercase">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message..."
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 w-full rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm text-primary placeholder:text-secondary focus:border-accent focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {deliveredMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs leading-relaxed text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-100"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span>{deliveredMessage}</span>
        </div>
      )}

      {fallbackNotice && (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-primary dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-100"
        >
          <p className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <span>{fallbackNotice.message}</span>
          </p>
          <a
            href={fallbackNotice.mailto}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Pre-Filled Email Draft</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <Button type="submit" variant="primary" size="md" disabled={submitting}>
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{submitting ? "Sending..." : "Send Message"}</span>
      </Button>
    </form>
  );
}
