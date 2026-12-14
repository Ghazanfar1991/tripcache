import type { BlogFaq, BlogFrontmatter } from "@/types/blog"

export const metadata: BlogFrontmatter = {
  slug: "find-itinerary-without-confirmation-email",
  title: "How to Find Your Itinerary Without the Confirmation Email (Expedia, Airlines and More)",
  seoTitle: "Find Your Itinerary Without the Confirmation Email",
  excerpt:
    "Lost the email with your booking? Here's how to get your itinerary back from Expedia, Booking.com, Priceline, Trip.com and the big airlines, what each lookup asks for, and what to do if you don't have the confirmation number either.",
  description:
    "Lost your booking email? How to find your itinerary on Expedia, Booking.com, United, Delta, American, BA and Qantas, even without a confirmation number.",
  date: "2026-12-14",
  author: "TripCache Editorial Team",
  readTime: "8 min read",
  category: "Guide",
  image: "/blog-media/blog-cover-find-itinerary-without-email.webp",
  imageAlt:
    "Cut-paper illustration of a magnifying glass over a stack of envelopes revealing an itinerary card, with a trail of map pins leading to an open travel folder",
  keywords: [
    "find itinerary without confirmation email",
    "expedia itinerary without email",
    "find my flight booking without confirmation number",
    "lost flight confirmation email",
    "booking reference vs ticket number",
    "resend booking confirmation",
  ],
}

export const body = String.raw`# How to Find Your Itinerary Without the Confirmation Email

**Quick answer:** go back to **where you booked**. Sign in to your account there and open your trips, or use the site's "find your booking" page to have the confirmation resent to the email address you booked with. For a flight booked directly with an airline, its "manage booking" page needs your **booking reference and last name**; if you've lost the reference, United, Delta and American also accept your **13-digit ticket number**. If you booked through a travel site or agent, the airline will usually send you back to them.

Before anything else, search your inbox again, including spam, junk and promotions, and any second email address you might have used. Most "lost" confirmations are in a folder you didn't check.

## Booking reference, itinerary number or ticket number?

Three different numbers get called "confirmation", and each lookup asks for a specific one.

| Number | What it looks like | Who issues it | Where you'll find it |
|---|---|---|---|
| **Booking reference** (also PNR, record locator, confirmation code) | 6 letters and numbers, such as L84RTL | The airline | Confirmation email, boarding pass, airline app |
| **E-ticket number** | 13 digits starting with the airline's 3-digit code: 001 American, 006 Delta, 016 United, 081 Qantas | The airline, once the ticket is paid | E-ticket receipt, sometimes your card statement |
| **Itinerary or trip number** | Longer, numbers only | The travel site, such as Expedia | The travel site's confirmation email and account |

If you booked through a travel site, you'll have both its itinerary number and the airline's 6-character booking reference. Expedia notes that you need the airline's code, not Expedia's, to check in with the airline.

## Expedia and Hotels.com

- **Signed in when you booked?** Sign in and open **Trips**. Every booking on the account is there, and you can email or print the itinerary from it.
- **Booked as a guest?** Use **Find your booking** (expedia.com/trips/booking-search), which asks for your email address and itinerary number.
- **Don't have the itinerary number either?** Follow **"Forgot your itinerary number?"**, enter the email address you booked with, and Expedia resends the itinerary to it.

Every Expedia guest lookup goes through the booking email address; there's no lookup by name or card. If you can't get into that inbox, contact Expedia support. Expedia also says the confirmation can take up to 24 hours to arrive, and that changes you make directly with an airline won't show on your Expedia itinerary. Hotels.com uses the same find-your-booking form.

## Booking.com

Booking.com's help page has a **resend confirmation** form: enter the email address you booked with and it sends the confirmation again (for stays). If you have the confirmation number, you can also look up a booking without an account from its help pages. Otherwise, sign in and the booking is under your bookings.

## Priceline and Trip.com

- **Priceline:** "Find My Trip" accepts the **email address or mobile number** you booked with and sends you a 6-digit code. It works for flights, hotels, cars and packages.
- **Trip.com:** the order search page offers **search with email**, which sends a verification code, or **search with PIN**, using your booking number and a 4-digit PIN.

## Airlines

| Airline | What "manage booking" asks for | No booking reference? |
|---|---|---|
| **United** | Confirmation number and last name, or sign in to MileagePlus | You can check in with your 13-digit ticket number starting 016. Receipts can be looked up by ticket number and name. |
| **Delta** | Confirmation number or ticket number, plus first and last name | Use the ticket number (13 digits, starting 006). |
| **American** | Last name, confirmation code or ticket number, and date of birth | AAdvantage members can sign in and open Your trips. American says the ticket number is in your booking or cancellation email, or on your credit card statement. |
| **British Airways** | Booking reference and last name | Executive Club members can see bookings when logged in. Otherwise BA says to contact whoever sold you the ticket. |
| **Qantas** | Booking reference and last name | Frequent Flyers can log in and open My bookings. Third-party bookings: ask the agent or travel site for the Qantas reference. |

Two details save time. Qantas booking references never contain a zero or a one, so an "O" is always the letter. And Delta notes that bag receipt numbers start 00682, so don't mistake one for a ticket number.

If you booked through a travel agent or a site like Expedia, the airline may show you only part of the trip, or ask you to go back to the agent. The agent's own reference is the one that finds the whole booking.

## Other places your booking might be

- **Your calendar.** If you use Gmail, Google Calendar can add flights, hotels and restaurant bookings it finds in your email automatically when "events from Gmail" is turned on. The event often carries the booking details.
- **Your card statement.** The charge shows who sold you the trip, which tells you where to look. For some airline tickets, the ticket number appears too.
- **The airline or hotel app.** If you were signed in to a loyalty account when you booked, the trip is usually already in the app.
- **Your travel companions.** On a group booking, the confirmation went to whoever paid.
- **Downloads and screenshots.** Look for a PDF e-ticket or a screenshot of the confirmation page.

## If none of that works

Call the company you booked with. Have ready: every traveller's full name as booked, the travel dates and route, the email and phone number you might have used, and the card you paid with. For an airline booking made through an agent or travel site, call them first; airlines can't always see the payment details of a booking they didn't sell.

## So it doesn't happen again

The confirmation email is easy to lose because it's one email among thousands. Once you find it:

1. **Write down the booking reference** in a place you'll look on the day, not just in your inbox.
2. **Save the PDF e-ticket or confirmation** where it opens offline.
3. **Keep all of a trip's bookings together**: flight, hotel, car and transfers, in date order.

![TripCache's Drafts screen showing a Thai Airways flight from Islamabad to Sydney drafted from a forwarded e-ticket receipt, with the booking reference, baggage allowance and price](/app-screenshot-drafts.webp 1250x2700 "A forwarded e-ticket receipt drafted into a trip in TripCache, with the booking reference pulled out")

In TripCache, each trip keeps its bookings in time order with the reference, documents and deadlines attached, and it all opens without a signal. In the free Basic plan you add bookings by hand, scan a boarding pass, and store the PDF or screenshot with the booking. With Pro you can forward the confirmation email the moment you find it, and TripCache drafts the booking, booking reference included, for you to review. Review the draft against the email before you rely on it.

For more on keeping the emails themselves in order, see [how to organize travel confirmation emails](/blog/organize-travel-confirmation-emails-2026). If the booking you found is a hotel with free cancellation, the [hotel cancellation deadline calculator](/tools/hotel-cancellation-deadline-calculator) turns its policy into an exact date.

## Conclusion

Your booking almost always still exists. Go back to the site or airline you booked with, sign in or use its lookup, and have the confirmation resent. Without a reference, airlines can usually find a ticket by its 13-digit number. Once you have it, keep the reference and the PDF somewhere you'll actually look on the day.

To keep every booking reference and confirmation for a trip in one place, [download TripCache](/download).
`

