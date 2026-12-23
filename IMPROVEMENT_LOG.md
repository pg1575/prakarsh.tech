# Improvement log

100 improvements, each shipped and checked. Numbers group related work; the letter shows the round in which it was built.

## How the work was really done

The brief asked for 100 iterations, each with its own build and test. That isn't exactly what happened, so here is what did. The work was done in **nine rounds**. In each one a set of changes was built, rendered, looked at, tested and fixed. The first round was by far the largest. After it, most entries below began as a problem seen in a screenshot or a failed test.

So these are 100 distinct improvements, not 100 separate build cycles. Small tweaks aren't counted.

| Round | Commit | What it covered |
|---|---|---|
| A | `cea3370` | Audit, content, identity, every page. Three passes of render and fix |
| B | `4396c47` | Speed, share images, previous site |
| C | `694bd7d` | Text size, tap targets, wording. Then Firefox and Safari's engine |
| D | `7d17114` | Every section reviewed at full size on desktop and mobile |
| E | `e9ae09e` | Sources, dark theme |
| F | `d768a12` | Lighthouse on ten pages, sharing, crash links |
| G | `8ab812b` | Print |
| H | `0ba7bb3` | High contrast, focus, security, documents. First release |
| I | the commit with this file | Fixes from checking the live site |

### Directions considered

1. **A test report.** Ruled forms, every section a numbered inspection record. Clever, but it made five very different projects look the same.
2. **Keep the dark, glowing look and rearrange it.** Quickest, but the look was borrowed.
3. **Build and break.** Chosen, because it comes from his own sentence and explains his job without explaining it.

### Quality gates

The brief asked for a gate after every ten iterations. These are the gates that were run, and what each one caught.

| Gate | What was checked | What it caught |
|---|---|---|
| 1 | Home at three sizes | Headline lines uneven, "breaks" unreadable, timeline animating through wrong dates |
| 2 | 16 pages on desktop and mobile | Black bars on the clip, a cut-off diagram, two phrases beyond the resume |
| 3 | Interaction checks, overflow at nine widths, dark theme | Header button wrapping |
| 4 | Accessibility scan, replay | A skipped heading level |
| 5 | Lighthouse against the old site | Home had become slower than before |
| 6 | Switching to the old site and back | Nothing |
| 7 | Firefox and WebKit | Slider tracks invisible; canonical address wrong |
| 8 | Full-size review of every section | An implied winner, filler numbers, a repeated photo, squashed buttons on phones |
| 9 | Outside services down, a page that crashes | Touching buttons, an error title too wide for the screen |
| 10 | Text at 150% and 200% | Menu button off the screen on phones |
| 11 | Metadata on every page, production file trace | Share images missing on ten pages, and about to fail on five more |
| 12 | High contrast, focus, print | Invisible sliders, weak focus ring, missing timeline bars |
| 13 | Fresh clone, clean install, everything again | A critical security advisory in Next.js; a slow clock on every page |
| 14 | The live site | Medium refusing the build server, which left Writing empty |

### Names used under "Tested"

- **Screens:** rendered screenshots were looked at, not only the code.
- **Interaction suite, Headline suite, Replay test, Crash-link test:** scripted browser tests.
- **Accessibility scan:** axe-core on 17 pages, two themes, two screen sizes.
- **Link crawl:** every internal link followed from the home page.

The rest are described in [PORTFOLIO_QA_REPORT.md](PORTFOLIO_QA_REPORT.md).


---

## Getting the facts right

### 1. Arcfront role rewritten from the resume

- **Round:** A
- **Problem:** The role listed internal tools (Foundry, Loop, Claude) and duties that aren't on the resume.
- **Solution:** Keep only what the resume says, and make it quicker to read.
- **Implementation:** Three bullets, each led by its verb: Validate, Stress-test, Automate.
- **Files:** `content/site.ts`
- **Tested:** Compared line by line with text extracted from resume.pdf.
- **Result:** Every statement matches a resume bullet.
- **Limits:** None.

### 2. Skills rebuilt from the resume

- **Round:** A
- **Problem:** statsmodels, Jupyter, pyttsx3 and others appeared as skills but aren't on the resume. TypeScript, Gymnasium, Next.js and CI are on it, but were missing.
- **Solution:** Copy the Technical Skills section exactly.
- **Implementation:** 33 skills in the resume's own five groups and wording.
- **Files:** `content/site.ts`
- **Tested:** Compared with resume.pdf.
- **Result:** Exact match.
- **Limits:** Must be updated by hand when the resume changes.

### 3. Education corrected

- **Round:** A
- **Problem:** The degree name was shortened, the CGPA was missing, and 12 extra courses and a semester count had no support.
- **Solution:** Use the resume's wording and its six courses.
- **Implementation:** Full degree name, CGPA 7.66 / 10, six courses.
- **Files:** `content/site.ts`, `app/work/page.tsx`
- **Tested:** Compared with resume.pdf.
- **Result:** Matches the resume.
- **Limits:** None.

### 4. Unsupported project removed

- **Round:** A
- **Problem:** Boston Housing and its statistics aren't on the resume, and the repository README is only a title.
- **Solution:** Leave it out until the resume supports it.
- **Implementation:** Entry and image removed. Still in previous-site/.
- **Files:** `content/site.ts`, `public/work/`
- **Tested:** Link crawl finds nothing pointing to it.
- **Result:** Five projects, all on the resume.
- **Limits:** Easy to restore if it's added to the resume.

### 5. Placeholder vote counts removed

- **Round:** A
- **Problem:** Photos showed hard-coded vote counts, plus a Save button that saved nothing.
- **Solution:** Show the photos, and nothing that could be mistaken for real votes.
- **Implementation:** Votes, sorting and Save removed from the data and the page.
- **Files:** `content/extra.ts`, `components/Feed.tsx`
- **Tested:** Screens; search of the built page.
- **Result:** Only real content.
- **Limits:** The Share button went too.

