import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!dbConfigured()) {
    return NextResponse.json({ ok: false, database: "not configured" }, { status: 503 });
  }
  try {
    await ensureSchema();
    await getPool().query("SELECT 1");
    return NextResponse.json({ ok: true, database: "connected" });
  } catch (error) {
    console.error("Health check failed", error);
    return NextResponse.json({ ok: false, database: "error" }, { status: 500 });
  }
}
