import { getMongoClient, getMongoConnectionInfo } from "@/lib/mongodb";

export const runtime = "nodejs";
export const maxDuration = 10;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

function cleanText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function jsonResponse(
  body: { error?: string; ok?: boolean; code?: string },
  status: number
) {
  return Response.json(body, { status });
}

function getErrorDetails(error: unknown) {
  const errorName = error instanceof Error ? error.name : "UnknownError";
  const errorMessage = error instanceof Error ? error.message : String(error);
  const lowerMessage = errorMessage.toLowerCase();

  if (lowerMessage.includes("bad auth") || lowerMessage.includes("auth")) {
    return { errorName, errorMessage, code: "MONGODB_AUTH_FAILED" };
  }

  if (lowerMessage.includes("timed out") || lowerMessage.includes("timeout")) {
    return { errorName, errorMessage, code: "MONGODB_TIMEOUT" };
  }

  if (
    lowerMessage.includes("ssl") ||
    lowerMessage.includes("tls") ||
    lowerMessage.includes("certificate") ||
    lowerMessage.includes("alert internal error")
  ) {
    return { errorName, errorMessage, code: "MONGODB_TLS_OR_NETWORK_ERROR" };
  }

  if (
    lowerMessage.includes("econnrefused") ||
    lowerMessage.includes("enotfound") ||
    lowerMessage.includes("querysrv")
  ) {
    return { errorName, errorMessage, code: "MONGODB_NETWORK_ERROR" };
  }

  return { errorName, errorMessage, code: "MONGODB_SAVE_FAILED" };
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  const name = cleanText(payload.name);
  const email = cleanText(payload.email);
  const message = cleanText(payload.message);
  const website = cleanText(payload.website);

  if (website) {
    return jsonResponse({ ok: true }, 200);
  }

  if (!name || !email || !message) {
    return jsonResponse({ error: "Name, email, and message are required." }, 400);
  }

  if (!isValidEmail(email)) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }

  if (name.length > 120 || email.length > 180 || message.length > 3000) {
    return jsonResponse({ error: "Message is too long." }, 400);
  }

  const hasDatabase = Boolean(process.env.MONGODB_URI);
  const hasEmail = Boolean(process.env.RESEND_API_KEY);

  if (!hasDatabase && !hasEmail) {
    return jsonResponse({ error: "Contact form is not configured yet." }, 503);
  }

  const contact = { name, email: email.toLowerCase(), message };

  // Save and notify in parallel; the message is delivered if either succeeds.
  const [saved, notified] = await Promise.all([
    hasDatabase ? saveMessage(contact, request) : Promise.resolve(false),
    hasEmail ? sendNotification(contact) : Promise.resolve(false),
  ]);

  if (!saved && !notified) {
    return jsonResponse({ error: "Message could not be sent right now." }, 502);
  }

  return jsonResponse({ ok: true }, 200);
}

type Contact = { name: string; email: string; message: string };

async function saveMessage(contact: Contact, request: Request) {
  const dbName = process.env.MONGODB_DB || "portfolio";
  const collectionName = process.env.MONGODB_MESSAGES_COLLECTION || "messages";

  try {
    const client = await getMongoClient();

    await client.db(dbName).collection(collectionName).insertOne({
      ...contact,
      status: "unread",
      source: "portfolio-contact-form",
      createdAt: new Date(),
      metadata: {
        userAgent: request.headers.get("user-agent"),
        referrer: request.headers.get("referer"),
      },
    });

    return true;
  } catch (error) {
    const details = getErrorDetails(error);

    console.error("MongoDB contact insert failed", {
      dbName,
      collectionName,
      ...getMongoConnectionInfo(),
      errorName: details.errorName,
      errorMessage: details.errorMessage,
      code: details.code,
    });

    return false;
  }
}

async function sendNotification(contact: Contact) {
  const to = process.env.CONTACT_NOTIFY_EMAIL || "ijassandhu.dev@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: contact.email,
        subject: `Portfolio message from ${contact.name}`,
        text: `Name: ${contact.name}\nEmail: ${contact.email}\n\n${contact.message}`,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("Resend notification failed", {
        status: response.status,
        body: await response.text(),
      });
      return false;
    }

    return true;
  } catch (error) {
    console.error("Resend notification failed", {
      errorMessage: error instanceof Error ? error.message : String(error),
    });
    return false;
  }
}