### 6. Schematic inbox replaced

- **Round:** A
- **Problem:** The ScamShield card drew a "live inbox" as a placeholder until real screenshots existed. The page didn't say it was one.
- **Solution:** Don't show an interface that could be mistaken for the product.
- **Implementation:** Drawing deleted. Replaced by the diagram in no. 26.
- **Files:** components/ProjectArt.tsx (deleted), `components/Visual.tsx`
- **Tested:** Screens.
- **Result:** Nothing to misread.
- **Limits:** A real screenshot would be better.

### 7. Schematic chart replaced

- **Round:** A
- **Problem:** The groundwater card drew illustrative "observed", "LSTM" and "XGBoost" lines that could be read as results.
- **Solution:** Show only what the resume states: which models were compared, and how.
- **Implementation:** Chart deleted. Replaced by the names in no. 27.
- **Files:** components/ProjectArt.tsx (deleted), `components/Visual.tsx`
- **Tested:** Screens.
- **Result:** Nothing to misread.
- **Limits:** No real figures until the paper is out.

### 8. MindScope credit made exact

- **Round:** A
- **Problem:** The old text mixed the team's work with his.
- **Solution:** Say which part was his, and credit the team.
- **Implementation:** A "My part" section, team roles from the README, and captions that say who built each screen.
- **Files:** `content/site.ts`
- **Tested:** Checked against README sections 1, 19 and 20.
- **Result:** Clear, checkable credit.
- **Limits:** None.

### 9. Contact details limited to verified ones

- **Round:** A
- **Problem:** The site's WhatsApp number differs from the phone number on the resume.
- **Solution:** Publish only details both agree on.
- **Implementation:** Email, LinkedIn and GitHub. The phone number stays in the PDF.
- **Files:** `content/site.ts`, `components/Footer.tsx`
- **Tested:** Copy test reads back the exact address.
- **Result:** No conflicting details.
- **Limits:** Prakarsh should confirm which number is current.

### 10. A source recorded for every claim

- **Round:** A
- **Problem:** Nothing showed where a claim came from, so errors could creep in unnoticed.
- **Solution:** Store the evidence beside the claim.
- **Implementation:** A src field on every role, project and section.
- **Files:** `content/site.ts`, `PORTFOLIO_CONTENT_SOURCE.md`
- **Tested:** All source lines listed from the built pages.
- **Result:** Every claim has a source.
- **Limits:** The field isn't checked against the PDF automatically.


---

## An identity of its own

### 11. New visual idea and palette

- **Round:** A
- **Problem:** The design was modelled on another person's site, as the README said.
- **Solution:** Build the look from his best line: he builds models, then breaks them.
- **Implementation:** Violet for what's built, orange for what broke, on cool lilac or deep violet.
- **Files:** `app/globals.css`
- **Tested:** Screens in both themes; contrast measured.
- **Result:** Nothing of the borrowed look remains.
- **Limits:** Taste is subjective.

### 12. One typeface, used across its width

- **Round:** A
- **Problem:** Three font families, with monospace for almost everything.
- **Solution:** Use one variable font whose width can change, and let width carry the expression.
- **Implementation:** Archivo with its width axis, from condensed headlines to wide figures.
- **Files:** `app/layout.tsx`, `app/globals.css`
- **Tested:** Rendered in Chrome, Firefox and WebKit.
- **Result:** Fonts on the home page fell from 125 KB to 88 KB.
- **Limits:** None.

### 13. A headline that says something

- **Round:** A
- **Problem:** The first screen said "Data Science, QA, AI/ML" and nothing about him.
- **Solution:** Put his name and what he does into one sentence that fills the screen.
- **Implementation:** "Prakarsh Goel builds models, then breaks them." Three lines set to equal width by measuring the font.
- **Files:** `components/Headline.tsx`, `app/globals.css`
- **Tested:** Line widths measured: within 4 px of each other at 1440 px.
- **Result:** Name and position are clear at once.
- **Limits:** On phones the last word wraps to a fourth line.

### 14. The broken word

- **Round:** A
- **Problem:** Nothing on the page was memorable.
- **Solution:** Make the word "breaks" actually broken.
- **Implementation:** The word is cut along two uneven lines. The pieces move away from the pointer and settle back.
- **Files:** `components/Fracture.tsx`
- **Tested:** Interaction suite: moves with the pointer, returns to rest.
- **Result:** A recognisable signature.
- **Limits:** Decorative, so hidden from screen readers, which get the plain sentence.

### 15. Cracked section edges

- **Round:** A
- **Problem:** Sections were boxes separated by thin lines.
- **Solution:** Let the same crack divide the page.
- **Implementation:** Large colour areas end on one uneven diagonal.
- **Files:** `app/globals.css`
- **Tested:** Screens from 320 to 2560 px.
- **Result:** Sections change without dividers.
- **Limits:** None.

### 16. Loading curtain removed

- **Round:** A
- **Problem:** A full-screen cover hid a finished page for over a second on each first visit.
- **Solution:** Show the page.
- **Implementation:** Curtain, script and timer deleted.
- **Files:** `app/layout.tsx`, components/Chrome.tsx (deleted)
- **Tested:** Lighthouse: largest content painted in 0.8 s.
- **Result:** Content appears immediately.
- **Limits:** None.

### 17. Gimmicks removed

- **Round:** A
- **Problem:** Custom cursor, cursor glow, minimap, progress bar, scrolling word strip, noise, battery level, weather and a map all competed with the work.
- **Solution:** Remove anything that doesn't help a visitor.
- **Implementation:** Components deleted, along with their calls to outside map and weather services.
- **Files:** `components/Chrome.tsx`, components/MapCard.tsx (deleted), `components/Footer.tsx`
- **Tested:** Network log.
- **Result:** Home went from 37 requests to 20, and from two outside services to none.
- **Limits:** None.

### 18. Light and dark themes

