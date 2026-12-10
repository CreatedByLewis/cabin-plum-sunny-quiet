import { extrasFor, formatGBP, type ExtraId, type PackageId } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ExtrasPicker({
  packageId,
  selected,
  onToggle,
}: {
  packageId: PackageId;
  selected: ExtraId[];
  onToggle: (id: ExtraId) => void;
}) {
  const available = extrasFor(packageId);
  if (available.length === 0) {
    return null;
  }

  return (
    <fieldset>
      <legend className="font-headline text-lg font-medium text-white">Add support after launch?</legend>
      <p className="mt-1 text-sm leading-relaxed text-white/55">
        Partner is optional. Six months, £150 a month. It covers the running of the site, not a second build.
      </p>
      <ul className="mt-4 space-y-2">
        {available.map((item) => {
          const on = selected.includes(item.id);
          return (
            <li key={item.id}>
              <label
                className={cn(
                  "flex cursor-pointer items-start gap-4 rounded-[20px] p-5 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal",
                  on ? "bg-white text-[#1f1f1f]" : "bg-[#262626] text-white hover:bg-[#2e2e33]",
                )}
              >
                <input type="checkbox" className="sr-only" checked={on} onChange={() => onToggle(item.id)} />
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
                    on ? "bg-signal text-white" : "bg-white/10 text-transparent",
                  )}
                >
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-headline text-lg font-medium">{item.name}</span>
                    <span className="shrink-0 text-sm font-medium tabular-nums">
                      {item.monthly ? `${formatGBP(item.price)}/mo` : formatGBP(item.price)}
                    </span>
                  </span>
                  <span className={cn("mt-1 block text-sm leading-relaxed", on ? "text-black/65" : "text-white/60")}>
                    {item.detail}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
