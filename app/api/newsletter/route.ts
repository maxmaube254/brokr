import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 255) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  if (!dbConfigured()) {
    return NextResponse.json({ error: "The newsletter list is not connected yet." }, { status: 503 });
  }

  try {
    await ensureSchema();
    await getPool().execute("INSERT INTO newsletter_subscribers (email) VALUES (?) ON DUPLICATE KEY UPDATE email = VALUES(email)", [email]);
    return NextResponse.json({ ok: true, message: "Subscribed." });
  } catch (error) {
    console.error("Newsletter signup failed", error);
    return NextResponse.json({ error: "Could not subscribe. Try again later." }, { status: 500 });
  }
}
