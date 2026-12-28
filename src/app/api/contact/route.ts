import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { isRateLimited } from "@/lib/rate-limit";

/**
 * Contact form delivery.
 *
 * Messages are written to the Firestore `messages` collection via its REST API
 * using only the public project ID. Structurally this mirrors an unauthenticated
 * client write, but firestore.rules only permits `create` on `messages`
 * (never read/update/delete), and the payload is validated and sanitized here.
 * Admins read messages through the Firebase console or a future /admin/messages
 * page that uses authenticated client reads.
 */

type CreateDocumentRequest = {
  fields: Record<string, { stringValue?: string; timestampValue?: string }>;
};

function projectId(): string | null {
  const id = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  return id && !id.startsWith("your_") ? id : null;
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const result = contactSchema.safeParse(payload);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid contact payload." },
        { status: 400 },
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "local";

    if (isRateLimited(ip, 3, 60_000)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 },
      );
    }

    const id = projectId();
    if (!id) {
      return NextResponse.json(
        { error: "The message store is not configured yet. Add NEXT_PUBLIC_FIREBASE_PROJECT_ID to enable form submissions." },
        { status: 503 },
      );
    }

    const sanitized = {
      name: result.data.name.replace(/[<>]/g, "").trim(),
      email: result.data.email.trim().toLowerCase(),
      subject: (result.data.subject ?? "Portfolio enquiry").replace(/[<>]/g, "").trim(),
      message: result.data.message.replace(/[<>]/g, "").trim(),
    };

    const body: CreateDocumentRequest = {
      fields: {
        name: { stringValue: sanitized.name },
        email: { stringValue: sanitized.email },
        subject: { stringValue: sanitized.subject },
        message: { stringValue: sanitized.message },
        status: { stringValue: "UNREAD" },
        createdAt: { timestampValue: new Date().toISOString() },
      },
    };

    const url = `https://firestore.googleapis.com/v1/projects/${id}/databases/(default)/documents/messages`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      console.error("Contact Firestore write failed:", res.status, await res.text().catch(() => ""));
      return NextResponse.json(
        { error: "Something went wrong while saving the message." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, message: "Message stored successfully." });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while saving the message." },
      { status: 500 },
    );
  }
}
