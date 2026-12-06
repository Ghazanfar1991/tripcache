/**
 * Schengen short-stay arithmetic: no more than 90 days in any 180-day period.
 *
 * The rule as written in the Schengen Borders Code (Regulation (EU) 2016/399, Article 6) and the
 * European Commission's short-stay calculator manual: look back over the 180 days ending on each day
 * of stay; the date of entry is the first day of stay and the date of exit is the last, so both count.
 *
 * Everything here works on whole days counted from `YYYY-MM-DD` strings in UTC, so the visitor's time
 * zone and clock changes cannot move a date. Pure functions, no I/O.
 */

export const SCHENGEN_LIMIT = 90
export const SCHENGEN_WINDOW = 180

const DAY_MS = 86_400_000

export type StayInput = {
  /** Date of entry, `YYYY-MM-DD`. */
  entry: string
  /** Date of exit, `YYYY-MM-DD`. Blank means "still there": the stay is counted up to the reference date. */
  exit: string
}

export type StayErrorCode = "entry-missing" | "entry-invalid" | "exit-invalid" | "exit-before-entry" | "exit-missing"

export type StayCheck = {
  /** Position of this row in the input. */
  index: number
  /** A blank row (no entry and no exit) is ignored without an error. */
  blank: boolean
  error: StayErrorCode | null
  /** Blank exit, entry on or before the reference date. */
  ongoing: boolean
  entry: string | null
  /** The exit used in the calculation (the reference date for an ongoing stay). */
  exit: string | null
  /** Days of stay, counting both the entry day and the exit day. */
  days: number
}

export type DropOff = {
  /** First and last counted day of this run of consecutive days inside the window. */
  from: string
  to: string
  days: number
  /** The first date on which a day of this run is no longer counted, and the date on which none is. */
  firstFree: string
  allFree: string
}

export type Overstay = {
  /** The first day on which more than 90 days fall inside the 180 days ending that day. */
  firstDate: string
  /** Days counted in the 180 days ending on `firstDate`. */
  usedOnFirstDate: number
  /** How many days of stay are over the limit in total. */
  days: number
  /** The last day the stay that overstays could have run to and still kept the rule. */
  lastAllowed: string
}

export type SchengenResult = {
  reference: string
  /** The 180-day period ending on the reference date. */
  windowStart: string
  windowEnd: string
  /** Days of stay inside that period, capped by nothing: this can be more than 90 after an overstay. */
  used: number
  remaining: number
  /** True when the reference date is itself a day of stay. */
  insideOnReference: boolean
  /**
   * The last date an unbroken stay could run to, starting on the reference date (or continuing through it),
   * with every stay entered so far counted. Null when no day is available on the reference date.
   */
  stayUntil: string | null
  /** Unbroken days available from the reference date, 0 to 90. */
  stayDays: number
  overstay: Overstay | null
  dropOffs: DropOff[]
  stays: StayCheck[]
  /** Rows with a usable entry and exit. */
  validStays: number
  hasErrors: boolean
}

export type EntryPlan = {
  entry: string
  /** The longest unbroken stay that starts on `entry`, in days (0 to 90). */
  days: number
  /** The last day of that stay, or null when even the entry day would break the rule. */
  lastDay: string | null
  /** Days already counted in the 180 days ending on the entry date, from the stays entered. */
  usedBefore: number
  /** When `days` is 0: the first later date on which a stay could start. */
  nextEntry: string | null
}

/** `YYYY-MM-DD` to a whole day number (days since 1970-01-01, UTC). Null for anything that is not a real date. */
export function toDay(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim())
  if (!match) return null
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCFullYear(year)
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null
  return Math.round(date.getTime() / DAY_MS)
}

/** A whole day number back to `YYYY-MM-DD`. */
export function fromDay(day: number): string {
  return new Date(day * DAY_MS).toISOString().slice(0, 10)
}

export function addDays(iso: string, days: number): string {
  const day = toDay(iso)
  return day === null ? iso : fromDay(day + days)
}

