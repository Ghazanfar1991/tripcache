# Full SEO audit and four new guides — 2026-12-22

Branch `seo/2026-12-22-audit-and-guides`. Sources: the nightly feed of 2026-12-20 (`seo/data/`: Search Console API for 2026-11-21 to 2026-12-18, URL Inspection for all 74 sitemap URLs, the sitemap report, GA4 and the production crawl), a technical audit of the live site on 2026-12-21 and 2026-12-22, live Google results pages for each candidate topic, and the saved research in `keywords.csv`. Semrush had no API units left. The Search Console website could not be opened from this session because it needs the owner's Google sign-in, so the reports that exist only there were not read: Core Web Vitals, manual actions, security issues, links, and pages Google knows about outside the sitemap.

## The short version

- **Search is growing fast and nothing is broken.** 1,605 clicks in 28 days against 428 in the 28 days before, on 221,559 impressions (71,287 before). All 74 sitemap URLs are indexed, Google's chosen canonical matches ours on every one, and the nightly crawl has 0 failures.
- **Three free tools earn 67% of the clicks.** The flight time, layover and jet lag calculators bring 1,079 of the 1,605 clicks. Guides bring most of the rest.
- **Installs lag far behind traffic.** 84 of 1,761 landing visitors (4.8%) clicked a store link. The pages that rank best answer a question and let the visitor leave. The biggest gain now is more pages whose answer leads into a free app feature.
- **Almost every important page is inside a 28-day measurement window** (29 changes are still being measured, due 2027-01-05 to 2027-01-16), so this round adds new pages and leaves ranking pages alone.

## Search Console

Period 2026-11-21 to 2026-12-18 against the 28 days before.

| Measure | Now | Before |
| --- | --- | --- |
| Clicks | 1,605 | 428 |
| Impressions | 221,559 | 71,287 |
| Click-through rate | 0.72% | 0.60% |
| Average position | 6.6 | 7.4 |

Weekly clicks went from under 20 in September to 521 in the week of 7 December.

### Indexing and crawling

- 74 of 74 sitemap URLs are indexed. No canonical mismatches, no robots or fetch problems, all crawled with the mobile crawler.
- Rich results pass on every page that has them (breadcrumbs everywhere, videos on `/ai-agents/claude` and `/ai-agents/chatgpt`). The earlier `uploadDate` warning is gone.
- Sitemap: 0 errors, 0 warnings. Google last downloaded it on 2026-12-13.
- Four posts have not been recrawled since early November: `/blog/tripit-vs-tripcache-comparison-2025` and `/blog/trip-map-itinerary-planner-app-2026` (2026-11-01), `/blog/privacy-and-security` (11-03) and `/blog/google-travel-alternative-2026` (11-06). Google crawls pages it finds less useful less often. These four are candidates for a rewrite or a merge once their neighbours are scored.

### Pages

| Page | Clicks | Impressions | CTR | Position |
| --- | --- | --- | --- | --- |
| `/tools/flight-arrival-time-calculator` | 513 | 98,328 | 0.5% | 5.6 |
| `/tools/layover-calculator` | 439 | 39,465 | 1.1% | 5.4 |
| `/blog/best-claude-connectors-for-travel` | 149 | 2,511 | 5.9% | 5.2 |
| `/tools/jet-lag-calculator` | 127 | 11,126 | 1.1% | 6.4 |
| `/blog/how-to-find-your-travel-history` | 112 | 15,738 | 0.7% | 8.6 |
| `/blog/hotel-cancellation-policies` | 53 | 24,045 | 0.2% | 7.7 |
| Home | 33 | 1,333 | 2.5% | 12.5 |
| `/blog/does-tripit-work-with-claude-chatgpt` | 28 | 693 | 4.0% | 4.6 |
| `/blog/tripcase-shutdown-what-now` | 28 | 3,027 | 0.9% | 8.6 |

Pages with many impressions and no clicks: `/blog/wanderlog-vs-tripit` (3,063 impressions, 0 clicks), `/blog/what-happens-if-you-miss-your-flight` (2,205, 0), `/blog/what-is-a-travel-itinerary` (2,038, 1) and `/blog/tripit-vs-tripcache-comparison-2025` (519, 0).

