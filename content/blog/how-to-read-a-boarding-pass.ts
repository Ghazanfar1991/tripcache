import type { BlogFaq, BlogFrontmatter } from "@/types/blog"

export const metadata: BlogFrontmatter = {
  slug: "how-to-read-a-boarding-pass",
  title: "How to Read a Boarding Pass: Every Code and What the Barcode Holds",
  seoTitle: "How to Read a Boarding Pass: Every Code Explained",
  excerpt:
    "What each line and code on a boarding pass means, including SEQ, SSSS, the booking reference and the ticket number, what the barcode stores, and why a photo of it shouldn't go online.",
  description:
    "What every code on a boarding pass means, from SEQ and SSSS to the booking reference, what the barcode holds, and why you shouldn't post a photo of it.",
  date: "2026-12-22",
  author: "TripCache Editorial Team",
  readTime: "10 min read",
  category: "Guide",
  image: "/blog-media/blog-cover-how-to-read-a-boarding-pass.webp",
  imageAlt: "Illustration of a blank boarding pass with a magnifying glass over its barcode and coral markers pointing to its parts",
  keywords: [
    "how to read a boarding pass",
    "boarding pass codes",
    "what does ssss mean on a boarding pass",
    "what does seq mean on a boarding pass",
    "boarding pass barcode information",
    "boarding pass sequence number",
    "is it safe to post a boarding pass",
    "how long to keep a boarding pass",
  ],
}

