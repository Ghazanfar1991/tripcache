# Image provenance

Editorial images created for the site. All are illustrations of a concept, never product screenshots or claims about what the app does. Style: cut-paper and gentle 3D editorial, warm ivory paper, muted teal and indigo, soft coral; no text, logos or real people.

| File | Concept | Created | How |
| --- | --- | --- | --- |
| `public/blog-cover-flight-time-zones.webp` | Flight times and arrival dates across time zones | 2026-09-11 | OpenAI image generation via Codex |
| `public/blog-cover-offline-travel-documents.webp` | Saving travel documents offline before departure | 2026-09-11 | OpenAI image generation via Codex |
| `public/blog-cover-hotel-cancellation-policies.webp` | Hotel cancellation deadline: key card, alarm clock, calendar with one day circled | 2026-10-05 | OpenAI image generation via Codex (`codex-imagegen` skill), 1536×1024 PNG cropped to 1200×630 WebP; existing covers used as style references |
| `public/blog-cover-travel-history.webp` | Finding past travel history: passport stamps, globe, flight path | 2026-10-05 | Same as above |
| `public/blog-cover-wanderlog-vs-tripit.webp` | Planning a route vs organizing bookings: two notebooks side by side | 2026-10-05 | Same as above |

## App artwork

Not generated for the site: these come from the TripCache mobile app's own assets (`trip-cache-app/assets`) and are used by the 2026-10-05 landing redesign (DESIGN.md).

| File | What it is | Used on |
| --- | --- | --- |
| `public/brand-landmarks.webp` | The app's landmarks artwork | Home hero "Trip to" postcard, 404 page |
| `public/brand-suitcase-pass.webp` | The app's 3D suitcase and boarding pass | Home hero collage, About hero |

## Prompts

The 2026-09-11 covers were generated from these prompts, recorded in the old `growth/reports/blog-images-2026-09-11.json`. Method: built-in image generation, originals preserved in Codex generated_images; the WebP copies in `public/` were optimized with sharp, with no content edits.

**`public/blog-cover-flight-time-zones.webp`** (1536×1024 original, 196,340 bytes as WebP):

> Use case: illustration-story. Asset type: wide editorial blog hero, 1536 by 1024 landscape. Primary request: a tasteful travel illustration about understanding flight times and arrival dates across time zones. Scene: a small passenger airplane arcs over a beautifully textured partial globe transitioning from warm daylight on one side to deep blue night with stars on the other, subtle curved longitude lines and two simple analog clock faces integrated around the globe. Warm ivory paper background, muted teal and indigo, soft coral sun. Sophisticated cut-paper and gentle 3D editorial style, clear spacious composition, main details inside central area for 16:9 cropping. No words, letters, numbers, logos, UI, watermark, or false app screenshot. No map labels. Attractive and legible at card thumbnail size.

**`public/blog-cover-offline-travel-documents.webp`** (1536×1024 original, 170,312 bytes as WebP):

> Use case: illustration-story. Asset type: wide editorial blog hero, 1536 by 1024 landscape. Primary request: a tasteful travel illustration about saving travel documents offline before departure. Scene: an elegant smartphone resting beside an open travel folder holding a few clearly blank boarding-pass-shaped papers, small passport-like plain booklet and luggage tag on a warm ivory tabletop. On the phone screen show only a simple folder symbol with a checkmark and small airplane symbol for airplane mode, no text or app interface. Sophisticated cut-paper and gentle 3D editorial style with real paper texture, muted teal, indigo and soft coral accents, soft daylight and tactile shadows. Spacious diagonal arrangement, main objects centered for 16:9 cropping, legible at thumbnail size. No readable words, numbers, personal data, real document details, barcode, logos, watermark, or claimed app screenshot.

## Screenshots for the 2026-10-29 guides (`public/blog-media/`)

Inline images are real app UI, resized or cropped with sharp, no content edits. Covers are generated illustrations (below).

