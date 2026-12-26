import Link from "next/link";
import { profile } from "@/content/profile";
import { HiringStrip } from "./HiringStrip";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-bg-soft">
      <div className="container-x grid gap-6 py-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.headline}</p>
          <div className="mt-4"><HiringStrip variant="compact" /></div>
        </div>
        <ul className="flex flex-wrap gap-4 text-sm font-medium">
          <li><a href={`mailto:${profile.email}`} className="hover:text-accent">{profile.email}</a></li>
          <li><a href={`https://github.com/${profile.githubUsername}`} className="hover:text-accent">GitHub</a></li>
          <li><a href={profile.linkedinUrl} className="hover:text-accent">LinkedIn</a></li>
          <li><Link href="/quick/" className="hover:text-accent">One-page view</Link></li>
        </ul>
      </div>
    </footer>
  );
}
