import { Link } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Phone menu: the header pill grows into the menu ("Dynamic menu", designbookmark.com/motion).
 * Same springs as the original (stiffness, damping; mass 1):
 *   shape 320/26 · height 240/22 (softer, lands second) · toggle cross 380/24 · each row 260/22
 * Rows start 0.08s after opening, 0.05s apart; closing runs last-row-first, 0.03s apart.
 * Closed it is a compact pill (brand + two lines) in the middle of the header; open it widens to
 * the full bar and grows down, exactly as the original does.
 */
const SPRING = {
  width: [320, 26],
  height: [240, 22],
  cross: [380, 24],
  row: [260, 22],
} as const;

const BAR = 56; // closed height (h-14)
const ROW = 52;
const PAD_TOP = 6;
const CLOSED_WIDTH = 224;
const CTA = 48;
const CTA_GAP = 12;
const PAD_BOTTOM = 14;
const RADIUS_CLOSED = 28;
const RADIUS_OPEN = 26;

type Item = { label: string; to: string; note?: string };
type Spring = { x: number; v: number; target: number; k: number; c: number };

const spring = ([k, c]: readonly [number, number]): Spring => ({ x: 0, v: 0, target: 0, k, c });

function step(s: Spring, dt: number) {
  // semi-implicit Euler in small slices: stable for these stiffnesses at any frame rate
  let left = dt;
  while (left > 0) {
    const h = Math.min(left, 1 / 240);
    s.v += (-s.k * (s.x - s.target) - s.c * s.v) * h;
    s.x += s.v * h;
    left -= h;
  }
}
const resting = (s: Spring) => Math.abs(s.x - s.target) < 0.0005 && Math.abs(s.v) < 0.005;

export function DynamicMenu({
  open,
  onToggle,
  onClose,
  items,
  isActive,
  brand,
}: {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  items: readonly Item[];
  isActive: (to: string) => boolean;
  brand: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLElement>(null);
  const line2 = useRef<HTMLElement>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const count = items.length + 1; // the pages, then the two calls to action
  const sim = useRef({
    width: spring(SPRING.width),
    height: spring(SPRING.height),
    cross: spring(SPRING.cross),
    rows: Array.from({ length: count }, () => spring(SPRING.row)),
    since: 0,
    open: false,
    frame: 0,
    last: 0,
  });

  const openHeight = BAR + PAD_TOP + items.length * ROW + CTA_GAP + CTA + PAD_BOTTOM;

  const paint = () => {
    const s = sim.current;
    const p = panel.current;
    if (!p) return;
    p.style.height = `${BAR + (openHeight - BAR) * s.height.x}px`;
    const full = p.parentElement?.clientWidth ?? CLOSED_WIDTH;
    p.style.width = `${CLOSED_WIDTH + (full - CLOSED_WIDTH) * s.width.x}px`;
    p.style.borderRadius = `${RADIUS_CLOSED + (RADIUS_OPEN - RADIUS_CLOSED) * Math.min(1, Math.max(0, s.height.x))}px`;
    const c = s.cross.x;
    if (line1.current) line1.current.style.transform = `translateY(${-4 * (1 - c)}px) rotate(${45 * c}deg)`;
    if (line2.current) line2.current.style.transform = `translateY(${4 * (1 - c)}px) rotate(${-45 * c}deg)`;
    s.rows.forEach((r, i) => {
      const el = rows.current[i];
      if (!el) return;
      el.style.opacity = String(Math.min(1, Math.max(0, r.x)));
      el.style.transform = `translateY(${(1 - r.x) * 18}px)`;
    });
    if (scrim.current) {
      const o = Math.min(1, Math.max(0, s.height.x));
      scrim.current.style.opacity = String(o);
      scrim.current.style.visibility = o < 0.01 && !s.open ? "hidden" : "visible";
    }
  };

  useLayoutEffect(paint);

  useEffect(() => {
    const s = sim.current;
    s.open = open;
    s.since = 0;
    const to = open ? 1 : 0;
    s.width.target = s.height.target = s.cross.target = to;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const sp of [s.width, s.height, s.cross, ...s.rows]) {
        sp.x = sp.target = to;
        sp.v = 0;
      }
      paint();
      return;
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      s.since += dt;
      s.rows.forEach((r, i) => {
        const at = s.open ? 0.08 + 0.05 * i : 0.03 * (count - 1 - i);
        if (s.since >= at) r.target = s.open ? 1 : 0;
      });
      const all = [s.width, s.height, s.cross, ...s.rows];
      for (const sp of all) step(sp, dt);
      paint();
      const waiting = s.rows.some((r) => r.target !== (s.open ? 1 : 0));
      if (waiting || !all.every(resting)) s.frame = requestAnimationFrame(tick);
      else {
        for (const sp of all) {
          sp.x = sp.target;
          sp.v = 0;
        }
        paint();
        s.frame = 0;
      }
    };
    cancelAnimationFrame(s.frame);
    s.last = performance.now();
    s.frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      {/* dims the page; tap it to close */}
      <div
        ref={scrim}
        aria-hidden
        onClick={onClose}
        className="fixed inset-0 -z-10 bg-black/60 md:hidden"
        style={{ opacity: 0, visibility: "hidden" }}
      />
      <div
        ref={panel}
        className="dyn-menu absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden md:hidden"
        style={{ height: BAR, width: CLOSED_WIDTH, borderRadius: RADIUS_CLOSED }}
      >
        <div className="flex h-14 items-center justify-between pr-1 pl-3.5">
          <Link to="/" aria-label="CreatedByLewis, home" onClick={onClose} className="flex items-center">
            {brand}
          </Link>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-full text-ink focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-signal"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={onToggle}
          >
            <span aria-hidden className="relative block h-0.5 w-[22px]">
              <i ref={line1} className="absolute inset-0 rounded-full bg-current" style={{ transform: "translateY(-4px)" }} />
              <i ref={line2} className="absolute inset-0 rounded-full bg-current" style={{ transform: "translateY(4px)" }} />
            </span>
          </button>
        </div>
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          inert={!open}
          className="absolute left-1/2 w-[calc(100vw-1.5rem)] -translate-x-1/2 px-2"
          style={{ top: BAR + PAD_TOP }}
        >
          <ul>
            {items.map((item, i) => {
              const active = isActive(item.to);
              return (
                <li
                  key={item.to}
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  style={{ opacity: 0 }}
                >
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    onClick={onClose}
                    className={cn(
                      "flex h-[52px] items-center justify-between rounded-[14px] px-3 text-[26px] font-bold tracking-[-0.02em] text-white transition-colors duration-150 active:bg-white/[0.07]",
                      active && "bg-white/[0.06]",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium tracking-normal text-white/60">
                        You’re here
                      </span>
                    ) : item.note ? (
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium tracking-normal text-white/60">
                        {item.note}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div
            ref={(el) => {
              rows.current[items.length] = el;
            }}
            className="grid grid-cols-2 gap-2 px-1"
            style={{ opacity: 0, marginTop: CTA_GAP }}
          >
            <Link
              to="/book"
              onClick={onClose}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 text-[15px] font-medium text-ink active:scale-[0.98]"
            >
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden />
              Book a call
            </Link>
            <Link
              to="/start"
              onClick={onClose}
              className="flex h-12 items-center justify-center rounded-full bg-white text-[15px] font-medium text-[#2f3131] active:scale-[0.98]"
            >
              Start a project
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
