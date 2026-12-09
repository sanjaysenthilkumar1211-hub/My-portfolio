"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Bot,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SuggestedRoute {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system-notice";
  content: string;
  suggestedRoutes?: SuggestedRoute[];
}

const SUGGESTED_QUESTIONS = [
  "Tell me about DAI 2.0",
  "What are Sanjay's technical skills?",
  "Where has Sanjay interned?",
  "Tell me about SHASTHI GURU & ventures",
  "How can I contact Sanjay?",
] as const;

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Ask about Sanjay's background, B.Tech CSE (AI) education, projects (DAI 2.0, Cyber Threat Platform, EdgeFusionNet, Automation & Apps), internships, Digital Marketing certification, SHASTHI GURU venture interests, or contact details.",
  suggestedRoutes: [
    { label: "Work", href: "/work" },
    { label: "Skills", href: "/skills" },
    { label: "Experience", href: "/experience" },
  ],
};

/**
 * Floating AI Portfolio Navigator backed by server-side OpenAI integration and
 * an honest unavailable/navigation fallback when OPENAI_API_KEY is not configured.
 */
export function SanjayNavigator() {
  const [open, setOpen] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  useEffect(() => {
    if (!open || configured !== null) return;
    let active = true;

    fetch("/api/navigator")
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (active) setConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (active) setConfigured(false);
      });

    return () => {
      active = false;
    };
  }, [open, configured]);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => launcherRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setErrorMessage(null);
    setInput("");
  };

  const submitQuestion = async (rawText: string) => {
    const text = rawText.trim();
    if (!text) {
      setErrorMessage("Please enter a question before sending.");
      return;
    }
    if (loading) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: nextId("user"),
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    const apiHistory = nextMessages
      .filter((m) => m.id !== "welcome" && m.role !== "system-notice")
      .slice(-10)
      .map((m) => ({
        role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
        content: m.content,
      }));

    try {
      const response = await fetch("/api/navigator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiHistory }),
      });

      const data = (await response.json()) as {
        configured?: boolean;
        errorCode?: string;
        message?: string;
        reply?: string;
        suggestedRoutes?: SuggestedRoute[];
      };

      if (response.status === 503 && data.errorCode === "AI_NOT_CONFIGURED") {
        setConfigured(false);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("notice"),
            role: "system-notice",
            content:
              "Live AI responses are unavailable because OPENAI_API_KEY is not configured on the server. Use the verified page links below to explore that topic directly:",
            suggestedRoutes: data.suggestedRoutes ?? [],
          },
        ]);
        return;
      }

      if (!response.ok || !data.reply) {
        setErrorMessage(
          data.message || "Unable to complete your request. Please try again."
        );
        return;
      }

      setConfigured(true);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("assistant"),
          role: "assistant",
          content: data.reply as string,
          suggestedRoutes: data.suggestedRoutes ?? [],
        },
      ]);
    } catch {
      setErrorMessage(
        "Network error while contacting SANJAY AI. Please verify your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Assistant Launcher */}
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open SANJAY AI — Portfolio Navigator"
          className="fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border-strong bg-primary px-4 py-3 text-sm font-medium text-on-primary shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-primary-hover sm:right-6 sm:bottom-6"
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <Sparkles className="h-4 w-4 text-on-primary" aria-hidden="true" />
          <span className="font-display text-xs font-semibold tracking-wide sm:text-sm">
            SANJAY AI
          </span>
        </button>
      )}

      {/* Assistant Chat Panel */}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="SANJAY AI — Portfolio Navigator"
          className="fixed right-3 bottom-3 left-3 z-50 flex max-h-[min(620px,calc(100dvh-5.5rem))] flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl sm:right-6 sm:bottom-6 sm:left-auto sm:w-[410px]"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 border-b border-border bg-[#111827] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 text-white">
                <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xs font-semibold tracking-[0.08em] uppercase">
                  SANJAY AI — PORTFOLIO NAVIGATOR
                </h2>
                <p className="text-[11px] text-secondary">
                  {configured === true
                    ? "Grounded OpenAI assistant active"
                    : configured === false
                      ? "API key not configured · Navigation mode"
                      : "Checking server configuration..."}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-secondary transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close SANJAY AI"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-secondary transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Transparent Unavailable Notice when API key is missing */}
          {configured === false && (
            <div className="border-b border-border bg-background px-4 py-2.5 text-xs leading-relaxed text-ink-muted">
              <strong className="font-semibold text-primary">AI Unavailable:</strong>{" "}
              <code className="text-[11px] text-primary">OPENAI_API_KEY</code> is not set
              on the server. Asking a question returns matched portfolio links rather than
              simulated AI text.
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 space-y-3.5 overflow-y-auto bg-background/60 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col",
                  msg.role === "user" ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "rounded-br-xs bg-primary text-on-primary"
                      : msg.role === "system-notice"
                        ? "rounded-bl-xs border border-amber-300/70 bg-amber-50 text-primary dark:border-amber-500/40 dark:bg-amber-950/60 dark:text-amber-100"
                        : "rounded-bl-xs border border-border bg-surface text-primary shadow-2xs"
                  )}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>

                  {msg.suggestedRoutes && msg.suggestedRoutes.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-border/70 pt-2">
                      {msg.suggestedRoutes.map((route) => (
                        <Link
                          key={route.href}
                          href={route.href}
                          className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-background px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                        >
                          <span>{route.label}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div
                  aria-label="SANJAY AI is thinking"
                  className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-xs border border-border bg-surface px-4 py-3 text-xs text-ink-muted"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
                </div>
              </div>
            )}

            {/* Suggested Prompts on initial turn */}
            {messages.length === 1 && !loading && (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
                  Suggested Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => submitQuestion(q)}
                      className="cursor-pointer rounded-xl border border-border-strong bg-surface px-3 py-1.5 text-left text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="flex items-center gap-2 border-t border-red-200 bg-red-50 px-4 py-2 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-200"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-surface p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              maxLength={500}
              placeholder="Ask about projects, skills, or experience..."
              aria-label="Ask SANJAY AI a question"
              className="w-full rounded-xl border border-border-strong bg-background px-3.5 py-2 text-sm text-primary placeholder:text-secondary focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-primary text-on-primary transition-colors hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
