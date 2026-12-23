# Initial audit

Date: 23 December 2026 · Baseline commit `5730df6` · Audited from the repository build, served locally, at 1440, 820 and 390 px wide.

## Verdict

The site works, builds cleanly and scores well in Lighthouse. It does not have an identity of its own. `README.md` and the first line of `globals.css` both say the design is modelled on another person's portfolio, with the accent colour swapped. For a portfolio, that is the biggest problem on the list.

## What was there

- Next.js 15.5 App Router, React 19, TypeScript, one 480-line global stylesheet, no CSS framework, one runtime extra (`simple-icons`).
- Content separated into `content/`. This is good and is kept.
- 10 routes: `/`, `/work`, `/projects`, `/blog`, `/paper-shelf`, `/certifications`, `/social`, `/music`, `/loadout`, `/resume`, plus a 404, `robots`, `sitemap`, an OG image and `/api/visits`.
- Live data: GitHub contributions, LeetCode, Medium RSS, Open-Meteo weather, optional Upstash visitor counter.
- One branch, `main`, clean working tree. The README describes Vercel deploying from GitHub.
- The resume is at `public/resume.pdf` (one page, dated 3 December 2026).

## Strengths

- Clean content/component split, static rendering, no layout shift, no horizontal overflow at any size tested.
- Real evidence exists: public repos, credential links, actual screenshots.
- A genuine voice. "I like building models and then trying very hard to break them" is the best line on the site, and it was buried under a map.

## Weaknesses

### Content (most serious)
1. **Placeholder numbers that read as real.** `/social` shows vote counts (214, 342, 189) that are hard-coded in the content file.
2. **A schematic that looks like a product.** The ScamShield card draws a "LIVE INBOX" with sample messages and confidence scores. The code calls it a schematic until real screenshots exist. The page doesn't say so.
3. **A schematic that looks like results.** The groundwater card draws "observed", "LSTM" and "XGBoost" lines that are only illustrative, again without saying so.
4. **Details that aren't on the resume.** Foundry, Loop and Claude in the Arcfront role; statsmodels, Jupyter, pyttsx3 and others as skills; 12 extra courses; "Semester 7 of 8"; the whole Boston Housing project and its statistics.
5. **Claims on the resume but missing.** CGPA, TypeScript, Next.js and Gymnasium as skills, the full degree name.
6. **Contact mismatch.** The site's WhatsApp number is not the phone number on the resume.

### Design
7. Black, dot grid, glow, monospace, purple: the default "developer portfolio" look.
8. Everything has the same volume. Every section is a small mono label plus a boxed card, so nothing leads.
9. The first screen says "Data Science · QA · AI/ML" but not what he does or why it matters.
10. Home spends more height on a map, a music card and two contribution grids than on projects. **No project appears on the home page at all.**

### UX
11. Eight equal navigation links. Music and Loadout sit level with Work and Projects.
12. `/projects` is one 8,700 px page (11,300 px on mobile) of unbroken body text, with no page per project to link to.
13. The most prominent button in the header (solid purple square) goes to Instagram.
14. A full-screen loading curtain hides an already-rendered page for about a second.
15. The custom cursor, cursor glow, minimap, progress bar, battery level and weather compete with the content.

### Technical
16. `flappybird-watch-ai.webp` is a 1.76 MB animated image that loads on `/projects` whether or not it is seen.
17. Project images use raw `<img>` with no dimensions or lazy loading.
18. The resize listener in `Chrome.tsx` is never removed.
19. Third-party requests on every page (Esri tiles on home, Open-Meteo in the footer) and a battery API read.
20. No per-project metadata, no structured data, one shared description for most pages.

### Mobile
21. Home is 6,800 px tall with projects absent; the menu is a plain dropdown with no Escape handling or focus management.
22. Hover-only affordances have no touch equivalent.

### Accessibility
23. Lighthouse scores 100, but accent text `#8e1cff` on `#0a0a0a` is 3.55:1, below the 4.5:1 needed for small text, and labels go down to 9.5 px.
24. No pause control for the animated project image or the marquee (WCAG 2.2.2).

## Baseline numbers (Lighthouse 13, mobile emulation, local)

| Page | Performance | Accessibility | Best practices | SEO | Transfer |
|---|---|---|---|---|---|
| `/` | 89 | 100 | 96 | 100 | 383 KiB |
| `/projects` | 90 | 100 | 96 | 100 | 2,145 KiB |

## Redesign opportunities

1. Build the identity from his own sentence: he builds models, then breaks them.
2. Put projects on the home page and give each one its own page.
3. Let visitors do the job: an environment they can stress-test, with a failure log.
4. Make "every claim is traceable" visible: a switch that shows the resume line behind each claim.
5. Show the career as it really is, overlapping, on one time axis.
6. Move personal pages to a clearly separate group instead of deleting them.
