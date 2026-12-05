import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabaseConfigured = isSupabaseConfigured();

  return NextResponse.json(
    {
      status: "ok",
      service: "ai-study-buddy",
      brand: "Vasudev AI",
      phase: 1,
      persistenceMode: supabaseConfigured ? "supabase-ready" : "guest-cookie",
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
