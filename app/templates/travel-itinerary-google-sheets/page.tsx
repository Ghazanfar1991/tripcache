import "../../secondary.css"

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Footer } from "@/components/footer"
import { DarkSteps, ToolBody, ToolCta, ToolDarkBand, ToolFaqSection, ToolHeading, ToolPage, ToolRelated, ToolSection, type ToolFaq } from "@/components/seo/tool-page"
import { ButtonLink } from "@/components/site/kit"
import { createPageMetadata } from "@/lib/seo-metadata"

import { CopyButton } from "../copy-button"
import { DownloadButton, InsideList, TemplateHero, TemplateSchema, TemplateTable, toTsv } from "../template-page"

const PAGE_PATH = "/templates/travel-itinerary-google-sheets"
const XLSX_URL = "/templates/travel-itinerary-template.xlsx"
const CSV_URL = "/templates/travel-itinerary-template.csv"

/**
 * Public "make a copy" link for the Google Sheets version, e.g.
 * "https://docs.google.com/spreadsheets/d/<id>/copy". While this is null the page offers the
 * .xlsx download only and never mentions a copy link.
 */
const GOOGLE_COPY_URL = "https://docs.google.com/spreadsheets/d/1jdnEes127G0-2Vja_xWm7-GM2eZTz22q2sGv6Zo8-3w/copy" as string | null

const TITLE = "Free Travel Itinerary Template for Google Sheets"
const DESCRIPTION =
  "Free travel itinerary template for Google Sheets: tabs for the day-by-day plan, bookings, budget and documents. Download the .xlsx or copy the table."

export const metadata: Metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "travel itinerary template google sheets",
    "google sheets travel itinerary template",
    "itinerary template google sheets",
    "travel itinerary spreadsheet",
    "trip planner spreadsheet template",
  ],
  path: PAGE_PATH,
  socialTitle: "Travel itinerary template for Google Sheets (free .xlsx) | TripCache",
  socialDescription: "A four-tab trip spreadsheet: itinerary, bookings, budget, and documents and contacts. Opens in Google Sheets, Excel and Numbers.",
})

/* The tables below mirror scripts/templates/build_sheets_template.py. Change both together. */

const ITINERARY_COLUMNS = [
  "Date",
  "Local time",
  "Time zone",
  "What",
  "Provider",
  "Location / address",
  "Booking reference",
  "Contact",
  "Cancel-free until",
  "Cost",
  "Paid?",
  "Notes",
]
const ITINERARY_EXAMPLE = [
  "Fri 14 May 2027",
  "15:00",
  "JST",
  "Hotel check-in, 4 nights",
  "Example Hotel",
  "1 Sample Street, Kyoto",
  "ABC123",
  "+00 000 000 0000",
  "12 May 2027 18:00",
  "640.00",
  "No",
  "Example row: replace it or delete it. Pay at the hotel.",
]
const blankRow = (length: number) => Array.from({ length }, () => "")

const BOOKING_COLUMNS = [
  "Type",
  "Provider",
  "Reference",
  "Name on booking",
  "Check-in or departure",
  "Check-out or arrival",
  "Free cancellation deadline",
  "Balance due date",
  "Amount",
  "Document location",
]
const BOOKING_ROWS = [
  ["stay", "Example Hotel", "ABC123", "A. Traveller", "14 May 2027 15:00", "18 May 2027 11:00", "12 May 2027 18:00", "Fri 14 May 2027", "640.00", "Example row: confirmation PDF in the trip folder"],
  blankRow(10),
]

const BUDGET_COLUMNS = ["Category", "Planned", "Actual", "Difference", "Currency"]
const BUDGET_ROWS = [
  ["Flights (example: replace these numbers)", "900.00", "870.00", "30.00", "USD"],
  ["Stays", "", "", "", ""],
  ["Local transport", "", "", "", ""],
  ["Food and drink", "", "", "", ""],
  ["Activities and tickets", "", "", "", ""],
  ["Insurance", "", "", "", ""],
  ["Total", "900.00", "870.00", "30.00", ""],
]

