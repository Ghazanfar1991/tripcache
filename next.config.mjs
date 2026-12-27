/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  images: {
    localPatterns: [
      { pathname: '/**', search: '' },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536],
    imageSizes: [64, 96, 128, 256, 384],
    qualities: [50, 55, 60, 75],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        source: '/manifest.json',
        destination: '/manifest.webmanifest',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.trip-cache.com',
          },
        ],
        destination: 'https://trip-cache.com/:path*',
        statusCode: 308,
      },
      {
        source: '/blog/best-travel-apps-2026',
        destination: '/blog/best-travel-apps-2025',
        permanent: true,
      },
      {
        source: '/blog/tripcase-shutdown-legacy-migration',
        destination: '/blog/tripcase-shutdown-what-now',
        permanent: true,
      },
      {
        source: '/blog/tripcase-alternative-2026',
        destination: '/blog/tripcase-shutdown-what-now',
        permanent: true,
      },
      {
        // 2026-11-01: merged into the cluster owners (R5/R6); both were never indexed.
        source: '/blog/email-to-trip-automation',
        destination: '/features/email-to-itinerary',
        permanent: true,
      },
      {
        source: '/blog/free-cancellation-reminder-travel-bookings-2026',
        destination: '/features/cancellation-reminders',
        permanent: true,
      },
      {
        source: '/blog/tripcase-alternative-2025',
        destination: '/blog/tripcase-shutdown-what-now',
        permanent: true,
      },
      {
        source: '/blog/tripit-alternative-cancellation-reminders-documents-2026',
        destination: '/blog/best-tripit-alternatives-2026',
        permanent: true,
      },
      {
        source: '/blog/tripit-vs-tripcache-comparison-2026',
        destination: '/blog/tripit-vs-tripcache-comparison-2025',
        permanent: true,
      },
      {
        source: '/blog/travel-document-organization-guide-2026',
        destination: '/blog/best-travel-document-organizer-app-2026',
        permanent: true,
      },
      {
        source: '/blog/travel-document-organization-guide-2025',
        destination: '/blog/best-travel-document-organizer-app-2026',
        permanent: true,
      },
      {
        source: '/blog/travel-expense-tracking',
        destination: '/blog/business-travel-expense-reporting-app-2026',
        permanent: true,
      },
      {
        source: '/blog/digital-nomad-organization',
        destination: '/blog/business-travel-management-guide-2026',
        permanent: true,
      },
      {
        source: '/blog/getting-started-with-tripcache',
        destination: '/features',
        permanent: true,
      },
      {
        source: '/blog/frequent-flyer-tips',
        destination: '/blog/organize-travel-confirmation-emails-2026',
        permanent: true,
      },
      {
        source: '/blog/how-to-automatically-track-flights-2025',
        destination: '/blog/organize-travel-confirmation-emails-2026',
        permanent: true,
      },
      {
        source: '/blog/tripit-alternatives',
        destination: '/blog/best-tripit-alternatives-2026',
        permanent: true,
      },
      {
        source: '/blog/best-tripit-alternatives',
        destination: '/blog/best-tripit-alternatives-2026',
        permanent: true,
      },
      {
        source: '/blog/ai-travel-organizer',
        destination: '/blog/ai-travel-organizer-app-2026',
        permanent: true,
      },
      {
        source: '/blog/email-to-itinerary-app',
        destination: '/blog/ai-travel-organizer-app-2026',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          // Facebook's link-preview bot asks for the home page hundreds of times a day, and Next.js renders the page
          // in a function for it every time instead of using the prerendered copy. It only reads the preview tags,
          // so it gets a static file with the same ones.
          source: '/',
          has: [{ type: 'header', key: 'user-agent', value: '.*facebookexternalhit.*' }],
          destination: '/link-preview/home.html',
        },
      ],
      afterFiles: [
        {
          // Calendar subscription feeds (webcal/https) served by the calendar-feed edge function.
          source: '/calendar/:token.ics',
          destination: 'https://jvwnjqiypayicqfgvdyo.supabase.co/functions/v1/calendar-feed/:token.ics',
        },
      ],
    }
  },
  async headers() {
    return [
      {
        // Every response: no MIME sniffing, only the origin sent as referrer to other sites, and no framing by
        // other sites. Kept first: when two rules set the same header the later one wins, so /oauth below
        // still gets its stricter values.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
      {
        // JSON endpoints (airport lookup for the calculators, newsletter sign-up) are not pages: keep them out of search.
        source: '/api/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        // OAuth consent: never framed (clickjacking), never indexed or cached.
        source: '/oauth/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
      {
        // Preview tags for link bots, not a page of its own.
        source: '/link-preview/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/calendar/:path*',
        // The calendar-feed function sets Content-Type: text/calendar itself.
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
    ]
  },
  // Enable compression
  compress: true,
}

export default nextConfig
