import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A lead phrase followed by a word that rolls to the next one, letter by letter
 * ("Word roll", designbookmark.com/motion). Same motion as the original:
 *   each letter is a spring, stiffness 420 / damping 26, travelling 105% of its height
 *   the slot's width is a spring, stiffness 320 / damping 30
 *   out: 0.022s between letters · in: starts at 0.06s, 0.028s between letters · hold 2.4s
 * Click, Enter or Space moves on straight away.
 */
const LETTER = { k: 420, c: 26 };
const WIDTH = { k: 320, c: 30 };
const HOLD = 2400;

type Spring = { x: number; v: number; target: number; at: number };
type Glyph = { el: HTMLElement; s: Spring };
type Word = { el: HTMLElement; glyphs: Glyph[]; leaving: number | null };

function step(s: Spring, k: number, c: number, dt: number) {
  let left = dt;
  while (left > 0) {
    const h = Math.min(left, 1 / 240);
    s.v += (-k * (s.x - s.target) - c * s.v) * h;
    s.x += s.v * h;
    left -= h;
  }
}

export function WordRoll({
  lead,
  words,
  className,
}: {
  lead: string;
  words: readonly string[];
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = root.current;
    const box = slot.current;
    if (!host || !box || words.length === 0) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let index = 0;
    let live: Word[] = [];
    let clock = 0; // seconds
    let last = performance.now();
    let frame = 0;
    let timer = 0;
    const width: Spring = { x: 0, v: 0, target: 0, at: 0 };

    const build = (text: string, from: number, start: number, gap: number): Word => {
      const el = document.createElement("span");
      el.className = "absolute top-0 left-0 whitespace-nowrap";
      const glyphs = [...text].map((ch, i) => {
        const g = document.createElement("span");
        g.textContent = ch;
        g.style.cssText = "display:inline-block;white-space:pre;will-change:transform,opacity";
        el.appendChild(g);
        return { el: g, s: { x: from, v: 0, target: from, at: start + i * gap } };
      });
      box.appendChild(el);
      return { el, glyphs, leaving: null };
    };

    const paint = () => {
      for (const w of live)
        for (const { el, s } of w.glyphs) {
          el.style.transform = `translateY(${s.x * 105}%)`;
          el.style.opacity = String(Math.min(1, Math.max(0, 1 - Math.abs(s.x) * 0.9)));
        }
      box.style.width = `${Math.max(0, width.x)}px`;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      let moving = false;
      for (const w of live) {
        for (const g of w.glyphs) {
          if (clock >= g.s.at) g.s.target = w.leaving === null ? 0 : -1;
          step(g.s, LETTER.k, LETTER.c, dt);
          if (Math.abs(g.s.x - g.s.target) > 0.001 || Math.abs(g.s.v) > 0.01) moving = true;
        }
      }
      // the old word is taken away a second after it starts to leave
      live = live.filter((w) => {
        if (w.leaving !== null && clock - w.leaving > 1) {
          w.el.remove();
          return false;
        }
        return true;
      });
      if (live.some((w) => w.leaving !== null)) moving = true;
      step(width, WIDTH.k, WIDTH.c, dt);
      if (Math.abs(width.x - width.target) > 0.05 || Math.abs(width.v) > 0.5) moving = true;
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const show = (i: number, instant: boolean) => {
      index = (i + words.length) % words.length;
      const text = words[index];
      host.setAttribute("aria-label", `${lead} ${text}`);
      for (const w of live) {
        if (w.leaving !== null) continue;
        w.leaving = clock;
        w.glyphs.forEach((g, n) => {
          g.s.at = clock + n * 0.022;
        });
      }
      if (instant || calm) {
        for (const w of live) w.el.remove();
        live = [build(text, 0, 0, 0)];
        width.x = width.target = live[0].el.offsetWidth;
        width.v = 0;
        paint();
        return;
      }
      const next = build(text, 1, clock + 0.06, 0.028);
      live.push(next);
      width.target = next.el.offsetWidth;
      paint();
      run();
    };

    const schedule = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (!document.hidden) show(index + 1, false);
      }, HOLD);
    };
    const advance = () => {
      show(index + 1, false);
      schedule();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        advance();
      }
    };

    show(0, true);
    schedule();
    // the first width is measured before the web font arrives
    document.fonts?.ready.then(() => {
      const current = live.find((w) => w.leaving === null);
      if (current) {
        width.target = current.el.offsetWidth;
        if (!frame) {
          width.x = width.target;
          paint();
        }
      }
    });
    host.addEventListener("click", advance);
    host.addEventListener("keydown", onKey);
    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(frame);
      host.removeEventListener("click", advance);
      host.removeEventListener("keydown", onKey);
      for (const w of live) w.el.remove();
    };
  }, [lead, words]);

  return (
    <div
      ref={root}
      role="button"
      tabIndex={0}
      aria-label={`${lead} ${words[0] ?? ""}`}
      style={{ lineHeight: 1.25, fontFamily: "var(--font-headline)", fontWeight: 500 }}
      className={cn(
        "flex cursor-pointer flex-col items-center gap-x-[0.26em] tracking-[-0.02em] whitespace-nowrap select-none sm:flex-row sm:justify-center",
        "rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal",
        className,
      )}
    >
      <span aria-hidden className="text-[#c6c6ce]">
        {lead}
      </span>
      <span
        ref={slot}
        aria-hidden
        className="relative inline-block h-[1.25em] text-ink"
        style={{ clipPath: "inset(0 -0.5em)" }}
      >
        {/* shown until the script takes over, so the line is never empty */}
        <noscript>{words[0]}</noscript>
      </span>
    </div>
  );
}
