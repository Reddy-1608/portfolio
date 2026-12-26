import type { EducationItem, ExperienceItem } from "./types";

/* ✏️ EDUCATION AND EXPERIENCE */
export const education: EducationItem[] = [
  { title: "MSc Artificial Intelligence with Industry", place: "University of Leicester, UK", dates: "Sep 2026 – Sep 2027", detail: "Modules include AI Security and Ethics, Computational Intelligence, and Interaction Design." },
  { title: "B.Tech Computer Science Engineering (AI and ML)", place: "CMR University, Bangalore", dates: "2022 – 2026", detail: "CGPA 8.14/10" },
  { title: "Karnataka PUC (Maths, Physics, Chemistry, Computers)", place: "Mahesh PU College, Bangalore", dates: "2022", detail: "78% overall, Computers 100/100" },
  { title: "ICSE Class 10", place: "New Indus Valley Residential School", dates: "2020", detail: "86%" },
];

export const experience: ExperienceItem[] = [
  { role: "AI and ML Intern", company: "InLighnX Global Pvt Ltd", dates: "Sep 2025 – Dec 2025 · remote",
    points: ["Built a fraud detection model on heavily imbalanced card transaction data.", "Received a letter of recommendation from the Director."] },
];
