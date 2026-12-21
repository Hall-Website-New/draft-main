import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/store";

export async function GET() {
  return NextResponse.json({
    ok: true,
    storage: isSupabaseConfigured() ? "supabase" : "local-json",
    timestamp: new Date().toISOString(),
  });
}
