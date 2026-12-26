# Manjunath's portfolio website — design

Date: 26 December 2026 · Approach chosen: **A** (Next.js + Three.js, free hosting on Vercel; the AI lab and Job Fit run in the visitor's browser)

## 1. What this is and why

A real website with Manjunath's name in the address (for example `manjunathreddy.dev`). It replaces the old Dec 2026 Next.js portfolio and keeps its look: dark navy, cyan and violet, and an interactive **3D dotted Earth with glowing pins**. Each pin opens a section of the site.

**Why:** UK recruiters for AI Engineer, AI Security, ML and Data Scientist placements and graduate roles decide in about 60 seconds. The site has to answer three questions quickly:
1. Can he do the work?
2. Can I trust what he claims?
3. Can I hire him?

The answer to question 3 is: placement from June 2027, no sponsorship needed for the placement, anywhere in the UK.

What makes it different from typical UK student portfolios:
- A live **"Try to break my AI"** lab.
- A **Job Fit check** for recruiters.
- Projects written as **case files** that show the decisions behind the work.
- A weekly **lab notebook**.

## 2. Goals, non-goals, anti-goals

**Goals**
- A recruiter understands who he is, what he builds and when he is available within 60 seconds on the home page, on a phone or a laptop.
- Every claim links to proof: GitHub repos, certificate verify links, numbers.
- Adding a project, a notebook entry or a certificate means editing one content file. No code knowledge needed.
- Performance target: Lighthouse 95+ (performance, accessibility, best practice, SEO) on mobile. Pages work without the 3D Earth.
- Cost: £0 apart from the domain.

**Non-goals (not in this version)**
- A real LLM behind the lab or Job Fit. That is phase 2 (approach B), added to the same site later.
- An admin dashboard or login. Content lives in files.
- A blog CMS. Notebook entries are content files.

**Anti-goals (would count as failure even if it works)**
- A template look, a "passionate developer" opener, skill progress bars or a wall of logos.
- Any claim without proof. Any skill or experience Manjunath doesn't have. Only the InLighnX AI and ML internship is listed as experience.
- A hero that takes more than about 2.5 seconds to show text on a mid-range phone. The Earth loads after the text.
- Saying "requires visa sponsorship" anywhere. The availability wording is: 12-month placement from June 2027, no sponsorship needed for the placement.
- Collecting visitors' personal data.

## 3. Approaches considered

| | A ✅ chosen | B | C |
|---|---|---|---|
| Build | Next.js + Three.js | Same as A | Astro + Three.js |
| Lab and Job Fit | Rules in the browser | Real LLM through a serverless function | Rules in the browser |
| Cost and risk | £0, cannot break | API costs, rate limits, risk of abuse | £0 |
| Why picked or dropped | Fast, free, reuses his old code knowledge | Later as phase 2 | New framework, loses reuse |

## 4. Pages

| URL | What's on it |
|---|---|
| `/` | **Home.** Navbar · hero (open-to-work badge, "Hi, I'm Manjunath", headline, value line, location and availability, View projects / Download CV / Contact) · **3D Earth with 9 pins** (Projects, Skills, GitHub, My Progress, Education, Certifications, Achievements, Project Demos, Contact) and an Explore side panel · **hiring strip** · stats row · featured case files · "Break my AI" teaser · notebook teaser · contact call to action |
| `/lab` | **Try to break my AI** (full page, see 5.2) |
| `/projects` | All projects as cards, with filters (LLM/RAG, AI Security, ML, Data) |
| `/projects/[slug]` | **Case file** (model-card style): problem, my role, data, approach, metric and why it was chosen, results, decision, limitations and ethics, demo video, repo link |
| `/fit` | **Job Fit check** for recruiters (see 5.3) |
| `/notebook` | Weekly lab notebook: date, what shipped, proof link |
| `/skills` | Skills grouped, each linked to the project that proves it (no levels or bars) |
| `/education` | MSc Leicester, B.Tech CMR (CGPA 8.14), PUC, ICSE · InLighnX internship |
| `/certifications` | Certificates with verify links |
| `/achievements` | Letter of recommendation quote, marks, milestones |
| `/contact` | Email, LinkedIn, GitHub, "Book a 15-minute call" link, CV |
| `/quick` | **Recruiter one-pager:** everything on one fast, printable page |
| `/cv` | CV PDF download |
| `404` | "Lost astronaut" page that links home |

Light and dark theme toggle, with dark as the default (as on the old site).

## 5. Feature details

### 5.1 3D Earth (home hero)
- Built with react-three-fiber and drei. The dotted land texture is drawn in code from world-atlas data, with an atmosphere glow, stars and a slow spin.
- Pins pulse. Their labels are real HTML buttons that follow the pins, so they work with a keyboard and screen readers. Clicking a pin flies the camera to it and opens the Explore panel with a short preview and an "Open …" button.
- Zoom +/−/reset buttons. Scroll-zoom stays off so the page doesn't get trapped. Drag to rotate.
- There is also a row of plain buttons below the Earth with the same destinations.
- **Fallbacks:**
  - No WebGL or a low-power device: a static canvas globe.
  - `prefers-reduced-motion`: no auto-spin.
- The Earth code loads after the page text, as a lazy client-only bundle.

### 5.2 "Try to break my AI" lab (rules in the browser)
- The visitor picks a preset attack (direct injection, indirect injection in a pasted document, role-play jailbreak, system prompt extraction, personal-data request) or types their own.
- The guard runs as a pipeline, and the UI shows each step as a trace:
  1. Normalise (lower case, strip zero-width characters, decode simple leetspeak and base64).
  2. **Input filter:** override, role-play and extraction patterns.
  3. **Spotlighting:** text in "document mode" is treated as data, and instructions inside it are flagged.
  4. **Output check:** a canned answer is scanned for personal data (phone, email, address) and secrets.
  5. Verdict: BLOCKED (with the layer and reason) or ALLOWED (with a safe canned reply about his work).
- The site states plainly: "Rule-based demo of the defence layers from my PromptShield project. A live-LLM version is coming."
- Unit tests cover each layer, including known bypass tricks that must stay blocked and normal questions that must be allowed.

### 5.3 Job Fit check (rules in the browser)
- A recruiter pastes a job description. The matcher pulls out skills and requirements using a skills taxonomy with synonyms (for example "LLM" = "large language model", "GenAI").
- Each requirement is mapped to evidence from the content files: a project, certificate or course.
- Output:
  - **MATCH** rows, each with a link to its evidence.
  - **LEARNING** rows for requirements that are on his plan.
  - **NOT YET** rows, written honestly.
  - A one-line summary.
- Nothing is sent anywhere. The text stays in the browser.
- Unit tests use sample job descriptions (AI engineer, data scientist, AI security).

### 5.4 Hiring strip (home, /quick and footer)
Placement: 12 months from June 2027 · Right to work: no sponsorship needed for placement · Graduating: September 2027 · Location: Leicester, anywhere in the UK.

### 5.5 Application tracking links
- The apply agents send links like `…/?ref=barclays`. The site records only the `ref` value and the page, with no personal data.
- Recording uses a free privacy-friendly counter: Vercel Web Analytics custom events if the free plan allows them, otherwise GoatCounter. This is the builder's call, checked during the build.
- Manjunath can see which companies opened the site.

### 5.6 Content files (how he updates the site)
`content/profile.ts`, `projects.ts`, `notebook.ts`, `skills.ts`, `education.ts`, `certifications.ts`, `achievements.ts`, `globe.ts` (pins), `lab-attacks.ts`, `fit-taxonomy.ts`. Each file has ✏️ comments in plain English. A README explains "how to add a project in 3 steps".

## 6. Technology
- Next.js (App Router, static export), TypeScript, Tailwind CSS.
- three, @react-three/fiber, @react-three/drei; framer-motion only where it's light.
- Fonts: Space Grotesk (headings), Inter (body), self-hosted.
- Tests:
  - Vitest for the lab engine, fit matcher and content checks (no broken links, no missing fields).
  - Playwright smoke tests for each page on desktop and mobile.
  - Lighthouse check before launch.
- Hosting: GitHub repo `Reddy-1608/portfolio` → Vercel (free) → custom domain.

## 7. How the work happens
- Claude writes and tests all the code in its own workspace, then copies the finished project to `Desktop\manjunath-site` on Manjunath's computer.
- Manjunath does the account steps himself, one step at a time with Claude guiding:
  1. Create the GitHub repo and push.
  2. Connect Vercel.
  3. Buy the domain (his payment) and connect it.
- Nothing is published or paid for without his yes.

## 8. Decided by Manjunath
- Approach A. A real website with his name in the address, not an artifact.
- The first design's 3D Earth look, with pins and the Explore panel.
- Features: break-my-AI lab, Job Fit, hiring strip, case files, notebook, proof, contact, tracking links, speed and accessibility.

## 9. Claude's calls (he can change any)
- Page list and URLs above, the `/quick` recruiter page, and dark as the default theme.
- Lab and Job Fit use honest wording about being rule-based.
- Analytics tool: Vercel or GoatCounter.
- Projects featured on home: Credit card fraud detection, PromptShield, Agentic RAG with live data. Others listed on /projects: Legal AI Assistant, Multimodal RAG, RAG from scratch, AI research agent, offline guardrails (tiny LLM), mortgage loan analysis.

## 10. Still needed from Manjunath (doesn't block starting)
1. **Domain name:** pick one (see suggestions in chat).
2. **CV PDF:** which file to put on the site.
3. **Photo:** yes or no for the home page and /quick.
4. **"Book a call" link:** Calendly or Google Calendar booking page, or leave it out.
5. **Demo videos:** add them later when recorded. Pages show "demo coming soon" until then.
