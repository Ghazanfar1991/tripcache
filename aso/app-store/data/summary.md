# App Store summary — 2026-12-03

Generated 2026-12-03T09:45:26.559Z by `npm run aso:feed`.

## Downloads, last 28 reported days (App Store Connect)

- First-time downloads: 33 · redownloads 3 · updates 51
- Latest report: 2026-11-30

## Quality (store ranking factor)

- Crash-free users: 100.00% (dashboard baseline 2026-07-19–2026-08-17)
- Automated 30 days: 3 fatal/ANR events on 2 installs across 1 issues

## In-app funnel (GA4)

- installProxy: 34 users
- signUp: not instrumented
- onboardingComplete: 23 users
- activation: 12 users
- paywallView: 16 users
- trialStart: not instrumented
- purchase: not instrumented

## Where new users come from (GA4 first-user source)

- (direct) / (none): 29 new users
- Apple / search: 5 new users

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
