"use client"

import { ResultSavePrompt } from "@/components/seo/result-save-prompt"
import { CalendarDays, Info, Plus, RotateCcw, Stamp, Trash2, TriangleAlert } from "lucide-react"
import { useId, useRef, useState, useSyncExternalStore } from "react"

import { cx } from "@/components/site/kit"
import { DepartureBoard } from "@/components/site/tools-departure-board"
import { calculateSchengen, formatDay, planEntry, SCHENGEN_LIMIT, SCHENGEN_WINDOW, STAY_ERRORS, toDay, type StayInput } from "@/lib/schengen"

const FIELD =
  "h-12 w-full min-w-0 rounded-[12px] border border-tc-line bg-tc-mist px-3 text-[15.5px] text-tc-ink outline-none transition-[border-color,box-shadow,background-color] placeholder:text-tc-mute focus:border-tc-violet focus:bg-white focus:shadow-[0_0_0_4px_rgba(97,43,211,0.14)]"
const FIELD_ERROR = "border-[#d92d20] bg-[#fef3f2] focus:border-[#d92d20] focus:shadow-[0_0_0_4px_rgba(217,45,32,0.14)]"
const LABEL = "mb-1.5 block text-[13.5px] font-semibold text-tc-ink"
const SMALL_BUTTON =
  "tc-press inline-flex min-h-10 items-center gap-1.5 rounded-[10px] border border-tc-line bg-white px-3 text-[13.5px] font-semibold text-tc-ink hover:bg-tc-mist"

const OFFICIAL_CALCULATOR = "https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en"

const STATUS = {
  ok: { label: "Within the rule", board: "WITHIN THE RULE", ink: "#067647", soft: "#e8f8f0", solid: "#12b76a" },
  full: { label: "No days left", board: "NO DAYS LEFT", ink: "#b54708", soft: "#fff5d6", solid: "#f59e0b" },
  over: { label: "Overstay", board: "OVERSTAY", ink: "#b42318", soft: "#fef3f2", solid: "#d92d20" },
} as const

type Row = StayInput & { id: number }

/** The visitor's own calendar date, as `YYYY-MM-DD`. Local on purpose: "today" is the date on their phone. */
function localToday() {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, "0")
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

const subscribeNever = () => () => {}

