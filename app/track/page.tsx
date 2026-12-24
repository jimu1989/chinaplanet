import type { Metadata } from "next";
import { trackingLanguage } from "../lib/request-tracking";
import TrackClient from "./track-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Request status | حالة الطلب",
  description: "Private ChinaPlanet Arabia request status.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  referrer: "no-referrer",
  alternates: { canonical: "/track", languages: {} },
  openGraph: { title: "ChinaPlanet Arabia | Request status", description: "Private request status.", url: "/track", images: [] },
  twitter: { card: "summary", title: "ChinaPlanet Arabia | Request status", description: "Private request status.", images: [] },
};

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return <TrackClient language={trackingLanguage((await searchParams).lang)} />;
}
