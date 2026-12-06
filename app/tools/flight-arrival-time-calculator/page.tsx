import "../../secondary.css"
import "../tools.css"

import type { Metadata } from "next"
import { PlaneLanding } from "lucide-react"

import { Footer } from "@/components/footer"
import { FlightArrivalCalculator } from "@/components/seo/flight-arrival-calculator"
import { DarkSteps, ToolBody, ToolCta, ToolDarkBand, ToolFaqSection, ToolHero, ToolPage, ToolRelated, ToolSchema, ToolSection, ToolHeading, type ToolFaq } from "@/components/seo/tool-page"
import { getAirport } from "@/lib/airports"
import { calculateArrival, formatDuration, formatIn, zoneAbbreviation, type Place } from "@/lib/flight-time"
import { createPageMetadata } from "@/lib/seo-metadata"

const PAGE_PATH = "/tools/flight-arrival-time-calculator"

/** The worked example: an overnight trans-Pacific flight that lands "before" it left. */
const EXAMPLE = { from: "SYD", to: "LAX", date: "2026-12-18", time: "21:30", hours: 13, minutes: 50 }

/**
 * Worked answers for the question-style searches this page is shown for
 * ("a flight departs at 19:30 AEST and takes 11 hours 45 minutes..."). Static on purpose:
 * each one states the offsets it uses, so it stays true whatever the date.
 */
const WORKED: { question: string; steps: string; answer: string }[] = [
  {
    question: "A flight departs at 11:50 pm and takes 8 hours. Same time zone.",
    steps: "11:50 pm + 8 h = 7:50 am. No time difference to apply.",
    answer: "7:50 am the next day",
  },
  {
    question: "A flight departs at 9:10 am and takes 3 hours 55 minutes. The destination is 1 hour ahead.",
    steps: "9:10 am + 3 h 55 min = 1:05 pm at the origin. Add 1 hour.",
    answer: "2:05 pm local time, same day",
  },
  {
    question: "A flight leaves Darwin at 10:42 am and takes 4 hours 10 minutes to Brisbane.",
    steps: "10:42 am + 4 h 10 min = 2:52 pm Darwin time (UTC+9:30). Brisbane (UTC+10) is 30 minutes ahead.",
    answer: "3:22 pm Brisbane time, same day",
  },
  {
    question: "A flight departs Sydney for Beijing at 19:30 AEST and takes 11 hours 45 minutes.",
    steps: "19:30 + 11 h 45 min = 07:15 AEST the next day. Beijing (UTC+8) is 2 hours behind AEST (UTC+10).",
    answer: "05:15 Beijing time, the next day",
  },
  {
    question: "A flight departs for Dubai at 20:05 AEST and takes 14 hours 15 minutes.",
    steps: "20:05 + 14 h 15 min = 10:20 AEST the next day. Dubai (UTC+4) is 6 hours behind AEST.",
    answer: "04:20 Dubai time, the next day",
  },
  {
    question: "A flight departs for London at 19:45 AEST and takes 16 hours 30 minutes.",
    steps: "19:45 + 16 h 30 min = 12:15 AEST the next day. London is 10 hours behind AEST on GMT, 9 hours behind on British Summer Time.",
    answer: "02:15 GMT the next day (03:15 during British Summer Time)",
  },
  {
    question: "A flight leaves Auckland at 3:00 pm and takes 12 hours to Los Angeles.",
    steps: "3:00 pm + 12 h = 3:00 am the next day in Auckland. Los Angeles is 21 hours behind during the New Zealand summer (NZDT and PST), 19 hours behind in the New Zealand winter (NZST and PDT).",
    answer: "6:00 am the same calendar day you left (8:00 am in the New Zealand winter)",
  },
]

const faqs: ToolFaq[] = [
  {
    question: "How do I calculate my flight's arrival time?",
    answer:
      "Add the flight duration to the departure time, then convert the result into the arrival airport's time zone. The calculator does both steps for you, including any daylight-saving change on that date.",
  },
  {
    question: "How long is my flight? Can the calculator estimate flight time?",
    answer:
      "Yes. If you don't have the duration from your ticket, the calculator estimates flight time from the great-circle distance between the two airports, a typical jet cruising speed and time for taxi, climb and descent. Winds, routing and airline schedules change real durations, so use the scheduled duration on your ticket when you have it.",
  },
  {
    question: "Why does my flight land on a different day, or even the day before?",
    answer:
      "Flights that cross several time zones can land on the next calendar day. Flying east across the International Date Line, for example from Sydney to Los Angeles, can land on the same date or a date that looks earlier than departure, because the arrival city is many hours behind.",
  },
  {
    question: "A flight departs at 11:50 pm and takes 8 hours. What time does it land?",
    answer:
      "At 7:50 am the next day in the departure city's time. If the destination is in another time zone, add the hours it is ahead or subtract the hours it is behind. One hour ahead gives 8:50 am local time; two hours behind gives 5:50 am.",
  },
  {
    question: "Do I add or subtract the time difference?",
    answer:
      "Add it when the destination is ahead of the departure city, which is usually when you fly east. Subtract it when the destination is behind, usually when you fly west. Work out the landing time in the departure city's time first, then apply the difference once.",
  },
  {
    question: "Are the times on my ticket local time?",
    answer:
      "Yes. Airlines publish each departure and arrival time in the local time of that airport, which is why the arrival time can look shorter or longer than the actual flight.",
  },
  {
    question: "Does the calculator account for daylight saving time?",
    answer:
      "Yes. Each airport uses its own time zone from the airport database, and the offset is worked out for the specific departure date, so seasonal clock changes are included.",
  },
  {
    question: "Can TripCache keep track of this for me?",
    answer:
      "Yes. Add the flight to a trip in the free TripCache app and it keeps the local departure and arrival times in your itinerary. TripCache Pro can also import flights from forwarded booking confirmations and send live flight-status alerts where the data provider covers your flight. The airline remains the source of truth for the final schedule.",
  },
]

