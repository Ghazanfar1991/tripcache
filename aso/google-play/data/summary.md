# Google Play summary — 2026-12-03

Generated 2026-12-03T09:45:26.559Z by `npm run aso:feed`.

## Installs, last 28 reported days (Play Console)

- User installs: 25 · uninstalls 16 · installed audience 40
- Latest report: 2026-11-28 (Play reports lag 3–7 days)
- Top countries: US 9, AU 5, IN 5, GB 4, PH 3, SE 3, DE 3, IT 2

## Quality (store ranking factor)

- Crash-free users: 89.29% (dashboard baseline 2026-07-19–2026-08-17)
- Automated 30 days: 17 fatal/ANR events on 9 installs across 3 issues

## In-app funnel (GA4)

- installProxy: 34 users
- signUp: not instrumented
- onboardingComplete: 1 users
- activation: 1 users
- paywallView: 1 users
- trialStart: not instrumented
- purchase: not instrumented

## Where new users come from (GA4 first-user source)

- (direct) / (none): 16 new users
- google-play / organic: 16 new users
- google / organic: 2 new users

## Revenue (RevenueCat, AUD, both platforms combined)

- MRR A$58.27 · active subscriptions 7 · active trials 0 · new customers (28d) 53

## Data sources

- app-store-connect: **CONNECTOR_FAILURE** (stale) — HTTP 500 fetching App Store report for 2026-12-02: {
	"errors": [{
		"status": "500",
		"code": "UNEXPECTED_ERROR",
		"title": "An unexpected error occurred.",
		"detail": "An unexpected error occurred on the server side. If this issue continues, contact us at https://developer.apple.com/contact/."
	}]
}
- google-play: **SUCCESS** (fresh) — 25 official Play user installs in the latest 28 reported days.
- revenuecat: **SUCCESS** (fresh) — Automated through RevenueCat API v2 with charts/metrics read-only access.
- firebase-crashlytics: **SUCCESS** (fresh) — Automated raw fatal/ANR event collection from the Firebase Crashlytics BigQuery export; official dashboard baseline retained for crash-free percentages.
- ga4-app: **SUCCESS** (fresh) — GA4 in-app events, screens, acquisition and funnel.
