import { Check } from "lucide-react";
import { useId } from "react";
import { MARKETING_CONSENT_TEXT } from "@/lib/marketing";
import { cn } from "@/lib/utils";

/** The unticked opt-in box for the marketing list. For the site's dark form panels. */
export function MarketingOptIn({
  checked,
  onChange,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className={cn("flex min-h-11 cursor-pointer items-start gap-3 text-left", className)}>
      <span className="relative mt-0.5 flex size-5 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer size-5 cursor-pointer appearance-none rounded-md border border-white/30 bg-transparent transition-colors checked:border-white checked:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
        <Check
          className="pointer-events-none absolute size-3.5 text-[#141416] opacity-0 peer-checked:opacity-100"
          strokeWidth={3}
          aria-hidden
        />
      </span>
      <span className="text-[13px] leading-relaxed text-white/65">{MARKETING_CONSENT_TEXT}</span>
    </label>
  );
}
