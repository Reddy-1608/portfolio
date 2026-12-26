# Manjunath Reddy Aenugu · portfolio website

A fast, free-to-host portfolio: a 3D dotted Earth hub, a "Try to break my AI" lab, a Job Fit check for recruiters, case files, a weekly lab notebook and a one-page recruiter view.

## Run it on your computer

1. Install **Node.js 22** (https://nodejs.org) and **Git** (https://git-scm.com).
2. Open this folder in VS Code, then open a terminal (Terminal → New Terminal).
3. `npm install` (first time only)
4. `npm run dev` → open http://localhost:3000

## Change the content (no coding needed)

Everything you see comes from the files in `content/`. Each file has ✏️ comments.

| To change… | Edit |
|---|---|
| Name, email, availability, CV file name | `content/profile.ts` |
| Projects and case files | `content/projects.ts` |
| Weekly notebook | `content/notebook.ts` |
| Skills (each links to a project) | `content/skills.ts` |
| Education and the internship | `content/education.ts` |
| Certificates | `content/certifications.ts` |
| Achievements | `content/achievements.ts` |
| Pins on the Earth | `content/globe.ts` |
| Lab preset attacks | `content/lab-attacks.ts` |
| Job Fit skills list | `content/fit-taxonomy.ts` |

### Add a project in 3 steps
1. In `content/projects.ts`, copy one `{ … },` block and paste it at the top of the list.
2. Change the text. Give it a new `slug` (for example `my-new-project`).
3. Save, then run `npm test`. If it says "passed", push to GitHub and the site updates itself.

### Your CV
Put your CV PDF at `public/cv/Manjunath_Reddy_Aenugu_CV.pdf` (or change `cvPath` in `content/profile.ts`).

## Checks

- `npm test`: content, lab, Job Fit and page tests
- `npm run build`: builds the static site into `out/`
- `npm run e2e`: phone and laptop browser checks (needs `npx playwright install chromium` once)

## Application tracking links

Add `?ref=company` to the link in an application, for example `https://YOUR-DOMAIN/?ref=barclays`.
In Vercel → your project → Analytics, visits show as pages named `/ref/barclays/…`. Only the company tag and the page are kept, no personal data.
(Vercel custom events need a paid plan, so the free page-view counter is used instead.)

## Deploy (free)

1. Push this folder to a GitHub repo (for example `Reddy-1608/portfolio`).
2. On https://vercel.com → Add New → Project → import the repo → Deploy. No settings needed.
3. Vercel → project → Analytics → Enable.
4. Domain: Vercel → project → Settings → Domains → add your domain, then follow the DNS steps.
5. After the domain works, replace `https://manjunathreddy.dev` in `app/layout.tsx`, `app/sitemap.ts` and `app/robots.ts` with your domain.

## How the 3D Earth decides to load
- Laptops and desktops with a graphics chip: the 3D Earth loads once the page text is ready.
- Small touch screens, data-saver mode, or no graphics chip: a light globe shows, with a "Show 3D Earth" button where 3D is possible.
- Reduced-motion setting: the Earth does not spin by itself.
