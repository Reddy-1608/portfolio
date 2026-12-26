"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/lib/nav";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-x-0 border-t-0">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-bold">
          {profile.shortName}<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] font-medium md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-accent">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.cvPath} download className="btn btn-primary hidden !py-2 sm:inline-flex">Download CV</a>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-card md:hidden"
            aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium hover:bg-bg-soft">{l.label}</Link>
          ))}
          <a href={profile.cvPath} download className="btn btn-primary mt-2 justify-center">Download CV</a>
        </nav>
      )}
    </header>
  );
}
