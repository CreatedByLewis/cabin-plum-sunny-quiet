import { Check, Minus, Plus, RotateCcw } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Panel, panelHeading } from "@/components/ui/panel";
import { SwipeToClaim } from "@/components/swipe-to-claim";
import { cn } from "@/lib/utils";

/**
 * A working order on the home page: check the postcode, build a box, swipe to pay. The ticket beside
 * it is the owner's side, printing line by line as the visitor goes. The shop is made up and nothing
 * leaves the page.
 */

const BOX = 3;
const PRICE = 8;
const WEEKLY_OFF = 0.1;

const dishes = [
  { id: "katsu", name: "Chicken katsu", kcal: 540, art: ["#f3ead7", "#d9912f", "#f8f3e6", "#5f8f46"] },
  { id: "chilli", name: "Beef chilli", kcal: 610, art: ["#e9dfcf", "#9c3a22", "#f1e9d8", "#e9c24a"] },
  { id: "salmon", name: "Miso salmon", kcal: 495, art: ["#dfe6e2", "#ef8a62", "#f6f1e4", "#3f7d5a"] },
  { id: "dal", name: "Coconut dal", kcal: 430, art: ["#efe4cf", "#e2a93b", "#fbf6ea", "#7a9a3d"] },
] as const;
type DishId = (typeof dishes)[number]["id"];

/** Places the pretend kitchen delivers to, by the letters at the front of the postcode. */
const COVERED = ["NE", "SR", "DH"];

const steps = [
  { title: "They check you deliver", body: "No phone call, and no order you can’t fulfil." },
  { title: "They build the order", body: "Your menu, your prices and your limits." },
  { title: "They pay, you see it", body: "It lands with you paid for and ready to make." },
];

const money = (n: number) => `£${n.toFixed(2)}`;

