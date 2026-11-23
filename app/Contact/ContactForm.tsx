"use client";

import { useState, type FormEvent } from "react";

type FormStatus = {
  kind: "success" | "error";
  message: string;
};

function isResponseBody(
  value: unknown,
): value is { message?: string; error?: string } {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const body = value as Record<string, unknown>;
  return (
    (body.message === undefined || typeof body.message === "string") &&
    (body.error === undefined || typeof body.error === "string")
  );
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          subject: String(formData.get("subject") ?? ""),
          message: String(formData.get("message") ?? ""),
        }),
      });

      let responseBody: unknown;
      try {
        responseBody = await response.json();
      } catch (error) {
        if (!(error instanceof SyntaxError)) {
          throw error;
        }

        setStatus({
          kind: "error",
          message: "The server returned an unexpected response. Please try again.",
        });
        return;
      }

      const result = isResponseBody(responseBody) ? responseBody : {};
      if (!response.ok) {
        setStatus({
          kind: "error",
          message:
            result.error ?? "Your message could not be sent. Please try again.",
        });
        return;
      }

      form.reset();
      setStatus({
        kind: "success",
        message: result.message ?? "Your message has been sent.",
      });
    } catch (error) {
      if (!(error instanceof TypeError)) {
        throw error;
      }

      setStatus({
        kind: "error",
        message: "A network error prevented your message from being sent.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2 text-sm text-slate-300">
          <span>Your name</span>
          <input
            autoComplete="name"
            className="min-h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-lime-300/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-lime-300/10"
            maxLength={100}
            name="name"
            placeholder="Your name"
            required
          />
        </label>
        <label className="block space-y-2 text-sm text-slate-300">
          <span>Email address</span>
          <input
            autoComplete="email"
            className="min-h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-lime-300/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-lime-300/10"
            maxLength={254}
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
      </div>
      <label className="block space-y-2 text-sm text-slate-300">
        <span>Subject <small>(optional)</small></span>
        <input
          className="min-h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-lime-300/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-lime-300/10"
          maxLength={120}
          name="subject"
          placeholder="What would you like to discuss?"
        />
      </label>
      <label className="block space-y-2 text-sm text-slate-300">
        <span>Your message</span>
        <textarea
          className="w-full resize-y rounded-lg border border-white/10 bg-white/[0.035] px-3.5 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-lime-300/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-lime-300/10"
          maxLength={5000}
          minLength={10}
          name="message"
          placeholder="A little about your idea, question, or opportunity..."
          required
          rows={5}
        />
      </label>
      <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center">
        <button
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-lime-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-lime-200 disabled:cursor-wait disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p
          aria-live="polite"
          className={`min-h-5 text-xs ${
            status?.kind === "success" ? "text-lime-200" : "text-rose-300"
          }`}
          role="status"
        >
          {status?.message ?? ""}
        </p>
      </div>
    </form>
  );
}