| File | Source |
| --- | --- |
| `ai-agent-trip-card-claude.webp`, `ai-agent-car-added-claude.webp`, `ai-agent-car-booking-chatgpt.webp` | `trip-cache-app/audits/agent-cards/` (MCP Apps cards rendered in the local Claude/ChatGPT host harness from fixtures, 2026-10-29) |
| `ai-agent-flight-card.webp` | `trip-cache-app/audits/mcp-flight-card/progress-widget/airport.png`, dark-host card |
| `siri-next-flight-card.webp`, `siri-hotel-card.webp`, `siri-baggage-belt-card.webp` | `trip-cache-app/audits/siri-app-intents/` 15, 16 and 06 (iOS 27 simulator, cropped to the Siri result) |
| `iphone-duo-*-two-panes.webp` | Inner-display screenshots from the iPhone Duo simulator (iOS 27.1), app running the trip-cache-app `main` JS bundle (1b44de5) on 2026-10-30, phone open flat and sideways. Expo tools button turned off; each shot taken after the screen finished drawing. The traveler's name in the flight page's "Booked for" row is blurred. Resized to 1100 px wide |

## Covers for the 2026-10-29 guides

Generated 2026-10-29 with the OpenAI image tool via Codex (`codex-imagegen` skill, model gpt-6-luna), 1536×1024 PNG center-cropped to 1200×630 WebP, with `blog-cover-travel-history.webp` and `blog-cover-wanderlog-vs-tripit.webp` as style references. Each brief ended with the shared style line: cut-paper and gentle 3D editorial, warm ivory paper, muted teal and indigo with soft coral, no words, logos, real people or app UI.

| File | Concept |
| --- | --- |
| `public/blog-media/blog-cover-connect-chatgpt-claude.webp` | A speech bubble plugged by a paper cable into an open suitcase; plane, hotel key and car float out |
| `public/blog-media/blog-cover-ai-assistants-bookings.webp` | Several different speech bubbles threaded to one folded itinerary card; one bubble unconnected |
| `public/blog-media/blog-cover-ask-siri-flight.webp` | Sound waves reaching a boarding pass, a plane taking off, a suitcase on a carousel |
| `public/blog-media/blog-cover-iphone-duo-travel.webp` | A half-open pop-up book, coastline on one page and city on the other, a paper plane crossing the fold |

## 2026-11-01 additions

| File | Concept / source | How |
| --- | --- | --- |
| `public/blog-media/blog-cover-live-travel-calendar.webp` | Cover: a calendar grid where a boarding-pass block slides to a later slot beside a refresh arrow | OpenAI image generation via Codex (`codex-imagegen` skill, model `gpt-6-luna`; the owner's default `gpt-6.1-sol` is refused for ChatGPT-account Codex), 1536×1024 PNG cropped to 1200×630 WebP; hotel-cancellation and Siri covers as style references |
| `public/blog-media/blog-cover-app-in-the-air-alternative.webp` | Cover: boarding passes and a map travelling from an old journal into a new folder | Same as above; Wanderlog-vs-TripIt and travel-history covers as style references |
| `public/blog-media/live-calendar-sheet.webp`, `live-calendar-synced.webp`, `live-calendar-ios-subscribe.webp` | Real app UI from the calendar-ux session's iOS simulator captures (`side-session-notes/…/calendar-ux-shots/v3/01, 04, 03`, trip-cache-app main, 2026-10-30) | Cropped with sharp to the Calendar sheet so the profile header (owner's name and email) is excluded; on the iOS subscribe screen the feed token was covered with a plain `https://trip-cache.com/calendar/…` label. No other edits. |

## 2026-12-06 additions

| File | Concept / source | How |
| --- | --- | --- |
| `public/blog-media/blog-cover-what-is-a-travel-itinerary.webp` | Cover: a folded paper timeline with a plane, hotel key, train, map pin and suitcase placed along it in order | OpenAI image generation via Codex (`codex-imagegen` skill, default model), 1536×1024 PNG cropped to 1200×630 WebP; Wanderlog-vs-TripIt and Claude-connectors covers as style references |
| `public/blog-media/blog-cover-chatgpt-travel-apps.webp` | Cover: a speech bubble with square tiles (plane, bed, cutlery, ticket) docked in slots and a suitcase tile arriving | Same as above; Claude-connectors and connect-ChatGPT/Claude covers as style references |