const DOCUMENT_COLUMNS = ["Item", "Number / detail", "Expiry", "Where the copy is"]
const DOCUMENT_ROWS = [
  ["Passport (example: replace this row)", "Ends 4321", "Fri 30 Aug 2031", "Photo on phone, paper copy in the suitcase"],
  ["Visa or entry authorization", "", "", ""],
  ["Travel insurance policy", "", "", ""],
  ["Emergency contacts: contact at home", "", "", ""],
  ["Emergency contacts: insurer's 24-hour line", "", "", ""],
]

const inside = [
  { name: "Itinerary", text: "One row per flight, check-in, pick-up or plan, in time order, with the time zone and the cancel-free date beside it." },
  { name: "Bookings", text: "One row per booking: reference, name on the booking, deadlines, the balance due and where the confirmation is saved." },
  { name: "Budget", text: "Planned against actual by category. The difference and the totals are formulas." },
  { name: "Documents & contacts", text: "Passport, visa and insurance details with expiry dates, then the people to call." },
]

const openSteps = [
  {
    title: "Download the file",
    text: "Use the Download the .xlsx button on this page. On a computer, open Google Sheets and start a blank spreadsheet.",
  },
  {
    title: "Click File, then Import",
    text: "Choose the template from the Upload tab of the file picker. If you saved it to Google Drive first, pick it from My Drive instead.",
  },
  {
    title: "Select Create new spreadsheet, then Import",
    text: "Google Sheets makes a new spreadsheet with all four tabs. Rename it after your trip. The blank one you started with can be deleted.",
  },
]

const fillIn = [
  {
    title: "One row per event, in time order",
    text: "A flight, a hotel check-in, a car pick-up and a dinner reservation each get a row. Add plans you haven't booked too, and write \"not booked\" in Notes so nobody looks for a reference.",
  },
  {
    title: "Write local time, and say which",
    text: "Use the time on the clock where the event happens, and put the zone in the Time zone column. For a flight, the row holds the departure. Put the arrival time and its zone in Notes, with the date if it lands on a different day.",
  },
  {
    title: "Turn cancellation terms into a date",
    text: "\"Free cancellation up to 48 hours before arrival\" is easy to misread at midnight. Work out the actual date and time in the hotel's time zone and type that into Cancel-free until. Then sort by that column to see which deadline comes first.",
  },
  {
    title: "Keep the Bookings tab short",
    text: "It holds one row per booking, not per day. Copy the name exactly as it appears on the booking, and say where the confirmation lives: an email subject, a folder, a printed page.",
  },
  {
    title: "Fill the budget twice",
    text: "Enter Planned before you go and Actual as you pay. The Difference column is Planned minus Actual, so a negative number means you went over. Keep the tab in one currency, because the totals add every row.",
  },
  {
    title: "Be careful what you share",
    text: "If other travellers can open the sheet, write only the last few digits of passport and card numbers. That is enough to tell two documents apart.",
  },
]

const faqs: ToolFaq[] = [
  {
    question: "How do I make a copy of the template in Google Sheets?",
    answer:
      "Click Make a copy in Google Sheets at the top of this page, sign in to your Google account if asked, and click Make a copy. The spreadsheet is saved to your own Google Drive with all four tabs. Your copy is private to you, and changes you make never touch the original.",
  },
  {
    question: "Is this travel itinerary template free?",
    answer:
      "Yes. The .xlsx and .csv files download straight from this page with no sign-up, and you can change them however you like for personal or work trips.",
  },
  {
    question: "How do I open the template in Google Sheets?",
    answer:
      "On a computer, open a spreadsheet in Google Sheets, click File, then Import, and choose the downloaded .xlsx file. Select Create new spreadsheet and click Import. All four tabs come across with their formatting and formulas.",
  },
  {
    question: "Does the template work in Excel or Apple Numbers?",
    answer:
      "Yes. It is a standard .xlsx workbook, so Excel and Numbers open it directly. The only formulas are subtraction and SUM in the Budget tab, which behave the same in all three apps.",
  },
  {
    question: "What is the .csv file for?",
    answer:
      "The .csv holds the Itinerary tab only, as plain text with one sample row. Use it when you want to import the columns into another tool, or when an app will not open .xlsx files. It has no formatting and no formulas.",
  },
  {
    question: "Which time zone should I use in an itinerary spreadsheet?",
    answer:
      "Write each event in local time at the place where it happens, and name the zone in the column next to it. Write a cancellation deadline in the provider's time zone, because that is the clock the hotel or rental company will use.",
  },
  {
    question: "Can I use the spreadsheet on my phone?",
    answer:
      "Yes, once it is in Google Sheets. The File and Import steps on this page are for the computer version. After that, the spreadsheet opens in the Google Sheets app like any other. Twelve columns are a lot for a phone screen, so hide the columns you will not need on the day.",
  },
]

