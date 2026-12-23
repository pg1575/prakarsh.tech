# prakarsh.tech

Next.js 15 portfolio. Design system modelled on himanshu.wtf (Geist Sans / Geist Mono / Caveat, #0a0a0a dot-grid canvas, glow accents) with accent `#8e1cff`.

## Pages
`/` · `/work` · `/projects` · `/blog` (Medium RSS) · `/paper-shelf` · `/certifications` · `/social` · `/music` · `/loadout` · `/resume`

## Edit content
- `content/site.ts` — bio, focus, experience, projects/research, stack, socials
- `content/extra.ts` — hero lines, quote, now-playing, favourites, social posts, playlist, loadout, marquee  (**TODO** markers = needs your input)
- `content/certs.ts` — certifications
- Images in `public/images/`, logos in `public/logos/`

## Built-in effects
Loading curtain (once per session), purple arrow cursor (`public/cursor.svg`), cursor bloom, 2px scroll progress bar, page minimap, rail-comet dividers, breathing focus card, live IST clock + Bengaluru weather (Open-Meteo) + battery in the footer, tech marquee, Agent view toggle (plain-markdown mode), GitHub heatmap, live LeetCode stats + submission calendar, ⌘K search on the cert and paper shelves.

## Optional: visitor counter
Create a free Upstash Redis database → copy REST URL + token → Vercel → Settings → Environment Variables:
`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`. Redeploy. The footer then shows “You’re the Nth visitor.”

## Nav music player
Plays `public/music/resonance.mp3` (Resonance · HOME, licensed). If the file is missing, play opens the song on YouTube Music.

## Music page
`content/playlist.json` is a snapshot of your YouTube Music playlist (414 tracks, 10 per page). After adding songs, run `node scripts/sync-playlist.mjs`, then commit and push.

## Deploy
1. Push to GitHub → Vercel → Import → Deploy.
2. Vercel → Domains → add `prakarsh.tech` + `www.prakarsh.tech`.
3. Cloudflare DNS (DNS only / grey cloud): `A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`.
