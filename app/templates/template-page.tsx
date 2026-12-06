/**
 * Shared pieces for the downloadable template pages (/templates/*). The page shell, sections, FAQ,
 * related links and closing band come from the tool-page kit; only what a template page needs on top
 * of it lives here: the hero with download buttons, the spreadsheet-style preview table and the JSON-LD.
 */
import { Download, FileCheck2 } from "lucide-react"
import type { ReactNode } from "react"

import type { ToolFaq } from "@/components/seo/tool-page"
import { Breadcrumbs, PageHero, buttonClass, cx } from "@/components/site/kit"

const BASE_URL = "https://trip-cache.com"

/** The hub post every template page hangs under, in the visible breadcrumb and in BreadcrumbList. */
export const TEMPLATE_HUB = { name: "Travel itinerary templates", href: "/blog/travel-itinerary-template-2026" }

/** WebPage + FAQPage + BreadcrumbList, as one JSON-LD graph. */
export function TemplateSchema({ path, name, description, crumb, faqs }: { path: string; name: string; description: string; crumb: string; faqs: ToolFaq[] }) {
  const url = `${BASE_URL}${path}`
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${BASE_URL}/#website` },
        publisher: { "@id": `${BASE_URL}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: TEMPLATE_HUB.name, item: `${BASE_URL}${TEMPLATE_HUB.href}` },
          { "@type": "ListItem", position: 3, name: crumb, item: url },
        ],
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
}

/** Hero: breadcrumb, the page's only H1, a lede, the download buttons, a short note and a "what's inside" card. */
export function TemplateHero({
  crumb,
  title,
  lede,
  note,
  aside,
  children,
}: {
  crumb: string
  title: ReactNode
  lede: ReactNode
  /** One line under the buttons: price, sign-up, where the file opens. */
  note: string
  aside: ReactNode
  /** The buttons. */
  children: ReactNode
}) {
  return (
    <PageHero
      breadcrumb={<Breadcrumbs items={[{ name: "Home", href: "/" }, { name: TEMPLATE_HUB.name, href: TEMPLATE_HUB.href }, { name: crumb }]} />}
      title={title}
      lede={lede}
      aside={aside}
    >
      {children}
      <p className="flex basis-full items-center gap-2 pt-1 text-[14px] font-medium text-tc-ink-2">
        <FileCheck2 className="size-4 shrink-0 text-tc-violet" aria-hidden="true" />
        {note}
      </p>
    </PageHero>
  )
}

/** A plain file link styled as a kit button. `download` keeps the browser on the page. */
export function DownloadButton({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  return (
    <a href={href} download className={buttonClass(variant, "lg")}>
      <Download className="size-4" aria-hidden="true" />
      {children}
    </a>
  )
}

/** "What's inside": the tabs or sections of the file, listed in the hero's white card. */
export function InsideList({ title, items }: { title: string; items: { name: string; text: string }[] }) {
  return (
    <div className="rounded-[26px] border border-tc-line bg-white p-6 shadow-[0_1px_2px_rgba(14,14,14,0.04),0_30px_60px_-44px_rgba(45,27,87,0.45)] sm:p-7">
      <h2 className="font-tc-display text-[22px] font-semibold leading-snug text-tc-ink">{title}</h2>
      <ul className="mt-4 flex flex-col divide-y divide-tc-line">
        {items.map((item) => (
          <li key={item.name} className="py-3 first:pt-0 last:pb-0">
            <span className="block text-[15px] font-semibold text-tc-ink">{item.name}</span>
            <span className="mt-0.5 block text-[14.5px] leading-6 text-tc-mute">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * A template table drawn like a sheet: tinted header row, hairline grid, the sample row in italics.
 * It scrolls sideways inside its own box on small screens, so the box is focusable and labelled.
 */
export function TemplateTable({
  caption,
  columns,
  rows,
  exampleRows = [0],
  rowHeaders = false,
  minWidth,
  className,
}: {
  /** Read by screen readers; not shown. */
  caption: string
  columns: string[]
  rows: string[][]
  /** Indexes of rows that hold sample data. */
  exampleRows?: number[]
  /** Treat the first cell of each row as a row header. */
  rowHeaders?: boolean
  /** Tailwind min-width class for the table, e.g. "min-w-[1180px]". */
  minWidth?: string
  className?: string
}) {
  const cell = "border-b border-r border-tc-line px-3 py-2.5 text-left align-top text-[13.5px] leading-5 last:border-r-0"
  return (
    <div role="region" aria-label={caption} tabIndex={0} className={cx("overflow-x-auto rounded-[16px] border border-tc-line bg-white", className)}>
      <table className={cx("w-full border-collapse", minWidth)}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className={cx(cell, "whitespace-nowrap bg-tc-violet-soft font-semibold text-tc-violet-deep")}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const example = exampleRows.includes(rowIndex)
            return (
              <tr key={rowIndex} className="last:[&>*]:border-b-0">
                {row.map((value, index) =>
                  index === 0 && rowHeaders ? (
                    <th key={index} scope="row" className={cx(cell, "font-semibold text-tc-ink", example && "bg-[#fffaf0] italic")}>
                      {value}
                    </th>
                  ) : (
                    <td key={index} className={cx(cell, example ? "bg-[#fffaf0] italic text-tc-ink-2" : "text-tc-ink-2")}>
                      {value || <span aria-hidden="true">&nbsp;</span>}
                    </td>
                  ),
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Tab-separated text of a table, which pastes into spreadsheet cells. */
export function toTsv(columns: string[], rows: string[][]) {
  return [columns, ...rows].map((row) => row.map((value) => value.replace(/[\t\n]/g, " ")).join("\t")).join("\n")
}
