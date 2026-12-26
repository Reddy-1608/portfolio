import type { SkillGroup } from "./types";

/* ✏️ SKILLS: every skill links to the project that proves it (evidence = project slugs). */
export const skillGroups: SkillGroup[] = [
  { group: "LLMs, RAG and agents", skills: [
    { name: "RAG", evidence: ["rag-from-scratch", "legal-ai-assistant", "multimodal-rag", "agentic-rag-live-data"] },
    { name: "LangGraph and agents", evidence: ["agentic-rag-live-data", "ai-research-agent"] },
    { name: "LangChain", evidence: ["legal-ai-assistant"] },
    { name: "Ollama and local models", evidence: ["promptshield", "offline-ai-guardrails"] },
  ]},
  { group: "AI security", skills: [
    { name: "Prompt injection testing", evidence: ["promptshield"] },
    { name: "Guardrails", evidence: ["promptshield", "offline-ai-guardrails"] },
  ]},
  { group: "Machine learning", skills: [
    { name: "scikit-learn", evidence: ["credit-card-fraud-detection"] },
    { name: "Imbalanced data and evaluation", evidence: ["credit-card-fraud-detection"] },
    { name: "Regression and statistics", evidence: ["mortgage-loan-analysis"] },
  ]},
  { group: "Data and tools", skills: [
    { name: "Python", evidence: ["credit-card-fraud-detection", "rag-from-scratch", "promptshield"] },
    { name: "pandas and NumPy", evidence: ["mortgage-loan-analysis", "credit-card-fraud-detection"] },
    { name: "Git and GitHub", evidence: ["agentic-rag-live-data"] },
  ]},
];
