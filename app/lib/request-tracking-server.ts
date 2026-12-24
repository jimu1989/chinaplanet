import "server-only";
import { createCipheriv, createDecipheriv, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { trackingLanguage, type TrackingReceipt } from "./request-tracking";

const KEY_CONTEXT = "chinaplanet-arabia/request-tracking/v1";
const MAX_AGE_SECONDS = 365 * 24 * 60 * 60;
const MAX_TOKEN_LENGTH = 512;
const CANONICAL_SITE_URL = "https://chinaplanet-arabia.vercel.app";

function deriveKey(purpose: string) {
  // Use only a dedicated server-only secret, never a database credential that might be a public key.
  const secret = process.env.REQUEST_TRACKING_SECRET;
  if (!secret) throw new Error("Tracking configuration is missing");
  return createHmac("sha256", secret).update(`${KEY_CONTEXT}/${purpose}`).digest();
}

export function isServiceRoleCredential(key: string | undefined): boolean {
  if (!key) return false;
  if (key.startsWith("sb_secret_")) return true;
  try {
    const parts = key.split(".");
    if (parts.length !== 3) return false;
    const claims = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")) as { role?: unknown };
    return claims.role === "service_role";
  } catch { return false; }
}

function isSupportedId(value: unknown): value is string {
  return typeof value === "string" && (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value) || /^\d{1,19}$/.test(value));
}

export function trackingReference(id: string) {
  if (!isSupportedId(id)) throw new Error("Invalid request ID");
  return "CPA-" + createHmac("sha256", deriveKey("reference")).update(id).digest("hex").slice(0, 12).toUpperCase();
}

function createToken(id: string, now = Math.floor(Date.now() / 1000)) {
  if (!isSupportedId(id)) throw new Error("Invalid request ID");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", deriveKey("encryption"), iv);
  cipher.setAAD(Buffer.from(KEY_CONTEXT));
  const encrypted = Buffer.concat([cipher.update(JSON.stringify({ id, exp: now + MAX_AGE_SECONDS }), "utf8"), cipher.final()]);
  const envelope = Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
  const signed = `v1.${envelope}`;
  const signature = createHmac("sha256", deriveKey("signature")).update(signed).digest("base64url");
  return `${signed}.${signature}`;
}

export function verifyTrackingToken(token: unknown, now = Math.floor(Date.now() / 1000)): string | null {
  if (typeof token !== "string" || token.length > MAX_TOKEN_LENGTH) return null;
  const match = /^v1\.([A-Za-z0-9_-]{38,400})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!match) return null;

  // Reject noncanonical base64 encodings before verification (prevents equivalent altered tokens).
  const signature = Buffer.from(match[2], "base64url");
  if (signature.length !== 32 || signature.toString("base64url") !== match[2]) return null;
  const expected = createHmac("sha256", deriveKey("signature")).update(`v1.${match[1]}`).digest();
  if (!timingSafeEqual(signature, expected)) return null;

  try {
    const envelope = Buffer.from(match[1], "base64url");
    if (envelope.length <= 28 || envelope.toString("base64url") !== match[1]) return null;
    const decipher = createDecipheriv("aes-256-gcm", deriveKey("encryption"), envelope.subarray(0, 12));
    decipher.setAAD(Buffer.from(KEY_CONTEXT));
    decipher.setAuthTag(envelope.subarray(12, 28));
    const payload = JSON.parse(Buffer.concat([decipher.update(envelope.subarray(28)), decipher.final()]).toString("utf8")) as { id?: unknown; exp?: unknown };
    return isSupportedId(payload.id) && Number.isSafeInteger(payload.exp) && Number(payload.exp) > now && Number(payload.exp) <= now + MAX_AGE_SECONDS
      ? payload.id
      : null;
  } catch {
    return null;
  }
}

export function createTrackingReceipt(id: string, language: unknown): TrackingReceipt {
  const token = createToken(id);
  const url = new URL("/track", CANONICAL_SITE_URL);
  url.searchParams.set("lang", trackingLanguage(language));
  // A fragment is never transmitted to the page URL, so it is not in browser referrers,
  // access logs, sitemap, or social-link preview requests.
  url.hash = token;
  return { reference: trackingReference(id), url: url.toString() };
}