export const body = String.raw`# How to Read a Boarding Pass: Every Code and What the Barcode Holds

**Quick answer:** a boarding pass tells you who is flying, on which flight, and where to be and when: your name, the flight number, the date, the two airports, the boarding time, the gate, your seat and your boarding group. The codes that puzzle people are the **booking reference** (six letters and numbers), the **ticket number** (13 digits), **SEQ** (your check-in number on that flight), a **class letter**, and on US flights **TSA PreCheck** or **SSSS**. The barcode repeats most of this in one format that every airline uses. Treat the pass like a key, because your surname and booking reference open your booking on the airline's website.

## The parts of a boarding pass

Layouts differ by airline, but the same items appear on almost every pass.

| On the pass | What it means |
| --- | --- |
| **Name** | Surname first, then given name, as on the booking: SMITH/JANE. The barcode's name field is fixed at 20 characters, so a long name can appear cut off |
| **Flight** | The airline's code and the flight number, such as QF 43. "Operated by" names the airline that actually flies the plane when you booked through a partner |
| **Date** | The day and month of departure. The barcode stores it differently (see below) |
| **From and To** | Three-letter airport codes, such as SYD and MEL |
| **Boarding time** | When boarding starts. It is not the departure time, and the gate closes before departure |
| **Gate** | Where to board. It can change after the pass is issued, so check the screens |
| **Seat** | Row number and seat letter |
| **Group or zone** | Your place in the boarding order. Air Canada, for example, [prints a zone](https://www.aircanada.com/ca/en/ado/home/fly/at-the-airport/boarding-by-zone.html): 1 for business class, 2 for premium economy, 3 to 6 for everyone else |
| **Class** | One letter for your cabin or booking class, such as Y or J. Finnair [describes the booking class](https://www.finnair.com/us-en/frequently-asked-questions/bookings-and-payments/what-is-a-booking-class-and-how-can-i-check-it-when-booking-a-ticket--3041024) as a letter that affects the price and the points you earn |
| **SEQ** | Your check-in sequence number. The airline standard only requires it to be unique on that flight. It is commonly read as the order in which passengers checked in |
| **Booking reference** | Six letters and numbers. Also called a PNR, record locator or confirmation code. It opens your booking online |
| **Ticket number (ETKT)** | 13 digits. The first three identify the airline that issued the ticket |
| **Frequent flyer number (FQTV)** | Your loyalty number. Some airlines hide part of it in print |
| **TSA PreCheck** | On US flights, a mark such as TSAPRECHK, TSA PRE or TSA PreCheck. [The TSA says](https://www.tsa.gov/precheck/faq) you need it on the pass to use the PreCheck lane |
| **SSSS** | On US flights, you've been selected for extra screening (see below) |

Two of these are easy to confuse. The **booking reference** belongs to the reservation and can cover several passengers. The **ticket number** belongs to one person's ticket. Our guide to [finding an itinerary without the confirmation email](/blog/find-itinerary-without-confirmation-email) shows where each one appears and which one an airline asks for.

For how long before departure the gate closes, see [how early to get to the airport](/blog/how-early-to-get-to-the-airport).

## What SSSS means

SSSS on a boarding pass means the passenger has been chosen for enhanced security screening on a flight to, from or within the United States. The TSA's public pages don't use the letters. A TSA spokesman quoted by [Afar](https://afar.com/magazine/ssss-on-your-boarding-pass-step-this-way) gave the full name as Secondary Security Screening Selection.

How it gets onto the pass:

- **The airline sends your details to the TSA's Secure Flight program** before it issues a boarding pass. Under [49 CFR 1560.105](https://www.law.cornell.edu/cfr/text/49/1560.105), it can't issue one until the TSA replies.
- **The TSA sends back one of three results:** PreCheck, standard screening or enhanced screening.
- **For enhanced screening, the airline must mark the pass.** The same regulation requires a code on the boarding pass.

Why you might be chosen:

- **A watchlist match.** The TSA's [screening page](https://www.tsa.gov/travel/security-screening) refers to people on its Selectee List.
- **Chance.** A 2014 [Government Accountability Office report](https://www.gao.gov/assets/gao-14-531.pdf) says Secure Flight also picks passengers at random.
- **Other factors.** The [Department of Homeland Security](https://www.dhs.gov/step-1-should-i-use-dhs-trip) says many factors are considered and that they can't be disclosed for security reasons.

What to do about it:

- **Allow extra time.** The check happens at security or at the gate.
- **Expect to check in at the counter.** Being unable to print a boarding pass at a kiosk or online is one of the signs DHS lists. Our guide to [when online check-in opens](/blog/when-does-online-check-in-open) covers the other reasons online check-in can fail.
- **If it happens again and again, apply to DHS TRIP,** the department's redress program. It issues a seven-digit redress number to add to your bookings. The GAO notes that this makes selection less likely but doesn't rule it out.

## What the barcode contains

Every airline's barcode follows one standard: IATA's Bar Coded Boarding Pass, set out in Resolution 792. IATA's [implementation guide](https://www.iata.org/contentassets/1dccc9ed041b4f3bbdcf8ee8682e75c4/2021_03_02-bcbp-implementation-guide-version-7-.pdf) says the airlines adopted it in 2004 and that it replaced magnetic-stripe passes by the end of 2010.

The barcode comes in two shapes:

- **The wide one made of stacked lines** is PDF417, the default on printed passes.
- **The square ones** are Aztec, QR or Data Matrix codes. Phones use these, because PDF417 doesn't display well on a screen. Since the 2018 version of the standard, airlines may print square codes on paper too.

Whatever the shape, the content is the same plain text in a fixed order.

| Always in the barcode | Sometimes in the barcode |
| --- | --- |
| Name (20 characters) | Ticket number: a 3-digit airline code and a 10-digit serial |
| Booking reference | Frequent flyer airline and number |
| From and to airports | Bag tag numbers and baggage allowance |
| Operating airline and flight number | The marketing airline on a codeshare |
| Date of the flight, as a day of the year | The date the pass was issued |
| Cabin code | A selectee indicator for US security |
| Seat number | A fast-track entitlement |
| Check-in sequence number | A flag that your travel documents need checking |
| Passenger status | Data the airline adds for its own use |
| Whether you hold an e-ticket | A digital signature, where a security authority requires one |

The items in the left column take 60 characters for one flight. One barcode can carry up to four flights, which is why a connection sometimes prints on a single pass.

**What isn't there:** the standard has no field for a passport number, date of birth, nationality, address, phone number, email or payment card. One field is left for each airline to use as it likes, so nobody outside the airline can say exactly what it holds. IATA's own examples for that field are a loyalty tier and passenger preferences.

### The date has no year

The barcode stores the flight date as a three-digit day of the year, which the industry calls a Julian date. IATA's example is 226 for August 14. December 23 is day 357, or 358 in a leap year.

There's no year in it. Anything that reads the barcode, a gate scanner or an app, has to work out the year from today's date.

## Why you shouldn't post a photo of it

The barcode and the printed codes are enough to get into your booking. Three documented cases:

- **2015.** Security writer Brian Krebs [described a reader](https://krebsonsecurity.com/2015/10/whats-in-a-boarding-pass-barcode-a-lot/) who decoded the barcode in a friend's Facebook photo with a free website. It gave the name, frequent flyer number and record locator. On the airline's site, those showed the friend's future flights and phone number, and allowed seat changes and cancellations.
- **2017.** In a [follow-up](https://krebsonsecurity.com/2017/08/why-its-still-a-bad-idea-to-post-or-trash-your-airline-boarding-pass/), a researcher used the booking code and surname from a pass posted on Instagram to open the booking, where the passport number and date of birth could be viewed and edited.
- **2020.** Alex Hope [found a former Australian prime minister's passport number](https://mango.pdf.zone/finding-former-australian-prime-minister-tony-abbotts-passport-number-on-instagram/) after he posted a boarding pass and baggage receipt. The booking reference on the receipt, with the surname, logged in to the airline's manage-booking page. Qantas told [SBS](https://www.sbs.com.au/news/the-feed/what-have-i-done-australian-hacker-obtains-tony-abbott-s-passport-and-phone-number-from-a-boarding-pass), "Our standard advice to customers is not to post pictures of the boarding pass."

In each case the passport details came from the airline's website, not from the barcode. The pass supplied the two things the website asks for: a surname and a booking reference.

What to do instead:

- **Don't post a boarding pass or a bag tag receipt.** Both carry the booking reference.
- **If you must share one, cover four things:** the barcode, the booking reference, the ticket number and the frequent flyer number.
- **Don't leave a paper pass** in the seat pocket or an airport bin. Take it home and shred it.
- **Use a mobile pass** when the airline offers one. There's no paper to lose.

## How long to keep a boarding pass

Longer than the flight. A pass is proof that you travelled.

- **Until your miles appear.** Air Canada's Aeroplan [suggests keeping boarding passes](https://www.aircanada.com/ca/en/aco/home/aeroplan/your-aeroplan/missing-transactions.html) for up to 6 months, and asks you to wait 14 days before claiming missing points. Virgin Australia's Velocity takes claims for flights in the last 6 months and asks for the flight number and date from your pass or e-ticket.
- **Until a complaint or claim is settled.** The UK Civil Aviation Authority [asks for copies](https://www.caa.co.uk/passengers-and-public/resolving-travel-problems/how-the-caa-can-help/tips-on-complaining/) of tickets, boarding cards and booking confirmations when you complain about a flight. In the EU, the Court of Justice held in case C-20/24 that a boarding pass proves the airline accepted and registered your reservation, as the European Consumer Centre in the Netherlands [reported in March 2025](https://www.eccnederland.nl/en/news/court-justice-boarding-pass-proves-flight-reservation).
- **For your records.** Expense claims and visa or citizenship forms can ask you to show where you were and when. The US citizenship form, for example, asks for [every trip abroad in the last five years](/blog/n-400-trips-outside-the-us).

If your flight was disrupted, the pass belongs with the evidence described in our guides to [cancelled flights](/blog/flight-cancelled-what-are-my-rights) and [lost luggage](/blog/lost-luggage-what-to-do). A digital copy does the job, so you can still shred the paper one.

## Scan it into TripCache

TripCache reads the same barcode. On the free Basic plan you can:

- **Scan a boarding pass** to add the flight to a trip, or to update a flight you already saved. It reads QR, PDF417 and Aztec codes.
- **Keep a copy of the pass with the trip** in the document vault, under an optional PIN with Face ID or fingerprint unlock. The lock is an app lock on your phone, not encryption.
- **Open the trip offline,** including its saved documents.

![TripCache flight detail for a Sydney to Melbourne flight, showing boarding time, gate and terminal with a Documents section for tickets and boarding passes](/app-ui-flight-detail.webp 1322x2720 "A flight in TripCache: boarding time, gate and terminal, with tickets and boarding passes kept under Documents.")

A printed gate can be out of date by the time you reach the airport. TripCache Pro adds live flight-status alerts, including gate and terminal changes, for supported flights. The data comes from a third-party provider and coverage varies, so the airline's screens are still the final word.

Review what the scan filled in before you rely on it, and keep the airline's own pass for boarding. See how to [keep travel documents available offline](/blog/save-travel-documents-offline).

## Conclusion

Most of a boarding pass is what it looks like: flight, seat, gate and time. The codes worth knowing are the booking reference and ticket number, which identify you to the airline, SEQ, which is your check-in number on that flight, and SSSS, which means extra screening on a US flight. The barcode holds your name and booking reference, so keep the pass off social media and out of the seat pocket.

To keep each pass with the trip it belongs to, [download TripCache](/download) and scan the next one.
`

