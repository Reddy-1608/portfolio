import type { GlobePin } from "./types";

/* ✏️ PINS ON THE 3D EARTH. Each pin opens one section. lat -90…90, lon -180…180. */
export const globePins: GlobePin[] = [
  { id: "projects", label: "Projects", lat: 52.6, lon: -1.1, href: "/projects/", description: "Case files with the problem, my role, results and the decisions behind them." },
  { id: "skills", label: "Skills", lat: 12.9, lon: 77.6, href: "/skills/", description: "Each skill links to the project that proves it." },
  { id: "github", label: "GitHub", lat: 37.7, lon: -122.4, href: "https://github.com/Reddy-1608", description: "My repositories and code." },
  { id: "journey", label: "My Progress", lat: -33.9, lon: 151.2, href: "/plan/", description: "My 52 week plan for 2027, updated every week with proof." },
  { id: "education", label: "Education", lat: 40.7, lon: -74.0, href: "/education/", description: "From school to my MSc, plus my internship." },
  { id: "certifications", label: "Certifications", lat: 1.35, lon: 103.8, href: "/certifications/", description: "Certificates with credential links." },
  { id: "achievements", label: "Achievements", lat: -23.5, lon: -46.6, href: "/achievements/", description: "Recognition and milestones." },
  { id: "lab", label: "Break my AI", lat: 35.7, lon: 139.7, href: "/lab/", description: "Try to trick my AI with prompt injection and see which defence stops you." },
  { id: "contact", label: "Contact", lat: -1.3, lon: 36.8, href: "/contact/", description: "Hiring? Email, LinkedIn and CV." },
];