const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`

export type SchengenDefaults = {
  /** Example stays shown on first paint. */
  stays: StayInput[]
  /** The date checked in the server-rendered HTML; the browser replaces it with today's date. */
  reference: string
}

export function SchengenCalculator({ defaults }: { defaults: SchengenDefaults }) {
  const formId = useId()
  const nextId = useRef(defaults.stays.length)
  const [rows, setRows] = useState<Row[]>(() => defaults.stays.map((stay, index) => ({ ...stay, id: index })))
  const [focusRow, setFocusRow] = useState<number | null>(null)
  const [chosenReference, setChosenReference] = useState<string | null>(null)
  const [planDate, setPlanDate] = useState("")

  // Server HTML uses the example date; after hydration the check runs on the visitor's own date.
  const today = useSyncExternalStore(subscribeNever, localToday, () => defaults.reference)
  const reference = chosenReference ?? today

  const result = calculateSchengen(rows, reference)
  const plan = planDate && result ? planEntry(rows, planDate, reference) : null
  const planInvalid = planDate !== "" && toDay(planDate) === null

  const update = (id: number, patch: Partial<StayInput>) => setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)))
  const remove = (id: number) => setRows((current) => current.filter((row) => row.id !== id))
  const add = () => {
    const id = nextId.current
    nextId.current += 1
    setRows((current) => [...current, { id, entry: "", exit: "" }])
    setFocusRow(id)
  }
  const clear = () => {
    const id = nextId.current
    nextId.current += 1
    setRows([{ id, entry: "", exit: "" }])
    setPlanDate("")
    setFocusRow(id)
  }

  const status = result ? (result.overstay ? STATUS.over : result.remaining === 0 ? STATUS.full : STATUS.ok) : null
  const errorCount = result ? result.stays.filter((stay) => stay.error).length : 0
  const usedPct = result ? Math.min(100, (result.used / SCHENGEN_LIMIT) * 100) : 0

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      {/* Inputs */}
      <form
        className="relative self-start rounded-[26px] border border-tc-line bg-white p-5 shadow-[0_1px_2px_rgba(14,14,14,0.04),0_30px_60px_-44px_rgba(45,27,87,0.45)] sm:p-7"
        onSubmit={(event) => event.preventDefault()}
        aria-label="Schengen stays"
        noValidate
      >
        <div>
          <label htmlFor={`${formId}-reference`} className={cx(LABEL, "flex items-center gap-1.5")}>
            <CalendarDays className="size-4 text-tc-violet" aria-hidden="true" />
            Date to check
          </label>
          <div className="flex gap-2">
            <input
              id={`${formId}-reference`}
              type="date"
              className={cx(FIELD, "tct-field", !result && FIELD_ERROR)}
              value={reference}
              onChange={(event) => setChosenReference(event.target.value)}
              aria-describedby={`${formId}-reference-hint`}
              aria-invalid={!result}
              required
            />
            <button type="button" className={cx(SMALL_BUTTON, "h-12 shrink-0")} onClick={() => setChosenReference(null)} disabled={chosenReference === null || chosenReference === today}>
              Today
            </button>
          </div>
          <p id={`${formId}-reference-hint`} className="mt-1.5 text-[12.5px] leading-5 text-tc-mute">
            Starts on today’s date. The calculator counts the {SCHENGEN_WINDOW} days that end on this date. Pick a future date to check a plan.
          </p>
        </div>

        <div className="mt-6 border-t border-tc-line pt-6">
          <h2 className="flex items-center gap-1.5 text-[15px] font-semibold text-tc-ink">
            <Stamp className="size-4 text-tc-violet" aria-hidden="true" />
            Your stays in the Schengen area
          </h2>
          <p className="mt-1 text-[12.5px] leading-5 text-tc-mute">
            One row per stay, past or planned, in any order. Use the dates you crossed the border. Leave the exit date empty if you are still there.
          </p>

          <ol className="mt-4 flex flex-col gap-3">
            {rows.map((row, index) => {
              const check = result?.stays[index]
              const error = check?.error ?? null
              const entryError = error === "entry-missing" || error === "entry-invalid"
              const exitError = error === "exit-invalid" || error === "exit-before-entry" || error === "exit-missing"
              const labelId = `${formId}-stay-${row.id}`
              const errorId = `${labelId}-error`
              return (
                <li key={row.id} role="group" aria-labelledby={labelId} className="rounded-[16px] border border-tc-line bg-white p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p id={labelId} className="text-[13.5px] font-semibold text-tc-ink">
                      Stay {index + 1}
                      {check && !check.error && !check.blank ? (
                        <span className="ml-2 font-medium tabular-nums text-tc-mute">
                          {days(check.days)}
                          {check.ongoing ? " so far" : ""}
                        </span>
                      ) : null}
                    </p>
                    <button
                      type="button"
                      onClick={() => remove(row.id)}
                      disabled={rows.length === 1}
                      aria-label={`Remove stay ${index + 1}`}
                      className="tc-press grid size-10 shrink-0 place-items-center rounded-[10px] text-tc-mute hover:bg-tc-mist hover:text-[#b42318] disabled:pointer-events-none disabled:opacity-40"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-1 grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label htmlFor={`${labelId}-entry`} className="mb-1 block text-[12.5px] font-medium text-tc-ink-2">
                        Entry date
                      </label>
                      <input
                        id={`${labelId}-entry`}
                        type="date"
                        className={cx(FIELD, "tct-field", entryError && FIELD_ERROR)}
                        value={row.entry}
                        onChange={(event) => update(row.id, { entry: event.target.value })}
                        aria-invalid={entryError}
                        aria-describedby={error ? errorId : undefined}
                        // A row the visitor has just added takes focus, so keyboard users land in it.
                        autoFocus={focusRow === row.id}
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor={`${labelId}-exit`} className="mb-1 block text-[12.5px] font-medium text-tc-ink-2">
                        Exit date
                      </label>
                      <input
                        id={`${labelId}-exit`}
                        type="date"
                        className={cx(FIELD, "tct-field", exitError && FIELD_ERROR)}
                        value={row.exit}
                        min={toDay(row.entry) === null ? undefined : row.entry}
                        onChange={(event) => update(row.id, { exit: event.target.value })}
                        aria-invalid={exitError}
                        aria-describedby={error ? errorId : undefined}
                      />
                    </div>
                  </div>
                  {error ? (
                    <p id={errorId} className="mt-2 flex gap-1.5 text-[13px] leading-5 text-[#b42318]">
                      <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                      {STAY_ERRORS[error]} This stay is not counted yet.
                    </p>
                  ) : null}
                </li>
              )
            })}
          </ol>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={add}
              className="tc-press inline-flex h-11 items-center gap-2 rounded-[12px] bg-tc-violet px-4 text-[14.5px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(97,43,211,0.8)] hover:bg-[#5520cb]"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add a stay
            </button>
            <button type="button" onClick={clear} className={cx(SMALL_BUTTON, "h-11 rounded-[12px] px-4 text-[14.5px]")}>
              <RotateCcw className="size-4" aria-hidden="true" />
              Clear all
            </button>
          </div>
        </div>

        <div className="mt-6 border-t border-tc-line pt-6">
          <label htmlFor={`${formId}-plan`} className={LABEL}>
            Planning a new trip? Entry date <span className="font-medium text-tc-mute">(optional)</span>
          </label>
          <input
            id={`${formId}-plan`}
            type="date"
            className={cx(FIELD, "tct-field", planInvalid && FIELD_ERROR)}
            value={planDate}
            onChange={(event) => setPlanDate(event.target.value)}
            aria-describedby={`${formId}-plan-hint`}
            aria-invalid={planInvalid}
          />
          <p id={`${formId}-plan-hint`} className="mt-1.5 text-[12.5px] leading-5 text-tc-mute">
            Shows the latest date you could stay until if you enter on this date, counting every stay above.
          </p>
        </div>
      </form>

      {/* Result */}
      <section aria-live="polite" aria-label="Schengen 90/180 result" className="flex min-w-0 flex-col gap-4">
        <div className="tct-surface rounded-[26px] p-4 sm:p-6">
          <DepartureBoard
            meta={result ? `180 days to ${formatDay(result.reference)}` : "180-day period"}
            label="90/180 rule"
            icon={
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#8b5cf6]/25 text-[#c4b5fd]">
                <Stamp className="size-3.5" />
              </span>
            }
            rows={result && status ? [{ text: `${result.used} OF ${SCHENGEN_LIMIT} USED` }, { text: result.overstay ? status.board : `${result.remaining} DAYS LEFT`, tone: "gold" }] : [{ text: "CHECK DATE" }]}
          />
        </div>

        {result && status ? (
          <div className="rounded-[26px] border border-tc-line bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="font-tc-display text-[24px] font-semibold leading-snug text-tc-ink sm:text-[28px]">
                <span className="tabular-nums">{result.used}</span> of {SCHENGEN_LIMIT} days used
              </p>
              <span className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-bold" style={{ backgroundColor: status.soft, color: status.ink }}>
                {status.label}
              </span>
            </div>
            <p className="mt-1.5 text-[15px] leading-6 text-tc-ink-2">
              {result.used > SCHENGEN_LIMIT ? (
                <>
                  That is <strong className="text-tc-ink">{days(result.used - SCHENGEN_LIMIT)} over the limit</strong> on {formatDay(result.reference)}.
                </>
              ) : (
                <>
                  <strong className="text-tc-ink">{days(result.remaining)} left</strong> on {formatDay(result.reference)}.
                </>
              )}{" "}
              Counted over the {SCHENGEN_WINDOW} days from {formatDay(result.windowStart)} to {formatDay(result.windowEnd)}.
            </p>

            <div className="mt-4 h-4 overflow-hidden rounded-full bg-tc-mist" aria-hidden="true">
              <span
                className="block h-full rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ width: `${usedPct}%`, backgroundColor: status.solid }}
              />
            </div>

            {errorCount > 0 ? (
              <p className="mt-4 flex gap-2 rounded-[14px] bg-[#fef3f2] px-4 py-3 text-[14px] leading-6 text-[#b42318]">
                <TriangleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {errorCount === 1 ? "One stay has a date problem and is not counted." : `${errorCount} stays have date problems and are not counted.`} Fix the dates
                marked in the list.
              </p>
            ) : null}

            {result.overstay ? (
              <div className="mt-4 flex gap-3 rounded-[16px] bg-[#fef3f2] p-4">
                <TriangleAlert className="mt-0.5 size-5 shrink-0 text-[#b42318]" aria-hidden="true" />
                <p className="text-[14.5px] leading-6 text-[#7a271a]">
                  <strong>These stays go over 90 days on {formatDay(result.overstay.firstDate, true)}.</strong> That day would be day {result.overstay.usedOnFirstDate} in
                  the {SCHENGEN_WINDOW} days ending on it. The last day of stay inside the rule is {formatDay(result.overstay.lastAllowed)}. In total, {days(result.overstay.days)}{" "}
                  {result.overstay.days === 1 ? "is" : "are"} over the limit.
                </p>
              </div>
            ) : null}

            <dl className="mt-5 grid gap-3 border-t border-tc-line pt-5 sm:grid-cols-2">
              <div className="rounded-[16px] bg-tc-mist px-4 py-3.5">
                <dt className="text-[13px] font-semibold text-tc-ink-2">{result.insideOnReference ? "You could stay until" : `If you enter on ${formatDay(result.reference)}`}</dt>
                <dd className="mt-1 text-[14.5px] leading-6 text-tc-ink-2">
                  {result.stayUntil ? (
                    <>
                      <span className="block font-tc-display text-[21px] font-semibold leading-snug text-tc-ink">
                        {result.insideOnReference ? "" : "Stay until "}
                        {formatDay(result.stayUntil, true)}
                      </span>
                      {result.insideOnReference
                        ? result.stayDays === 1
                          ? "That is the date you are checking: it is the last day inside the rule."
                          : `${days(result.stayDays - 1)} after the date you are checking, if you do not leave in between.`
                        : `An unbroken stay of up to ${days(result.stayDays)}, counting the entry and exit days.`}
                    </>
                  ) : (
                    <>
                      <span className="block font-tc-display text-[21px] font-semibold leading-snug text-tc-ink">No days available</span>
                      A stay on this date would break the rule.
                    </>
                  )}
                </dd>
              </div>
              <div className="rounded-[16px] bg-tc-mist px-4 py-3.5">
                <dt className="text-[13px] font-semibold text-tc-ink-2">Days start dropping off</dt>
                <dd className="mt-1 text-[14.5px] leading-6 text-tc-ink-2">
                  {result.dropOffs.length ? (
                    <>
                      <span className="block font-tc-display text-[21px] font-semibold leading-snug text-tc-ink">{formatDay(result.dropOffs[0].firstFree, true)}</span>
                      The first counted day ({formatDay(result.dropOffs[0].from)}) stops counting then.
                    </>
                  ) : (
                    <>
                      <span className="block font-tc-display text-[21px] font-semibold leading-snug text-tc-ink">Nothing counted</span>
                      No day of stay falls inside this {SCHENGEN_WINDOW}-day period.
                    </>
                  )}
                </dd>
              </div>
            </dl>

            {result.dropOffs.length ? (
              <div className="mt-5">
                <h3 className="text-[13.5px] font-semibold text-tc-ink">When the counted days stop counting</h3>
                <ul className="mt-2 flex flex-col gap-2">
                  {result.dropOffs.map((run) => (
                    <li key={run.from} className="flex gap-2.5 text-[13.5px] leading-5 text-tc-ink-2">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-tc-violet" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-tc-ink">{days(run.days)}</span> ({run.days === 1 ? formatDay(run.from) : `${formatDay(run.from)} to ${formatDay(run.to)}`}):{" "}
                        {run.days === 1 ? `free again on ${formatDay(run.firstFree)}` : `one day back each day from ${formatDay(run.firstFree)}, all back by ${formatDay(run.allFree)}`}.
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[12.5px] leading-5 text-tc-mute">A day of stay counts on that day and for the 179 days after it.</p>
              </div>
            ) : null}

            {plan ? (
              <div className="mt-5 flex gap-3 rounded-[16px] bg-tc-violet-soft/60 p-4">
                <CalendarDays className="mt-0.5 size-5 shrink-0 text-tc-violet" aria-hidden="true" />
                <p className="text-[14.5px] leading-6 text-tc-ink-2">
                  {plan.lastDay ? (
                    <>
                      <strong className="text-tc-ink">
                        Enter on {formatDay(plan.entry, true)} and you could stay until {formatDay(plan.lastDay, true)}.
                      </strong>{" "}
                      That is up to {days(plan.days)} in one unbroken stay, counting the entry and exit days. {days(plan.usedBefore)} from the stays above fall in the{" "}
                      {SCHENGEN_WINDOW} days ending on the entry date.
                    </>
                  ) : (
                    <>
                      <strong className="text-tc-ink">You could not enter on {formatDay(plan.entry, true)}.</strong> The 90 days are already used in the {SCHENGEN_WINDOW} days
                      ending on that date.{plan.nextEntry ? ` The first date a new stay could start is ${formatDay(plan.nextEntry, true)}.` : ""}
                    </>
                  )}
                </p>
              </div>
            ) : null}

            <ResultSavePrompt
              placement="tools-schengen-result"
              title="Keep the trips behind these dates."
              text="The free TripCache app keeps your travel history and exports a Visa / Immigration Summary as CSV or PDF. It doesn't count Schengen days for you."
            />

            <p className="mt-5 flex gap-2 border-t border-tc-line pt-4 text-[12.5px] leading-5 text-tc-mute">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              <span>
                General information, not legal advice. It covers the 90/180-day rule only, not the days printed on a visa. Border officers decide, and the{" "}
                <a href={OFFICIAL_CALCULATOR} target="_blank" rel="noopener noreferrer" className="font-semibold text-tc-violet underline underline-offset-2">
                  European Commission’s short-stay calculator
                </a>{" "}
                is the official tool. Nothing you enter leaves your browser.
              </span>
            </p>
          </div>
        ) : (
          <p className="rounded-[20px] border border-dashed border-tc-line bg-white px-5 py-4 text-[15px] text-tc-mute">Choose the date to check to see your days.</p>
        )}
      </section>
    </div>
  )
}
