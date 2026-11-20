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
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label className="contact-field">
          <span>Your name</span>
          <input
            autoComplete="name"
            maxLength={100}
            name="name"
            required
          />
        </label>
        <label className="contact-field">
          <span>Email address</span>
          <input
            autoComplete="email"
            maxLength={254}
            name="email"
            required
            type="email"
          />
        </label>
      </div>
      <label className="contact-field">
        <span>Subject <small>(optional)</small></span>
        <input maxLength={120} name="subject" />
      </label>
      <label className="contact-field">
        <span>Your message</span>
        <textarea maxLength={5000} minLength={10} name="message" required rows={6} />
      </label>
      <div className="contact-form-actions">
        <button
          className="button button-primary"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p
          aria-live="polite"
          className={`contact-form-status${status ? ` ${status.kind}` : ""}`}
          role="status"
        >
          {status?.message ?? ""}
        </p>
      </div>
    </form>
  );
}