export function OrderDemo() {
  const [step, setStep] = useState(0); // 0 postcode, 1 box, 2 pay, 3 done
  const [postcode, setPostcode] = useState("");
  const [area, setArea] = useState("");
  const [note, setNote] = useState("");
  const [box, setBox] = useState<Record<DishId, number>>({ katsu: 0, chilli: 0, salmon: 0, dal: 0 });
  const [weekly, setWeekly] = useState(false);
  const card = useRef<HTMLDivElement>(null);

  const count = Object.values(box).reduce((a, b) => a + b, 0);
  const total = count * PRICE * (weekly ? 1 - WEEKLY_OFF : 1);

  /** Each step replaces the last, so focus moves to the card and keyboard users carry on from there. */
  function go(next: number) {
    setStep(next);
    card.current?.focus({ preventScroll: true });
  }

  function check(value: string) {
    const code = value.trim().toUpperCase();
    setPostcode(code);
    const match = /^([A-Z]{1,2})(\d[A-Z\d]?)\s*(\d[A-Z]{2})?$/.exec(code);
    if (!match) return setNote("That doesn’t look like a postcode. Try NE1.");
    if (!COVERED.includes(match[1])) return setNote(`Sorry, no deliveries to ${match[1]}${match[2]} yet. Try NE1.`);
    setNote("");
    setArea(match[1] + match[2]);
    go(1);
  }

  function change(id: DishId, by: number) {
    if (by > 0 && count >= BOX) return;
    setBox((b) => ({ ...b, [id]: Math.max(0, b[id] + by) }));
  }

  function restart() {
    go(0);
    setPostcode("");
    setArea("");
    setNote("");
    setBox({ katsu: 0, chilli: 0, salmon: 0, dal: 0 });
    setWeekly(false);
  }

  return (
    <Panel id="try-it">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem_17rem] lg:gap-10 xl:gap-14">
        <div>
          <h2 className={panelHeading}>Go On, Place an Order</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/65">
            This is the sort of thing I build into a site. Order from a made-up kitchen, and watch it arrive on the
            owner’s side.
          </p>
          <ol className="mt-8 hidden gap-1 lg:grid">
            {steps.map((s, i) => {
              const done = step > i;
              const now = step === i;
              return (
                <li
                  key={s.title}
                  className={cn("flex gap-4 rounded-2xl p-4 transition-colors duration-300", now && "bg-[#232327]")}
                >
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-medium transition-colors duration-300",
                      done ? "bg-signal text-white" : now ? "bg-white text-[#141416]" : "bg-[#2b2b30] text-white/60",
                    )}
                  >
                    {done ? <Check className="size-4" strokeWidth={3} aria-hidden /> : i + 1}
                  </span>
                  <span>
                    <span className="block font-medium text-white">{s.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-white/60">{s.body}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* The customer's side */}
        <div>
          <Caption>What your customer sees</Caption>
          <div
            ref={card}
            tabIndex={-1}
            className="flex min-h-[29.5rem] flex-col rounded-[28px] bg-[#f6f3ec] p-5 text-[#1b1a17] outline-none"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-headline text-lg font-medium">Pan &amp; Parcel</span>
              <span className="text-[#1b1a17]/65">{step === 0 ? "Made-up kitchen" : step < 3 ? `Delivering to ${area}` : "Thank you"}</span>
            </div>

            <div key={step} className="step-in mt-5 flex flex-1 flex-col">
              {step === 0 ? (
                <form
                  className="flex flex-1 flex-col"
                  noValidate
                  onSubmit={(e: FormEvent) => {
                    e.preventDefault();
                    check(postcode);
                  }}
                >
                  <label htmlFor="demo-postcode" className="font-headline text-2xl leading-tight font-medium">
                    Do we deliver to you?
                  </label>
                  <input
                    id="demo-postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="Your postcode"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={8}
                    aria-describedby="demo-note"
                    className="mt-5 h-13 w-full rounded-2xl bg-white px-4 text-base uppercase ring-1 ring-[#1b1a17]/15 outline-none placeholder:normal-case placeholder:text-[#1b1a17]/55 focus:ring-2 focus:ring-signal"
                  />
                  <p id="demo-note" role="status" className="mt-3 min-h-10 text-sm leading-snug text-[#1b1a17]/70">
                    {note || "Type one, or pick one of these."}
                  </p>
                  <div className="flex gap-2">
                    {["NE1", "SR6", "M4"].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => check(p)}
                        className="h-11 flex-1 rounded-full bg-[#e9e4d8] text-sm font-medium transition-colors hover:bg-[#ded8c9]"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <DemoButton type="submit" className="mt-auto">
                    Check my postcode
                  </DemoButton>
                </form>
              ) : null}

              {step === 1 ? (
                <>
                  <p className="flex items-baseline justify-between gap-3">
                    <span className="font-headline text-2xl leading-tight font-medium">Pick any {BOX}</span>
                    <span className="text-sm text-[#1b1a17]/70 tabular-nums" role="status">
                      {count} of {BOX}
                    </span>
                  </p>
                  <ul className="mt-3 mb-4 grid gap-1.5">
                    {dishes.map((d) => {
                      const n = box[d.id];
                      return (
                        <li key={d.id} className={cn("flex items-center gap-2.5 rounded-2xl p-2 transition-colors duration-200", n > 0 && "bg-white")}>
                          <Bowl art={d.art} />
                          <span className="min-w-0 flex-1 leading-tight">
                            <span className="block text-[15px] font-medium whitespace-nowrap max-sm:text-sm">{d.name}</span>
                            <span className="text-[13px] text-[#1b1a17]/65">{d.kcal} kcal</span>
                          </span>
                          {n > 0 ? (
                            <>
                              <Round label={`Remove one ${d.name}`} onClick={() => change(d.id, -1)}>
                                <Minus className="size-4" aria-hidden />
                              </Round>
                              <span key={n} className="demo-pop w-4 text-center font-medium tabular-nums">
                                {n}
                              </span>
                            </>
                          ) : null}
                          <Round label={`Add one ${d.name}`} onClick={() => change(d.id, 1)} disabled={count >= BOX}>
                            <Plus className="size-4" aria-hidden />
                          </Round>
                        </li>
                      );
                    })}
                  </ul>
                  <DemoButton className="mt-auto" disabled={count < BOX} onClick={() => go(2)}>
                    {count < BOX ? `Add ${BOX - count} more` : `Continue, ${money(count * PRICE)}`}
                  </DemoButton>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <p className="font-headline text-2xl leading-tight font-medium">How often?</p>
                  <div className="mt-4 grid gap-2" role="radiogroup" aria-label="How often">
                    {[
                      { on: false, title: "Just this once", note: money(count * PRICE) },
                      { on: true, title: "Every week", note: `${money(count * PRICE * (1 - WEEKLY_OFF))}, 10% off` },
                    ].map((o) => (
                      <button
                        key={o.title}
                        type="button"
                        role="radio"
                        aria-checked={weekly === o.on}
                        onClick={() => setWeekly(o.on)}
                        className={cn(
                          "flex min-h-16 items-center justify-between rounded-2xl px-4 text-left transition-[background-color,box-shadow] duration-200",
                          weekly === o.on ? "bg-white ring-2 ring-signal" : "bg-[#e9e4d8]",
                        )}
                      >
                        <span className="font-medium">{o.title}</span>
                        <span className="text-sm text-[#1b1a17]/70 tabular-nums">{o.note}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="mt-3 min-h-11 self-start text-sm font-medium underline decoration-[#1b1a17]/30 underline-offset-4"
                  >
                    Change the box
                  </button>
                  <SwipeToClaim
                    className="mt-auto"
                    ariaLabel="Pay for the demo order"
                    label={`Swipe to pay ${money(total)}`}
                    shortLabel={`Swipe to pay ${money(total)}`}
                    pendingLabel="Paying…"
                    doneLabel="Paid"
                    onClaim={async () => {
                      await new Promise((r) => window.setTimeout(r, 800));
                      window.setTimeout(() => go(3), 800);
                    }}
                  />
                </>
              ) : null}

              {step === 3 ? (
                <div className="flex flex-1 flex-col" role="status">
                  <p className="font-headline text-3xl leading-tight font-medium">That’s your order in.</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#1b1a17]/75">
                    {weekly ? "Your box arrives on Friday, and every Friday until you pause it." : "Your box arrives on Friday."}{" "}
                    It’s a demo, so nothing has been charged and there’s no dinner coming. Sorry.
                  </p>
                  <DemoButton className="mt-auto" onClick={restart}>
                    <RotateCcw className="size-4" aria-hidden />
                    Order again
                  </DemoButton>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* The owner's side: a ticket coming out of the kitchen printer */}
        <div>
          <Caption>What you see</Caption>
          <div className="relative z-10 h-4 rounded-full bg-[#2b2b30] shadow-[inset_0_-5px_0_#0e0e10]" aria-hidden />
          <div className="mx-3 -mt-2 overflow-hidden">
            <div className="ticket relative bg-white px-5 pt-7 pb-8 text-[14px] leading-relaxed text-[#1b1a17]">
              <p className="flex justify-between font-medium">
                <span>{step === 0 ? "Waiting for an order" : "New order"}</span>
                {step > 0 ? <span className="tabular-nums">#1042</span> : null}
              </p>
              <Row show={step > 0}>
                <span>Deliver to</span>
                <span>{area}, Friday</span>
              </Row>
              {dishes.map((d) => (
                <Row key={d.id} show={box[d.id] > 0}>
                  <span>{d.name}</span>
                  <span className="tabular-nums">x{box[d.id] || 1}</span>
                </Row>
              ))}
              <Row show={step >= 2}>
                <span>{weekly ? "Every week" : "One-off"}</span>
                <span className="tabular-nums">{money(total)}</span>
              </Row>
              <Row show={step === 3}>
                <span className="demo-stamp mt-2 mb-2 ml-1 inline-block rounded-md border-2 border-[#5b48d6] px-2.5 py-0.5 text-base font-semibold text-[#5b48d6]">
                  Paid
                </span>
              </Row>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            There’s no monthly app fee for this. The ordering is built into your site.
          </p>
        </div>
      </div>
    </Panel>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-sm text-white/60">{children}</p>;
}

/** A ticket line that prints in: its height opens from nothing. */
function Row({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} aria-hidden={!show}>
      <div className="overflow-hidden">
        <div className="mt-2 flex justify-between gap-3 border-t border-dashed border-[#1b1a17]/25 pt-2">{children}</div>
      </div>
    </div>
  );
}

function DemoButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#1b1a17] text-[15px] font-medium text-white transition-[background-color,scale] duration-150 hover:bg-[#33312b] active:scale-[0.98] disabled:bg-[#e0dacb] disabled:text-[#1b1a17]/65",
        className,
      )}
      {...props}
    />
  );
}

function Round({ label, ...props }: { label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className="relative grid size-9 shrink-0 place-items-center rounded-full bg-[#1b1a17] text-white transition-[scale,opacity] duration-150 before:absolute before:-inset-1 active:scale-90 disabled:opacity-25"
      {...props}
    />
  );
}

/** A dish from above: bowl, main, rice, greens. */
function Bowl({ art }: { art: readonly [string, string, string, string] | readonly string[] }) {
  const [bowl, main, rice, green] = art;
  return (
    <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden>
      <circle cx="24" cy="24" r="23" fill="#1b1a17" opacity=".12" />
      <circle cx="24" cy="24" r="21" fill={bowl} />
      <path d="M24 7a17 17 0 0 0-17 17c0 6 3 11 8 14 3-10 8-18 16-26a17 17 0 0 0-7-5Z" fill={rice} />
      <path d="M31 12c-8 8-13 16-16 26a17 17 0 0 0 16 1.500c6-3 10-9 10-15.500 0-5-4-10-10-12Z" fill={main} />
      <circle cx="30" cy="22" r="2.600" fill={green} />
      <circle cx="25" cy="29" r="2" fill={green} />
      <circle cx="33" cy="30" r="2.300" fill={green} />
    </svg>
  );
}
