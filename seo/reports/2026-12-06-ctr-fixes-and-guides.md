# CTR fixes and two guides — 2026-12-06

Branch `seo/2026-12-06-ctr-fixes-and-guides`. Sources: nightly feed (Search Console 2026-11-06 → 12-03, GA4), Vercel Web Analytics (last 30 days), Search Console UI. Apple Ads was not reviewed: the account needs the owner's Apple sign-in.

## What the data says

- **Search:** 810 clicks (+265%), 113,710 impressions (+346%), CTR 0.7%, position 7.1. 59/63 sitemap URLs indexed, so the R6 gate is green.
- **Traffic is search-led:** Vercel shows 1,125 of about 2,150 visitors from google.com, 923 with no referrer, and under 60 from every other source combined. chatgpt.com sent 5, gemini 2, perplexity 1.
- **Tools carry the site:** layover calculator (222 clicks, position 4.9), flight time calculator (162 clicks, 39,942 impressions), jet lag calculator (89). The travel-history guide is third (135 clicks).
- **The AI cluster has the best CTR:** `/blog/best-claude-connectors-for-travel` 65 clicks at 5.4%; `/blog/does-tripit-work-with-claude-chatgpt` 12 clicks at 3.1%.
- **Impressions that don't turn into clicks:** flight time calculator 0.4% CTR; hotel cancellation policies 13,120 impressions and 19 clicks; Wanderlog vs TripIt 4,057 and 2; best travel apps 6,563 and 4.
- **Store intent fell** from 8.9% of web users (October) to 4.6% (47 of 1,020). Tool visitors rarely click through: the layover calculator sent 9 store-click users from about 200.
- **Vercel shows 180 visitors from Singapore and 110 from China** against 9 Search Console clicks from Singapore. Likely bots or scrapers; they inflate visitor counts.

## What changed in this branch

| Change | Evidence |
| --- | --- |
| New `/blog/what-is-a-travel-itinerary` | Backlog Phase 3 item; cluster of about 6,000 US searches a month, WINNABLE_NOW; links to the unindexed template post |
| New `/blog/best-chatgpt-apps-for-travel` | Sibling of the best-CTR post; every listing read on 2026-12-06 |
| Title and description rewrites: hotel cancellation policies, Wanderlog vs TripIt, travel history, flight time calculator | CTR 0.05–0.9% at positions 6–10 |
| `VideoObject.uploadDate` with a timezone on `/ai-agents/claude` and `/ai-agents/chatgpt` | Search Console rich-result warnings |
| Four contextual links, llms files, keyword map, registry, image provenance | New pages need two inbound links each |

Search Console: requested indexing for `/blog/travel-itinerary-template-2026`, `/blog/ai-trip-planner-2026` and `/blog/travel-booking-organizer-app-2026` on 2026-12-06.

## Not done, and why

- **`/` and `/pricing` meta descriptions (190 and 167 characters):** both pages changed on about 2026-12-04 (Lifetime plan, PRs #61 and #62) with no changelog entry, so they are inside an unlogged window. Log those two PRs, then shorten.
- **A jet lag or layover guide:** both questions already belong to the calculators' clusters (R5). The research is saved in the session if the tool FAQs get source links later.
- **`/blog/best-travel-apps-2025`:** its impressions are almost all "X alternatives" queries for products it doesn't cover (endless travel plans, tripbase, tripexpert). Not install intent (R7).
- **Changelog lessons:** about 50 scored entries still need one. That is the weekly review's job; the November report said the scheduled task wasn't running, which I didn't re-check.

## Suggested next

1. Sign in to Apple Ads so the campaign and search-term data can shape the keyword map and store listing.
2. Give tool visitors a reason to install: a result-state prompt on each calculator ("save this flight to a trip") measured with `data-store-placement`.
3. A Schengen 90/180-day calculator: it fits the travel-history cluster and the free Visa / Immigration Summary export, and tools are what ranks here. Needs volume data first.
4. The Google Sheets and Docs itinerary templates (due 2027-02-28), now that the definition guide and template hub link to each other.
5. Decide `/blog/ai-trip-planner-2026` and `/blog/travel-booking-organizer-app-2026` if they are still unindexed in two weeks: merge into a cluster owner or remove.