/** Days of stay from entry to exit, counting both ends. Null when either date is unusable or exit is before entry. */
export function stayLength(entry: string, exit: string): number | null {
  const first = toDay(entry)
  const last = toDay(exit)
  if (first === null || last === null || last < first) return null
  return last - first + 1
}

/** "12 Mar 2027", always in UTC so the printed date is the date that was typed. */
export function formatDay(iso: string, weekday = false): string {
  const day = toDay(iso)
  if (day === null) return iso
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(weekday ? { weekday: "short" } : {}),
  }).format(new Date(day * DAY_MS))
}

export const STAY_ERRORS: Record<StayErrorCode, string> = {
  "entry-missing": "Add the entry date for this stay.",
  "entry-invalid": "The entry date is not a valid date.",
  "exit-invalid": "The exit date is not a valid date.",
  "exit-before-entry": "The exit date is before the entry date.",
  "exit-missing": "This stay starts after the date you are checking. Add its exit date.",
}

/** Checks each row and resolves an ongoing stay (blank exit) to the reference date. */
export function checkStays(stays: StayInput[], referenceDay: number): { checks: StayCheck[]; ranges: [number, number][] } {
  const ranges: [number, number][] = []
  const checks = stays.map((stay, index): StayCheck => {
    const entryText = stay.entry.trim()
    const exitText = stay.exit.trim()
    const base = { index, blank: false, ongoing: false, entry: null, exit: null, days: 0 }
    if (!entryText && !exitText) return { ...base, blank: true, error: null }
    if (!entryText) return { ...base, error: "entry-missing" }
    const entry = toDay(entryText)
    if (entry === null) return { ...base, error: "entry-invalid" }
    let exit: number | null
    let ongoing = false
    if (!exitText) {
      if (entry > referenceDay) return { ...base, entry: fromDay(entry), error: "exit-missing" }
      exit = referenceDay
      ongoing = true
    } else {
      exit = toDay(exitText)
      if (exit === null) return { ...base, entry: fromDay(entry), error: "exit-invalid" }
      if (exit < entry) return { ...base, entry: fromDay(entry), exit: fromDay(exit), error: "exit-before-entry" }
    }
    ranges.push([entry, exit])
    return { index, blank: false, error: null, ongoing, entry: fromDay(entry), exit: fromDay(exit), days: exit - entry + 1 }
  })
  return { checks, ranges }
}

/** Every day of stay, once each, in date order. Overlapping or repeated stays never count a day twice. */
function mergeDays(ranges: [number, number][]): number[] {
  const days = new Set<number>()
  for (const [first, last] of ranges) {
    for (let day = first; day <= last; day += 1) days.add(day)
  }
  return [...days].sort((a, b) => a - b)
}

/** Days of stay inside the 180-day period ending on `day` (that day included). */
function usedIn(days: Set<number>, day: number): number {
  let used = 0
  for (let cursor = day - SCHENGEN_WINDOW + 1; cursor <= day; cursor += 1) {
    if (days.has(cursor)) used += 1
  }
  return used
}

/**
 * The longest unbroken stay starting on `start`, given the days already taken. Days of the new stay that
 * are already days of stay are not counted twice. Stops on the first day that would put more than 90 days
 * inside the 180 days ending that day.
 */
function longestStayFrom(taken: Set<number>, start: number): number {
  const days = new Set(taken)
  let length = 0
  for (let day = start; length < SCHENGEN_WINDOW; day += 1) {
    const added = !days.has(day)
    days.add(day)
    if (usedIn(days, day) > SCHENGEN_LIMIT) {
      if (added) days.delete(day)
      break
    }
    length += 1
  }
  return length
}

