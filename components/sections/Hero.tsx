import Link from "next/link";
import { profile } from "@/content/profile";
import { GlobeHero } from "@/components/globe/GlobeHero";
import { HiringStrip } from "@/components/HiringStrip";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-14" aria-labelledby="hero-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_60%)]" />
      <div className="container-x grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" aria-hidden="true" /> {profile.openToWorkText}
          </span>
          <h1 id="hero-title" className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            Hi, I’m <span className="text-gradient">{profile.shortName}</span>
          </h1>
          <p className="mt-3 text-lg font-semibold md:text-xl">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-base text-muted md:text-lg">{profile.valueLine}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects/" className="btn btn-primary">View projects <span aria-hidden="true">→</span></Link>
            <a href={profile.cvPath} download className="btn btn-ghost">Download CV</a>
            <Link href="/contact/" className="btn btn-ghost">Contact me</Link>
          </div>
          <Link href="/quick/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            ⚡ Recruiter? See everything on one fast page →
          </Link>
        </div>
        <GlobeHero />
      </div>
      <div className="container-x mt-12"><HiringStrip /></div>
    </section>
  );
}