### Why the click-through rate looks low

Google shows the search text for only about 8,830 of the 221,559 impressions. The rest are long one-off questions it hides for privacy: 98% of the flight calculator's impressions, 96% of the layover calculator's, 91% of the jet lag calculator's, 75% of the hotel policy guide's and 60% of the travel history guide's. Much of this is the site being cited in AI Overviews and AI Mode, where the answer is shown on Google and few people click. A low click-through rate on these pages is expected and is not a title problem.

### Devices and countries

- Mobile: 906 clicks on 138,189 impressions (0.66%). Desktop: 678 on 80,833 (0.84%). Tablet: 21 on 2,537.
- United States 864 clicks, United Kingdom 129, Australia 92, Canada 76, India 41. The Philippines has 5,140 impressions and 12 clicks (0.23%).

### Things to watch

1. **`/blog/how-to-find-your-travel-history` lost about half its impressions after its title changed on 2026-12-07.** Daily impressions were 650 to 790 until 9 December and 239 to 374 on 15 to 18 December; clicks fell from 75 to 37 between the two 14-day halves while position held at 8 to 9. The old title was "I-94 Travel History: How to Find All Your Past Trips". It may be seasonal. Rule R9 says to judge on 2027-01-07; if the drop holds, revert the title.
2. **`/blog/wanderlog-vs-tripit` impressions fell from 486 to 86 a day on 2026-11-24**, before its own title change, and its position slipped to about 15 from 14 December. The demand looks spiky. Judge it on 2027-01-07 with the rest.
3. **`/blog/tripcase-shutdown-what-now` clicks fell from 19 to 9** between the two halves. TripCase searches are the ones that install, so this page matters more than its size suggests.
4. **"tripcase" is split across pages.** The shutdown post ranks 6.6 (894 impressions) and the home page 12.3 (265); `/alternatives`, `/alternatives/tripcase`, `/alternatives/tripit`, `/blog` and `/pricing` also appear at positions 40 to 85. One page should own it; the links between them should say which.
5. **"tripit alternative" still ranks 31 to 63** across `/blog/best-tripit-alternatives`, `/blog/best-travel-apps` and `/alternatives/tripit`. This needs links from other sites more than it needs edits.
6. **A Word file is indexed.** `/templates/travel-itinerary-template.docx` shows in results on its own (position 18.8). It should send people to the template page instead.

## Visitors and installs

- 1,761 landing visitors in 28 days; 84 (4.8%) clicked a store link: 55 App Store clicks, 42 Google Play clicks.
- The layover calculator sends the most store clicks.
- 39 sessions came from AI assistants. ChatGPT sends people to the two itinerary template pages.
- From the 2026-12-14 review: about 40 first-time App Store downloads in 30 days and 27 on Google Play in 28 days. Crash-free users on Google Play were 89.29%, which hurts Play ranking and conversion and is worth fixing in the app.

## Technical audit of the live site

114 requests to production on 2026-12-21 and 2026-12-22, plus the source. Timings were taken from Sydney, so they overstate what US visitors see. The PageSpeed Insights API refused both attempts (daily quota), so there are no Core Web Vitals numbers here; Vercel Speed Insights and the Search Console report have them.

### What is fine

- **Rendering.** Every page type sends its main content and structured data in the first HTML. The calculators show a worked result without JavaScript.
- **Redirects and errors.** http to https and www to the bare domain are one hop each. Made-up URLs return a real 404. Tracking parameters keep a clean canonical.
- **Links.** 74 internal targets on 21 pages, all live. No post links to a redirected or missing URL.
- **Images.** AVIF and WebP are served, sizes are set, nothing in the checked pages is over 200 KB, and inline blog images are lazy with alt text.
- **Speed basics.** Brotli everywhere, static files cached for a year, no render-blocking third-party script. Google Analytics loads only after the first interaction.
- **Mobile and accessibility basics.** One H1 per page, no skipped heading levels, 17 to 18 px body text, a skip link.
- **AI crawlers.** `robots.txt` allows them, and GPTBot, ClaudeBot, PerplexityBot and Google-Extended user agents each got the full page.
- **No fake ratings** anywhere in the markup or the source.

### Problems