- **Round:** A
- **Problem:** Dark only, whatever the visitor's device was set to.
- **Solution:** Design both, and follow the device.
- **Implementation:** Every colour is a variable with a value for each theme.
- **Files:** `app/globals.css`
- **Tested:** Accessibility scan in both themes.
- **Result:** Both themes look intended.
- **Limits:** None.

### 19. Theme switch

- **Round:** A
- **Problem:** No way to choose.
- **Solution:** A button that remembers.
- **Implementation:** The choice is applied before the first paint, and the browser's own toolbar colour follows.
- **Files:** `components/Toggles.tsx`, `app/layout.tsx`
- **Tested:** Interaction suite: sets, survives a reload.
- **Result:** No flash of the wrong theme.
- **Limits:** Falls back to the device setting if storage is blocked.

### 20. The main button goes somewhere useful

- **Round:** A
- **Problem:** The most prominent button in the header opened Instagram.
- **Solution:** Make it contact.
- **Implementation:** "Email me" in the header and menu. Instagram moved to the footer.
- **Files:** `components/Header.tsx`, `components/Footer.tsx`
- **Tested:** Link crawl.
- **Result:** The first action offered is the one that matters.
- **Limits:** Needs a mail app; the footer has a copy button for those without.


---

## Home page

### 21. Projects on the home page

- **Round:** A
- **Problem:** Not one project appeared on the home page.
- **Solution:** Lead with the work.
- **Implementation:** All five, straight after the headline.
- **Files:** `app/page.tsx`
- **Tested:** Screens; link crawl.
- **Result:** Work is one scroll away.
- **Limits:** The page is longer.

### 22. Layouts that suit each project

- **Round:** A
- **Problem:** Identical cards for very different work.
- **Solution:** Lay each one out around what it has to show.
- **Implementation:** Clip and figure for FlappyBird, a diagram for ScamShield, a screenshot for MindScope, type for the other two.
- **Files:** `app/page.tsx`, `app/globals.css`
- **Tested:** Screens at three sizes.
- **Result:** Each project looks like itself.
- **Limits:** A new project needs a layout choice.

### 23. Real FlappyBird visuals

- **Round:** A
- **Problem:** One small image stood for the whole project.
- **Solution:** Use the project's own screenshots.
- **Implementation:** Four modes from the public repository, resized and compressed.
- **Files:** `public/work/flappybird/`
- **Tested:** Screens.
- **Result:** Authentic, and shows its range.
- **Limits:** None.

### 24. Real MindScope visuals

- **Round:** A
- **Problem:** One screenshot, with no context.
- **Solution:** Show his page first, then the app around it.
- **Implementation:** Insights, landing page and dashboard from the public repository.
- **Files:** `public/work/mindscope/`
- **Tested:** Screens.
- **Result:** Authentic, with credit in the captions.
- **Limits:** The dashboard is a demo account, and the caption says so.

### 25. Game clip made light and pausable

- **Round:** A, D
- **Problem:** A 1.76 MB animated image loaded whether or not anyone saw it, and couldn't be stopped.
- **Solution:** Use video, load it only when it's near, and add a pause button.
- **Implementation:** A silent clip encoded from the original recording, with its black bars cropped.
- **Files:** `components/Loop.tsx`, `public/work/flappybird/`
- **Tested:** Network log; reduced-motion test.
- **Result:** 380 KB, and only when seen.
- **Limits:** The source recording is only 640 px wide.

### 26. ScamShield explained in one picture

- **Round:** A
- **Problem:** The approach was buried in paragraphs.
- **Solution:** Draw what goes in and what comes out.
- **Implementation:** One message, one encoder with two heads, four outputs. Text only, so it scales and is described for screen readers.
- **Files:** `components/Visual.tsx`
- **Tested:** Screens; accessibility scan.
- **Result:** Understood in seconds.
- **Limits:** Simplified on purpose.

### 27. Names as the image

- **Round:** A, D
- **Problem:** Two projects have no screenshots.
- **Solution:** Set the names themselves large, across the font's width range.
- **Implementation:** Model names for groundwater, capabilities for the assistant.
- **Files:** `components/Visual.tsx`, `app/globals.css`
- **Tested:** Screens.
- **Result:** Strong without inventing anything.
- **Limits:** None.

### 28. A game visitors can break

- **Round:** A
- **Problem:** Nothing let a visitor experience what he does.
- **Solution:** Give them an environment to stress-test.
- **Implementation:** A small game with a simple pilot, and sliders for speed, gap and drift. The text says it isn't the trained agent.
- **Files:** `components/Lab.tsx`
- **Tested:** Interaction suite: survives Gentle, fails on Cruel.
- **Result:** Testing explained by doing it.
- **Limits:** Needs JavaScript.

### 29. Failure log

- **Round:** A
- **Problem:** Breaking something is only half of testing.
- **Solution:** Record each failure as a tester would.
- **Implementation:** What happened, after how many pipes, with the seed and settings.
- **Files:** `components/Lab.tsx`
- **Tested:** Interaction suite.
- **Result:** Four most recent failures listed.
- **Limits:** Cleared on reload.

### 30. Fly it yourself

- **Round:** A
- **Problem:** The game was only something to watch.
- **Solution:** Let people take over.
- **Implementation:** Space, click or tap to flap. Focus moves to the game, and Space doesn't scroll the page.
- **Files:** `components/Lab.tsx`
- **Tested:** Interaction suite.
- **Result:** Works with keyboard, mouse and touch.
- **Limits:** It's hard.

### 31. Overlapping roles on one axis

- **Round:** A, D
- **Problem:** A list hid that three jobs ran alongside a degree.
- **Solution:** Draw them on one timeline.
- **Implementation:** Bars placed from the resume's dates. The degree fades at both ends, because the resume gives only years.
- **Files:** `components/Timeline.tsx`
- **Tested:** Positions checked against the dates; Screens.
- **Result:** The overlap is obvious.
- **Limits:** None.

