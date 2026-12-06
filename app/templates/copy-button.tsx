"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

type CopyState = "idle" | "copied" | "failed"

/** Older browsers and non-secure contexts: copy through a hidden textarea. */
function copyWithSelection(text: string) {
  const area = document.createElement("textarea")
  area.value = text
  area.setAttribute("readonly", "")
  area.style.position = "fixed"
  area.style.opacity = "0"
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand("copy")
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

/** Copies `text` to the clipboard. The button label changes to "Copied" and a status line announces it. */
export function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const [state, setState] = useState<CopyState>("idle")
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(text)
      ok = true
    } catch {
      ok = copyWithSelection(text)
    }
    setState(ok ? "copied" : "failed")
    window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setState("idle"), 2500)
  }

  const Icon = state === "copied" ? Check : Copy

  return (
    <span className={`inline-flex ${className}`}>
      <button
        type="button"
        onClick={copy}
        className="tc-press inline-flex h-11 items-center justify-center gap-2 rounded-[12px] border border-tc-line bg-white px-5 text-[14.5px] font-semibold text-tc-ink transition-colors duration-200 hover:bg-tc-mist"
      >
        <Icon className={`size-4 ${state === "copied" ? "text-[#067647]" : "text-tc-violet"}`} aria-hidden="true" />
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Copied to the clipboard." : state === "failed" ? "Copying did not work. Select the text and copy it by hand." : ""}
      </span>
    </span>
  )
}