| # | Problem | Evidence | Fix |
| --- | --- | --- | --- |
| 1 | **The shared social image is built by a server function on every request.** It is the preview image for every page that is not a blog post | `/opengraph-image` took 1.4 to 2.8 seconds on each of six requests, always a cache miss. `lib/social-preview.tsx` reads two 1 MB files on each call | Cache it (`"use cache"` in `createSocialPreview`) or ship a static image. No ranking effect, but link previews on social and chat apps can time out |
| 2 | **Sitemap dates are typed by hand and out of date on the top pages.** | The home page, pricing, `/tools`, the flight time calculator and six feature pages say 2026-10-05; their source last changed between 2026-11-02 and 2026-12-15 | Take each date from the page or data file, and fail the repo check when a page changes without its date. Google uses these dates only while they are accurate |
| 3 | **`llms.txt` and `llms-full.txt` were stale.** | Both said "Last updated: 2026-10-05". Both left out the ten `/ai-agents` pages, `/support`, the Lifetime plan, `/blog/best-claude-connectors-for-travel` (the third most-clicked page) and `/blog/does-tripit-work-with-claude-chatgpt` | **Fixed in this branch** |
| 4 | **Six posts had no alt text for their cover image.** | `hotel-cancellation-reminder-app-2026`, `privacy-and-security`, `rental-car-cancellation-reminder-app-2026`, `travel-booking-organizer-app-2026`, `trip-expense-management-app-2026`, `trip-map-itinerary-planner-app-2026` | **Four fixed in this branch**; `rental-car-cancellation-reminder-app-2026` and `travel-booking-organizer-app-2026` after their windows close on 2027-01-15 |
| 5 | **Video markup points `embedUrl` at the page, not a player.** | `app/ai-agents/[id]/page.tsx:78` | Delete the line |

### Worth improving

1. **Tools and guides barely link to each other.** The three big calculators each link to one guide (`/blog/flight-time-zones-arrival-date`). The airport timing and missed flight guides link to the tools, and nothing links back. The cancelled flight and lost luggage guides link to no tool. Add two or three related guides to each tool once the tools' windows close.
2. **Footer and navigation gaps.** The footer lists five tools and leaves out the Schengen calculator. Nothing in the header or footer links to `/ai-agents` or to the two template pages, which are three clicks from the home page.
3. **Weakly linked posts.** `/blog/google-travel-alternative-2026` has no link from another post. `/blog/trip-map-itinerary-planner-app-2026` and `/blog/find-itinerary-without-confirmation-email` have one each. The related-posts logic gives one post eleven slots and nine posts none.
4. **Blog cover images load without high priority.** The cover is the largest element on a phone. Add `fetchPriority="high"` in `components/site/blog-article.tsx`.
5. **First visits are slow from a cold cache.** 19 of 21 first requests spent 307 to 607 ms at the origin; repeats took 9 to 52 ms. Cloudflare passes HTML and resized images through without caching them. Look at real visitor numbers in Vercel Speed Insights before changing this.
6. **Small page-weight savings.** The Allura font (26.5 KB) is preloaded on every page but used above the fold only on the home page. Four below-the-fold images on the home page are preloaded because they lack `loading="lazy"`. An empty stylesheet (`app/secondary.css`) ships on every page that imports it.
7. **Social previews.** Every page that is not a blog post shares one generic image; the two top tools deserve their own. Blog covers are sent without width and height, and ten are not 1200 by 630.
8. **Structured data tidy-up.** The full app listing (6.4 KB) is repeated on every page; keep it on the home and pricing pages and refer to it elsewhere. Add a time to `datePublished` and `dateModified`.
9. **Security headers.** HSTS is set. `X-Content-Type-Options`, `Referrer-Policy` and a frame policy are missing outside `/oauth`. No ranking effect.
10. **Four thin posts** (421 to 597 words): `trip-map-itinerary-planner-app-2026`, `trip-expense-management-app-2026`, `rental-car-cancellation-reminder-app-2026`, `hotel-cancellation-reminder-app-2026`. Two of them are also on the rarely-recrawled list above. Rewrite, merge or redirect them.
11. **Small items.** `/api/airports` returns crawlable JSON without `noindex`. `/download` is a followed link on every page and redirects phones, including Google's phone crawler, to a store. Uppercase paths return 404 instead of redirecting. There is no RSS feed.

