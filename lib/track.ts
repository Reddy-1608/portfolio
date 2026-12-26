/** Company tag from an application link like /?ref=barclays. Only a-z, 0-9 and "-", max 40. */
export function cleanRef(raw: string | null | undefined): string | null {
  const v = (raw ?? "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);
  return v || null;
}

/** Vercel's free plan counts page views but not custom events, so a visit from an
 *  application link is recorded as a page view of /ref/<company>/<page>. No personal data. */
export function refPageUrl(url: string): string {
  const u = new URL(url);
  const ref = cleanRef(u.searchParams.get("ref"));
  return ref ? `${u.origin}/ref/${ref}${u.pathname}` : `${u.origin}${u.pathname}`;
}