### 32. The current job in three verbs

- **Round:** A
- **Problem:** The most relevant role was four long paragraphs.
- **Solution:** Let the verbs do the work.
- **Implementation:** Validate, Stress-test, Automate, each with one line.
- **Files:** `app/page.tsx`
- **Tested:** Screens.
- **Result:** Scannable in seconds.
- **Limits:** None.

### 33. Skills linked to where they were used

- **Round:** A
- **Problem:** A wall of identical tags, with no evidence.
- **Solution:** Let people ask "where?"
- **Implementation:** Pick a skill to see the jobs and projects that used it. Skills with no listed use are plain text.
- **Files:** `components/SkillMap.tsx`, `content/site.ts`
- **Tested:** Interaction suite: Docker leads to Arcfront.
- **Result:** 26 of 33 skills lead to evidence.
- **Limits:** Some links rest on a project's stack list.

### 34. About, in his own words

- **Round:** A, D
- **Problem:** His best line sat under a map and a music card.
- **Solution:** Give it a section, with a proper photo.
- **Implementation:** His quote set large beside a photo of him at a runway, with degree and CGPA below.
- **Files:** `app/page.tsx`
- **Tested:** Screens.
- **Result:** Personal without being generic.
- **Limits:** None.

### 35. A clear way to get in touch

- **Round:** A
- **Problem:** Contact details were in a small box near the top.
- **Solution:** End every page with one.
- **Implementation:** A full-width block with the address, a copy button, profiles and the time in Bengaluru.
- **Files:** `components/Footer.tsx`, `components/CopyEmail.tsx`, `components/Clock.tsx`
- **Tested:** Copy test; Focus check.
- **Result:** Contact is on every page.
- **Limits:** None.


---

## Projects, experience and other pages

### 36. A page for every project

- **Round:** A
- **Problem:** All projects shared one page 8,700 px long, so none could be linked to.
- **Solution:** One address each.
- **Implementation:** Five static pages from one template.
- **Files:** `app/projects/[slug]/page.tsx`
- **Tested:** Link crawl; metadata check.
- **Result:** Each can be shared and found on its own.
- **Limits:** None.

### 37. Told as problem and fix

- **Round:** A
- **Problem:** Dense feature lists.
- **Solution:** Tell the story he'd tell in an interview.
- **Implementation:** For FlappyBird: how it learns, what broke, what fixed it, and what's still unsolved.
- **Files:** `content/site.ts`
- **Tested:** Checked against the resume and README.
- **Result:** Shows judgement, not only results.
- **Limits:** The papers can't be told this way until they're published.

### 38. Results where there are results

- **Round:** A
- **Problem:** Figures sat in small boxes with cryptic labels.
- **Solution:** Make real numbers large and explain each one.
- **Implementation:** Four for FlappyBird and three for ScamShield. None for projects without them.
- **Files:** `app/projects/[slug]/page.tsx`
- **Tested:** Compared with resume.pdf.
- **Result:** Numbers make sense without context.
- **Limits:** None.

### 39. Key facts at a glance

- **Round:** A
- **Problem:** Role, status and tools were scattered.
- **Solution:** Put them under the title.
- **Implementation:** Role, year, status and stack on every project.
- **Files:** `app/projects/[slug]/page.tsx`
- **Tested:** Screens.
- **Result:** A recruiter's questions answered first.
- **Limits:** None.

### 40. Captioned galleries

- **Round:** A
- **Problem:** No supporting images.
- **Solution:** Show more, and explain each one.
- **Implementation:** Screenshots with one-line captions. Tall ones are cropped to the top.
- **Files:** `app/projects/[slug]/page.tsx`
- **Tested:** Screens.
- **Result:** Every image has a reason.
- **Limits:** Images don't enlarge on click.

### 41. Next project

- **Round:** A
- **Problem:** Dead ends.
- **Solution:** Always offer the next one.
- **Implementation:** A large link at the end, looping round.
- **Files:** `app/projects/[slug]/page.tsx`
- **Tested:** Link crawl.
- **Result:** No dead ends.
- **Limits:** None.

### 42. Old links still work

- **Round:** A, C
- **Problem:** New pages could have broken links already shared.
- **Solution:** Keep every address and anchor.
- **Implementation:** All ten old routes kept, with the same anchors for projects and education.
- **Files:** `app/projects/`, `app/work/page.tsx`
- **Tested:** Interaction suite; anchor test.
- **Result:** Nothing shared before is broken.
- **Limits:** The removed project's anchor opens the list.

### 43. Experience page rebuilt

- **Round:** A
- **Problem:** Each role was split into titled paragraphs with repeated tags.
- **Solution:** Dates, company, role, then what he did.
- **Implementation:** One layout for jobs and degree, reached directly from the timeline.
- **Files:** `app/work/page.tsx`
- **Tested:** Screens; anchor test.
- **Result:** Reads in under a minute.
- **Limits:** None.

### 44. Certificates in order of importance

- **Round:** A
- **Problem:** 31 certificates with equal weight.
- **Solution:** Lead with the six on the resume.
- **Implementation:** Those six large, each with its verify link. The rest follow.
- **Files:** `app/certifications/page.tsx`
- **Tested:** IDs matched to the resume's six.
- **Result:** The strong ones aren't buried.
- **Limits:** None.

### 45. Search you can see

- **Round:** A
- **Problem:** Search on both shelves was hidden behind a shortcut.
- **Solution:** Show the box, and keep the shortcut.
- **Implementation:** Always visible. Ctrl or Cmd K focuses it, Escape clears it.
- **Files:** `components/CertShelf.tsx`, `components/PaperShelf.tsx`
- **Tested:** Interaction suite.
- **Result:** Findable without knowing a trick.
- **Limits:** None.

### 46. Resume page simplified

