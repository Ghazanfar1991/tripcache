import { Allura } from "next/font/google"

/**
 * Allura, the "Trip to" script, for the home page, where it sits in the first screen and is worth preloading.
 * Only the home page may import this file: next/font preloads a font on every route whose page imports it.
 * Every other route uses components/site/script-font.ts, which loads the same face without a preload.
 */
export const homeScriptFont = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura", display: "swap" })
