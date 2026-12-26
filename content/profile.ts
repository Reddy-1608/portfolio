import type { Profile } from "./types";

/* ✏️ YOUR DETAILS. Change anything inside the quotes. */
export const profile: Profile = {
  name: "Manjunath Reddy Aenugu",
  shortName: "Manjunath",
  headline: "AI/ML Engineer · MSc Artificial Intelligence with Industry",
  valueLine:
    "I build practical AI systems, from classic ML to RAG and agentic LLM apps, and the guardrails that keep them safe.",
  location: "Leicester, UK",
  email: "manjunathreddyaenugu@gmail.com",
  githubUsername: "Reddy-1608",
  linkedinUrl: "https://www.linkedin.com/in/manjunathreddya",
  cvPath: "/cv/Manjunath_Reddy_Aenugu_CV.pdf",
  bookCallUrl: undefined, // ✏️ paste a Calendly or Google booking link here
  // ✏️ Availability: shown on the home page, /quick and the footer. Keep this wording exact.
  availability: [
    { label: "Placement", value: "12-month placement from June 2027" },
    { label: "Right to work", value: "No sponsorship needed for placement" },
    { label: "Graduating", value: "Graduating September 2027" },
    { label: "Location", value: "Leicester · anywhere in the UK" },
  ],
  openToWorkText: "Open to work · 12-month placement from June 2027",
  replyTime: "Usually replies within 24 hours",
};
