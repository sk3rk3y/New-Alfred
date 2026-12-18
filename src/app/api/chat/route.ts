import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

/**
 * POST /api/chat
 * Intelligence Engine endpoint — Phase 2.
 * Currently returns a placeholder response after validating auth.
 */
export async function POST(request: Request) {
  // 1. Validate authentication — server-side, not just client-side
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Parse request body
  const body = await request.json().catch(() => null);
  if (!body?.message) {
    return NextResponse.json({ error: "Missing message" }, { status: 400 });
  }

  // 3. Intelligence Engine — Phase 2
  // Will integrate AI provider here
  return NextResponse.json(
    {
      reply:
        "Intelligence Engine not yet configured. Phase 2 will enable this.",
    },
    { status: 503 }
  );
}