Items 1, 2 and 5 under Problems and most of this list change code or site-wide elements. They are left for a separate technical change so they do not disturb the 29 results being measured.

## Where more content can bring users

What works on this site is a page that does one job a traveller has right now, backed by a primary source, with a free app feature as the next step. The gaps below were chosen by that test and checked against the keyword map so no two pages target the same search (R5).

### Built in this branch

| New page | The question it answers | App feature it leads to | Evidence |
| --- | --- | --- | --- |
| `/blog/when-does-online-check-in-open` | When can I check in, by airline, and what if I can't? | Free check-in reminders and the check-in shortcut | Planned cluster in the keyword map since October. Results pages are single-airline help pages; nobody compares airlines on one page |
| `/blog/n-400-trips-outside-the-us` | How do I list my trips on the US citizenship form and find the dates I forgot? | Free travel history, CSV import of past flights, Travel history and Visa summary exports | The travel history guide earns 15,738 impressions and has one table row on the N-400. Results are law-firm pages and forums |
| `/blog/trip-stacking` | What is trip stacking and how do I avoid paying for the trip I drop? | Free cancellation-deadline reminders and the deadline calculator | Search Console shows `/blog` at positions 58 to 80 for "trip stacking", "what is trip stacking" and "trip stacking meaning" with no page on the subject. Results are news articles from 2021 and 2022 |
| `/blog/how-to-read-a-boarding-pass` | What do the codes on my boarding pass mean, and what is in the barcode? | Free boarding-pass scan and the document vault | Results are app listings, an IATA PDF, decoder tools and vendor blogs |

### Topics checked and dropped

- **Record locator, confirmation number and ticket number.** `/blog/find-itinerary-without-confirmation-email` already has a section and a question on it. Improve that section after its window closes on 2027-01-15.
- **Rechecking bags on a connection.** The layover calculator already answers it on the page.
- **A Flighty alternative for Android.** The results belong to Android Authority, 9to5Google and BGR, and flight tracking is a SKIP cluster (R7).
- **Flight delay rights.** AirHelp and MoneySavingExpert hold the results, and the cancelled-flight guide is inside its window.
- **Flying standby and power banks on planes.** Both are planned clusters. They wait until the airport guides are scored on 2027-01-15, as the backlog says.

### What to build next

1. **More single-job tools.** Tools earn two thirds of the clicks. Two that fit: a "when does my check-in open" calculator (flight date and time in, local opening time out, by airline) and a days-outside-the-country counter for citizenship and residency forms, which would pair with the travel history export.
2. **A travel expense report template** (`NEW:/templates/travel-expense-report` in the keyword map) with a real file. ChatGPT already sends visitors to the two itinerary templates.
3. **A stronger install step on the three calculators.** They bring 1,079 clicks and few installs. Test one change at a time after their windows close (2027-01-05 to 2027-01-08): for example a "save this flight to a trip" step that carries the airports and date into the app.
4. **Links from other sites.** The domain's authority score is 8. "tripit alternative" sits at 31 to 63 and will not move on content alone. The calculators and the hotel policy table are the pages other sites would cite.
5. **After 2027-01-07:** judge the travel history and Wanderlog title changes; link the N-400 row of the travel history guide to the new N-400 page; decide what to do with the four posts Google rarely recrawls.

## Housekeeping

- **About 60 scored changelog entries still have no written lesson** (R10). Each weekly review should write a batch until the list is empty.
- **29 entries are being measured**, with results due between 2027-01-05 and 2027-01-16. Until then, edits to those pages would spoil the measurement (R9).
- **`public/llms.txt` said "Last updated: 2026-10-05"** while its contents were updated in December. Fixed in this branch.


## What changed in this branch

