import { FIT_TAXONOMY, type FitStatus } from "@/content/fit-taxonomy";
import { projects } from "@/content/projects";

export type FitRow = { requirement: string; status: "MATCH" | "LEARNING" | "NOT_YET"; evidence: { label: string; href: string }[] };
export type FitResult = { rows: FitRow[]; summary: string; empty: boolean; truncated: boolean };

export const MAX_JD = 20000;
const STATUS: Record<FitStatus, FitRow["status"]> = { HAVE: "MATCH", LEARNING: "LEARNING", NO: "NOT_YET" };
const ORDER: Record<FitRow["status"], number> = { MATCH: 0, LEARNING: 1, NOT_YET: 2 };
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

// One regex per skill, built once. Letters or digits may not touch the match on either side.
const MATCHERS = FIT_TAXONOMY.map((s) => ({
  skill: s,
  re: new RegExp(`(?<![a-z0-9])(${s.synonyms.map(esc).join("|")})(?![a-z0-9])`),
}));

function toEvidence(ref: string) {
  if (ref.startsWith("page:")) {
    const [href, label] = ref.slice(5).split("|");
    return { href, label };
  }
  const p = projects.find((x) => x.slug === ref);
  return p ? { href: `/projects/${p.slug}/`, label: p.title } : null;
}

export function matchJob(jd: string): FitResult {
  const truncated = jd.length > MAX_JD;
  const text = (truncated ? jd.slice(0, MAX_JD) : jd).toLowerCase();
  const rows: FitRow[] = MATCHERS.filter((m) => m.re.test(text)).map(({ skill }) => ({
    requirement: skill.label,
    status: STATUS[skill.status],
    evidence: skill.evidence.map(toEvidence).filter((e): e is { href: string; label: string } => !!e),
  }));
  rows.sort((a, b) => ORDER[a.status] - ORDER[b.status]);

  if (!rows.length) {
    return {
      rows: [], empty: true, truncated,
      summary: text.trim()
        ? "I couldn't find specific skills in this advert. Here is my core profile: Python, machine learning, RAG and AI agents, and AI security (prompt injection and guardrails)."
        : "Paste a job description first.",
    };
  }
  const matched = rows.filter((r) => r.status === "MATCH").length;
  return { rows, empty: false, truncated, summary: `Matches ${matched} of ${rows.length} requirements found in this advert.` };
}
