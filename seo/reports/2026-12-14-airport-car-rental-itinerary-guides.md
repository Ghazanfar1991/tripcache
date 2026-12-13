# Four guides and a data review — 2026-12-14

Branch `seo/content-2026-12-14`. Sources: Search Console UI (last 28 days and 14-vs-14), Play Console (Grow overview, store listings), App Store Connect analytics (30 days), the nightly feed (`seo/data/summary.md`, RevenueCat, GA4), the Apple Ads report of 2026-12-06, live Google results pages on 2026-12-14 and the saved Semrush research in `keywords.csv`. Semrush itself had no API units left.

## What the data says

- **Search keeps growing.** Last 28 days: 1,210 clicks, 163K impressions, CTR 0.7%, average position 6.9, roughly 3–4x the 28 days before. 68 of 68 sitemap URLs are indexed, so the R6 gate is green.
- **The tools drive the growth.** Last 14 days against the 14 before: flight-arrival calculator 213 clicks (71 before) on 40K impressions; layover calculator 205 (103); jet lag calculator 86 (33). `/blog/best-claude-connectors-for-travel` has 71 clicks at 5.4% CTR. `/blog/hotel-cancellation-policies` has 12.7K impressions and 28 clicks.
- **Quick wins are blocked by R9 until about 2027-01-07.** "i94 travel history" (2,854 impressions, 0.2% CTR), "wanderlog vs tripit" (2,012 impressions, 0 clicks) and "wanderlog cost" (770, position 4.9) all land on pages changed on 2026-12-07. Their titles and answers can be revisited when that window closes.
- **Installs are small and search-led.** App Store, 30 days: 40 first-time downloads (App Store search 17, app referrer 13, web referrer 10). Google Play, 28 days: 27 acquisitions (Play explore 12, paid or direct 12, unattributed 3), 1,070 store impressions, 70 listing visitors, 50.6% listing conversion.
- **Revenue:** MRR A$50 from 6 active subscriptions (RevenueCat).
- **Store intent on the site:** 5.2% of web users (70 of 1,343) clicked a store link (GA4), up from 4.6% on 2026-12-06.
- **App health:** crash-free users on Play are 89.29% in the nightly feed. That is an app problem, not a site problem, but it hurts Play ranking and conversion.
- **Apple Ads** (report of 2026-12-06): switcher keywords (tripcase, tripit) were the ones that converted. The campaigns ended on 12 Dec.

## Where to focus

1. **Answer pages for questions travellers ask before and during a trip.** The site wins on single-job pages (calculators, travel history, hotel cancellation policies). The pages in this branch target the same kind of question, in clusters the keyword map already planned and where the results pages are within reach (KD 21–35).
2. **Tools.** They earn the most clicks and keep climbing. More single-job tools are the best bet for impressions.
3. **Switchers.** TripCase and TripIt searches convert in both search and Apple Ads; keep those pages exact.
4. **After 2027-01-07:** title and answer work on the travel-history, Wanderlog vs TripIt and Wanderlog cost queries.

## What changed in this branch

| Page | Target cluster (US volume, KD) | Why now |
| --- | --- | --- |
| New `/blog/how-early-to-get-to-the-airport` | "how early should you get to the airport" 8,100 (KD 35) + five variants of 3,600–6,600 | Planned cluster, very large, informational; results page mixes airports and blogs. Links to the check-in reminders feature |
| New `/blog/what-happens-if-you-miss-your-flight` | 3,600 (KD 21) + 1,300 + 880 | Lowest KD in the airport cluster; feeds the flight alerts feature |
| New `/blog/car-rental-cancellation-policies` | Enterprise 2,400 (KD 34), Avis 1,600, Hertz 1,300; rental car cancellation policy 40 | Sibling of the hotel hub that already earns 12.7K impressions; owner was `NEW:/guides/...` |
| New `/blog/find-itinerary-without-confirmation-email` | "expedia itinerary without email" 720 US + 480 UK (KD 44) | Backlog Phase 3; feeds email import (Pro) and the drafts review |
| Contextual links from 5 posts and 2 feature pages; topic hubs; llms files | — | Each new page has at least two inbound links |
| Changelog: 12 entries moved from `planned` to `shipped` with their real dates | git history shows they reached main on 2026-10-30, 11-01 and 11-04 | They were never scored because they still said planned |
| Feature inventory: Basic has an active-trip limit | App plan rollout of 2026-11-30 | The inventory still said "unlimited trips" while the site says 3 |

Each post uses only facts checked against airline, rental company, regulator or booking-site pages on 2026-12-14; claims that could only be seen in snippets were left out. Covers were generated with the OpenAI image tool via Codex and are logged in `research/image-provenance.md`.

Results are scored from 2026-12-15 (expected ship date) plus 31 days: **2027-01-15**.

## Owner actions

- Merge the PR, then request indexing in Search Console for the four new URLs.
- Decide whether to restart the Apple Ads switcher campaigns (tripcase, tripit).
- Look at the Play crash-free rate (89.29%).
- 62 changelog entries past their 28-day window have no lesson written. The 12 corrected to `shipped` here will be scored by the next nightly feed; the weekly review can write the lessons.