| Area | Change |
| --- | --- |
| New guides | `content/blog/when-does-online-check-in-open.ts`, `n-400-trips-outside-the-us.ts`, `trip-stacking.ts`, `how-to-read-a-boarding-pass.ts`. About 2,000 to 2,500 words each, 7 questions and answers each, one real app screenshot each, registered in `lib/blog.tsx` |
| Covers | Four 1200 by 630 covers in `public/blog-media/`, drawn by hand as SVG in the blog's palette. The image tool that makes the usual covers had reached the ChatGPT account's usage limit, so these are stand-ins that can be replaced without touching the posts (Replaced later the same day with generated covers in the usual style.) |
| Links in | One sentence or checklist line in each of eight older posts, two per new guide. The guides are also in the cancellation-deadlines and travel-documents topic hubs, and the boarding pass and check-in guides link to each other |
| Keyword map | The check-in cluster's owner moves from `NEW:/guides/when-does-online-check-in-open` to `/blog/when-does-online-check-in-open`. 18 rows added in four clusters. No volumes, because Semrush had no units |
| URL registry | Four `live` entries |
| Alt text | Cover alt text on four older posts |
| `llms.txt`, `llms-full.txt` | Date, three plans with the Lifetime price and the trial, the AI agents pages, the MCP documentation, Support, the App in the Air alternative, two AI posts, the four new guides |
| Changelog | Six entries dated 2026-12-22: four `new-page`, one `internal-links`, one `technical` |
| Backlog | A "Next (from the 2026-12-22 audit)" section with the follow-ups below |

No ranking page was edited. None of the eight posts that gained a link was inside a measurement window.

## How the guides were sourced

Each fact was read on the source's own page on 2026-12-21 or 2026-12-22 and is linked where it is used.

- **Check-in times:** each airline's own help page, 24 airlines. Spirit was dropped: it announced a wind-down in May 2026 and its website no longer resolves. Where an airline publishes no closing time for online check-in, the table gives its latest check-in time by any method and says so.
- **N-400:** uscis.gov (the form, its instructions and the policy manual), the Federal Register and cbp.gov. It describes both form editions that USCIS accepts until 2027-01-18.
- **Trip stacking:** the US Department of Transportation, airline contracts of carriage and fare pages, hotel and rental terms, Airbnb and Vrbo help pages, and the NAIC on insurance.
- **Boarding pass:** IATA's implementation guide for Resolution 792, the TSA, DHS and the GAO, airline help pages, and three published accounts of posted boarding passes.

Left out because it could not be confirmed on a primary source: that SEQ decides who is bumped, Hyatt's current cancellation default, how common trip stacking is, and any volume figure for these searches.

The check-in table and the N-400 guide will age. The backlog has a quarterly re-check for the first and a trigger for the second (a new form edition or the proposed fee increase becoming final).

## Checks

- `npm run seo:check`: passed (97 registered URLs, 112 changelog entries).
- `npm run seo:test`: 32 of 32 passed.
- Each new post loaded on its own and checked: title 49 to 54 characters, description 151 to 154, every internal link points to a live registered URL, every image file exists, tables are well formed, the questions and answers are plain text.
- **Not run on this machine:** `npm run build` and the local site check. The Mac was close to out of memory from other sessions' simulators (swap 92% full), and the owner's rule is one heavy job at a time. The pull request's CI runs the same four steps (tests, repo rules, build, site check) on GitHub.

## Scoring

Ship date 2026-12-22 if merged that day; correct `date` on the six entries if it merges later. Score on **2027-01-22** (ship date plus 31 days), against the site trend. These are new pages with no measured volume, so judge them on impressions, the number of distinct queries and store clicks from each page, not on one head term.

## Owner actions

1. **Review and merge the pull request.** Nothing is merged by this change.
2. **Search Console after the merge:** request indexing for the four new URLs.
3. **Sign in to Search Console and read the five reports this audit could not open:** Core Web Vitals, manual actions, security issues, links, and the "not indexed" list under Pages.
4. **Covers:** done. The owner asked for generated covers; they replaced the hand-drawn ones on 2026-12-22 in a follow-up change, under the same file names.
5. **Check that the weekly review still runs.** No `tripcache-seo-weekly` or midweek task appears in the desktop app's scheduled tasks. The nightly data feed is running.
6. **Approve a separate technical change** for the code-level findings above (social image caching, sitemap dates, footer links, `embedUrl`, cover image priority).
7. **In the app:** crash-free users on Google Play were 89.29% at the last review. That costs installs from every page on this site.
