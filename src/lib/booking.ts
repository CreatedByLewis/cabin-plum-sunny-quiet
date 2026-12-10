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

/** Monday to Friday only. `date` is 'YYYY-MM-DD'. */
export function isCallDay(date: string): boolean {
  const [y, m, d] = date.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return weekday >= 1 && weekday <= 5;
}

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
