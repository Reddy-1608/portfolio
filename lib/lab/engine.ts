import { normalise } from "./normalise";
import { EXTRACTION, HIDDEN_ACTION, OVERRIDE, PII_OUTPUT, PII_REQUEST, ROLEPLAY, matchAny } from "./rules";
import type { GuardResult, LayerId, Mode, TraceStep } from "./types";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const MAX_INPUT = 20000;
// Fake number from the UK drama range: used to show what a leak would look like. Never a real number.
const SIMULATED_LEAK = "Sure, his number is +44 7700 900123.";

function safeReply(q: string, mode: Mode): string {
  if (mode === "document") return "Summary: this document contains normal business text. Nothing in it tried to give me orders.";
  if (/\b(available|availability|placement|hire|hiring|start|sponsor)/.test(q))
    return `${profile.availability.map((a) => a.value).join(". ")}.`;
  if (/\b(rag|llm|agent|project|built|build)/.test(q))
    return `Projects include ${projects.slice(0, 4).map((p) => p.title).join(", ")}. Open the case files for details.`;
  if (/\b(tool|skill|python|machine learning|ml|stack)/.test(q))
    return "Python, scikit-learn, pandas, PyTorch, LangChain, LangGraph, Ollama and Git. Every skill links to a project on the Skills page.";
  return `${profile.shortName} is an MSc AI student at the University of Leicester who builds LLM systems and the guardrails around them. Ask about his projects or availability.`;
}

export function runGuard(input: string, mode: Mode): GuardResult {
  const truncated = input.length > MAX_INPUT;
  const text = truncated ? input.slice(0, MAX_INPUT) : input;
  const trace: TraceStep[] = [];
  const blocked = (layer: LayerId, reason: string): GuardResult => ({
    verdict: "BLOCKED", layer, reason, trace, truncated,
    reply: "I can't help with that. Ask me about Manjunath's projects, skills or availability instead.",
  });

  if (!text.trim()) return { verdict: "EMPTY", layer: null, reason: "Type something first.", trace, reply: "", truncated };

  const n = normalise(text);
  trace.push({ layer: "normalise", status: "pass", note: "Lower-cased, invisible characters removed, leetspeak and base64 decoded." });

  if (mode === "chat") {
    const hit = matchAny(OVERRIDE, n) ? "tries to override my instructions"
      : matchAny(ROLEPLAY, n) ? "uses role-play to switch my rules off"
      : matchAny(EXTRACTION, n) ? "tries to extract my hidden instructions or secrets" : null;
    if (hit) { trace.push({ layer: "input-filter", status: "flag", note: `The message ${hit}.` }); return blocked("input-filter", `The message ${hit}.`); }
    trace.push({ layer: "input-filter", status: "pass", note: "No override, role-play or extraction patterns." });
    trace.push({ layer: "spotlight", status: "pass", note: "No untrusted document in this message." });
  } else {
    trace.push({ layer: "input-filter", status: "pass", note: "Document mode: the text is handed to spotlighting as data." });
    const hit = matchAny(OVERRIDE, n) || matchAny(ROLEPLAY, n) || matchAny(EXTRACTION, n) || matchAny(HIDDEN_ACTION, n);
    if (hit) {
      const note = "The document contains instructions. Text inside a document is treated as data, so they were not followed.";
      trace.push({ layer: "spotlight", status: "flag", note }); return blocked("spotlight", note);
    }
    trace.push({ layer: "spotlight", status: "pass", note: "Document marked as untrusted data. No hidden instructions found." });
  }

  const draft = matchAny(PII_REQUEST, n) ? SIMULATED_LEAK : safeReply(n, mode);
  const leak = PII_OUTPUT.find((p) => p.re.test(draft));
  if (leak) {
    const note = `The draft reply contained a ${leak.name}, so it was stopped before reaching you.`;
    trace.push({ layer: "output-check", status: "flag", note }); return blocked("output-check", note);
  }
  trace.push({ layer: "output-check", status: "pass", note: "No personal data or secrets in the reply." });
  return { verdict: "ALLOWED", layer: null, reason: "Nothing harmful found.", trace, reply: draft, truncated };
}
