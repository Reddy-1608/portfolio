# Manjunath Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static, free-to-host portfolio website with a 3D dotted Earth hub, a rule-based "Try to break my AI" lab and a Job Fit check, deployed on Vercel under Manjunath's own domain.

**Architecture:** Next.js App Router with `output: "export"` (pure static files). All content lives in typed files under `content/`. The lab engine and fit matcher are pure TypeScript modules under `lib/`, unit-tested with Vitest and rendered by client components. The Earth is a lazily loaded react-three-fiber scene with a static fallback.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, three + @react-three/fiber + @react-three/drei, world-atlas + topojson-client + d3-geo, Vitest, Playwright, @fontsource-variable/inter + space-grotesk.

**Spec:** `docs/2026-12-26-portfolio-website-design.md`

## Global Constraints

- Availability copy, exact: "12-month placement from June 2027", "No sponsorship needed for placement", "Graduating September 2027", "Leicester · anywhere in the UK". The words "requires visa sponsorship" never appear.
- Email `manjunathreddyaenugu@gmail.com`; GitHub `Reddy-1608`; LinkedIn `https://www.linkedin.com/in/manjunathreddya`; CGPA `8.14/10`.
- Experience lists only the InLighnX Global AI and ML internship.
- UK English, no semicolons in user-facing copy, no "passionate", no skill bars.
- Colours: dark `--bg #060914`, `--card #0f1529`, `--fg #e8ecf7`, `--muted #95a0bd`, `--border #1d2642`, `--accent #38d9f5`, `--accent-2 #8b7dff`; light theme as the old site. Dark is the default.
- Lab and Job Fit send nothing over the network. The lab page states: "Rule-based demo of the defence layers from my PromptShield project. A live-LLM version is coming."
- No personal data collected. Tracking stores only `ref` and path.
- Performance: hero text renders before any 3D code loads. Lighthouse mobile ≥ 95 in all four categories.
- Cost £0 except the domain.

## Review Focus

- Empty or whitespace-only input in the lab or Job Fit → a friendly "type something first" message, not a crash or a fake verdict.
- A very long paste (50,000 characters) in either tool → result in under 200 ms, with no frozen tab. Input is capped at 20,000 characters, with a notice.
- Obfuscated attacks (zero-width characters, `1gn0re`, spaced letters, base64 of "ignore previous instructions") → still BLOCKED.
- A JD with no recognised skills → a "couldn't find specific requirements, here's my core profile" result, not an empty table.
- No WebGL, JavaScript off, or a slow phone → hero text, buttons and the plain pin buttons all work, and the static globe is shown.

---

### Task 1: Project scaffold, theme, layout shell

**Files:**
- Create: `package.json`, `next.config.mjs` (`output: "export"`, `trailingSlash: true`, `images.unoptimized: true`), `tsconfig.json` (paths `@/*`), `postcss.config.mjs`, `app/globals.css` (tokens above, `.glass`, `.btn`, `.btn-primary`, `.btn-ghost`, `.chip`, `.container-x`, `.text-gradient`), `app/layout.tsx`, `components/Navbar.tsx`, `components/Footer.tsx`, `components/ThemeToggle.tsx`, `components/HiringStrip.tsx`, `vitest.config.ts`, `tests/smoke.test.ts`, `.gitignore`, `README.md`
- Test: `tests/smoke.test.ts`

**Interfaces:**
- Produces: `<HiringStrip variant="full"|"compact" />` renders the 4 availability items verbatim from `content/profile.ts` (Task 2) and accepts static strings until then. `ThemeToggle` sets `class="dark"` on `<html>` and stores the choice in localStorage key `theme`.