- **Round:** A, D
- **Problem:** The preview sat in a fake window.
- **Solution:** Show the page and offer the file.
- **Implementation:** Download, open, a sharp preview, and a link to a text version.
- **Files:** `app/resume/page.tsx`
- **Tested:** Preview compared with the PDF: identical.
- **Result:** One click to the PDF.
- **Limits:** The preview image must be remade when the PDF changes.

### 47. Photos as a photo page

- **Round:** A
- **Problem:** Styled as a forum feed.
- **Solution:** Let the pictures lead.
- **Implementation:** Large images with his captions, alternating sides.
- **Files:** `app/social/page.tsx`, `components/Feed.tsx`
- **Tested:** Screens.
- **Result:** Personal and calm.
- **Limits:** Three posts so far.

### 48. Music in its place

- **Round:** A
- **Problem:** A music player took up the header of every page.
- **Solution:** Move it to Music and Off hours.
- **Implementation:** Same track, same controls, same paged playlist.
- **Files:** `components/Player.tsx`, `app/music/page.tsx`
- **Tested:** Interaction suite: paging.
- **Result:** The header is for navigation.
- **Limits:** None.

### 49. Hardware as a list

- **Round:** A
- **Problem:** Drawings of blank laptops and phones.
- **Solution:** Just say what they are.
- **Implementation:** Four large rows. An unconfirmed list of tools, marked TODO in the code, was dropped.
- **Files:** `app/loadout/page.tsx`
- **Tested:** Screens.
- **Result:** Honest and quick.
- **Limits:** None.

### 50. Off hours

- **Round:** A
- **Problem:** Personal pages sat level with work.
- **Solution:** Give them one door.
- **Implementation:** A page that gathers photos, music, hardware and reading.
- **Files:** `app/off-hours/page.tsx`
- **Tested:** Screens; link crawl.
- **Result:** Personality without the clutter.
- **Limits:** None.


---

## Finding your way around

### 51. Five links instead of eight

- **Round:** A
- **Problem:** Eight equal links, half of them personal.
- **Solution:** Order by what a visitor needs.
- **Implementation:** Projects, Experience, Writing, Resume, Off hours.
- **Files:** `components/Header.tsx`
- **Tested:** Link crawl reaches every page.
- **Result:** Every page is still reachable.
- **Limits:** Certificates and papers are one step further away.

### 52. A real mobile menu

- **Round:** A
- **Problem:** A small dropdown with no keyboard support.
- **Solution:** Fill the screen, and behave like a dialog.
- **Implementation:** Focus moves in, the page behind is inert, and Escape closes it and returns focus.
- **Files:** `components/Header.tsx`
- **Tested:** Interaction suite: five checks.
- **Result:** Works for thumbs and keyboards.
- **Limits:** None.

### 53. A useful footer

- **Round:** A
- **Problem:** A clock, a battery level and one link.
- **Solution:** Make it a map of the site.
- **Implementation:** Four groups covering every page and profile.
- **Files:** `components/Footer.tsx`
- **Tested:** Link crawl.
- **Result:** Nothing is hidden.
- **Limits:** None.

### 54. Show sources

- **Round:** A
- **Problem:** A visitor had to take every claim on trust.
- **Solution:** Let them check.
- **Implementation:** A switch that prints the evidence under each claim. It is remembered from page to page, and every switch on a page stays in step.
- **Files:** `components/Src.tsx`, `components/Toggles.tsx`
- **Tested:** Interaction suite: hidden, shown, persists, in sync.
- **Result:** Honesty becomes a feature.
- **Limits:** Off by default, so some will miss it.

### 55. A 404 that helps

- **Round:** A
- **Problem:** A joke and one link.
- **Solution:** Keep the humour, add a way on.
- **Implementation:** A broken "404", with links to home and projects.
- **Files:** `app/not-found.tsx`
- **Tested:** Link test with a wrong address.
- **Result:** On brand and useful.
- **Limits:** None.

### 56. Plain-text version

- **Round:** A, F
- **Problem:** "Agent view" hid the page and covered only the home page.
- **Solution:** Give machines and minimalists a real address.
- **Implementation:** /llms.txt, built from the same content as the site.
- **Files:** `app/llms.txt/route.ts`
- **Tested:** Fetched and read.
- **Result:** Always up to date.
- **Limits:** None.

### 57. Writing brought to the front

- **Round:** A, I
- **Problem:** Nine posts, seven of them about these very projects, were invisible from the home page and from the projects.
- **Solution:** Show the newest three, and link each project to its own posts.
- **Implementation:** Read from Medium and retried every 15 minutes, with a known list for when Medium refuses. The first check of the live site found that Medium had refused the build, which left Writing empty.
- **Files:** `lib/posts.ts`, `content/posts.ts`, `components/PostList.tsx`, `components/MediumFeed.tsx`, `app/page.tsx`, `app/projects/[slug]/page.tsx`
- **Tested:** Built with Medium refusing: every post still shown; live check.
- **Result:** Proof that he can explain his work, next to the work.
- **Limits:** The known list is updated by hand.


---

## Problems found by looking at the result

### 58. Misleading animation removed

- **Round:** A
- **Problem:** Timeline bars grew as you scrolled, so mid-scroll they showed the wrong dates.
- **Solution:** Data shouldn't animate through false values.
- **Implementation:** Animation deleted.
- **Files:** `app/globals.css`
- **Tested:** Screens.
- **Result:** Bars are always right.
- **Limits:** None.

### 59. Exact replays

- **Round:** A
- **Problem:** The log printed a seed that nobody could use.
- **Solution:** Make every failure reproducible.
- **Implementation:** Fixed-step physics from a seed, and each flap recorded, so even a visitor's own run replays exactly.
- **Files:** `components/Lab.tsx`
- **Tested:** Replay test: same pipe, same count.
- **Result:** A bug report you can press play on.
- **Limits:** Resets on reload.

### 60. Header fits at every width

