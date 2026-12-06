import "../../secondary.css"
import "../tools.css"

import type { Metadata } from "next"
import { ExternalLink, Info, Stamp, X } from "lucide-react"

import { Footer } from "@/components/footer"
import { SchengenCalculator, type SchengenDefaults } from "@/components/seo/schengen-calculator"
import { DarkSteps, ToolBody, ToolCta, ToolDarkBand, ToolFaqSection, ToolHeading, ToolHero, ToolPage, ToolRelated, ToolSchema, ToolSection, type ToolFaq } from "@/components/seo/tool-page"
import { Card } from "@/components/site/kit"
import { calculateSchengen, formatDay, SCHENGEN_LIMIT, SCHENGEN_WINDOW, stayLength, type StayInput } from "@/lib/schengen"
import { createPageMetadata } from "@/lib/seo-metadata"

const PAGE_PATH = "/tools/schengen-calculator"

/** The date the rules, the country list and the EES facts on this page were checked against the official pages below. */
const VERIFIED = "6 December 2026"

const OFFICIAL_CALCULATOR = "https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en"

const SOURCES = [
  {
    href: OFFICIAL_CALCULATOR,
    label: "European Commission: short-stay calculator",
    note: "The official calculator and the 90/180-day rule in the Commission’s words.",
  },
  {
    href: "https://ec.europa.eu/assets/home/visa-calculator/docs/short_stay_schengen_calculator_user_manual_en.pdf",
    label: "European Commission: user manual for the short-stay calculator (PDF)",
    note: "How entry and exit days count, the moving 180-day period, worked examples and the calculator’s limits.",
  },
  {
    href: "https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en",
    label: "European Commission: Schengen area",
    note: "The 29 member countries, and the position of Ireland and Cyprus.",
  },
  {
    href: "https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_en.htm",
    label: "Your Europe: travel documents for non-EU nationals",
    note: "The country list by name and the short-stay visa rules.",
  },
  {
    href: "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en",
    label: "European Commission: Entry/Exit System (EES)",
    note: "What the EES records and when it started.",
  },
]

/** Verified on the date above: 25 EU countries plus Iceland, Liechtenstein, Norway and Switzerland. */
const SCHENGEN_COUNTRIES = [
  "Austria",
  "Belgium",
  "Bulgaria",
  "Croatia",
  "Czechia",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Iceland",
  "Italy",
  "Latvia",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "Norway",
  "Poland",
  "Portugal",
  "Romania",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "Switzerland",
]

/** The worked example, also pre-filled in the calculator: three trips, checked on the last day of the third. */
const EXAMPLE: SchengenDefaults = {
  stays: [
    { entry: "2026-09-10", exit: "2026-10-09" },
    { entry: "2026-12-01", exit: "2026-12-20" },
    { entry: "2027-02-01", exit: "2027-03-12" },
  ],
  reference: "2027-03-12",
}

const faqs: ToolFaq[] = [
  {
    question: "What is the Schengen 90/180-day rule?",
    answer:
      "Visitors on a short stay can spend no more than 90 days in the Schengen area in any 180-day period. To check a date, look back over the 180 days that end on it and count every day you were inside the area. If the total is 90 or less, that day is within the rule. The check applies to each day of your stay, so the 180-day period moves forward one day at a time.",
  },
  {
    question: "Do the entry day and the exit day both count?",
    answer:
      "Yes. Under the Schengen Borders Code the date of entry is the first day of stay and the date of exit is the last day of stay, so both count as full days. If you enter and leave on the same date, that is 1 day. A trip from Friday to Sunday is 3 days.",
  },
  {
    question: "Does the 180-day period reset when I leave the Schengen area?",
    answer:
      "No. There is no reset and no fixed six-month block. Each day of stay counts on that day and for the 179 days after it, then stops counting. Days come back one at a time, in the order you used them. If you stay out for 90 days in a row, you can come back for a full 90 days.",
  },
  {
    question: "Which countries count toward the 90 days?",
    answer:
      "The 29 Schengen countries: Austria, Belgium, Bulgaria, Croatia, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, the Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden and Switzerland. Days in Ireland, Cyprus and the United Kingdom do not count. This list was checked against European Commission pages on 6 December 2026.",
  },
  {
    question: "Who does the 90/180-day rule apply to?",
    answer:
      "Non-EU nationals on a short stay, whether they need a visa or travel visa-free. It does not apply to citizens of EU countries, Iceland, Liechtenstein, Norway or Switzerland. If you hold a residence permit or a long-stay visa, the European Commission says you are not subject to the rule, and time spent under that permit or visa is not counted. A few older agreements between single countries work differently, so check with the embassy if one applies to you.",
  },
  {
    question: "I have a Schengen visa. Can I stay 90 days?",
    answer:
      "Not always. A short-stay visa shows its own number of days and its own validity dates on the sticker, and the number of days can be lower than 90. You have to keep to the visa and to the 90/180-day rule. This calculator, like the official one, checks the 90/180-day rule only.",
  },
  {
    question: "What does the Entry/Exit System (EES) change?",
    answer:
      "The EES is the EU system that registers non-EU nationals travelling for a short stay each time they cross an external border of the 29 participating countries. It records the date and place of each entry and exit and replaces passport stamps, which lets border authorities detect overstays automatically. The European Commission says it started on 12 October 2025 and has been fully operational since 10 April 2026. The 90/180-day rule itself did not change.",
  },
  {
    question: "Does TripCache count my Schengen days?",
    answer:
      "No. This calculator is a free tool on our site and the TripCache app does not calculate Schengen days. The app keeps the trips you add to it. Its free Basic plan, which allows up to 3 active trips at a time, includes travel history and a CSV or PDF export with a Visa / Immigration Summary, and you can import past flights from a CSV file. Those are the dates you would type into this calculator.",
  },
]

