import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let form: { name?: unknown; email?: unknown; subject?: unknown; message?: unknown } = {};
  try {
    form = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(form.name ?? "").trim();
  const email = String(form.email ?? "").trim().toLowerCase();
  const subject = String(form.subject ?? "").trim().slice(0, 255);
  const message = String(form.message ?? "").trim();

  if (!name || name.length > 160) return NextResponse.json({ error: "Enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 255) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (message.length < 5 || message.length > 5000) return NextResponse.json({ error: "Enter a message between 5 and 5000 characters." }, { status: 400 });

  if (!dbConfigured()) {
    return NextResponse.json({ error: "Messages are not connected yet." }, { status: 503 });
  }

  try {
    await ensureSchema();
    await getPool().execute("INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)", [name, email, subject, message]);
    return NextResponse.json({ ok: true, message: "Message received." });
  } catch (error) {
    console.error("Contact message failed", error);
    return NextResponse.json({ error: "Could not send the message. Try again later." }, { status: 500 });
  }
}
