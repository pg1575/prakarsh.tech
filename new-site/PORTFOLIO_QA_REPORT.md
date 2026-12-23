# QA report

24 December 2026. Production build on Next.js 15.5.31, tested locally in Chrome, Firefox and WebKit (Safari's engine). Checks on the live site are at the end.

## Summary

| Area | Result |
|---|---|
| Interaction checks | 28 of 28 pass |
| Headline checks | 10 of 10 pass |
| Shared crash links | 9 of 9 pass, in two browsers |
| Accessibility scan | 0 violations on 17 pages, in both themes and at two sizes |
| Lighthouse, 11 pages | Performance 96 to 99. Accessibility, best practices and SEO all 100 |
| Sideways overflow | None, from 320 to 2560 px |
| Build | No warnings, from a fresh clone with a clean install |

## Functional

| Tested | How | Result |
|---|---|---|
| Navigation | Every internal link followed from the home page | All load |
| Old addresses | The ten old routes, and the project and education anchors | All work |
| Theme switch | Set, reloaded | Remembered, no flash |
| Show sources | Turned on, moved between pages, two switches compared | Remembered, in step. Every source line has a link |
| Mobile menu | Open, focus, Escape, navigate | Focus moves in and returns. The page behind is inert |
| Headline | Mouse, keyboard, touch, resize, leaving mid-fall | Breaks, reports, repairs. No layout shift |
| Game | Presets, sliders, taking over, pausing | Survives Gentle, fails on Cruel. Space doesn't scroll the page |
| Replays | A pilot run and a human run | Same pipe, same count |
| Crash links | Three crashes opened in Chrome and Firefox, plus three junk links | Identical crashes. Junk ignored |
| Skill map, certificate search, playlist paging, copy address | Used as a visitor would | All work |
| Outside services down | Built and ran with GitHub, LeetCode and Medium blocked | GitHub and LeetCode become links. Posts come from a known list |
| Crashing page, wrong address | A page made to crash, and a missing one | Both show the site's own page with a way out |
| JavaScript off | Home page | All content readable. Only the game is missing |
| Previous site | Switched back, built, ran, returned | Works both ways, with no leftover changes |

## Responsive

- No overflow at 320, 360, 600, 768, 861, 941, 1024, 1280, 1920 or 2560 px, on five pages each.
- Browser text at 150% and 200%, on 12 pages at 390 and 1280 px: no overflow, and the menu stays reachable.
- Every section looked at on desktop and mobile, in both themes.

## Visual

Same layout in all three engines. The three headline lines are within 4 px of each other in each of them. Printing was checked on three pages, starting from dark mode.

## Accessibility

- axe-core, WCAG 2.2 A and AA plus best practices: **0 violations** in 68 page states.
- Contrast: small text is at least 5.8:1. Orange on violet is 3.1:1, and is used only at headline size, where 3:1 is enough.
- Keyboard: 101 stops on the home page, all with a visible ring of at least 6.4:1.
- Reduced motion: no animations run, the clip doesn't autoplay, and the game waits for Start.
- High-contrast mode, emulated: everything visible, including the sliders.

An automated scan finds only some problems. The three most serious ones here (Menu button off the screen at 200% text, sliders missing in high contrast, weak focus ring) were found by testing by hand.

## Performance

Old and new sites, alternating runs on the same machine. Lighthouse mobile, median of five.

| Page | | Score | Blocking time | Largest paint | Speed index | Size | Requests |
|---|---|---|---|---|---|---|---|
| Home | Old | 89 | 404 ms | 1.0 s | 3.4 s | 384 KB | 37 |
| | **New** | **98** | **177 ms** | **0.8 s** | **0.8 s** | **296 KB** | **20** |
| Projects | Old | 91 | 363 ms | 1.0 s | 3.1 s | 2,145 KB | 23 |
| | **New** | **98** | **165 ms** | **1.2 s** | **0.8 s** | **282 KB** | **22** |
| Experience | Old | 91 | 363 ms | 0.8 s | 2.6 s | 281 KB | 21 |
| | **New** | **98** | **158 ms** | **0.9 s** | **0.9 s** | **259 KB** | **20** |

No layout shift on any page. The largest paint on Projects and Experience is 0.1 to 0.2 s later than before; both are well inside the 2.5 s that counts as good. These are lab figures, so real visits will vary.

## Search and sharing

- Title, description, canonical address and share image checked on all 16 pages. The five project pages each have their own image.
- 16 addresses in the sitemap. Structured data is valid JSON on every page.
- Canonical addresses now match where the domain actually leads (`www`).

## Security

- Next.js updated from 15.5.27 to 15.5.31, which closes a critical advisory (GHSA-2464-fhr4-w9xw). The previous site has the same update.
- `npm audit` still lists PostCSS, which Next.js 15 pins. It runs only while building this site's own CSS, so visitors can't reach it. Moving to Next.js 16 would clear it.

## Remaining issues

1. **Phone number.** The old site's WhatsApp number differs from the resume. Neither is on the pages now. Prakarsh should decide which is right.
2. **One unexplained error.** Firefox logged a React hydration error once in more than 1,000 page loads. It couldn't be reproduced and nothing looked wrong. React recovers from it by itself.
3. **Resume preview.** It's an image, so it has to be remade when the PDF changes. The README has the command.
4. **No content security policy.** Worth adding, but it needs care with Next.js inline scripts.

## Live site

Checked at https://www.prakarsh.tech after the first release (`0ba7bb3`).

| Tested | Result |
|---|---|
| All 16 pages, their share images and canonical addresses | Pass |
| Resume PDF, clip, music, icons, sitemap, plain-text version | Pass |
| 28 interaction checks and 10 headline checks, run against production | Pass |
| Redirect from `prakarsh.tech` to `www` | Keeps the page address |
| `previous-site/` | Not reachable by visitors |
| GitHub and LeetCode figures | Showing |
| Medium posts | **Failed.** Medium refused Vercel's request during the build, so Writing was empty. Fixed in the next release with a known list and a retry every 15 minutes, then confirmed live with all nine posts |

## Not tested

- Real phones, tablets or Safari on a Mac. Sizes and engines were emulated.
- A real screen reader, such as VoiceOver or NVDA.
- The playlist sync script, which needs YouTube.