- **Round:** A, C
- **Problem:** "Email me" wrapped onto two lines on small laptops.
- **Solution:** Switch to the menu sooner.
- **Implementation:** Breakpoint raised, and tied to text size.
- **Files:** `app/globals.css`, `components/Header.tsx`
- **Tested:** Overflow test at 10 widths.
- **Result:** No wrapping or overflow.
- **Limits:** None.


---

## Speed

### 61. The game loads only when needed

- **Round:** B
- **Problem:** Its code ran on every visit and pushed home from 89 to 82 in Lighthouse.
- **Solution:** Load it when a visitor gets close.
- **Implementation:** Split out and fetched 800 px before it's visible.
- **Files:** `components/LabLoader.tsx`
- **Tested:** Lighthouse, five alternating runs of the old and new site.
- **Result:** Home scores 98, against 89 for the old site.
- **Limits:** None.

### 62. Off-screen sections wait

- **Round:** B
- **Problem:** The browser laid out the whole long page at once.
- **Solution:** Let it skip what can't be seen.
- **Implementation:** content-visibility on the sections below the fold.
- **Files:** `app/globals.css`
- **Tested:** Lighthouse; anchor test.
- **Result:** With the last item, blocking time fell from 760 ms to 177 ms in the final build.
- **Limits:** Older browsers simply ignore it.

### 63. A 110 ms clock

- **Round:** H
- **Problem:** The footer's Bengaluru time took about 110 ms on a slow phone, on every page, because it loaded the browser's time-zone data.
- **Solution:** India has one fixed offset, so add it.
- **Implementation:** Plain arithmetic instead of a formatter.
- **Files:** `components/Clock.tsx`
- **Tested:** CPU profile; 20,000 random dates compared with the time-zone database, no differences.
- **Result:** Free.
- **Limits:** Would need a formatter again for a place with daylight saving.

### 64. One dependency fewer

- **Round:** A
- **Problem:** A 3,000-icon package was installed for a few dozen logos.
- **Solution:** Say it in words.
- **Implementation:** simple-icons removed, and unused icons deleted.
- **Files:** `package.json`, `components/icons.tsx`
- **Tested:** Clean build.
- **Result:** Three runtime packages: next, react, react-dom.
- **Limits:** None.

### 65. Images sized properly

- **Round:** A
- **Problem:** Raw images with no sizes, loaded all at once.
- **Solution:** Send each screen what it needs.
- **Implementation:** Modern formats, correct sizes and lazy loading for every local image.
- **Files:** All pages with images
- **Tested:** Network log.
- **Result:** /projects fell from 2,145 KB to 282 KB.
- **Limits:** Small issuer logos and album covers are still plain images.


---

## Search and sharing

### 66. New share image

- **Round:** B, D
- **Problem:** The old card used the old design.
- **Solution:** Match the site, and use the real typeface.
- **Implementation:** The headline beside his photo, with the font embedded.
- **Files:** `app/opengraph-image.tsx`, `lib/og.tsx`
- **Tested:** Viewed at full size.
- **Result:** Recognisable in a feed.
- **Limits:** None.

### 67. A share image per project

- **Round:** B, D
- **Problem:** Every project link looked the same when shared.
- **Solution:** Draw one for each.
- **Implementation:** Generated when the site is built.
- **Files:** `app/projects/[slug]/opengraph-image.tsx`
- **Tested:** Build trace showed the font would be missing in production, so they're now drawn in advance.
- **Result:** Five distinct cards.
- **Limits:** None.

### 68. Canonical address corrected

- **Round:** C
- **Problem:** prakarsh.tech redirects to www, but every canonical link and sitemap entry named the address that redirects.
- **Solution:** Point to the final address.
- **Implementation:** site.url now uses www.
- **Files:** `content/site.ts`
- **Tested:** Metadata check on 16 pages; live redirect confirmed.
- **Result:** Search engines get one consistent address.
- **Limits:** Change it if the main domain changes in Vercel.

### 69. Structured data

- **Round:** A, D
- **Problem:** None.
- **Solution:** Describe the person and the work, using only resume facts.
- **Implementation:** Person on every page; project and breadcrumb data on project pages.
- **Files:** `app/layout.tsx`, `app/projects/[slug]/page.tsx`
- **Tested:** Parsed as valid JSON on 16 pages.
- **Result:** Machines can read who he is.
- **Limits:** Not run through Google's own tool.

### 70. Sitemap covers everything

- **Round:** A
- **Problem:** Projects had no pages to list.
- **Solution:** List them, by importance.
- **Implementation:** 16 addresses, personal pages lowest.
- **Files:** `app/sitemap.ts`
- **Tested:** Counted in the built file.
- **Result:** Complete.
- **Limits:** None.

### 71. Every page describes itself

- **Round:** D, F
- **Problem:** Most pages shared one description.
- **Solution:** A title, description, address and image for each.
- **Implementation:** One helper used by every page.
- **Files:** `lib/meta.ts`
- **Tested:** Metadata check on 16 pages; it caught ten pages losing their image partway through.
- **Result:** 16 of 16 correct.
- **Limits:** None.

### 72. A critical security hole closed

- **Round:** B, H
- **Problem:** The live site ran a version of Next.js with a critical remote-code advisory, and set no security headers.
- **Solution:** Patch it, and add the safe basics.
- **Implementation:** Next.js 15.5.27 to 15.5.31, in the previous site too, so switching back is safe. Headers against content sniffing and framing, and a referrer policy.
- **Files:** `package.json`, `previous-site/package.json`, `next.config.mjs`
- **Tested:** npm audit; both sites rebuilt; every suite rerun; headers read from the response.
- **Result:** No critical advisories.
- **Limits:** One build-time advisory remains in PostCSS, which Next.js 15 pins. Visitors can't reach it. No content security policy yet.

### 73. A new icon