export const faq: BlogFaq[] = [
  {
    question: "How do I find my Expedia itinerary without the confirmation email?",
    answer:
      "If you booked while signed in, sign in and open Trips. If you booked as a guest, use Expedia's Find your booking page with your email and itinerary number, or choose Forgot your itinerary number and Expedia will resend the itinerary to the email address you booked with. If you can't access that inbox, contact Expedia support.",
  },
  {
    question: "Can I find my flight booking without a confirmation number?",
    answer:
      "Often, yes. Delta and American let you look up a trip with your 13-digit ticket number instead, and United lets you check in with it. If you have a frequent flyer account, sign in and your trips are listed. Otherwise, contact the airline or the site you booked through with your name, travel dates and route.",
  },
  {
    question: "What is the difference between a booking reference and a ticket number?",
    answer:
      "A booking reference, also called a PNR or record locator, is a 6-character code for your reservation. A ticket number is 13 digits and starts with the airline's 3-digit code, such as 006 for Delta or 016 for United. It's issued once the ticket is paid for.",
  },
  {
    question: "How do I get a booking confirmation email resent?",
    answer:
      "Use the resend option on the site you booked with. Expedia's Forgot your itinerary number link and Booking.com's resend confirmation form both send it to the email address you booked with. Check spam and promotions folders first, and allow up to 24 hours for some sites.",
  },
  {
    question: "Can I look up a flight with just my name?",
    answer:
      "Not online. Airline manage-booking pages need a booking reference or ticket number as well as your name, and American also asks for your date of birth. With only your name, call the airline or the travel site you booked with and give them your travel dates and route.",
  },
  {
    question: "Why does the airline not show my Expedia booking?",
    answer:
      "Bookings made through a travel site have the site's itinerary number and a separate airline booking reference. Use the airline's 6-character reference on the airline's site. Some airlines only show part of an agency booking, so the travel site remains the place to manage the whole trip.",
  },
]