## 2026-12-14 additions

| File | Concept / source | How |
| --- | --- | --- |
| `public/blog-media/blog-cover-how-early-to-get-to-the-airport.webp` | Cover: a suitcase with a clock face at the start of a winding path past a bag-drop counter, a security arch and a gate door to a waiting plane | OpenAI image generation via Codex (`codex-imagegen` skill, default model), 1536×1024 PNG center-cropped to 1200×630 WebP; what-is-a-travel-itinerary and hotel-cancellation covers as style references |
| `public/blog-media/blog-cover-missed-flight.webp` | Cover: a blank boarding-pass card on an empty gate seat, a paper plane taking off in the distance and a dotted arrow to a second plane at the next gate | Same as above |
| `public/blog-media/blog-cover-car-rental-cancellation-policies.webp` | Cover: a small rental car with a key and blank tag beside a desk calendar with one day circled and an alarm clock | Same as above |
| `public/blog-media/blog-cover-find-itinerary-without-email.webp` | Cover: a magnifying glass over a stack of envelopes revealing an itinerary card, with a trail of map pins to an open travel folder | Same as above |

## 2026-12-14 additions (passenger rights)

| File | Concept / source | How |
| --- | --- | --- |
| `public/blog-media/blog-cover-lost-luggage.webp` | Cover: an empty baggage carousel with a blank luggage tag under a magnifying glass, and a dotted path from a small suitcase to a service desk with a bell | OpenAI image generation via Codex (`codex-imagegen` skill, default model), 1536×1024 PNG center-cropped to 1200×630 WebP; missed-flight and airport covers as style references |
| `public/blog-media/blog-cover-flight-cancelled-rights.webp` | Cover: a departure board with one row turned coral, a paper plane on the ground with a dotted line to a plane in the air, a shield with a tick and a stack of receipts | Same as above; missed-flight and car-rental covers as style references |
| `public/blog-media/flight-cancelled-deadlines.svg` | Diagram: what to do after a cancellation and the refund and claim deadlines (US, EU, UK, Canada) | Drawn as SVG by hand from the sourced facts in the post; no generated imagery |
| `public/blog-media/lost-luggage-deadlines.svg` | Diagram: report before leaving the baggage hall, then the 7-day, 21-day and 2-year deadlines | Same as above |
| `public/blog-media/lost-luggage-what-to-get.svg` | Diagram: file reference and bag tag number formats (example values) and a checklist for the baggage desk | Same as above; example values only (WorldTracer file reference and IATA bag tag formats) |
| `public/blog-media/blog-cover-when-does-online-check-in-open.webp` | Cover: a clock with a coral arrow sweeping all the way round it, a phone with a blank ticket rising out of the top, a desk calendar with one day circled in coral and a paper plane on a dotted path | OpenAI image generation via Codex (`codex-imagegen` skill, default model) on 2026-12-22, 1536×1024 PNG center-cropped to 1200×630 WebP; missed-flight and airport covers as style references. Replaced a hand-drawn SVG stand-in used for a few hours while the account's image limit was reached |
| `public/blog-media/blog-cover-n-400-trips-outside-the-us.webp` | Cover: a blank ruled form with a pencil on it, a closed passport with no emblem, a small house with three paper planes looping out and back on dotted paths, and five calendar pages with one day circled on each | Same as above; find-itinerary and missed-flight covers as style references |
| `public/blog-media/blog-cover-trip-stacking.webp` | Cover: three overlapping travel cards (city, mountain, beach) with the beach scene ringed in coral, a desk calendar with one day circled, an alarm clock and a paper plane on a dotted path | Same as above; car-rental and missed-flight covers as style references |
| `public/blog-media/blog-cover-how-to-read-a-boarding-pass.webp` | Cover: a blank boarding pass with empty blocks where text would be, a magnifying glass over an abstract pattern of squares (not a scannable code), four coral map pins pointing at parts of the pass and a paper plane | Same as above; missed-flight and lost-luggage covers as style references |