- **Round:** B, D
- **Problem:** "pg" in a system font.
- **Solution:** The same crack, in one letter.
- **Implementation:** A broken P as SVG, plus one for phone home screens.
- **Files:** `app/icon.svg`, `app/apple-icon.tsx`
- **Tested:** Viewed at 16, 32, 64 and 180 px.
- **Result:** Readable at 16 px.
- **Limits:** None.


---

## Keeping the previous site

### 74. The old site, one command away

- **Round:** B
- **Problem:** Prakarsh asked to be able to switch back easily.
- **Solution:** Keep both versions complete, and automate the swap.
- **Implementation:** previous-site/ holds every old file. A script moves the two versions, and refuses if there's unsaved work.
- **Files:** `previous-site/`, `switch-site.mjs`, `SWITCHING.md`, `tsconfig.json`
- **Tested:** Switch test: went back, built and ran the old site, returned with no differences.
- **Result:** Reversible in both directions.
- **Limits:** Run npm install after switching.


---

## Accessibility

### 75. Readable contrast everywhere

- **Round:** A
- **Problem:** The old accent colour was 3.55:1 on its background. Small text needs 4.5:1.
- **Solution:** Choose colours by measurement.
- **Implementation:** All small text is at least 5.8:1 in both themes. Orange on violet is used only at headline size.
- **Files:** `app/globals.css`
- **Tested:** Contrast calculated; accessibility scan.
- **Result:** No contrast failures.
- **Limits:** None.

### 76. Headings in order

- **Round:** B
- **Problem:** Paper shelf skipped a heading level.
- **Solution:** Fix the outline.
- **Implementation:** Section heading added.
- **Files:** `app/paper-shelf/page.tsx`
- **Tested:** Accessibility scan.
- **Result:** None of the 17 pages skips a level.
- **Limits:** None.

### 77. Layout follows text size

- **Round:** C
- **Problem:** Breakpoints were in pixels, so larger text broke the desktop layout.
- **Solution:** Tie them to the reader's text size.
- **Implementation:** 23 breakpoints converted to em.
- **Files:** `app/globals.css`, `components/Header.tsx`
- **Tested:** Large-text run.
- **Result:** At 200% on a laptop, the roomier layout takes over.
- **Limits:** None.

### 78. Usable at 200% text on a phone

- **Round:** D
- **Problem:** The Menu button was pushed off the screen, and long titles were cut off.
- **Solution:** One column, and headings that can't outgrow the screen.
- **Implementation:** A layout for very narrow or very large-text screens, and capped heading sizes.
- **Files:** `app/globals.css`
- **Tested:** Large-text run: 12 pages at 150% and 200%, two widths.
- **Result:** No page overflows.
- **Limits:** None.

### 79. Bigger tap targets

- **Round:** C
- **Problem:** The footer link "X" was 12 px wide.
- **Solution:** At least 24 px, and 44 px for controls.
- **Implementation:** Minimum sizes for links and buttons.
- **Files:** `app/globals.css`
- **Tested:** Every link and button measured on four pages.
- **Result:** Only links inside sentences are smaller, which the guidelines allow.
- **Limits:** None.

### 80. Links land in the right place

- **Round:** C
- **Problem:** Jumping to a section left it too far down the page.
- **Solution:** One offset, not two.
- **Implementation:** Doubled margins removed.
- **Files:** `app/globals.css`
- **Tested:** Anchor test: five targets, all 88 px from the top.
- **Result:** Exact.
- **Limits:** None.

### 81. Respects reduced motion

- **Round:** A
- **Problem:** Some effects ignored the setting.
- **Solution:** Nothing moves unless asked.
- **Implementation:** No autoplay and no animation. The game waits for Start, and the headline breaks without falling.
- **Files:** `app/globals.css`, `components/Loop.tsx`, `components/Lab.tsx`, `components/Headline.tsx`
- **Tested:** Reduced-motion test: no animations running.
- **Result:** Calm by default for those who need it.
- **Limits:** None.

### 82. Works in high-contrast mode

- **Round:** D, H
- **Problem:** Colour blocks vanish in Windows high-contrast mode, and the sliders disappeared completely.
- **Solution:** Add outlines, and give the sliders back to the system.
- **Implementation:** Borders where colour carried meaning, system sliders, and a marked selection.
- **Files:** `app/globals.css`
- **Tested:** High-contrast check.
- **Result:** Everything visible and usable.
- **Limits:** Emulated, not tried on Windows.

### 83. A focus ring you can always see

- **Round:** H
- **Problem:** The orange ring was 2.4:1 on the light background.
- **Solution:** Let its colour depend on the surface.
- **Implementation:** Violet on paper, white on violet, ink on orange.
- **Files:** `app/globals.css`
- **Tested:** Focus check: 101 stops in each theme.
- **Result:** Every stop is visible, and at least 6.4:1.
- **Limits:** None.

### 84. Buttons named as they read

- **Round:** F
- **Problem:** Buttons that said "Prev" were announced as "Previous page", which breaks voice control.
- **Solution:** Make the words match.
- **Implementation:** "Previous" and "Next" in full.
- **Files:** `components/Tracklist.tsx`
- **Tested:** Found by Lighthouse.
- **Result:** Voice control works.
- **Limits:** None.


---

## Second look, at full size

### 85. The headline that falls off

- **Round:** D
- **Problem:** The broken word hinted at an idea that didn't pay off.
- **Solution:** Let visitors break it.
- **Implementation:** Click "breaks" and the letters fall outwards from the pointer. The page files a bug report on itself, and "Fix it" puts the letters back.
- **Files:** `components/Headline.tsx`
- **Tested:** Headline suite: 10 checks with mouse, keyboard, touch, resize and reduced motion.
- **Result:** The page's signature moment.
- **Limits:** Works once at a time, by design.

### 86. An implied winner removed

- **Round:** D
- **Problem:** One model was highlighted for looks, which suggested that it won.
- **Solution:** Don't let decoration make a claim.
- **Implementation:** All names in one colour.
- **Files:** `app/globals.css`
- **Tested:** Screens.
- **Result:** No unsupported hint.
- **Limits:** None.

