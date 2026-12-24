import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isTrackingStatus } from "../../lib/request-tracking";
import { isServiceRoleCredential, trackingReference, verifyTrackingToken } from "../../lib/request-tracking-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
};

function json(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status, headers });
}

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 1024) return json({ error: "not_found" }, 404);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ error: "not_found" }, 404); }
    const token = typeof body === "object" && body !== null && "token" in body ? body.token : null;
    const id = verifyTrackingToken(token);
    if (!id) return json({ error: "not_found" }, 404);

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key || !isServiceRoleCredential(key)) return json({ error: "unavailable" }, 503);
    const admin = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data, error } = await admin.from("service_requests")
      .select("id,status,created_at")
      .eq("id", id)
      .maybeSingle();

    if (error) return json({ error: "unavailable" }, 503);
    if (!data) return json({ error: "not_found" }, 404);
    if (!isTrackingStatus(data.status) || typeof data.created_at !== "string") return json({ error: "unavailable" }, 503);
    const receivedAt = new Date(data.created_at);
    if (!Number.isFinite(receivedAt.getTime())) return json({ error: "unavailable" }, 503);
    // Deliberately do not select/return contact details, service, request notes, or database ID.
    return json({ reference: trackingReference(id), status: data.status, receivedAt: receivedAt.toISOString() }, 200);
  } catch {
    // Do not log the token, request body, or Supabase error content.
    return json({ error: "unavailable" }, 503);
  }
}
