import { StoreBadges } from "@/components/home/store-badges"

/**
 * The app prompt inside a calculator's result card: shown only once there is a result,
 * so it reaches people who have just worked out something about a real trip.
 * Clicks are measured by StoreLinkAnalytics through `data-store-placement`.
 */
export function ResultSavePrompt({ placement, title, text }: { placement: string; title: string; text: string }) {
  return (
    <aside
      aria-label="Save this in TripCache"
      className="mt-5 flex flex-col gap-3.5 rounded-[18px] bg-tc-violet-soft px-4 py-4 sm:px-5 print:hidden"
    >
      <div className="min-w-0">
        <p className="font-tc-display text-[17px] font-semibold leading-snug text-tc-ink">{title}</p>
        <p className="mt-1 max-w-[60ch] text-[14px] leading-6 text-tc-mute">{text}</p>
      </div>
      <StoreBadges placement={placement} className="gap-2!" badgeClassName="h-10" />
    </aside>
  )
}
