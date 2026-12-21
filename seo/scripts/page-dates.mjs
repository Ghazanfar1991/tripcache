import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { repoRoot } from "./lib/common.mjs"
import { checkPageDates, manifestPath, updatePageDates } from "./lib/page-dates.mjs"

// Sitemap dates for every page that is not a blog post (RULES.md R15). Blog posts carry their own updatedAt.
//   npm run seo:dates                                   check: which pages changed since their date was recorded?
//   npm run seo:dates -- update                         every changed page gets today's date
//   npm run seo:dates -- update --date 2026-12-22       ...or the day the change reaches production
//   npm run seo:dates -- update --only "/pricing;/"     only these pages get the date; other changed pages keep theirs
//   npm run seo:dates -- update --keep-dates            the edit did not change what any page says: move no date
const [command = "check", ...rest] = process.argv.slice(2)
const flags = Object.fromEntries(rest.reduce((pairs, value, index, all) => {
  if (value.startsWith("--")) pairs.push([value.slice(2), all[index + 1] && !all[index + 1].startsWith("--") ? all[index + 1] : "true"])
  return pairs
}, []))

const file = path.resolve(repoRoot, manifestPath)
const manifest = JSON.parse(await readFile(file, "utf8"))

if (command === "check") {
  const problems = checkPageDates(manifest, repoRoot)
  if (problems.length) {
    console.error(`Sitemap dates are out of step with the pages:\n- ${problems.join("\n- ")}\nFix with: npm run seo:dates -- update   (add --keep-dates if the edit did not change what the page says)`)
    process.exit(1)
  }
  console.log(`Sitemap dates match their pages: ${Object.keys(manifest.pages).length} pages.`)
} else if (command === "update") {
  const today = new Date()
  const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  const only = flags.only ? flags.only.split(/[;,]/).map((item) => item.trim()).filter(Boolean) : null
  let results
  try {
    results = updatePageDates(manifest, repoRoot, { date: flags.date || localToday, only, keepDates: flags["keep-dates"] === "true" })
  } catch (error) {
    console.error(`Not updated: ${error.message}`)
    process.exit(1)
  }
  await writeFile(file, `${JSON.stringify(manifest, null, 2)}\n`, "utf8")
  if (!results.length) console.log("Nothing to update: every page matches its recorded sources.")
  for (const result of results) {
    console.log(result.from === result.to ? `${result.path}: date kept at ${result.to}` : `${result.path}: ${result.from ?? "no date"} → ${result.to}`)
  }
} else {
  console.error(`Unknown command "${command}". Use check or update.`)
  process.exit(1)
}
