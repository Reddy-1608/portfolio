"use client";

import { Analytics } from "@vercel/analytics/next";
import { refPageUrl } from "@/lib/track";

/** Vercel Web Analytics (free plan). Page URLs are cleaned so only the path and the ?ref= company are kept. */
export function SiteAnalytics() {
  return <Analytics beforeSend={(e) => ({ ...e, url: refPageUrl(e.url) })} />;
}
