import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"

// Sitemap dates for the pages that are not blog posts live in lib/page-dates.json (RULES.md R15).
// Each page lists the files that hold what it says (`sources`) and a fingerprint of them (`hash`).
// When the files change, the fingerprint no longer matches and the repo check fails until someone
// decides whether the page's date should move: `npm run seo:dates -- update`.
export const manifestPath = "lib/page-dates.json"

function filesUnder(root, source) {
  const absolute = path.resolve(root, source)
  if (!existsSync(absolute)) throw new Error(`source "${source}" does not exist`)
  if (!statSync(absolute).isDirectory()) return [source]
  return readdirSync(absolute, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith("."))
    .flatMap((entry) => {
      const child = `${source.replace(/\/$/, "")}/${entry.name}`
      if (entry.isDirectory()) return filesUnder(root, child)
      return entry.isFile() ? [child] : []
    })
}

/** A short fingerprint of the files in `sources` (repo-relative files or folders): their paths and text. */
export function fingerprint(root, sources) {
  const files = [...new Set(sources.flatMap((source) => filesUnder(root, source)))].sort()
  const hash = createHash("sha256")
  for (const file of files) {
    hash.update(file)
    hash.update("\0")
    hash.update(readFileSync(path.resolve(root, file), "utf8").replace(/\r\n/g, "\n"))
    hash.update("\0")
  }
  return hash.digest("hex").slice(0, 16)
}

const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "") && !Number.isNaN(Date.parse(`${value}T00:00:00Z`))

function inspect(root, pagePath, entry) {
  if (!Array.isArray(entry.sources) || entry.sources.length === 0) return { problem: `${pagePath}: list the files that hold this page's content in "sources"` }
  try {
    return { current: fingerprint(root, entry.sources) }
  } catch (error) {
    return { problem: `${pagePath}: ${error.message}` }
  }
}

/** Problems that should fail the repo check: a page whose sources changed since its date was recorded, and bad entries. */
export function checkPageDates(manifest, root) {
  const problems = []
  for (const [pagePath, entry] of Object.entries(manifest.pages || {})) {
    if (!pagePath.startsWith("/")) problems.push(`${pagePath}: page keys must be paths like /pricing`)
    const { current, problem } = inspect(root, pagePath, entry)
    if (problem) problems.push(problem)
    else if (!isDate(entry.lastModified)) problems.push(`${pagePath}: lastModified must be YYYY-MM-DD`)
    else if (entry.hash !== current) problems.push(`${pagePath} changed (${entry.sources.join(", ")}) but its sitemap date is still ${entry.lastModified}`)
  }
  return problems
}

/**
 * Records the current fingerprint of every page whose sources changed (or that has none yet).
 * Those pages get `date`, unless `keepDates` is set or `only` names other pages. A page named in `only` always
 * gets `date`, even when its own sources did not change (for a change made in a shared file).
 */
export function updatePageDates(manifest, root, { date, only = null, keepDates = false }) {
  if (!keepDates && !isDate(date)) throw new Error("date must be YYYY-MM-DD")
  const pages = manifest.pages || {}
  const unknown = (only || []).filter((pagePath) => !pages[pagePath])
  if (unknown.length) throw new Error(`not in ${manifestPath}: ${unknown.join(", ")}`)
  const results = []
  for (const [pagePath, entry] of Object.entries(pages)) {
    const { current, problem } = inspect(root, pagePath, entry)
    if (problem) throw new Error(problem)
    const named = Boolean(only?.includes(pagePath))
    const changed = entry.hash !== current
    if (!changed && !named) continue
    const moveDate = !keepDates && (only ? named : true)
    if (!moveDate && !isDate(entry.lastModified)) throw new Error(`${pagePath} has no date yet: give it one with --only "${pagePath}"`)
    const previous = entry.lastModified
    // Keep the key order stable: lastModified, sources, hash.
    pages[pagePath] = { lastModified: moveDate ? date : previous, sources: entry.sources, hash: current }
    results.push({ path: pagePath, from: previous ?? null, to: pages[pagePath].lastModified, relocked: changed })
  }
  return results
}