export const metadata: Metadata = createPageMetadata({
  title: "Flight Time Calculator: What Time Will You Land?",
  description:
    "Free flight time calculator. Enter the departure time and flight duration to see what time you land in local time, with time zones and +1 day changes.",
  keywords: [
    "flight time calculator",
    "flight time estimator",
    "flight arrival time calculator",
    "arrival time calculator",
    "flight time zone calculator",
    "what time will I land",
  ],
  path: PAGE_PATH,
  socialTitle: "Flight Time Calculator: When Will You Land? | TripCache",
  socialDescription: "See your flight's local arrival time, date change and time difference, with every airport's time zone built in.",
})

export default function FlightArrivalTimeCalculatorPage() {
  const from = getAirport(EXAMPLE.from) as Place
  const to = getAirport(EXAMPLE.to) as Place
  const duration = EXAMPLE.hours * 60 + EXAMPLE.minutes
  const example = calculateArrival(from, to, EXAMPLE.date, EXAMPLE.time, duration)

  const fmt = (date: Date, zone: string) =>
    `${formatIn(date, zone, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })} ${zoneAbbreviation(date, zone)}`

  return (
    <ToolPage>
      <ToolSchema
        path={PAGE_PATH}
        name="Flight time and arrival time calculator"
        description="Estimates flight time between two airports and converts the arrival into local time, with the date change and time difference."
        faqs={faqs}
      />

      <ToolHero
        eyebrow="Free flight time tool"
        icon={PlaneLanding}
        crumb="Flight time calculator"
        title="Flight time calculator: when will you land?"
        lede={
          <p>
            Find out exactly when you land, in local time. Enter the airports, your departure time and the flight duration, or use
            the built-in flight time estimate, to see the arrival date and time, the time difference, and whether you land a day
            later or earlier.
          </p>
        }
        placement="tools-flight-arrival"
        secondary={{ href: "/blog/flight-time-zones-arrival-date", label: "Read the time zone guide" }}
      />

      <ToolBody>
        <FlightArrivalCalculator
          defaults={{ from, to, date: EXAMPLE.date, time: EXAMPLE.time, hours: EXAMPLE.hours, minutes: EXAMPLE.minutes }}
        />
      </ToolBody>

      {example ? (
        <ToolDarkBand
          eyebrow="Worked example"
          title="The flight that lands before it leaves"
          intro={<p>Sydney to Los Angeles crosses the International Date Line heading east, so the arrival clock jumps back almost a full day.</p>}
        >
          <DarkSteps
            steps={[
              { text: `Departure from Sydney (SYD): ${fmt(example.departure, from.tz)}.` },
              { text: `Flight duration: ${formatDuration(duration)}, so the flight lands ${formatDuration(duration)} later in real time.` },
              { text: `Los Angeles is ${formatDuration(Math.abs(example.zoneDifferenceMinutes))} behind Sydney on that date.` },
              { text: `Local arrival in Los Angeles (LAX): ${fmt(example.arrival, to.tz)}, earlier on the clock than when you took off.` },
            ]}
          />
        </ToolDarkBand>
      ) : null}

      <ToolSection flush id="worked-examples">
        <ToolHeading
          title="Arrival time, worked out by hand"
          lede="The method is two steps: add the flight time to the departure time, then move the result by the time difference. Add the difference if the destination is ahead, subtract it if it is behind."
        />
        <ol className="mt-10 grid gap-4 lg:grid-cols-2">
          {WORKED.map((item) => (
            <li key={item.question} className="flex flex-col rounded-[22px] border border-tc-line bg-white p-5 sm:p-6">
              <h3 className="font-tc-display text-[18px] font-semibold leading-snug text-tc-ink">{item.question}</h3>
              <p className="mt-2 text-[15px] leading-7 text-tc-mute">{item.steps}</p>
              <p className="mt-auto pt-4 text-[15.5px] font-semibold leading-6 text-tc-ink">
                <span className="text-tc-violet">Lands:</span> {item.answer}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[74ch] text-[14.5px] leading-7 text-tc-mute">
          AEST is UTC+10. Sydney and Melbourne move to AEDT (UTC+11) in the southern summer, so for a real flight on a real date, put the
          airports into the calculator above. It uses the right offset for that day at both ends.
        </p>
      </ToolSection>

      <ToolFaqSection title="Flight time zone questions" intro="Short answers about local times, date changes and flight time estimates." faqs={faqs} />

      <ToolRelated
        links={[
          { href: "/blog/flight-time-zones-arrival-date", title: "Guide: flight times across time zones", text: "The step-by-step method with overnight and +1 day examples." },
          { href: "/tools/jet-lag-calculator", title: "Jet lag calculator", text: "See how long jet lag will last and get a day-by-day sleep plan." },
          { href: "/tools/layover-calculator", title: "Layover calculator", text: "Check whether a connection leaves enough time at the airport." },
        ]}
      />

      <ToolCta
        placement="tools-flight-arrival-cta"
        title="Keep every local time in one trip."
        text="TripCache keeps departures and arrivals in local time inside your itinerary. Free on iPhone and Android; Pro adds email import and live flight-status alerts."
      />
      <Footer />
    </ToolPage>
  )
}
