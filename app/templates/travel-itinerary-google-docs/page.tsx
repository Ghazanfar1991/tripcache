import "../../secondary.css"

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { Footer } from "@/components/footer"
import { DarkSteps, ToolBody, ToolCta, ToolDarkBand, ToolFaqSection, ToolHeading, ToolPage, ToolRelated, ToolSection, type ToolFaq } from "@/components/seo/tool-page"
import { ButtonLink } from "@/components/site/kit"
import { createPageMetadata } from "@/lib/seo-metadata"

import { CopyButton } from "../copy-button"
import { DownloadButton, InsideList, TemplateHero, TemplateSchema, TemplateTable } from "../template-page"

const PAGE_PATH = "/templates/travel-itinerary-google-docs"
const DOCX_URL = "/templates/travel-itinerary-template.docx"

/**
 * Public "make a copy" link for the Google Docs version, e.g.
 * "https://docs.google.com/document/d/<id>/copy". While this is null the page offers the
 * .docx download only and never mentions a copy link.
 */
const GOOGLE_COPY_URL = "https://docs.google.com/document/d/1HJviGasHk-Lpq-3_h6KMSAZanOwa-y8-9uJ8-XTtYwY/copy" as string | null

const TITLE = "Free Travel Itinerary Template for Google Docs"
const DESCRIPTION =
  "Free Google Docs travel itinerary template: trip summary, bookings table, day-by-day blocks, checklist and deadlines. Download the .docx or copy the text."

export const metadata: Metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "travel itinerary template google docs",
    "google docs itinerary template",
    "itinerary template google docs",
    "google docs travel itinerary template",
    "how to create a travel itinerary in google docs",
  ],
  path: PAGE_PATH,
  socialTitle: "Travel itinerary template for Google Docs (free .docx) | TripCache",
  socialDescription: "A printable trip document: summary, bookings at a glance, day-by-day tables, a before-you-go checklist and deadlines.",
})

/* The preview and the text version mirror scripts/templates/build_docs_template.py. Change both together. */

const SUMMARY_FIELDS = [
  ["Dates", "14 to 18 May 2027 (example)"],
  ["Destination", ""],
  ["Travellers", "Names exactly as on the bookings"],
  ["Emergency contact", "Name, relationship, phone with country code"],
  ["Travel insurance", "Insurer, policy number, 24-hour assistance phone"],
  ["Time zone at destination", "For example: JST, 8 hours ahead of home"],
]

const BOOKING_COLUMNS = ["Type", "Provider", "Reference", "From (local time)", "To (local time)", "Cancel-free until"]
const BOOKING_ROWS = [["Stay (example)", "Example Hotel", "ABC123", "14 May, 15:00", "18 May, 11:00", "12 May, 18:00 hotel time"], ["", "", "", "", "", ""]]

const DAY_COLUMNS = ["Time", "What", "Where", "Reference", "Notes"]
const DAY_ROWS = [["15:00", "Hotel check-in (example)", "1 Sample Street, Kyoto", "ABC123", "Bags can be left from noon"], ["", "", "", "", ""]]

const DEADLINE_COLUMNS = ["Deadline (date, time, time zone)", "What it is for", "Booking", "Done?"]
const DEADLINE_ROWS = [["12 May, 18:00 JST (example)", "Free cancellation ends", "Example Hotel, ABC123", ""], ["", "", "", ""]]

const CHECKLIST = [
  "Passport valid for the whole trip, plus any extra validity the destination asks for",
  "Visa or entry authorization approved, if one is needed",
  "Travel insurance bought; policy number and assistance phone written above",
  "Online check-in done or a reminder set for when it opens",
  "Every booking above compared with the provider's latest email or app",
  "This document saved for offline use and sent to someone at home",
  "Bank and phone plan ready for use abroad",
  "Chargers, plug adapter and any medication packed",
]

const TEXT_VERSION = `TRIP NAME:
DATES:
DESTINATION:
TRAVELLERS (names as on the bookings):
EMERGENCY CONTACT (name, phone with country code):
TRAVEL INSURANCE (insurer, policy number, assistance phone):
TIME ZONE AT DESTINATION:

BOOKINGS AT A GLANCE
Type | Provider | Reference | From (local time) | To (local time) | Cancel-free until
Stay | Example Hotel | ABC123 | 14 May, 15:00 | 18 May, 11:00 | 12 May, 18:00 hotel time (example: replace this line)

DAY 1 - [DATE]
Time | What | Where | Reference | Notes
15:00 | Hotel check-in | 1 Sample Street, Kyoto | ABC123 | (example: replace this line)

DAY 2 - [DATE]
Time | What | Where | Reference | Notes

DAY 3 - [DATE]
Time | What | Where | Reference | Notes

BEFORE YOU GO
${CHECKLIST.map((item) => `[ ] ${item}`).join("\n")}

DEADLINES
Deadline (date, time, time zone) | What it is for | Booking | Done?
`