export const metadata: Metadata = createPageMetadata({
  title: "Schengen Calculator: 90/180-Day Rule Checker",
  description:
    "Free Schengen calculator for the 90/180-day rule. Enter your entry and exit dates to see days used, days left and the latest date you can stay until.",
  keywords: ["schengen calculator", "90/180 day rule calculator", "schengen 90 day calculator", "schengen visa calculator", "schengen days calculator", "90 180 rule"],
  path: PAGE_PATH,
  socialTitle: "Schengen Calculator: 90/180-Day Rule Checker | TripCache",
  socialDescription: "Add your stays in the Schengen area to see days used, days left and when an overstay would start.",
})

const MISTAKES = [
  {
    title: "Counting a fixed six months.",
    text: "The 180 days are not a calendar half-year and do not start on your first entry. They are the 180 days ending on whichever day you check.",
  },
  {
    title: "Leaving out the travel days.",
    text: "The day you enter and the day you leave both count, even if you land late at night or fly out at dawn.",
  },
  {
    title: "Expecting a short trip out to reset the count.",
    text: "Leaving for a few days only stops new days being added. Old days come back 180 days after you used them.",
  },
  {
    title: "Counting the wrong countries.",
    text: "Days in Ireland, Cyprus and the United Kingdom do not count. Days in Switzerland, Norway, Iceland and Liechtenstein do, although they are not in the EU.",
  },
  {
    title: "Counting per country.",
    text: "The 90 days cover the whole Schengen area. Thirty days in Spain and thirty in Italy are sixty days of the same allowance.",
  },
  {
    title: "Reading visa validity as days of stay.",
    text: "A visa valid for a year can still allow only 90 days in any 180, or fewer if the sticker says so.",
  },
]