export const faq: BlogFaq[] = [
  {
    question: "What does SEQ mean on a boarding pass?",
    answer:
      "SEQ is the check-in sequence number: a number that identifies you among the passengers on that flight. The airline standard only requires it to be unique on the flight. It is commonly read as the order in which passengers checked in.",
  },
  {
    question: "What does SSSS mean on a boarding pass?",
    answer:
      "SSSS means the passenger has been selected for enhanced security screening on a flight to, from or within the United States. A TSA spokesman has given the full name as Secondary Security Screening Selection. Selection can follow a watchlist match or be random. If it keeps happening, the DHS TRIP redress program is the place to apply.",
  },
  {
    question: "Is my passport number in the boarding pass barcode?",
    answer:
      "Not as a standard field. The airline standard for the barcode has no field for a passport number, date of birth, address or payment card. It does hold your name and booking reference, and those two can open your booking on the airline's website, where passport details may be stored.",
  },
  {
    question: "Is it safe to post a photo of my boarding pass?",
    answer:
      "No. The barcode and the printed booking reference, with your surname, can be enough to open your booking online, change seats or cancel flights. If you share a photo, cover the barcode, the booking reference, the ticket number and the frequent flyer number.",
  },
  {
    question: "What is the six-character code on my boarding pass?",
    answer:
      "It is the booking reference, also called a PNR, record locator or confirmation code. It identifies your reservation, and airlines ask for it with your surname when you manage a booking or check in online. The 13-digit number is the ticket number.",
  },
  {
    question: "How long should I keep my boarding pass?",
    answer:
      "Keep it until your miles have posted and any claim is settled. Air Canada's Aeroplan suggests keeping boarding passes for up to 6 months. If the flight was delayed or cancelled or a bag went missing, keep a copy with your claim. A digital copy is enough, so the paper pass can be shredded.",
  },
  {
    question: "Why do some boarding passes have a square barcode and others a wide one?",
    answer:
      "Both carry the same data. The wide one is a PDF417 code, the default on printed passes. Square Aztec, QR or Data Matrix codes are used on phones because they display better on a screen, and since 2018 airlines may print them on paper too.",
  },
]
