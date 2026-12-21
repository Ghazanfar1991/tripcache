import { Allura } from "next/font/google"

/**
 * Allura, the "Trip to" script, for every route except the home page. Off the home page it only appears below
 * the fold (the store call-to-action band) or on the 404 page, so it is downloaded at normal priority on the
 * pages that draw it instead of being preloaded on every page (26.5 KB). Put `scriptFont.variable` on the
 * element that uses `font-tc-script`.
 * The home page has its own preloaded copy in components/home/script-font.ts; never import this file there.
 * Import it from server components only, and never from components/site/kit.tsx (see the note at its top).
 */
export const scriptFont = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura", display: "swap", preload: false })
