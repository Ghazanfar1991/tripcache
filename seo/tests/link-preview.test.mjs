import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

const read = (path) => readFile(new URL(`../../${path}`, import.meta.url), "utf8")

test("the home page's link-preview file carries the same title and descriptions as the page", async () => {
  const page = await read("app/page.tsx")
  const preview = await read("public/link-preview/home.html")
  const texts = [...page.matchAll(/(?:absolute|title|description):\s*"([^"]+)"/g)].map((match) => match[1])

  assert.ok(texts.length >= 5, "expected the title and descriptions in app/page.tsx")
  for (const text of texts) assert.ok(preview.includes(`content="${text}"`), `public/link-preview/home.html is missing: ${text}`)
})
