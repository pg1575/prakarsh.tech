# prakarsh.tech

Personal site of Prakarsh Goel. Next.js 15 (App Router), React 19, TypeScript, plain CSS. No UI or animation libraries.

The idea comes from one line: "I like building models and then trying very hard to break them." Violet is what's built. Orange is what broke, or what needs you to act. Section edges crack along one diagonal, and everything is set in one typeface, Archivo, across its full width axis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # what Vercel runs
```

Pushing to `main` deploys to production.

## Go back to the previous site

The old site is kept in full in `previous-site/`.

```bash
node switch-site.mjs previous
```

Then install, check, commit and push. See [SWITCHING.md](SWITCHING.md) for the exact steps and the way back.

## Change the content

| To change | Edit |
|---|---|
| Roles, education, projects, skills, links | `content/site.ts` |
| Certifications | `content/certs.ts` |
| Which posts belong to which project | `content/posts.ts` |
| Photos, hardware, reading list, now playing | `content/extra.ts` |
| Playlist | run `node scripts/sync-playlist.mjs` |
| Colours, spacing, type | the variables at the top of `app/globals.css` |

**The resume is the source of truth.** Every entry in `content/site.ts` has a `src` that names the resume section behind it, and the "Show sources" switch prints it on the page. If you add a claim, add its source.

### When the resume changes

1. Replace `public/resume.pdf`.
2. Remake the preview: `pdftoppm -r 150 -png -singlefile public/resume.pdf r && npx sharp-cli -i r.png -o public/images/resume-1.webp`. Any PNG-to-WebP tool works.
3. Update `content/site.ts` to match.

### Add a project

Add an entry to `projects` in `content/site.ts`. Its page, share image, sitemap entry and structured data are created for you. Put screenshots in `public/work/<name>/`. Without screenshots, add a diagram in `components/Visual.tsx`.

## Pages

`/` · `/projects` · `/projects/<slug>` · `/work` · `/blog` (from Medium) · `/resume` · `/certifications` · `/paper-shelf` · `/off-hours` · `/social` · `/music` · `/loadout` · `/llms.txt` (plain text)

## Things worth knowing

- **The headline breaks.** Click "breaks" on the home page. `components/Headline.tsx`
- **The game is honest.** It uses a hand-written rule, not the trained agent, and says so. Runs are seeded, so every failure can be replayed or shared as a link. `components/Lab.tsx`
- **Live data** comes from GitHub, LeetCode and Medium and refreshes every six hours. If GitHub or LeetCode is down, its section shows a link instead. If Medium refuses, which it often does during a build, the posts in `content/posts.ts` are shown and the feed is tried again every 15 minutes.
- **Visitor counter** (optional): set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Vercel. Without them the footer leaves it out.
- **Main address:** `prakarsh.tech` redirects to `www.prakarsh.tech`, so `site.url` uses `www`. If you change the primary domain in Vercel, change it there too.

## Project documents

- [PORTFOLIO_INITIAL_AUDIT.md](PORTFOLIO_INITIAL_AUDIT.md): the site before the redesign
- [PORTFOLIO_CONTENT_SOURCE.md](PORTFOLIO_CONTENT_SOURCE.md): the evidence for every claim
- [IMPROVEMENT_LOG.md](IMPROVEMENT_LOG.md): the 100 improvements
- [PORTFOLIO_QA_REPORT.md](PORTFOLIO_QA_REPORT.md): test results and open issues