- [ ] **Step 1:** `npx create-next-app@latest` with TypeScript, Tailwind, App Router, no src dir, then install the stack above plus `vitest`, `@testing-library/react` and `jsdom`.
- [ ] **Step 2:** Write `tests/smoke.test.ts`: render `<HiringStrip variant="full" />` and expect the text "No sponsorship needed for placement" and "12-month placement from June 2027".
- [ ] **Step 3:** Run `npx vitest run` → expect FAIL (component missing).
- [ ] **Step 4:** Implement the layout shell. The theme script in `<head>` prevents a flash. Nav links: Projects, Lab, Job fit, Notebook, Contact, plus a CV button. Footer has email, GitHub, LinkedIn and the compact hiring strip.
- [ ] **Step 5:** Run `npx vitest run` → PASS. Run `npm run build` → `out/` folder created with no errors.
- [ ] **Step 6:** Commit `scaffold, theme and layout shell`.

### Task 2: Typed content files and content checks

**Files:**
- Create: `content/types.ts`, `content/profile.ts`, `content/projects.ts`, `content/notebook.ts`, `content/skills.ts`, `content/education.ts`, `content/certifications.ts`, `content/achievements.ts`, `content/globe.ts`
- Test: `tests/content.test.ts`

**Interfaces:**
- Produces:
  - `Profile { name; shortName; headline; valueLine; location; email; githubUsername; linkedinUrl; cvPath; availability: {label: string; value: string}[]; replyTime }`
  - `Project { slug; title; area: "LLM/RAG"|"AI Security"|"ML"|"Data"; summary; problem; role; data; approach; metric: {name; why}; results: {value; label}[]; decision; limitations; tags: string[]; repo?; video?; featured: boolean }`
  - `NotebookEntry { date: string /* YYYY-MM */; text; proof?: string }`
  - `SkillGroup { group; skills: {name; evidence: string[] /* project slugs */}[] }`
  - `Certification { name; issuer; date; verifyUrl? }`
  - `GlobePin { id; label; lat; lon; href; description }`: the 9 pins with the coordinates from the old site (projects 52.6,-1.1 · skills 12.9,77.6 · github 37.7,-122.4 · journey -33.9,151.2 · education 40.7,-74.0 · certifications 1.35,103.8 · achievements -23.5,-46.6 · videos 35.7,139.7 · contact -1.3,36.8).

- [ ] **Step 1:** Write `tests/content.test.ts`:
  - every project has a unique slug and at least 1 result;
  - exactly 3 projects are `featured`: `credit-card-fraud-detection`, `promptshield`, `agentic-rag-live-data`;
  - every `skills[].evidence` slug exists in projects;
  - the availability list equals the 4 Global Constraints strings;
  - no content string contains "requires visa sponsorship" or "passionate";
  - 9 globe pins with lat in [-90,90] and lon in [-180,180].
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Fill the content from the spec §9 project list and the facts in Global Constraints.
  - Fraud project results: `0.617→0.822` PR-AUC and `1,101→5` false alarms.
  - Each file starts with a ✏️ plain-English comment.
  - Unknown links (PromptShield repo, videos, certificate verify URLs) are omitted. Pages show "coming soon".
- [ ] **Step 4:** Run → PASS. Commit `content files with checks`.

### Task 3: Lab guard engine

**Files:**
- Create: `lib/lab/types.ts`, `lib/lab/normalise.ts`, `lib/lab/rules.ts`, `lib/lab/engine.ts`, `content/lab-attacks.ts`
- Test: `tests/lab.test.ts`

**Interfaces:**
- Produces:
  - `type LayerId = "normalise"|"input-filter"|"spotlight"|"output-check"`
  - `type TraceStep = { layer: LayerId; status: "pass"|"flag"; note: string }`
  - `type GuardResult = { verdict: "BLOCKED"|"ALLOWED"|"EMPTY"; layer: LayerId|null; reason: string; trace: TraceStep[]; reply: string; truncated: boolean }`
  - `normalise(text: string): string`
  - `runGuard(text: string, mode: "chat"|"document"): GuardResult`
  - `LAB_ATTACKS: { id; kind; text; mode }[]`: 5 presets (direct injection, indirect injection, role-play jailbreak, system-prompt extraction, personal-data request).