function findOverstay(sorted: number[]): Overstay | null {
  const days = new Set(sorted)
  let first: number | null = null
  let usedOnFirst = 0
  let count = 0
  let from = 0
  for (let index = 0; index < sorted.length; index += 1) {
    // Slide the start of the window: keep only days within the 180 days ending on sorted[index].
    while (sorted[from] < sorted[index] - SCHENGEN_WINDOW + 1) from += 1
    const used = index - from + 1
    if (used > SCHENGEN_LIMIT) {
      count += 1
      if (first === null) {
        first = sorted[index]
        usedOnFirst = used
      }
    }
  }
  if (first === null) return null
  // The day before the first overstay day is the last day of stay that kept the rule.
  let lastAllowed = first - 1
  while (!days.has(lastAllowed)) lastAllowed -= 1
  return { firstDate: fromDay(first), usedOnFirstDate: usedOnFirst, days: count, lastAllowed: fromDay(lastAllowed) }
}

/** Runs of consecutive counted days inside the window, with the dates they stop counting. */
function findDropOffs(sorted: number[], windowStart: number, reference: number): DropOff[] {
  const counted = sorted.filter((day) => day >= windowStart && day <= reference)
  const runs: DropOff[] = []
  let start = 0
  for (let index = 0; index < counted.length; index += 1) {
    const last = index === counted.length - 1 || counted[index + 1] !== counted[index] + 1
    if (!last) continue
    const from = counted[start]
    const to = counted[index]
    runs.push({
      from: fromDay(from),
      to: fromDay(to),
      days: to - from + 1,
      // A day is counted for 180 days: the day itself and the 179 after it.
      firstFree: fromDay(from + SCHENGEN_WINDOW),
      allFree: fromDay(to + SCHENGEN_WINDOW),
    })
    start = index + 1
  }
  return runs
}

/**
 * The full check for a reference date: days used in the 180 days ending on it, days left, how long a stay
 * could run from that date, the first overstay across every stay entered (past and planned), and when the
 * counted days stop counting. Returns null when the reference date is not a valid date.
 */
export function calculateSchengen(stays: StayInput[], reference: string): SchengenResult | null {
  const referenceDay = toDay(reference)
  if (referenceDay === null) return null
  const { checks, ranges } = checkStays(stays, referenceDay)
  const sorted = mergeDays(ranges)
  const days = new Set(sorted)
  const windowStart = referenceDay - SCHENGEN_WINDOW + 1
  const used = usedIn(days, referenceDay)
  const stayDays = longestStayFrom(days, referenceDay)

  return {
    reference: fromDay(referenceDay),
    windowStart: fromDay(windowStart),
    windowEnd: fromDay(referenceDay),
    used,
    remaining: Math.max(0, SCHENGEN_LIMIT - used),
    insideOnReference: days.has(referenceDay),
    stayUntil: stayDays > 0 ? fromDay(referenceDay + stayDays - 1) : null,
    stayDays,
    overstay: findOverstay(sorted),
    dropOffs: findDropOffs(sorted, windowStart, referenceDay),
    stays: checks,
    validStays: ranges.length,
    hasErrors: checks.some((check) => check.error !== null),
  }
}

/**
 * Planning: the longest unbroken stay that could start on `entry`, with every valid stay counted.
 * An ongoing stay (blank exit) is counted up to `reference`. Returns null when either date is invalid.
 */
export function planEntry(stays: StayInput[], entry: string, reference: string = entry): EntryPlan | null {
  const entryDay = toDay(entry)
  const referenceDay = toDay(reference)
  if (entryDay === null || referenceDay === null) return null
  const { ranges } = checkStays(stays, referenceDay)
  const taken = new Set(mergeDays(ranges))
  const length = longestStayFrom(taken, entryDay)
  const usedBefore = usedIn(taken, entryDay)

  let nextEntry: string | null = null
  if (length === 0) {
    // Any day of stay is out of the window 180 days later, so a free day always turns up within 2 × 180 days.
    for (let day = entryDay + 1; day <= entryDay + SCHENGEN_WINDOW * 2; day += 1) {
      if (longestStayFrom(taken, day) > 0) {
        nextEntry = fromDay(day)
        break
      }
    }
  }

  return {
    entry: fromDay(entryDay),
    days: length,
    lastDay: length > 0 ? fromDay(entryDay + length - 1) : null,
    usedBefore,
    nextEntry,
  }
}