const inside = [
  { name: "Trip summary", text: "Trip name, dates, travellers, an emergency contact and your insurance details at the top of page one." },
  { name: "Bookings at a glance", text: "One table for every flight, stay and rental, with its reference and cancel-free date." },
  { name: "Day by day", text: "A heading and a small table for each day: time, what, where, reference, notes." },
  { name: "Before you go", text: "An eight-line checklist for the week before departure." },
  { name: "Deadlines", text: "Cancellation cut-offs, balances due and check-in times in one list." },
]

const openSteps = [
  {
    title: "Upload the file to Google Drive",
    text: "Download the .docx from this page. In Google Drive on a computer, click New, then File upload, and choose it.",
  },
  {
    title: "Open it with Google Docs",
    text: "Double-click the file in Drive. If a preview opens first, click Open with Google Docs at the top.",
  },
  {
    title: "Edit it, or save a Google Docs copy",
    text: "You can type straight into the Word file and Google Docs saves your changes to it. For a separate copy in Google's own format, open the File menu and choose Save as Google Docs.",
  },
]

const fillIn = [
  "Fill the bookings table first, one row per confirmation. It is the part you will look at most, and the day blocks copy from it.",
  "Write every time as local time at that place. Where a flight crosses time zones, add the zone after the time, and add the date if it lands on a different day.",
  "Put a real date and time in Cancel-free until. \"Two days before arrival\" depends on the hotel's clock, so write it in the hotel's time zone.",
  "Copy each deadline into the Deadlines table as well. That table is the one to read a week before you leave.",
  "Delete what you don't use. A three-day trip does not need a fourth day block, and an empty table makes the document harder to scan.",
]

const fromScratch = [
  { title: "Start a blank document", text: "Type the trip name on the first line and give it the Title style from the styles menu in the toolbar, or from Format, then Paragraph styles." },
  { title: "Add the trip details", text: "Under the title, list the dates, travellers, an emergency contact and your insurance details. A two-column table keeps them tidy." },
  { title: "Insert a bookings table", text: "Click Insert, then Table, and pick six columns: type, provider, reference, from, to, and cancel-free until." },
  { title: "Make a heading for each day", text: "Use Heading 2 for \"Day 1\" and the date, so the days appear in the document outline. Put a five-column table under each one." },
  { title: "Finish with a checklist and deadlines", text: "Add the jobs to do before you leave, then one last table that gathers every deadline from the pages above." },
]

const faqs: ToolFaq[] = [
  {
    question: "How do I make a copy of the template in Google Docs?",
    answer:
      "Click Make a copy in Google Docs at the top of this page, sign in to your Google account if asked, and click Make a copy. The document is saved to your own Google Drive. Your copy is private to you, and changes you make never touch the original.",
  },
  {
    question: "How do I open the template in Google Docs?",
    answer:
      "Download the .docx file, then in Google Drive click New and File upload to add it. Double-click the file in Drive and, if a preview opens, click Open with Google Docs. The tables, headings and checklist open ready to edit.",
  },
  {
    question: "Will my changes be saved as a Word file or a Google Doc?",
    answer:
      "Google Docs can edit a Word file directly, and it saves your changes to that .docx file. If you would rather have a Google Doc, open the File menu and choose Save as Google Docs, which makes a copy in Google's format and leaves the Word file as it was.",
  },
  {
    question: "Should I make a travel itinerary in Google Docs or Google Sheets?",
    answer:
      "Use Google Docs when the itinerary will be read or printed, or handed to someone who is not travelling. Use Google Sheets when you have many bookings to sort, or want a budget with totals. TripCache also has a Google Sheets version of this template with a budget tab.",
  },
  {
    question: "How do I add more days to the template?",
    answer:
      "Select a whole day block, meaning the Day heading and the table under it, then copy it and paste it below the last day. Change the day number and the date. Delete the blocks you do not need the same way.",
  },
  {
    question: "Can I print the itinerary or use it without internet?",
    answer:
      "Yes. The document is set up for US Letter paper and also prints on A4. For a copy that opens without a signal, click File, then Download, and choose PDF, then save the PDF to your phone before you leave.",
  },
  {
    question: "Is the Google Docs itinerary template free?",
    answer: "Yes. The .docx downloads from this page with no sign-up, and you can edit it, print it and share it for personal or work trips.",
  },
]

const previewHeading = "font-tc-display text-[19px] font-semibold text-tc-ink"

