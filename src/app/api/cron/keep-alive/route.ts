import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

// Keeps the Supabase project active so it doesn't get auto-paused for
// inactivity. Always pings Supabase, even when the CRON_SECRET header is
// missing/misconfigured on the Vercel side — a stray unauthorized hit here
// is harmless (read-only), whereas silently skipping the ping would defeat
// the entire point of this endpoint.
export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  const authorized = authHeader === `Bearer ${process.env.CRON_SECRET}`;

  const supabase = createAdminClient();
  const { error } = await supabase.rpc("ping", {});

  if (error) {
    const { error: fallbackError } = await supabase
      .from("settings")
      .select("key")
      .limit(1);
    if (fallbackError) {
      return NextResponse.json({ ok: false, authorized, error: fallbackError.message }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, authorized, ts: new Date().toISOString() });
}
