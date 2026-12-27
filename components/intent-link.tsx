"use client"

import NextLink from "next/link"
import { useState, type ComponentProps } from "react"

/**
 * next/link that downloads the target page when someone points at, touches or
 * focuses the link, instead of as soon as the link scrolls into view.
 *
 * The default downloads every visible link: one scroll through the blog index
 * pulled 30+ pages (about 2.7 MB) that nobody opened, and each of those counts
 * towards Vercel's ISR Reads and Fast Origin Transfer limits.
 */
export default function IntentLink({ onPointerEnter, onFocus, ...props }: Omit<ComponentProps<typeof NextLink>, "prefetch">) {
  const [intent, setIntent] = useState(false)

  return (
    <NextLink
      {...props}
      prefetch={intent ? null : false}
      onPointerEnter={(event) => {
        setIntent(true)
        onPointerEnter?.(event)
      }}
      onFocus={(event) => {
        setIntent(true)
        onFocus?.(event)
      }}
    />
  )
}