### 87. Filler numbers replaced

- **Round:** D
- **Problem:** "Six" and "Five" were set huge without meaning much.
- **Solution:** Use the interesting fact instead.
- **Implementation:** MindScope now says that 19 of 20 factors track stress suspiciously well, and that its page admits it.
- **Files:** `content/site.ts`, `app/page.tsx`
- **Tested:** Checked against README section 20.
- **Result:** Shows critical thinking.
- **Limits:** None.

### 88. Lead project fits the screen

- **Round:** D
- **Problem:** The clip pushed its own title below the fold.
- **Solution:** Shrink the clip, not the story.
- **Implementation:** Seven columns instead of eight.
- **Files:** `app/globals.css`
- **Tested:** Screens at 1440 by 900.
- **Result:** Clip and title are seen together.
- **Limits:** None.

### 89. Timeline labels moved

- **Round:** D
- **Problem:** Labels at the left cut through the grid lines, far from their bars.
- **Solution:** Start each label where its bar starts.
- **Implementation:** Rows became bands with their own year marks.
- **Files:** `components/Timeline.tsx`, `app/globals.css`
- **Tested:** Screens on desktop and mobile.
- **Result:** Label and bar read as one.
- **Limits:** None.

### 90. Sliders alike in every browser

- **Round:** D
- **Problem:** The tracks nearly vanished in Safari's engine.
- **Solution:** Draw them once.
- **Implementation:** Custom track and handle, with the filled part in orange.
- **Files:** `app/globals.css`, `components/Lab.tsx`
- **Tested:** Cross-browser run.
- **Result:** Same look in all three engines.
- **Limits:** None.

### 91. Sharp game graphics

- **Round:** D
- **Problem:** Blurry on high-density screens.
- **Solution:** Draw at the screen's own resolution.
- **Implementation:** The canvas scales up to twice its size.
- **Files:** `components/Lab.tsx`
- **Tested:** Screens at 2x.
- **Result:** Crisp edges.
- **Limits:** Capped at 2x to save battery.

### 92. Panels fill their space

- **Round:** D
- **Problem:** On project pages the names used a third of a wide panel.
- **Solution:** Size the type by the panel, not the window.
- **Implementation:** Container units for both the names and the diagram.
- **Files:** `app/globals.css`
- **Tested:** Screens.
- **Result:** Confident at any width.
- **Limits:** None.

### 93. Projects list with live previews

- **Round:** D
- **Problem:** The list was only text.
- **Solution:** Show each project as you point at it.
- **Implementation:** The panel beside the list follows the pointer or keyboard. On phones each project carries its own picture.
- **Files:** `components/ProjectList.tsx`
- **Tested:** Screens; focus test.
- **Result:** Browsing feels immediate.
- **Limits:** None.

### 94. Activity grids you can read

- **Round:** D
- **Problem:** Two grids of squares with no dates.
- **Solution:** Name the months, and start at the present.
- **Implementation:** Month labels, one shared component, and on phones the GitHub grid opens at the latest week.
- **Files:** `components/HeatGrid.tsx`, `components/GitHubHeatmap.tsx`, `components/LeetCal.tsx`
- **Tested:** Screens on mobile.
- **Result:** You can see when things happened.
- **Limits:** None.

### 95. Ready for outages

- **Round:** D
- **Problem:** Nobody had checked what happens when GitHub, LeetCode or Medium is down.
- **Solution:** Try it.
- **Implementation:** Spacing fixed, and a known list of posts for when Medium is out.
- **Files:** `components/LeetCode.tsx`, `components/GitHubHeatmap.tsx`, `components/MediumFeed.tsx`
- **Tested:** Outage test: built and ran with every outside service blocked.
- **Result:** GitHub and LeetCode become links, and posts still show.
- **Limits:** None.

### 96. An error page

- **Round:** D
- **Problem:** A crash would have shown the framework's default page.
- **Solution:** Say what happened and offer a way out.
- **Implementation:** A broken "Bug", with Try again, Go home and a reference number.
- **Files:** `app/error.tsx`
- **Tested:** Tested with a page made to crash, since removed.
- **Result:** Even failure is on brand.
- **Limits:** None.

### 97. Sources you can click

- **Round:** E
- **Problem:** A source you can't open is only another claim.
- **Solution:** Link to the evidence.
- **Implementation:** Resume sources open the PDF, and project sources open the repository.
- **Files:** `components/Src.tsx`
- **Tested:** Every source line on nine pages has a link.
- **Result:** Checkable in one click.
- **Limits:** A PDF link can't jump to a section.

### 98. Share a crash

- **Round:** F
- **Problem:** A failure could be replayed, but not shown to anyone.
- **Solution:** Give it an address.
- **Implementation:** "Copy link" makes a link that plays the same crash for whoever opens it.
- **Files:** `components/Lab.tsx`, `components/LabLoader.tsx`
- **Tested:** Crash-link test: three crashes, two browsers, identical. Junk links ignored.
- **Result:** A bug report with proof attached.
- **Limits:** Only for the pilot's runs, not a visitor's own.

### 99. Prints properly

- **Round:** G
- **Problem:** Printing repeated "Skip to content" on each page and lost the timeline bars.
- **Solution:** Design the paper version.
- **Implementation:** Light colours even from dark mode, no navigation, and bars kept.
- **Files:** `app/globals.css`
- **Tested:** Print check on three pages.
- **Result:** Experience prints as a clean document.
- **Limits:** The home page takes nine sheets.

### 100. Documents that stay true

- **Round:** H
- **Problem:** The README described the old design and left TODOs.
- **Solution:** Write down how it works now.
- **Implementation:** New README, content sources, this log and a QA report.
- **Files:** README.md and the three reports
- **Tested:** README commands were run, except the playlist sync, which needs YouTube.
- **Result:** The next change is easier.
- **Limits:** None.