export default function GoogleDocsItineraryTemplatePage() {
  return (
    <ToolPage>
      <TemplateSchema path={PAGE_PATH} name={TITLE} description={DESCRIPTION} crumb="Google Docs" faqs={faqs} />

      <TemplateHero
        crumb="Google Docs"
        title="Travel itinerary template for Google Docs"
        lede={
          <p>
            An itinerary you read from top to bottom: a trip summary and bookings table on the first page, then a block for each day, a
            checklist and a list of deadlines. Make your own copy in Google Docs with one click, download the Word file, or copy the text version further down.
          </p>
        }
        note="Free. The copy opens in your own Google account; the download needs no account and opens in Word and Pages too."
        aside={<InsideList title="What's in the document" items={inside} />}
      >
        {GOOGLE_COPY_URL ? (
          <ButtonLink href={GOOGLE_COPY_URL} size="lg" rel="noopener">
            Make a copy in Google Docs
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        ) : null}
        <DownloadButton href={DOCX_URL} variant={GOOGLE_COPY_URL ? "secondary" : "primary"}>
          Download the .docx
        </DownloadButton>
        <ButtonLink href="#text-version" variant="secondary" size="lg">
          Copy the text version
        </ButtonLink>
      </TemplateHero>

      <ToolBody id="preview">
        <div className="max-w-[62ch]">
          <h2 className="font-tc-display text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight tracking-[-0.01em] text-tc-ink">What the document looks like</h2>
          <p className="mt-2 text-[15.5px] leading-7 text-tc-ink-2">
            This is the template with its sample entries, shortened to one day. The file has three day blocks, and you copy a block for
            each extra day.
          </p>
        </div>

        <div className="mt-6 rounded-[22px] border border-tc-line bg-white p-5 shadow-[0_1px_2px_rgba(14,14,14,0.04),0_30px_60px_-44px_rgba(45,27,87,0.45)] sm:p-9 lg:max-w-[920px]">
          <p className="font-tc-display text-[30px] font-semibold leading-tight text-tc-ink">Trip name</p>
          <div role="region" aria-label="Trip summary fields" tabIndex={0} className="mt-4 overflow-x-auto rounded-[16px] border border-tc-line">
            <table className="w-full min-w-[480px] border-collapse">
              <caption className="sr-only">Trip summary fields at the top of the template</caption>
              <tbody>
                {SUMMARY_FIELDS.map(([label, hint]) => (
                  <tr key={label} className="last:[&>*]:border-b-0">
                    <th scope="row" className="w-[34%] border-b border-r border-tc-line bg-tc-mist px-3 py-2.5 text-left align-top text-[13.5px] font-semibold leading-5 text-tc-ink">
                      {label}
                    </th>
                    <td className="border-b border-tc-line px-3 py-2.5 align-top text-[13.5px] italic leading-5 text-tc-mute">
                      {hint || <span aria-hidden="true">&nbsp;</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className={`mt-8 ${previewHeading}`}>Bookings at a glance</h3>
          <TemplateTable className="mt-3" caption="Bookings at a glance table with one sample row" columns={BOOKING_COLUMNS} rows={BOOKING_ROWS} minWidth="min-w-[720px]" />

          <h3 className={`mt-8 ${previewHeading}`}>Day 1 — date</h3>
          <TemplateTable className="mt-3" caption="Day 1 table with one sample row" columns={DAY_COLUMNS} rows={DAY_ROWS} minWidth="min-w-[640px]" />

          <h3 className={`mt-8 ${previewHeading}`}>Before you go</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3 text-[14.5px] leading-6 text-tc-ink-2">
                <span className="mt-1 size-4 shrink-0 rounded-[4px] border border-[#b9bec4] bg-white" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <h3 className={`mt-8 ${previewHeading}`}>Deadlines</h3>
          <TemplateTable className="mt-3" caption="Deadlines table with one sample row" columns={DEADLINE_COLUMNS} rows={DEADLINE_ROWS} minWidth="min-w-[640px]" />
        </div>
        <p className="mt-3 text-[13.5px] leading-6 text-tc-mute">The italic entries are made-up examples. Type over them.</p>
      </ToolBody>

      <ToolDarkBand
        title="How to open the template in Google Docs"
        intro={
          <>
            <p>
              Google Docs opens Word files from Google Drive, so the file goes to Drive first. These steps are for a computer browser.
            </p>
            <p className="mt-4">In Word or Pages, open the downloaded file directly. Nothing needs converting.</p>
          </>
        }
      >
        <DarkSteps steps={openSteps} />
      </ToolDarkBand>

      <ToolSection flush id="text-version">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="min-w-0">
            <ToolHeading
              title="Copy-and-paste version"
              lede="The same template as plain text. Copy it, open a blank Google Doc and paste. Lines with bars between the words are table headings: type them into a table, or keep them as they are."
            />
            <CopyButton text={TEXT_VERSION} label="Copy the template text" className="mt-6" />
          </div>
          <div
            role="region"
            aria-label="Travel itinerary template as plain text"
            tabIndex={0}
            className="max-h-[560px] min-w-0 overflow-auto rounded-[22px] border border-tc-line bg-tc-mist p-5 sm:p-6"
          >
            <pre className="whitespace-pre-wrap break-words font-mono text-[13px] leading-6 text-tc-ink-2">{TEXT_VERSION}</pre>
          </div>
        </div>
      </ToolSection>

      <ToolSection tone="canvas">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <article>
            <h2 className="text-balance font-tc-display text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.08] tracking-[-0.02em] text-tc-ink">
              How to fill in the template
            </h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {fillIn.map((point) => (
                <li key={point} className="flex gap-3 text-[15.5px] leading-7 text-tc-ink-2">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-tc-violet-soft text-tc-violet" aria-hidden="true">
                    <Check className="size-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15.5px] leading-7 text-tc-ink-2">
              The{" "}
              <Link href="/tools/hotel-cancellation-deadline-calculator" className="font-semibold text-tc-violet underline-offset-4 hover:underline">
                hotel cancellation deadline calculator
              </Link>{" "}
              turns a policy into that date and time. For what belongs in an itinerary at all, see{" "}
              <Link href="/blog/what-is-a-travel-itinerary" className="font-semibold text-tc-violet underline-offset-4 hover:underline">
                what is a travel itinerary
              </Link>
              .
            </p>
          </article>
          <article>
            <h2 className="text-balance font-tc-display text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.08] tracking-[-0.02em] text-tc-ink">
              How to create a travel itinerary in Google Docs from scratch
            </h2>
            <p className="mt-4 text-[15.5px] leading-7 text-tc-ink-2">
              If you would rather build your own, the template is five parts in this order.
            </p>
            <ol className="mt-5 flex flex-col gap-4">
              {fromScratch.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-tc-violet text-[13px] font-bold text-white" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="text-[15.5px] leading-7 text-tc-ink-2">
                    <span className="block font-semibold text-tc-ink">{step.title}</span>
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </ToolSection>

      <ToolSection>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <ToolHeading title="When a template stops being enough" />
          <div className="max-w-[66ch]">
            <p className="text-[16.5px] leading-8 text-tc-ink-2">
              A document is easy to read and easy to hand to someone. What it cannot do is keep itself current. When a booking changes, you
              edit the bookings table, then the day block, then the deadlines table, and it is easy to miss one. A deadline written in a
              document also only helps if you open the document in time. TripCache is built for that part. Its free Basic plan covers up to
              3 active trips at a time: you add each booking by hand or scan a boarding pass, set a reminder ahead of a cancellation
              deadline, and keep the confirmation or ticket with the booking it belongs to. Basic also has a live calendar feed that your
              calendar app can subscribe to. Pro adds email import: forward a booking confirmation and you get a draft to check. TripCache
              organizes what you have booked. The provider&apos;s own confirmation still decides the times and terms.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/download" data-store-placement="templates-docs">
                Get TripCache free
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/pricing" variant="secondary">
                Compare Basic and Pro
              </ButtonLink>
            </div>
          </div>
        </div>
      </ToolSection>

      <ToolFaqSection flush title="Questions about the Google Docs template" intro="Opening the file, file formats, adding days and printing." faqs={faqs} />

      <ToolRelated
        links={[
          { href: "/templates/travel-itinerary-google-sheets", title: "Google Sheets itinerary template", text: "The spreadsheet version: four tabs, with a budget that totals itself." },
          { href: "/blog/travel-itinerary-template-2026", title: "More itinerary formats", text: "Short layouts for business trips, road trips and groups that you can paste into any document." },
          { href: "/blog/what-is-a-travel-itinerary", title: "What is a travel itinerary?", text: "A plain definition, a finished example and what to write down for each booking." },
          { href: "/tools/travel-checklist", title: "Travel checklist generator", text: "A longer before-you-go list, built for your kind of trip." },
          { href: "/tools/hotel-cancellation-deadline-calculator", title: "Hotel cancellation deadline calculator", text: "Work out the date and time for the Deadlines table from a hotel's policy." },
        ]}
      />

      <ToolCta
        placement="templates-docs"
        title="Let the deadlines come to you."
        text="In TripCache each booking sits on one timeline with its documents, and you choose when to be reminded before a free-cancellation deadline. Free on iPhone and Android."
      />
      <Footer />
    </ToolPage>
  )
}
