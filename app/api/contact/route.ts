
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const senderPattern =
  /^(?:[^<>]+<[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+>|[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+)$/;

const MAX_BODY_CHARS = 32_000;
const RESEND_TIMEOUT_MS = 10_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const recentHits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();

  const recent = (recentHits.get(key) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    recentHits.set(key, recent);
    return true;
  }

  recent.push(now);
  recentHits.set(key, recent);

  return false;
}

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export async function POST(request: Request) {
  try {
    if (
      !request.headers
        .get("content-type")
        ?.includes("application/json")
    ) {
      return Response.json(
        { error: "Please submit valid JSON data." },
        { status: 415 }
      );
    }

    const ip =
      request.headers
        .get("x-forwarded-for")
        ?.split(",")[0]
        ?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return Response.json(
        { error: "Too many messages. Please try again later." },
        { status: 429 }
      );
    }

    const raw = await request.text();

    if (raw.length > MAX_BODY_CHARS) {
      return Response.json(
        { error: "Your message is too large." },
        { status: 413 }
      );
    }

    let payload: unknown;

    try {
      payload = JSON.parse(raw);
    } catch {
      return Response.json(
        { error: "Invalid form data." },
        { status: 400 }
      );
    }

    if (!isRecord(payload)) {
      return Response.json(
        { error: "Invalid form data." },
        { status: 400 }
      );
    }

    // Spam protection
    if (
      typeof payload.website === "string" &&
      payload.website.trim() !== ""
    ) {
      return Response.json({
        success: true,
        message: "Thank you. Your message has been sent.",
      });
    }

    const name =
      typeof payload.name === "string"
        ? payload.name.trim()
        : "";

    const email =
      typeof payload.email === "string"
        ? payload.email.trim()
        : "";

    const subject =
      typeof payload.subject === "string"
        ? payload.subject
            .replace(/[\r\n]+/g, " ")
            .trim()
            .slice(0, 120)
        : "";

    const message =
      typeof payload.message === "string"
        ? payload.message.trim()
        : "";

    if (name.length < 2 || name.length > 100) {
      return Response.json(
        { error: "Enter a valid name." },
        { status: 400 }
      );
    }

    if (!emailPattern.test(email) || email.length > 254) {
      return Response.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 5000) {
      return Response.json(
        {
          error:
            "Message must be between 10 and 5000 characters.",
        },
        { status: 400 }
      );
    }

    // Environment variables
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;

    if (
      !apiKey ||
      !recipient ||
      !emailPattern.test(recipient) ||
      !sender ||
      !senderPattern.test(sender)
    ) {
      console.error(
        "Contact form environment variables are missing or invalid."
      );

      return Response.json(
        { error: "Contact service is not configured." },
        { status: 503 }
      );
    }

    // Send email through Resend
    const emailResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          reply_to: email,
          subject: subject || "New Portfolio Inquiry",
          text: `
Name: ${name}
Email: ${email}

Message:
${message}
          `,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
      }
    );

    if (!emailResponse.ok) {
      const errorDetails = await emailResponse.text();

      console.error(
        `Resend error (${emailResponse.status}):`,
        errorDetails
      );

      return Response.json(
        {
          error:
            "Unable to send your message. Please try again later.",
        },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      message:
        "Thank you! Your message has been sent successfully.",
    });

  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      {
        error: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}
