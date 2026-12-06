# CTR fixes and two guides — 2026-12-06

Branch `seo/2026-12-06-ctr-fixes-and-guides`. Sources: nightly feed (Search Console 2026-11-06 → 12-03, GA4), Vercel Web Analytics (last 30 days), Search Console UI. Apple Ads was reviewed later the same day; see `aso/app-store/research/apple-ads-2026-12-06.md`.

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
| Worked answers and FAQs on the flight time calculator; question-form sections on hotel cancellation policies and best travel apps | See "Why the impressions don't become clicks" below |
| Store prompt inside each calculator's result card | Tools: 473 search clicks, 19 store-click users |
| New `/tools/schengen-calculator` | Tools rank and get cited; fits the travel-history cluster. Volumes not measured |
| New `/templates/travel-itinerary-google-sheets` and `/templates/travel-itinerary-google-docs`, with downloadable files | Backlog Phase 3; about 3,000 and 7,500 US searches a month, WINNABLE_NOW |
| Lifetime plan and three-trip limit on the three switcher pages | Apple Ads: 5 of 8 installs from TripCase and TripIt terms |
| `/` and `/pricing` descriptions shortened; PRs #61 and #62 backfilled in the changelog | 190 and 167 characters; unlogged change |

Search Console: requested indexing for `/blog/travel-itinerary-template-2026`, `/blog/ai-trip-planner-2026` and `/blog/travel-booking-organizer-app-2026` on 2026-12-06.

## Why the impressions don't become clicks

Search Console only shows the query text for 8,452 of the 113,710 impressions (87 of 810 clicks). The rest are one-off, long questions that Google hides. Its Generative AI report explains what they are: **269 clicks and about 23,000 impressions came from AI features** (AI Overviews and AI Mode), where the page is shown as a source beside an answer that already satisfied the searcher.

| Page | What people were asking | Why they didn't click | What was added |
| --- | --- | --- | --- |
| Flight time calculator (41.7K impressions, 0.4%) | Word problems: "a flight departs for beijing (aest) at 19:30 and takes 11 hours and 45 minutes" (417), the same for Dubai, London, Darwin to Brisbane, "departs at 11:50 pm and takes 8 hours"; plus AI Mode follow-ups ("yes", "could it be sooner") | They want the answer, not a tool. Google works it out and cites us | Seven worked answers with the method, and two FAQs. The people who do click search for the tool itself: "what time will i land" has a 33% CTR |
| Hotel cancellation policies (13,120, 19 clicks) | Full questions: "how do i know the deadline for canceling a hotel booking for free" (80), "which hotel chains have the most flexible cancellation policies", "are hotels refundable", "hotel cancellation fee" (194) | 13 of the 19 clicks and 3,984 impressions are AI features. The post answered these across several sections, never in one place | Two sections and three FAQs that answer those questions directly, from facts already verified in October |
| Best travel apps (6,563, 4 clicks) | "X alternatives" for products the post never mentions (endless travel plans 738, tripbase 422, tripexpert 234) | Not people. The pattern started 30 Oct, ran at 350–600 a day and stopped on 17 Nov with zero clicks. The real target, "best travel apps for planning", had 493 impressions at position 6 in October and does not appear for the page at all in this 28-day window. I could not tie the drop to one change: the title and list were rewritten on 5 Oct and links added on 29 Oct. It is a head term (difficulty 53) held by large publishers, so more rewrites are unlikely to bring it back; links would | Two sections for the human questions it does surface for (itinerary changes, moving off a flight-only app), and current plan facts |

Impressions on these pages will stay high and CTR low while AI features keep citing them. That is fine: a citation is the win there. Judge these additions by AI-feature clicks in the Generative AI report, not by blended CTR.

## Who clicks, and who installs

| Who | Evidence | Where they land |
| --- | --- | --- |
| **Switchers** from TripCase and TripIt | Search: "tripcase" 7 clicks, "tripcase app" 3, "trip case" 2, "tripit mcp". Apple Ads: 5 of 8 installs from [tripcase], [trip case], [tripit], [tripit pro] | `/blog/tripcase-shutdown-what-now`, the TripIt comparisons |
| **People with one job to do now** | "how to check travel history with passport number" 11.8% CTR; i94 queries; the layover calculator's 222 clicks | Travel-history guide, calculators |
| **Tool seekers** | "what time will i land" 33% CTR, "flight time calculator time zone" 7% | The three calculators |
| **AI-connector seekers** | "best travel connectors for claude" 26.7% CTR; the Claude connectors post has the site's best CTR (5.4%) | `/blog/best-claude-connectors-for-travel` and siblings |
| **Brand** | "tripcache" 13 clicks | Home |

Store clicks by page (28 days): home 14 users, layover calculator 10, flight calculator 6, travel history 4, jet lag 3. The tools bring 473 search clicks and 19 store-click users, which is why each calculator's result card now carries a store prompt.

What to do with this:

1. **Build more tools for a single job.** They rank, get cited by AI features and bring the "one job now" group. The Schengen 90/180 calculator in this branch is the next one.
2. **Keep the switcher pages exact.** They convert in both channels. They now show the Lifetime plan and Basic's three-trip limit.
3. **Write for the question, then offer the tool.** Question-form answers earn the AI citation; the calculator and the app prompt are what the clicker came for.
4. **Extend the AI-connector cluster** as new assistants ship connectors. It is small but has the highest CTR on the site.

## Not done, and why

- **A jet lag or layover guide:** both questions already belong to the calculators' clusters (R5). The research is saved in the session if the tool FAQs get source links later.
- **Changelog lessons:** about 50 scored entries still need one. That is the weekly review's job; the November report said the scheduled task wasn't running, which I didn't re-check.

## Suggested next

1. Request indexing in Search Console for the three new pages after the merge.
2. Open the .xlsx and .docx once in Google Sheets and Google Docs. They were checked in code only. If you publish "make a copy" versions, set `GOOGLE_COPY_URL` in each template page.
3. Apple Ads: decide on Discovery negatives and whether to extend past 12 Dec (`aso/app-store/research/apple-ads-2026-12-06.md`).
4. On 2027-01-07, score this branch: AI-feature clicks for the flight calculator and hotel policy post, store clicks by `tools-*-result` placement, and indexing of the three new pages.
5. Update the Schengen calculator's country list if Cyprus joins.
6. `seo/research/app-feature-inventory.md` still says Basic has unlimited trips; bring it in line with the pricing page.
