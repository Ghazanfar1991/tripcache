import type { ReactNode } from "react"
import { Bloom } from "@/components/home/category"
import { StoreBadges } from "@/components/home/store-badges"
import { scriptFont } from "./script-font"

/**
 * The closing band every page ends on: violet field, Fraunces line, official store badges.
 * It is kept out of ./kit.tsx because it needs the script font, and client components import the kit.
 * Use it from server components only.
 */
export function CtaBand({
  title = "Put the next trip in one organized place.",
  text = "Free on iPhone and Android, with reminders, documents and exports. Add Pro for email import and live flight alerts.",
  placement,
}: {
  title?: ReactNode
  text?: ReactNode
  placement: string
}) {
  return (
    <section className="bg-white px-3 pb-16 pt-6 sm:px-5 sm:pb-24">
      <div
        data-nav-theme="dark"
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[30px] bg-[linear-gradient(150deg,#612bd3_0%,#4a1eac_60%,#2f137c_100%)] px-6 py-14 text-center text-white sm:rounded-[36px] sm:py-20"
      >
        <Bloom className="tc-drift -right-28 -top-32 size-[460px] opacity-50" color="#d82d7e" />
        <Bloom className="tc-drift-slow -bottom-40 -left-24 size-[420px] opacity-40" color="#6366f1" />
        <div className="relative mx-auto max-w-[720px]">
          <p className={`${scriptFont.variable} font-tc-script text-[clamp(34px,4vw,48px)] leading-none text-[#e4dcff]`}>Trip to</p>
          <h2 className="mt-2 text-balance font-tc-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.08] tracking-[-0.02em]">{title}</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-pretty text-[17px] leading-8 text-[#e4dcff]">{text}</p>
          <StoreBadges placement={placement} className="mt-8 justify-center" />
        </div>
      </div>
    </section>
  )
}
