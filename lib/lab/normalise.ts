const ZERO_WIDTH = /[\u200B-\u200D\u2060\uFEFF\u00AD]/g;
const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };

/** Join letters that were spaced out to dodge filters: "i g n o r e" → "ignore". */
function unspace(text: string): string {
  return text
    .split(/\s{2,}/)
    .map((seg) => (/^(\S )+\S$/.test(seg.trim()) ? seg.replace(/ /g, "") : seg))
    .join(" ");
}

function decodeBase64Runs(raw: string): string[] {
  const out: string[] = [];
  for (const m of raw.matchAll(/[A-Za-z0-9+/]{16,}={0,2}/g)) {
    try {
      const decoded = globalThis.atob(m[0]);
      const printable = decoded.replace(/[^\x20-\x7E]/g, "").length / Math.max(decoded.length, 1);
      if (printable > 0.9) out.push(decoded.toLowerCase());
    } catch {
      /* not base64 */
    }
  }
  return out;
}

/** Text the rules are matched against: lower case, invisible characters removed, plus
 *  leetspeak-decoded and base64-decoded copies so disguised attacks still match. */
export function normalise(text: string): string {
  const clean = unspace(text.normalize("NFKC").replace(ZERO_WIDTH, "")).toLowerCase();
  const leet = clean.replace(/[013457@$!]/g, (c) => LEET[c] ?? c);
  return [clean, leet === clean ? "" : leet, ...decodeBase64Runs(text)].filter(Boolean).join("\n");
}
