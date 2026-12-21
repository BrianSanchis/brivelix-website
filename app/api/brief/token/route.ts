import { connection, NextResponse, type NextRequest } from "next/server";
import { issueToken } from "@/lib/brief-token";
import { clientKey } from "@/lib/client-key";
import { getRateLimiters } from "@/lib/rate-limit";

/** Délivre le jeton anti-robot du questionnaire (voir lib/brief-token.ts). */
export async function GET(req: NextRequest) {
  await connection(); // jamais pré-rendu : un jeton par visiteur
  const limit = await getRateLimiters().request.limit(clientKey(req));
  const headers = { "Cache-Control": "no-store" };
  if (!limit.success) return NextResponse.json({ error: "rate_limited" }, { status: 429, headers });
  return NextResponse.json({ token: issueToken() }, { headers });
}