function StayList({ stays }: { stays: StayInput[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {stays.map((stay, index) => (
        <Card key={stay.entry} className="p-6">
          <h3 className="font-tc-display text-[21px] font-semibold leading-snug text-tc-ink">Trip {index + 1}</h3>
          <p className="mt-3 text-tc-ink">
            <span className="block text-[13.5px] text-tc-mute">Days of stay</span>
            <span className="mt-1 block whitespace-nowrap font-tc-display text-[34px] font-semibold tabular-nums leading-none">{stayLength(stay.entry, stay.exit)}</span>
          </p>
          <p className="mt-3 text-[15px] leading-7 text-tc-mute">
            Enter {formatDay(stay.entry)}, leave {formatDay(stay.exit)}. Both dates count.
          </p>
        </Card>
      ))}
    </div>
  )
}

export default function SchengenCalculatorPage() {
  // Every number in the worked example comes from the same functions the calculator runs.
  const example = calculateSchengen(EXAMPLE.stays, EXAMPLE.reference)
  const lengths = EXAMPLE.stays.map((stay) => stayLength(stay.entry, stay.exit) ?? 0)
  const firstRun = example?.dropOffs[0]

  return (
    <ToolPage>
      <ToolSchema
        path={PAGE_PATH}
        name="Schengen calculator"
        alternateName="Schengen 90/180-day calculator"
        description="Counts days of stay in the Schengen area under the 90/180-day rule from entry and exit dates: days used, days left, overstays and the latest date a stay can run to."
        faqs={faqs}
      />

      <ToolHero
        eyebrow="Free 90/180-day rule tool"
        icon={Stamp}
        crumb="Schengen calculator"
        title="Schengen calculator for the 90/180-day rule"
        lede={
          <p>
            Add each stay in the Schengen area, past or planned, with its entry and exit dates. The calculator counts the days used in the last{" "}
            {SCHENGEN_WINDOW} days, shows how many of the {SCHENGEN_LIMIT} are left, flags the first day of an overstay and tells you the latest date you could
            stay until.
          </p>
        }
        placement="tools-schengen"
        secondary={{ href: "/blog/how-to-find-your-travel-history", label: "Find your past travel dates" }}
      />

      <ToolBody>
        <SchengenCalculator defaults={EXAMPLE} />
      </ToolBody>

      <ToolDarkBand
        title="How the 90/180 rule works"
        intro={
          <>
            <p>
              On a short stay you can spend no more than {SCHENGEN_LIMIT} days in the Schengen area in any {SCHENGEN_WINDOW}-day period. The word “any” matters: the
              period is not fixed. It is checked again for every day you are there.
            </p>
            <p className="mt-4">
              The rule comes from the Schengen Borders Code. The European Commission’s own calculator applies it the same way, and this page follows the Commission’s
              manual for that calculator.
            </p>
          </>
        }
      >
        <DarkSteps
          steps={[
            { title: "Pick a day of your stay", text: "It can be today, the day you plan to enter or the day you plan to leave." },
            { title: `Look back ${SCHENGEN_WINDOW} days`, text: `The period is that day and the ${SCHENGEN_WINDOW - 1} days before it.` },
            { title: "Count the days you were inside", text: "Count every day in any Schengen country. The entry day and the exit day both count, and a same-day visit is 1 day." },
            { title: `Compare with ${SCHENGEN_LIMIT}`, text: `${SCHENGEN_LIMIT} or fewer is within the rule for that day. Day ${SCHENGEN_LIMIT + 1} is an overstay.` },
            { title: "Repeat for the next day", text: "The period moves forward one day, so the oldest day may stop counting while the new one is added." },
          ]}
        />
        <p className="mt-4 text-[14px] leading-6 text-white/70">
          A day of stay counts on that day and for the {SCHENGEN_WINDOW - 1} days after it. That is why days “drop off” one at a time, and why {SCHENGEN_LIMIT} days
          in a row outside the area always gives you a full {SCHENGEN_LIMIT} days again.
        </p>
      </ToolDarkBand>

      {example && firstRun ? (
        <ToolSection flush>
          <ToolHeading
            title="A worked example"
            lede={`Three trips, checked on ${formatDay(EXAMPLE.reference)}, the last day of the third trip. These are the dates the calculator opens with, so you can change them and watch the numbers move.`}
          />
          <StayList stays={EXAMPLE.stays} />

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-tc-display text-[26px] font-semibold leading-tight text-tc-ink">Days used on {formatDay(EXAMPLE.reference)}</h3>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-8 text-tc-ink-2">
                The {SCHENGEN_WINDOW} days ending on {formatDay(example.windowEnd)} start on {formatDay(example.windowStart)}. Trip 1 began on{" "}
                {formatDay(EXAMPLE.stays[0].entry)}, so its first {lengths[0] - firstRun.days} days fall before the period and no longer count. The other {firstRun.days}{" "}
                still do.
              </p>
              <p className="mt-4 max-w-[62ch] rounded-[18px] border border-tc-line bg-tc-mist px-5 py-4 text-[16px] leading-8 text-tc-ink">
                <span className="tabular-nums">
                  {firstRun.days} + {lengths[1]} + {lengths[2]} = <strong>{example.used} days used</strong>
                </span>
                <br />
                <span className="tabular-nums">
                  {SCHENGEN_LIMIT} − {example.used} = <strong>{example.remaining} days left</strong>
                </span>
              </p>
            </div>
            <div>
              <h3 className="font-tc-display text-[26px] font-semibold leading-tight text-tc-ink">How long the third trip could run</h3>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-8 text-tc-ink-2">
                Longer than {example.remaining} more days. From {formatDay(firstRun.firstFree)} the remaining {firstRun.days} days of trip 1 stop counting, one each day,
                until {formatDay(firstRun.allFree)}. While that happens, each new day of stay is matched by an old day leaving the period, so the total stays at{" "}
                {example.used}. After that the {example.remaining} spare days are used up.
              </p>
              {example.stayUntil ? (
                <p className="mt-4 max-w-[62ch] rounded-[18px] border border-tc-line bg-tc-mist px-5 py-4 text-[16px] leading-8 text-tc-ink">
                  <span className="tabular-nums">
                    {firstRun.days} + {example.remaining} = {example.stayDays - 1} more days
                  </span>
                  <br />
                  Last day inside the rule: <strong>{formatDay(example.stayUntil)}</strong>. The next day would be day {SCHENGEN_LIMIT + 1}.
                </p>
              ) : null}
            </div>
          </div>
        </ToolSection>
      ) : null}

      <ToolSection tone="canvas">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <article>
            <h2 className="text-balance font-tc-display text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.08] tracking-[-0.02em] text-tc-ink">
              Common mistakes with the 90/180 rule
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {MISTAKES.map((item) => (
                <li key={item.title} className="flex gap-3 text-[15.5px] leading-7 text-tc-ink-2">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#fef3f2] text-[#b42318]" aria-hidden="true">
                    <X className="size-3" />
                  </span>
                  <span>
                    <strong className="text-tc-ink">{item.title}</strong> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article>
            <h2 className="text-balance font-tc-display text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.08] tracking-[-0.02em] text-tc-ink">
              Who the rule applies to, and where
            </h2>
            <p className="mt-4 text-[16px] leading-8 text-tc-ink-2">
              The rule covers non-EU nationals on a short stay, whether they need a short-stay visa or travel visa-free. It does not apply to EU citizens, or to citizens of
              Iceland, Liechtenstein, Norway and Switzerland, who have free-movement rights of their own. If you hold a residence permit or a long-stay visa, the European Commission says you are not subject to the rule, and days spent under that permit or visa are left
              out of the count.
            </p>
            <p className="mt-4 text-[16px] leading-8 text-tc-ink-2">
              The Schengen area has {SCHENGEN_COUNTRIES.length} countries: {SCHENGEN_COUNTRIES.slice(0, -1).join(", ")} and {SCHENGEN_COUNTRIES.at(-1)}. Bulgaria and
              Romania were the last to join, on 1 January 2025.
            </p>
            <p className="mt-4 text-[16px] leading-8 text-tc-ink-2">
              Ireland and Cyprus are in the EU but not in the Schengen area, and the United Kingdom is in neither. Days there do not count toward the {SCHENGEN_LIMIT}.
              Cyprus is preparing to join, but its internal border controls had not been lifted when this page was checked, so confirm the current list before you
              travel.
            </p>
            <p className="mt-4 text-[16px] leading-8 text-tc-ink-2">
              Since 12 October 2025 the EU’s Entry/Exit System (EES) has registered non-EU short-stay visitors at the external borders of these countries, and the
              Commission says it has been fully operational since 10 April 2026. It records the date and place of each entry and exit in place of passport stamps, so
              overstays can be detected automatically.
            </p>
            <p className="mt-6 rounded-[18px] border border-tc-line bg-white px-5 py-4 text-[15px] leading-7 text-tc-ink-2">
              <Info className="mr-1.5 inline size-4 -translate-y-px text-tc-violet" aria-hidden="true" />
              This page is general information, not legal advice. The calculator checks the 90/180-day rule only. It does not know the days on a visa sticker or any
              agreement between your country and a single Schengen country. Border officers make the decision, and the{" "}
              <a href={OFFICIAL_CALCULATOR} target="_blank" rel="noopener noreferrer" className="font-semibold text-tc-violet underline underline-offset-2">
                European Commission’s short-stay calculator
              </a>{" "}
              is the official tool. Even that one, the Commission notes, is a helping tool that gives no right to stay.
            </p>
          </article>
        </div>

        <div className="mt-14 border-t border-tc-line pt-8">
          <h2 className="font-tc-display text-[22px] font-semibold text-tc-ink">Official sources</h2>
          <p className="mt-2 text-[15px] leading-7 text-tc-ink-2">The rules, the country list and the EES dates on this page were checked against these pages on {VERIFIED}.</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {SOURCES.map((source) => (
              <li key={source.href} className="text-[14.5px] leading-6 text-tc-mute">
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 font-semibold text-tc-violet underline underline-offset-2">
                  {source.label}
                  <ExternalLink className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
                </a>
                <span className="block">{source.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </ToolSection>

      <ToolFaqSection title="Schengen 90/180 questions" intro="Short answers about counting days, the countries that count and who the rule covers." faqs={faqs} />

      <ToolRelated
        links={[
          { href: "/blog/how-to-find-your-travel-history", title: "Guide: how to find your travel history", text: "Where to look for past entry and exit dates when your own records have gaps." },
          { href: "/tools/travel-checklist", title: "Travel checklist generator", text: "Build a documents and packing checklist for the trip, then print or download it." },
          { href: "/tools/flight-arrival-time-calculator", title: "Flight time calculator", text: "Check the local arrival date of a flight. The date you land is the day your stay starts." },
        ]}
      />

      <ToolCta
        placement="tools-schengen-cta"
        title="Keep the dates you would type in here."
        text="TripCache keeps your trips and bookings in one itinerary. The free Basic plan includes travel history and a Visa / Immigration Summary export. It does not count Schengen days."
      />
      <Footer />
    </ToolPage>
  )
}