export default function GoogleSheetsItineraryTemplatePage() {
  const itineraryTsv = toTsv(ITINERARY_COLUMNS, [ITINERARY_EXAMPLE])

  return (
    <ToolPage>
      <TemplateSchema path={PAGE_PATH} name={TITLE} description={DESCRIPTION} crumb="Google Sheets" faqs={faqs} />

      <TemplateHero
        crumb="Google Sheets"
        title="Travel itinerary template for Google Sheets"
        lede={
          <p>
            A four-tab trip spreadsheet: the day-by-day itinerary, a list of bookings, a budget and your documents and contacts. Make
            your own copy in Google Sheets with one click, or download the file, then replace the sample rows with your own trip.
          </p>
        }
        note="Free. The copy opens in your own Google account; the download needs no account and opens in Excel and Numbers too."
        aside={<InsideList title="What's inside" items={inside} />}
      >
        {GOOGLE_COPY_URL ? (
          <ButtonLink href={GOOGLE_COPY_URL} size="lg" rel="noopener">
            Make a copy in Google Sheets
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        ) : null}
        <DownloadButton href={XLSX_URL} variant={GOOGLE_COPY_URL ? "secondary" : "primary"}>
          Download the .xlsx
        </DownloadButton>
        <DownloadButton href={CSV_URL} variant="secondary">
          Download the .csv
        </DownloadButton>
      </TemplateHero>

      <ToolBody id="preview">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[62ch]">
            <h2 className="font-tc-display text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight tracking-[-0.01em] text-tc-ink">The Itinerary tab</h2>
            <p className="mt-2 text-[15.5px] leading-7 text-tc-ink-2">
              These are the real columns, with the sample row that comes in the file. To skip the download, copy the table and paste it
              into cell A1 of a blank sheet.
            </p>
          </div>
          <CopyButton text={itineraryTsv} label="Copy the table" />
        </div>
        <TemplateTable
          className="mt-6"
          caption="Itinerary tab of the travel itinerary template, with one sample row"
          columns={ITINERARY_COLUMNS}
          rows={[ITINERARY_EXAMPLE, blankRow(12), blankRow(12)]}
          minWidth="min-w-[1280px]"
        />
        <p className="mt-3 text-[13.5px] leading-6 text-tc-mute">
          The shaded row is an example with made-up details. In the file, the header row stays in place as you scroll, and Paid? offers Yes, No
          or Part.
        </p>
      </ToolBody>

      <ToolSection>
        <ToolHeading
          title="The other three tabs"
          lede="Each tab has a frozen header row, date columns already formatted, and one sample row to overwrite."
        />
        <div className="mt-10 flex flex-col gap-10">
          <div>
            <h3 className="font-tc-display text-[22px] font-semibold text-tc-ink">Bookings</h3>
            <p className="mt-2 max-w-[68ch] text-[15.5px] leading-7 text-tc-ink-2">
              The itinerary says what happens when. This tab says what you have paid for, under which name, and until when you can still
              change your mind. Type is a short list: flight, stay, car, train or tour.
            </p>
            <TemplateTable className="mt-4" caption="Bookings tab with one sample row" columns={BOOKING_COLUMNS} rows={BOOKING_ROWS} minWidth="min-w-[1180px]" />
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-tc-display text-[22px] font-semibold text-tc-ink">Budget</h3>
              <p className="mt-2 text-[15.5px] leading-7 text-tc-ink-2">
                Difference is Planned minus Actual. The Total row adds each column, so you can see the whole trip at the bottom.
              </p>
              <TemplateTable
                className="mt-4"
                caption="Budget tab with sample figures in the first row and a totals row"
                columns={BUDGET_COLUMNS}
                rows={BUDGET_ROWS}
                rowHeaders
                minWidth="min-w-[520px]"
              />
            </div>
            <div>
              <h3 className="font-tc-display text-[22px] font-semibold text-tc-ink">Documents &amp; contacts</h3>
              <p className="mt-2 text-[15.5px] leading-7 text-tc-ink-2">
                What you would need if a bag or a phone went missing: document details, expiry dates, where each copy is, and who to call.
              </p>
              <TemplateTable
                className="mt-4"
                caption="Documents and contacts tab with one sample row"
                columns={DOCUMENT_COLUMNS}
                rows={DOCUMENT_ROWS}
                rowHeaders
                minWidth="min-w-[560px]"
              />
            </div>
          </div>
        </div>
      </ToolSection>

      <ToolDarkBand
        className="pt-0!"
        title="How to open the template in Google Sheets"
        intro={
          <>
            <p>
              Google Sheets reads .xlsx files through its Import command. It takes three steps on a computer, and the result is an ordinary
              Google spreadsheet that saves to your Drive.
            </p>
            <p className="mt-4">
              In Excel or Numbers there is nothing to import. Open the downloaded file and start typing. The .csv is the Itinerary tab on
              its own, for tools that want plain text.
            </p>
          </>
        }
      >
        <DarkSteps steps={openSteps} />
      </ToolDarkBand>

      <ToolSection flush>
        <ToolHeading title="How to fill it in" lede="Start with what is already booked, and keep your confirmation emails open while you type." />
        <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
          {fillIn.map((item) => (
            <div key={item.title}>
              <h3 className="font-tc-display text-[21px] font-semibold leading-snug text-tc-ink">{item.title}</h3>
              <p className="mt-2 text-[15.5px] leading-7 text-tc-ink-2">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[72ch] text-[15.5px] leading-7 text-tc-ink-2">
          Not sure how a policy turns into a date? The{" "}
          <Link href="/tools/hotel-cancellation-deadline-calculator" className="font-semibold text-tc-violet underline-offset-4 hover:underline">
            hotel cancellation deadline calculator
          </Link>{" "}
          converts wording like &quot;48 hours before check-in&quot; into a date and time you can paste into the sheet.
        </p>
      </ToolSection>

      <ToolSection tone="canvas">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <ToolHeading title="When a template stops being enough" />
          <div className="max-w-[66ch]">
            <p className="text-[16.5px] leading-8 text-tc-ink-2">
              A spreadsheet suits a trip that is booked and settled. It gets harder once things move. A flight is retimed or a hotel is
              swapped, and the sheet is only right if you remembered to edit it. It won&apos;t warn you the day before a free-cancellation
              deadline, and twelve columns are slow to read in a check-in queue. TripCache is an app for that stage. On the free Basic plan,
              which holds up to 3 active trips at a time, you can add bookings by hand or scan a boarding pass, set a reminder before a
              cancellation deadline, keep documents with the booking they belong to, and subscribe to a live calendar feed of your trips
              from your calendar app. With Pro you can forward a booking confirmation email and review the draft TripCache makes from it.
              Either way, the airline or hotel has the final word on times and terms.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/download" data-store-placement="templates-sheets">
                Get TripCache free
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/pricing" variant="secondary">
                See what each plan includes
              </ButtonLink>
            </div>
          </div>
        </div>
      </ToolSection>

      <ToolFaqSection title="Questions about the Google Sheets template" intro="Opening the file, other spreadsheet apps, time zones and phones." faqs={faqs} />

      <ToolRelated
        links={[
          { href: "/templates/travel-itinerary-google-docs", title: "Google Docs itinerary template", text: "The same trip as a document: a trip header, a bookings table and a block for each day." },
          { href: "/blog/travel-itinerary-template-2026", title: "More itinerary formats", text: "Copy-and-paste layouts for holidays, work trips, road trips and group travel." },
          { href: "/blog/what-is-a-travel-itinerary", title: "What is a travel itinerary?", text: "What belongs in one, a worked example, and how it differs from a ticket." },
          { href: "/tools/travel-checklist", title: "Travel checklist generator", text: "A document and packing list built for your trip type." },
          { href: "/tools/hotel-cancellation-deadline-calculator", title: "Hotel cancellation deadline calculator", text: "Turn a cancellation policy into the date and time for the Cancel-free until column." },
        ]}
      />

      <ToolCta
        placement="templates-sheets"
        title="Keep the trip where it reminds you."
        text="TripCache puts each booking on one timeline, with a reminder before a free-cancellation deadline and the documents beside the booking. Free on iPhone and Android."
      />
      <Footer />
    </ToolPage>
  )
}
