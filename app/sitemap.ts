import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

export const dynamic = "force-static";
const BASE = "https://manjunath-reddy.vercel.app"; // ✏️ change once the domain is bought

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "lab", "fit", "projects", "plan", "notebook", "skills", "education", "certifications", "achievements", "contact", "quick", "cv"];
  return [...pages.map((p) => `${BASE}/${p}${p ? "/" : ""}`), ...projects.map((p) => `${BASE}/projects/${p.slug}/`)].map((url) => ({ url }));
}
