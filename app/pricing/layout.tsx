import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = createPageMetadata({
  title: "Travel App Pricing",
  description:
    "TripCache Basic is free. Pro adds email import, live flight alerts and ChatGPT or Claude access from $5.99/month. Or pay once: Lifetime is $99.99 with no subscription.",
  path: "/pricing",
})

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children
}
