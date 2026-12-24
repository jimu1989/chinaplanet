import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
type Forecast = { temperature: number; humidity: number; wind: number; validAt: number; updatedAt: string; source: string };
type Entry = { data: Forecast; expires: number; lastModified: string | null };
const forecasts = new Map<string, Entry>();
const inflight = new Map<string, Promise<Entry>>();
const USER_AGENT = "ChinaPlanetArabia/1.0 https://chinaplanet-arabia.vercel.app";

function headers(entry: Entry) {
  const seconds = Math.max(0, Math.floor((entry.expires - Date.now()) / 1000));
  return { "Cache-Control": `public, max-age=${seconds}, s-maxage=${seconds}` };
}

async function fetchForecast(key: string, lat: string, lon: string, old?: Entry): Promise<Entry> {
  const response = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`, {
    headers: { "User-Agent": USER_AGENT, ...(old?.lastModified ? { "If-Modified-Since": old.lastModified } : {}) },
    signal: AbortSignal.timeout(10000), cache: "no-store",
  });
  const expiresHeader = Date.parse(response.headers.get("expires") ?? "");
  const expires = Math.max(Date.now() + 60 * 1000, Number.isFinite(expiresHeader) ? expiresHeader : Date.now() + 60 * 60 * 1000);
  if (response.status === 304 && old) { const entry = { ...old, expires }; forecasts.set(key, entry); return entry; }
  if (response.status === 203) console.warn("MET weather API version deprecated");
  if (!response.ok) throw new Error(`MET weather status ${response.status}`);
  const json = await response.json();
  const timeseries = json?.properties?.timeseries;
  if (!Array.isArray(timeseries) || !timeseries.length) throw new Error("MET weather response empty");
  const point = timeseries.reduce((best, next) => Math.abs(Date.parse(next.time) - Date.now()) < Math.abs(Date.parse(best.time) - Date.now()) ? next : best);
  const d = point?.data?.instant?.details;
  const validAt = Date.parse(point?.time);
  const updatedAt = json?.properties?.meta?.updated_at;
  if (![d?.air_temperature, d?.relative_humidity, d?.wind_speed, validAt].every(Number.isFinite) || typeof updatedAt !== "string" || !Number.isFinite(Date.parse(updatedAt))) throw new Error("MET weather data incomplete");
  const entry: Entry = { data: { temperature: d.air_temperature, humidity: d.relative_humidity, wind: Math.round(d.wind_speed * 36) / 10, validAt, updatedAt, source: "MET Norway" }, expires, lastModified: response.headers.get("last-modified") };
  if (forecasts.size >= 300) { const first = forecasts.keys().next().value; if (first) forecasts.delete(first); }
  forecasts.set(key, entry);
  return entry;
}

export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams;
    const latitude = params.get("lat"), longitude = params.get("lon");
    if (latitude === null || longitude === null || !latitude.trim() || !longitude.trim()) return NextResponse.json({ error: "Missing coordinates" }, { status: 400 });
    const la = Number(latitude), lo = Number(longitude);
    if (!Number.isFinite(la) || !Number.isFinite(lo) || la < 15 || la > 54 || lo < 34 || lo > 135) return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
    // City-level coordinates capped to 4 decimals, without user GPS or identifying information.
    const lat = (Math.trunc(la * 10000) / 10000).toFixed(4), lon = (Math.trunc(lo * 10000) / 10000).toFixed(4);
    const key = `${lat},${lon}`;
    const old = forecasts.get(key);
    if (old && Date.now() < old.expires) return NextResponse.json(old.data, { headers: headers(old) });
    if (inflight.size >= 8 && !inflight.has(key)) return NextResponse.json({ error: "Weather service busy; please retry shortly" }, { status: 503, headers: { "Retry-After": "30" } });
    let pending = inflight.get(key);
    if (!pending) { pending = fetchForecast(key, lat, lon, old).finally(() => inflight.delete(key)); inflight.set(key, pending); }
    const entry = await pending;
    return NextResponse.json(entry.data, { headers: headers(entry) });
  } catch (error) {
    console.warn("Weather data unavailable", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Weather unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
