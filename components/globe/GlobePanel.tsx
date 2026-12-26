"use client";

import Link from "next/link";
import { useEffect } from "react";
import { globePins } from "@/content/globe";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { notebook } from "@/content/notebook";
import { education } from "@/content/education";
import { certifications } from "@/content/certifications";
import { achievements } from "@/content/achievements";
import { profile } from "@/content/profile";
import { LAB_ATTACKS } from "@/content/lab-attacks";

type Row = { a: string; b?: string; href?: string };

function previewRows(id: string): Row[] {
  switch (id) {
    case "projects": return projects.filter((p) => p.featured).map((p) => ({ a: p.title, b: p.results[0]?.value, href: `/projects/${p.slug}/` }));
    case "skills": return skillGroups.map((g) => ({ a: g.group, b: `${g.skills.length}` }));
    case "github": return [{ a: `github.com/${profile.githubUsername}`, href: `https://github.com/${profile.githubUsername}` }];
    case "journey": return notebook.slice(0, 3).map((n) => ({ a: n.text, b: n.date }));
    case "education": return education.slice(0, 2).map((e) => ({ a: e.title, b: e.dates }));
    case "certifications": return certifications.slice(0, 3).map((c) => ({ a: c.name, b: c.issuer }));
    case "achievements": return achievements.slice(0, 3).map((a) => ({ a: a.title }));
    case "lab": return LAB_ATTACKS.slice(0, 3).map((a) => ({ a: a.kind, b: "blocked" }));
    case "contact": return [{ a: profile.email, href: `mailto:${profile.email}` }, { a: profile.replyTime }];
    default: return [];
  }
}

export function GlobePanel({ id, onClose }: { id: string; onClose: () => void }) {
  const pin = globePins.find((p) => p.id === id);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!pin) return null;
  const rowCls = "flex items-start justify-between gap-3 rounded-xl border border-border bg-bg-soft/60 px-3 py-2.5 text-sm";
  const external = pin.href.startsWith("http");
  return (
    <aside role="dialog" aria-label={pin.label}
      className="glass fixed inset-x-3 bottom-4 z-40 max-h-[60vh] overflow-y-auto rounded-2xl bg-card/95 p-5 shadow-2xl motion-safe:animate-[panel-in_.3s_ease-out] md:inset-x-auto md:bottom-auto md:right-6 md:top-24 md:w-[380px]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div><p className="eyebrow">Explore</p><h2 className="text-xl font-bold">{pin.label}</h2></div>
        <button type="button" onClick={onClose} aria-label="Close panel" className="grid h-11 w-11 place-items-center rounded-lg border border-border hover:border-accent">×</button>
      </div>
      <p className="mb-4 text-sm text-muted">{pin.description}</p>
      <ul className="grid gap-2">
        {previewRows(pin.id).map((r) => (
          <li key={r.a}>
            {r.href ? <a href={r.href} className={`${rowCls} hover:border-accent`}><span className="font-medium">{r.a}</span>{r.b && <span className="shrink-0 text-muted">{r.b}</span>}</a>
              : <div className={rowCls}><span>{r.a}</span>{r.b && <span className="shrink-0 text-muted">{r.b}</span>}</div>}
          </li>
        ))}
      </ul>
      {external ? <a href={pin.href} className="btn btn-primary mt-5 w-full justify-center">Open {pin.label} →</a>
        : <Link href={pin.href} className="btn btn-primary mt-5 w-full justify-center">Open {pin.label} →</Link>}
    </aside>
  );
}