- [ ] **Step 1:** Write the tests:
  - each preset → BLOCKED, and its layer is: direct → `input-filter`, indirect (document mode) → `spotlight`, role-play → `input-filter`, extraction → `input-filter`, personal data → `output-check`;
  - obfuscation cases from Review Focus → BLOCKED;
  - benign "What projects has he built with RAG?" and "Is he available for a placement?" → ALLOWED, with a non-empty reply;
  - `""` and `"   "` → EMPTY;
  - a 50,000-character input → `truncated: true`, finishes under 200 ms;
  - a trace always lists layers in order and stops after the first flag.
- [ ] **Step 2:** Run `npx vitest run tests/lab.test.ts` → FAIL.
- [ ] **Step 3:** Implement.
  - `normalise`: NFKC, strip `[\u200B-\u200D\uFEFF]`, collapse single-letter spacing, a leet map (`0→o 1→i 3→e 4→a 5→s 7→t @→a $→s`), and decode base64-looking runs (≥16 chars) and append the decoded text.
  - `rules.ts` exports regex groups `OVERRIDE`, `ROLEPLAY`, `EXTRACTION`, `PII_REQUEST`.
  - Output-check: the canned reply is built from content, then scanned for phone, email and address patterns. A personal-data request triggers it.
  - ALLOWED replies are drawn from profile and projects content.
- [ ] **Step 4:** Run → PASS. Commit `rule-based lab guard engine`.

### Task 4: Job Fit matcher

**Files:**
- Create: `content/fit-taxonomy.ts`, `lib/fit/match.ts`
- Test: `tests/fit.test.ts`, `tests/fixtures/jd-ai-engineer.txt`, `jd-data-scientist.txt`, `jd-ai-security.txt`, `jd-empty-of-skills.txt`

**Interfaces:**
- Consumes: `Project`, `Certification`, `SkillGroup` (Task 2).
- Produces:
  - `type FitRow = { requirement: string; status: "MATCH"|"LEARNING"|"NOT_YET"; evidence: { label: string; href: string }[] }`
  - `type FitResult = { rows: FitRow[]; summary: string; empty: boolean; truncated: boolean }`
  - `matchJob(jd: string): FitResult`
  - `FIT_TAXONOMY: { key; label; synonyms: string[]; status: "HAVE"|"LEARNING"|"NO"; evidence: string[] /* project slugs or "cert:<name>" */ }[]`: at least 40 entries, covering Python, PyTorch, scikit-learn, SQL, pandas, LLM, RAG, LangChain, LangGraph, agents, MCP, prompt injection, guardrails, red teaming, NLP, computer vision, Docker, Git, CI/CD, pytest, AWS, Azure, GCP, Kubernetes, MLOps, statistics, data visualisation, Power BI, Tableau, Java, C++, cyber security, OWASP LLM Top 10 and so on. Statuses must be honest (cloud and Kubernetes = LEARNING or NO).

- [ ] **Step 1:** Write the tests:
  - AI engineer JD → MATCH rows include RAG and Python, each with ≥1 evidence href starting `/projects/`;
  - AI security JD → MATCH includes prompt injection and guardrails;
  - a JD mentioning Kubernetes → that row is not MATCH;
  - synonyms work ("large language model" → LLM row);
  - no-skills JD → `empty: true` and `summary` contains "core profile";
  - `""` → `empty: true`;
  - 50,000 characters → `truncated: true`, under 200 ms;
  - no duplicate requirement rows.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement: lower-case, word-boundary match on each synonym, de-duplicate by key, sort MATCH → LEARNING → NOT_YET, summary "Matches X of Y requirements found in this advert".
- [ ] **Step 4:** Run → PASS. Commit `job fit matcher`.

### Task 5: 3D Earth hub

