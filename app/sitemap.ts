import type { MetadataRoute } from "next"
import { AI_AGENT_GUIDES, agentGuidePath } from "@/lib/ai-agents"
import { getBlogSummaries } from "@/lib/blog"
import pageDates from "@/lib/page-dates.json"
import { seoLandingPages } from "@/lib/seo-page-data"
import { SITE_URL } from "@/lib/seo-metadata"

// Dates are never typed here. Blog posts carry their own updatedAt/date. Every other page takes its date from
// lib/page-dates.json, where it is locked to a fingerprint of the page's source files: `npm run seo:check` fails
// when a page changes and its date was not reviewed (`npm run seo:dates -- update`, seo/RULES.md R15).
const recordedDates: Record<string, { lastModified: string }> = pageDates.pages

function changed(path: string) {
  const entry = recordedDates[path]
  if (!entry) {
    throw new Error(`No sitemap date for ${path}. Add it to lib/page-dates.json with its source files, then run: npm run seo:dates -- update --only "${path}"`)
  }
  return new Date(`${entry.lastModified}T00:00:00Z`)
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  const blogPosts = getBlogSummaries()
  const page = (path: string) => ({ url: path === "/" ? baseUrl : `${baseUrl}${path}`, lastModified: changed(path) })

  const blogDates = blogPosts.map((post) => new Date(post.updatedAt ?? post.date))
  const latestBlogUpdate = blogDates.reduce((latest, candidate) => (candidate > latest ? candidate : latest), new Date("2026-09-11T00:00:00Z"))

  const blogUrls = blogPosts.map((post, index) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: blogDates[index],
    images: [new URL(post.image, baseUrl).href],
  }))

  const seoUrls = seoLandingPages.map((landingPage) => ({
    ...page(landingPage.path),
    images: [new URL(landingPage.image, baseUrl).href],
  }))

  return [
    ...[
      "/",
      "/about",
      "/pricing",
      "/features",
      "/alternatives",
      "/tools",
      "/tools/hotel-cancellation-deadline-calculator",
      "/tools/flight-arrival-time-calculator",
      "/tools/jet-lag-calculator",
      "/tools/layover-calculator",
      "/tools/travel-checklist",
      "/tools/schengen-calculator",
      "/templates/travel-itinerary-google-sheets",
      "/templates/travel-itinerary-google-docs",
      "/privacy",
      "/terms",
      "/account-delete",
    ].map(page),
    {
      url: `${baseUrl}/blog`,
      lastModified: latestBlogUpdate,
    },
    ...seoUrls,
    // AI agent connection guides, opened from Profile → AI agents in the app, then the MCP server docs and support.
    ...["/ai-agents", ...AI_AGENT_GUIDES.map((agent) => agentGuidePath(agent.id)), "/ai-agents/mcp", "/support"].map(page),
    ...blogUrls,
  ]
}
