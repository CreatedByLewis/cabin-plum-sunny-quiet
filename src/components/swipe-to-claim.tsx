import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type State = "idle" | "dragging" | "pending" | "done";

/** Share of the track the thumb must pass for letting go to count as a claim. */
const THRESHOLD = 0.88;

/**
 * Swipe-to-claim, in the site's flat style: a white thumb dragged along a dark track, violet filling
 * in behind it and three chevrons lighting up ahead. Let go early and it springs back; a quick flick
 * past a third of the way also claims. `onClaim` returns a promise: while it runs the thumb spins; if
 * it throws, the thumb returns and `errorLabel` shows.
 *
 * Feel (rubber-band edges, flick to confirm, press scale, completion bounce, chevron sequence)
 * adapted from "Swipe to Confirm" in UI Moments by Guanmo, MIT licence:
 * https://github.com/guanmo-ai/ui-moments
 *
 * Keyboard: Enter or Space claims, the arrow keys move the thumb. Screen readers can claim with a
 * single activation, so the swipe is never the only way.
 */
export function SwipeToClaim({
  onClaim,
  ariaLabel = "Claim your free website check",
  label = "Swipe to claim your free check",
  shortLabel = "Swipe to claim",
  pendingLabel = "Claiming…",
  doneLabel = "Claimed",
  errorLabel = "That didn’t send. Swipe to try again",
  className,
}: {
  onClaim: () => Promise<unknown>;
  ariaLabel?: string;
  label?: string;
  /** Shown instead of `label` on narrow phones, where the chevrons need the room. */
  shortLabel?: string;
  pendingLabel?: string;
  doneLabel?: string;
  errorLabel?: string;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");
  const [x, setX] = useState(0); // thumb offset in px
  const [max, setMax] = useState(0); // furthest the thumb can travel
  const [failed, setFailed] = useState(false);
  const [touched, setTouched] = useState(false);
  const grab = useRef(0);
  const last = useRef({ x: 0, t: 0, v: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setMax(Math.max(0, el.clientWidth - 56)); // 48px thumb + 4px inset each side
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const locked = state === "pending" || state === "done";
  const progress = max ? Math.min(1, Math.max(0, x / max)) : 0;

  async function claim() {
    if (locked) return;
    setTouched(true);
    setFailed(false);
    setX(max);
    setState("pending");
    if (typeof navigator !== "undefined") navigator.vibrate?.(15);
    try {
      await onClaim();
      setState("done");
    } catch {
      setFailed(true);
      setState("idle");
      setX(0);
    }
  }

  /** Past either end the thumb gives a little, like a rubber band. */
  function band(raw: number) {
    if (raw < 0) return -Math.sqrt(-raw) * 1.6;
    if (raw > max) return max + Math.sqrt(raw - max) * 1.6;
    return raw;
  }

  function onPointerDown(e: React.PointerEvent<HTMLButtonElement>) {
    if (locked || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = e.clientX - x;
    last.current = { x: e.clientX, t: performance.now(), v: 0 };
    setTouched(true);
    setState("dragging");
  }
  function onPointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (state !== "dragging") return;
    const now = performance.now();
    const dt = Math.max(1, now - last.current.t);
    last.current = { x: e.clientX, t: now, v: ((e.clientX - last.current.x) / dt) * 1000 };
    setX(band(e.clientX - grab.current));
  }
  function onPointerUp() {
    if (state !== "dragging") return;
    const v = last.current.v; // px per second
    const flick = progress > 0.32 && v > 450 && x + v * 0.12 >= max;
    if (progress >= THRESHOLD || flick) void claim();
    else {
      setState("idle");
      setX(0);
    }
  }

  const text = state === "done" ? doneLabel : state === "pending" ? pendingLabel : failed ? errorLabel : label;
  const moving = state === "dragging";
  const shown = Math.min(Math.max(x, 0), max);

  return (
    <div
      ref={track}
      className={cn("swipe-claim", !touched && !locked && "is-hinting", locked && "is-locked", className)}
      data-state={state}
      style={{ "--progress": progress } as React.CSSProperties}
    >
      {/* violet that follows the thumb */}
      <span
        className="swipe-fill"
        style={{
          transform: `translateX(${shown + 52 - (max + 56)}px)`,
          opacity: x > 0 || locked ? 1 : 0,
          transition: moving ? "none" : undefined,
        }}
        aria-hidden
      />
      <span className={cn("swipe-label", locked ? "is-status" : failed ? "is-error" : "")} aria-live="polite">
        {text === label ? (
          <span className="swipe-text">
            <span className="max-[420px]:hidden">{label}</span>
            <span className="min-[421px]:hidden">{shortLabel}</span>
          </span>
        ) : (
          <span className="swipe-text">{text}</span>
        )}
        {locked ? null : (
          <span className="swipe-chevrons" aria-hidden>
            {[0, 1, 2].map((n) => (
              <i key={n} style={{ "--n": n } as React.CSSProperties} />
            ))}
          </span>
        )}
      </span>
      <button
        type="button"
        role="slider"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-valuetext={text}
        aria-disabled={locked || undefined}
        className="swipe-thumb"
        style={{ transform: `translateX(${x}px)`, transition: moving ? "scale 45ms cubic-bezier(.2,.8,.2,1)" : undefined }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(e) => {
          if (locked) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void claim();
          } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setTouched(true);
            const next = Math.min(max, Math.max(0, x + (e.key === "ArrowRight" ? 1 : -1) * max * 0.25));
            setX(next);
            if (next >= max) void claim();
          }
        }}
        onClick={(e) => {
          // a screen reader or switch "click" arrives with no drag: let it claim
          if (e.detail === 0) void claim();
        }}
      >
        <span className="swipe-icon">
          {state === "done" ? (
            <Check className="swipe-tick size-5 text-signal" strokeWidth={3} aria-hidden />
          ) : state === "pending" ? (
            <Loader2 className="size-5 animate-spin text-signal" aria-hidden />
          ) : (
            <ArrowRight className="size-5 text-[#141416]" aria-hidden />
          )}
        </span>
      </button>
    </div>
  );
}