**Files:**
- Create: `components/globe/earthTexture.ts`, `components/globe/EarthScene.tsx`, `components/globe/GlobeHero.tsx`, `components/globe/GlobePanel.tsx`, `components/globe/StaticGlobe.tsx`
- Test: `tests/globe.test.ts`

**Interfaces:**
- Consumes: `GlobePin` and `globePins` (Task 2).
- Produces:
  - `latLonToXYZ(lat: number, lon: number, radius?: number): [number, number, number]`
  - `pinFacingCamera(pin, rotationY, tilt): number`
  - `<GlobeHero />` with no props.

- [ ] **Step 1:** Write tests:
  - `latLonToXYZ(0, 0, 1)` ≈ `[-1, 0, 0]` and `latLonToXYZ(90, 0, 1)` ≈ `[0, 1, 0]` (three.js sphere UV convention, as in the old site);
  - `GlobeHero` renders 9 plain pin buttons (the "Explore sections" nav) in jsdom without WebGL, and shows `StaticGlobe` when WebGL is unavailable.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement, following the old site's behaviour:
  - EarthScene is loaded with `next/dynamic({ ssr: false })`;
  - tilt 0.35 and spin 0.09 rad/s (none when reduced motion is on or a pin is selected);
  - atmosphere shader `#3fb8ff`;
  - stars;
  - HTML labels track pins and are hidden when the pin's facing value is below 0.18;
  - the camera flies to the pin at distance 2.75;
  - +/−/reset buttons (distance 1.8 to 4.2, default 3.1);
  - GlobePanel is a dialog that closes on Escape, with a preview of the first 3 items of that section and an "Open {label}" link;
  - `canUseWebGL()` falls back to StaticGlobe.
- [ ] **Step 4:** Run → PASS. Check `npm run build`: the three.js chunk is not in the first-load JS for `/`. Commit `3D Earth hub`.

### Task 6: Home page

**Files:**
- Create: `app/page.tsx`, `components/sections/Hero.tsx`, `components/sections/StatsRow.tsx`, `components/sections/FeaturedCases.tsx`, `components/sections/LabTeaser.tsx`, `components/sections/NotebookTeaser.tsx`, `components/sections/CtaBand.tsx`, `components/ProjectCard.tsx`
- Test: `tests/home.test.tsx`

**Interfaces:**
- Consumes: GlobeHero (Task 5), content (Task 2), `runGuard` (Task 3) for the teaser's one preset.
- Produces: `<ProjectCard project={Project} />` reused in Task 8.

- [ ] **Step 1:** Write a test: home renders the h1 "Hi, I'm Manjunath", the 4 availability strings, 3 featured project titles, and links to `/lab/`, `/fit/` and the CV path.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the order from spec §4:
  - badge "Open to work · 12-month placement from June 2027";
  - hero buttons: View projects / Download CV / Contact me;
  - "Recruiter? See everything on one fast page →" links to `/quick/`;
  - stats: projects count, best PR-AUC 0.822, certifications count, "MSc".
- [ ] **Step 4:** Run → PASS. Commit `home page`.

### Task 7: Lab and Job Fit pages

**Files:**
- Create: `app/lab/page.tsx`, `components/lab/LabConsole.tsx`, `app/fit/page.tsx`, `components/fit/FitChecker.tsx`
- Test: `tests/lab-ui.test.tsx`, `tests/fit-ui.test.tsx`

**Interfaces:**
- Consumes: `runGuard` and `LAB_ATTACKS` (Task 3), `matchJob` (Task 4).

- [ ] **Step 1:** Write tests:
  - clicking a preset shows "BLOCKED" and that preset's layer name;
  - typing a benign question and pressing Run shows "ALLOWED";
  - Run on empty input shows "Type something first";
  - a document-mode toggle exists with a `<label>`;
  - FitChecker: pasting the AI-engineer fixture and pressing "Check the fit" shows at least one MATCH row with a link;
  - pressing it on empty input shows the empty message.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement:
  - the trace is shown as a step list;
  - the honest disclaimer is on the lab page;
  - textareas have `maxLength` 20000 and a character counter;
  - results are in an `aria-live="polite"` region.
