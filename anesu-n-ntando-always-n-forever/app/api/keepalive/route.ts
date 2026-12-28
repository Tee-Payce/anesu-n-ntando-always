import { NextResponse } from "next/server";
import { keepAlive } from "@/lib/db";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { ok: false, error: "DATABASE_URL is not configured" },
      { status: 503 },
    );
  }

  try {
    await keepAlive();
    console.log("[keepalive] pinged at", new Date().toISOString());
    return NextResponse.json({ ok: true, pinged_at: new Date().toISOString() });
  } catch (err) {
    console.error("[keepalive] failed:", err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
