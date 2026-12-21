import assert from "node:assert/strict"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import test from "node:test"
import { checkPageDates, fingerprint, updatePageDates } from "../scripts/lib/page-dates.mjs"

// A throwaway repo with two pages: /pricing (one file) and / (a file plus a folder).
function fixture() {
  const root = mkdtempSync(path.join(tmpdir(), "page-dates-"))
  const write = (file, text) => {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, file), text)
  }
  write("app/pricing/page.tsx", "export default function Pricing() { return 'Pro $5.99' }\n")
  write("app/page.tsx", "export default function Home() { return 'home' }\n")
  write("components/home/hero.tsx", "export const hero = 'Turn booking emails into a trip'\n")
  const manifest = {
    pages: {
      "/": { lastModified: "2026-12-08", sources: ["app/page.tsx", "components/home"] },
      "/pricing": { lastModified: "2026-12-08", sources: ["app/pricing/page.tsx"] },
    },
  }
  updatePageDates(manifest, root, { keepDates: true })
  return { root, manifest, write, done: () => rmSync(root, { recursive: true, force: true }) }
}

test("a page whose sources match its fingerprint passes", () => {
  const { root, manifest, done } = fixture()
  assert.deepEqual(checkPageDates(manifest, root), [])
  assert.equal(manifest.pages["/"].lastModified, "2026-12-08")
  done()
})

test("editing a page's file, or a file in one of its folders, fails the check until the date is reviewed", () => {
  const { root, manifest, write, done } = fixture()
  write("components/home/hero.tsx", "export const hero = 'A new headline'\n")
  const problems = checkPageDates(manifest, root)
  assert.equal(problems.length, 1)
  assert.match(problems[0], /^\/ changed .* still 2026-12-08$/)

  const results = updatePageDates(manifest, root, { date: "2026-12-22" })
  assert.deepEqual(results.map((result) => [result.path, result.to]), [["/", "2026-12-22"]])
  assert.equal(manifest.pages["/pricing"].lastModified, "2026-12-08")
  assert.deepEqual(checkPageDates(manifest, root), [])
  done()
})

test("--keep-dates records the new fingerprint without moving the date", () => {
  const { root, manifest, write, done } = fixture()
  write("app/pricing/page.tsx", "export default function Pricing() { return 'Pro $5.99' } // tidy\n")
  updatePageDates(manifest, root, { keepDates: true })
  assert.equal(manifest.pages["/pricing"].lastModified, "2026-12-08")
  assert.deepEqual(checkPageDates(manifest, root), [])
  done()
})

test("--only dates the named pages and keeps the date of other changed pages", () => {
  const { root, manifest, write, done } = fixture()
  write("app/pricing/page.tsx", "export default function Pricing() { return 'Pro $6.99' }\n")
  write("app/page.tsx", "export default function Home() { return 'home' } // tidy\n")
  updatePageDates(manifest, root, { date: "2026-12-22", only: ["/pricing"] })
  assert.equal(manifest.pages["/pricing"].lastModified, "2026-12-22")
  assert.equal(manifest.pages["/"].lastModified, "2026-12-08")
  assert.deepEqual(checkPageDates(manifest, root), [])
  done()
})

test("--only can date a page whose own sources did not change (a change made in a shared file)", () => {
  const { root, manifest, done } = fixture()
  updatePageDates(manifest, root, { date: "2026-12-22", only: ["/pricing"] })
  assert.equal(manifest.pages["/pricing"].lastModified, "2026-12-22")
  done()
})

test("a new file in a source folder counts as a change; line endings do not", () => {
  const { root, manifest, write, done } = fixture()
  const before = fingerprint(root, ["components/home"])
  write("components/home/hero.tsx", "export const hero = 'Turn booking emails into a trip'\r\n")
  assert.equal(fingerprint(root, ["components/home"]), before)
  write("components/home/plans.tsx", "export const plans = []\n")
  assert.notEqual(fingerprint(root, ["components/home"]), before)
  assert.equal(checkPageDates(manifest, root).length, 1)
  done()
})

test("missing sources, bad dates and unknown pages are reported", () => {
  const { root, manifest, done } = fixture()
  manifest.pages["/gone"] = { lastModified: "2026-12-08", sources: ["app/gone/page.tsx"], hash: "x" }
  manifest.pages["/pricing"].lastModified = "last week"
  const problems = checkPageDates(manifest, root)
  assert.ok(problems.some((problem) => /\/gone: source "app\/gone\/page.tsx" does not exist/.test(problem)))
  assert.ok(problems.some((problem) => /\/pricing: lastModified must be YYYY-MM-DD/.test(problem)))
  assert.throws(() => updatePageDates({ pages: {} }, root, { date: "2026-12-22", only: ["/nope"] }), /not in lib\/page-dates.json/)
  done()
})