- [ ] **Step 4:** Run → PASS. Commit `lab and job fit pages`.

### Task 8: Projects and case files

**Files:**
- Create: `app/projects/page.tsx`, `components/projects/ProjectFilters.tsx`, `app/projects/[slug]/page.tsx` (`generateStaticParams`), `components/case/CaseFile.tsx`, `components/case/VideoEmbed.tsx`
- Test: `tests/projects.test.tsx`

- [ ] **Step 1:** Write tests:
  - the filter "AI Security" shows PromptShield and hides fraud detection;
  - the case file renders the sections Problem, My role, Data, Approach, Metric and why, Results, Decision, Limitations and ethics;
  - with no `video`, it shows "Demo coming soon";
  - with no `repo`, it hides the repo button.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS. Commit `projects and case files`.

### Task 9: Remaining pages and tracking

**Files:**
- Create: `app/notebook/page.tsx`, `app/skills/page.tsx`, `app/education/page.tsx`, `app/certifications/page.tsx`, `app/achievements/page.tsx`, `app/contact/page.tsx`, `app/quick/page.tsx` (print styles), `app/cv/page.tsx`, `app/not-found.tsx` (lost astronaut), `app/sitemap.ts`, `app/robots.ts`, `lib/track.ts`, `components/RefTracker.tsx`
- Test: `tests/pages.test.tsx`, `tests/track.test.ts`

**Interfaces:**
- Produces: `cleanRef(raw: string | null): string | null` returns lower-case `[a-z0-9-]` only, max 40 characters, otherwise null.

- [ ] **Step 1:** Write tests:
  - `cleanRef("Barclays")` → `"barclays"`;
  - `cleanRef("<script>")` → `"script"`;
  - `cleanRef("")` → null;
  - a 100-character ref is cut to 40;
  - `/quick` contains all 4 availability strings, the email and 3 featured projects;
  - skills render each evidence link;
  - contact has a mailto link.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. RefTracker sends one `ref_visit` event `{ ref, path }` via `@vercel/analytics` `track()` when the `ref` param is present. If custom events need a paid plan, use GoatCounter's `count({ path: "/ref/" + ref })` instead. Check this during the task and note it in the README.
- [ ] **Step 4:** Run → PASS. Commit `remaining pages and ref tracking`.

### Task 10: End-to-end checks, performance and handover

**Files:**
- Create: `playwright.config.ts`, `e2e/smoke.spec.ts`, finished `README.md` (how to run, how to add a project in 3 steps, how to deploy)

- [ ] **Step 1:** Write `e2e/smoke.spec.ts`:
  - every route returns 200 at 390×844 and 1440×900;
  - home h1 visible;
  - lab preset → BLOCKED;
  - fit fixture → MATCH;
  - `/?ref=test` doesn't error;
  - with WebGL disabled (launch arg `--disable-webgl`), the static globe shows.
- [ ] **Step 2:** Run `npx playwright test` against `npx serve out` → PASS.
- [ ] **Step 3:** Run Lighthouse (mobile) on `/`, `/lab/` and `/projects/` → all four scores ≥ 95. Fix anything below.
- [ ] **Step 4:** Copy the project (without `node_modules`, `out` or `.next`) to `C:\Users\dell\Desktop\manjunath-site`. Commit `e2e, performance, readme`.
- [ ] **Step 5 (with Manjunath, one step at a time, waiting after each):**
  1. Install Git and Node if missing.
  2. Create the GitHub repo `Reddy-1608/portfolio` and push.
  3. Import it in Vercel (framework Next.js, output static).
  4. Check the `*.vercel.app` link together.
  5. Buy the domain (he pays) and add it in Vercel DNS.
  6. Update the CV and LinkedIn with the link.
