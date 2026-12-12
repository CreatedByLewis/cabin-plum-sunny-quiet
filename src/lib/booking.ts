/**
 * The rules of the booking calendar, shared by the page and the server so both agree
 * on what a bookable time is. All times are UK wall time, written 'YYYY-MM-DDTHH:MM'.
 */

/** Calls are Monday to Friday, 12pm to 2pm and 6pm to 8pm, in 30-minute slots. */
export const SLOT_MINUTES = 30;
export const SLOT_GROUPS = [
  { label: "Lunchtime", times: ["12:00", "12:30", "13:00", "13:30"] },
  { label: "Evening", times: ["18:00", "18:30", "19:00", "19:30"] },
] as const;
export const SLOT_TIMES: string[] = SLOT_GROUPS.flatMap((g) => [...g.times]);

/** How soon a call can be booked, and how far ahead the calendar goes. */
export const NOTICE_MINUTES = 120;
export const HORIZON_DAYS = 42;

const pad = (n: number) => String(n).padStart(2, "0");

/** UK wall time now (plus an offset), as 'YYYY-MM-DDTHH:MM'. */
export function londonNow(offsetMinutes = 0): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  // Do the arithmetic on the wall-clock numbers themselves.
  const wall = new Date(
    Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute) + offsetMinutes),
  );
  return `${wall.getUTCFullYear()}-${pad(wall.getUTCMonth() + 1)}-${pad(wall.getUTCDate())}T${pad(wall.getUTCHours())}:${pad(wall.getUTCMinutes())}`;
}

export const dayKey = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

const iso = (date: Date) => date.toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date: Date, n: number) => new Date(date.getTime() + n * 86_400_000);

/** Easter Sunday (Gregorian calendar, the anonymous / Meeus method). */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(year, month, day);
}

/** The first or last Monday of a month. */
function monday(year: number, month: number, which: "first" | "last"): Date {
  if (which === "first") {
    const first = utc(year, month, 1);
    return addDays(first, (8 - first.getUTCDay()) % 7);
  }
  const last = utc(year, month + 1, 0);
  return addDays(last, -((last.getUTCDay() + 6) % 7));
}

/**
 * Days with no calls: the bank holidays in England and Wales, worked out by the same rules
 * GOV.UK uses (a holiday on a weekend moves to the next weekday), plus Christmas Eve and
 * New Year's Eve. Easter Sunday is a Sunday, so it's already closed.
 */
function closedDays(year: number): Set<string> {
  const days = new Set<string>();
  const add = (date: Date) => days.add(iso(date));
  const isWeekend = (date: Date) => date.getUTCDay() === 0 || date.getUTCDay() === 6;

  // New Year's Day, or the Monday after when it falls at a weekend
  let newYear = utc(year, 1, 1);
  while (isWeekend(newYear)) newYear = addDays(newYear, 1);
  add(newYear);

  const easter = easterSunday(year);
  add(addDays(easter, -2)); // Good Friday
  add(addDays(easter, 1)); // Easter Monday
  add(monday(year, 5, "first")); // Early May bank holiday
  add(monday(year, 5, "last")); // Spring bank holiday
  add(monday(year, 8, "last")); // Summer bank holiday

  // Christmas Day and Boxing Day, each moved to the next free weekday when at a weekend
  const taken = new Set<string>();
  for (const day of [25, 26]) {
    let date = utc(year, 12, day);
    while (isWeekend(date) || taken.has(iso(date))) date = addDays(date, 1);
    taken.add(iso(date));
    add(date);
  }

  add(utc(year, 12, 24)); // Christmas Eve
  add(utc(year, 12, 31)); // New Year's Eve
  return days;
}

const closedCache = new Map<number, Set<string>>();
/** Is `date` ('YYYY-MM-DD') a bank holiday or another day off? */
export function isClosedDay(date: string): boolean {
  const year = Number(date.slice(0, 4));
  if (!closedCache.has(year)) closedCache.set(year, closedDays(year));
  return closedCache.get(year)!.has(date);
}

/**
 * Monday to Friday, not a bank holiday, Christmas Eve or New Year's Eve.
 * One-off days off can go in EXTRA_CLOSED below. `date` is 'YYYY-MM-DD'.
 */
export function isCallDay(date: string): boolean {
  const [y, m, d] = date.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  if (weekday < 1 || weekday > 5) return false;
  return !isClosedDay(date) && !EXTRA_CLOSED.includes(date);
}

/** One-off days off, as 'YYYY-MM-DD' (holidays, appointments). */
export const EXTRA_CLOSED: string[] = [];

/** Is this a real slot that can still be booked (ignoring whether someone has taken it)? */
export function isOpenSlot(startsAt: string): boolean {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(startsAt);
  if (!match) return false;
  const [, date, time] = match;
  if (!SLOT_TIMES.includes(time) || !isCallDay(date)) return false;
  if (startsAt < londonNow(NOTICE_MINUTES)) return false;
  if (date > londonNow(HORIZON_DAYS * 24 * 60).slice(0, 10)) return false;
  return true;
}

/** '18:30' -> '6:30pm' */
export function clockLabel(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? `:${pad(m)}` : ""}${h < 12 ? "am" : "pm"}`;
}

/** '2026-12-14' -> 'Monday 14 December' */
export function dayLabel(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}
