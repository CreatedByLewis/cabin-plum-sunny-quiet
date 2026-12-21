import type { PackageId } from "@/lib/content";

export type HasSite = "yes" | "no";
export type JobId = "ordering" | "box" | "full";
export type BrandChoice = "site" | "works";
export type Meeting = "person" | "video" | "either";

export type EstimateAnswers = {
  hasSite: HasSite | null;
  job: JobId | null;
  brand: BrandChoice | null;
};

export const meetings: { id: Meeting; title: string; detail: string }[] = [
  { id: "person", title: "In person", detail: "Wherever suits you, or we can do it on a call." },
  { id: "video", title: "Video call", detail: "We go through it on a call." },
  { id: "either", title: "Either is fine", detail: "I’ll fit around whatever works for you." },
];

export function jobsFor(_hasSite: HasSite | null) {
  return [
    {
      id: "ordering" as const,
      title: "Enquiries, bookings or a store",
      detail: "People land, see what you do, and enquire, book or buy. That’s Start.",
    },
    {
      id: "box" as const,
      title: "Custom ordering or booking",
      detail: "Customers put the order or booking together themselves, with a delivery-area check. That’s Grow.",
    },
    {
      id: "full" as const,
      title: "All of that, plus subscriptions",
      detail: "Everything in Start and Grow, plus weekly or monthly subscriptions to keep customers coming back, and a refresh of your branding.",
    },
  ];
}

export function recommend(answers: EstimateAnswers): PackageId | null {
  if (answers.job === "ordering") return "order";
  if (answers.job === "box") return "box";
  if (answers.job === "full") return "complete";
  return null;
}

export function why(id: PackageId) {
  if (id === "order") return "Start. A homepage and a way to enquire, book or buy.";
  if (id === "box") return "Grow. A delivery-area check and custom ordering or booking you own.";
  return "Stay. Everything in Start and Grow, plus weekly or monthly subscriptions to keep customers coming back, and a refresh of your branding.";
}

export type Budget = "under-1k" | "1k-2k" | "2k-plus" | "unsure";
/** How they want to start: the matched package, or one of the options for smaller budgets. */
export type Plan = "package" | "landing" | "monthly";

export const budgets: { id: Budget; title: string; detail: string }[] = [
  { id: "under-1k", title: "Under £1,000", detail: "I’ll show you ways to start that fit." },
  { id: "1k-2k", title: "£1,000 to £2,000", detail: "Start or Grow, or Stay scoped to fit." },
  { id: "2k-plus", title: "£2,000 or more", detail: "Any package, with room for extras." },
  { id: "unsure", title: "Not sure yet", detail: "That’s fine. The prices are a starting point." },
];

/** What a smaller budget can start with. Prices here are fixed by Lewis, not worked out. */
export const LANDING_PRICE = 500;
export const MONTHLY = { setup: 300, monthly: 200, months: 12 } as const;

export function plansFor(packageName: string) {
  return [
    {
      id: "landing" as const,
      title: "A landing page, from £500",
      detail:
        "One page: who you are, what you offer, photos and a way to get in touch. Built for phones and live on your domain. You can add more later.",
    },
    {
      id: "monthly" as const,
      title: "Pay monthly",
      detail: `Your ${packageName} site for £300 to start, then £200 a month for 12 months, with hosting and small changes included. The site is yours after the 12 months.`,
    },
    {
      id: "package" as const,
      title: `${packageName} anyway`,
      detail: "Stretch to the package that does everything you picked. The deposit is 25%, the rest when it’s live.",
    },
  ];
}

export function budgetLabel(budget: Budget | null) {
  return budgets.find((item) => item.id === budget)?.title ?? "Not given";
}

export function planLabel(plan: Plan, packageName: string) {
  if (plan === "landing") return "Landing page";
  if (plan === "monthly") return `Pay monthly (${packageName})`;
  return packageName;
}

/**
 * A recommendation written from their answers: a few sentences picked to match, so the result
 * reads as advice for their business rather than a package description. No AI: every line is here.
 */
export function advice(a: {
  hasSite: HasSite | null;
  job: JobId | null;
  budget: Budget | null;
  plan: Plan;
  timeline: string | null;
  packageName: string;
  packageTime: string;
  packagePrice: number;
}): string[] {
  const lines: string[] = [];

  if (a.plan === "landing") {
    lines.push(
      "A landing page gets you online properly now: one clear page that says what you do and makes it easy to get in touch.",
    );
    if (a.job === "box" || a.job === "full")
      lines.push(
        `When you’re ready for ${a.job === "full" ? "subscriptions and custom ordering" : "custom ordering or booking"}, it grows into the full site, so nothing is wasted.`,
      );
  } else if (a.plan === "monthly") {
    lines.push(
      `Paying monthly gets you the full ${a.packageName} site without a big bill up front: £300 to start, then £200 a month for 12 months.`,
    );
    lines.push("Hosting and small changes each month are included, and the site is yours outright after the 12 months.");
  } else {
    if (a.job === "ordering")
      lines.push(`${a.packageName} fits: a site that explains what you do and lets people enquire, book or buy on their phone.`);
    if (a.job === "box")
      lines.push(
        `${a.packageName} fits: customers build their own order or booking, with a delivery-area check, and there’s no monthly app fee to someone else.`,
      );
    if (a.job === "full")
      lines.push(
        `${a.packageName} fits: everything in Start and Grow, plus subscriptions that bring customers back each week or month, with your branding refreshed.`,
      );
  }

  if (a.hasSite === "yes")
    lines.push(
      "As you already have a site, I’ll keep what works, move your content across and set up redirects so you don’t lose the places you already show up on Google.",
    );
  else if (a.hasSite === "no")
    lines.push("As this is your first site, we start with discovery: who your customers are and what they need to do, agreed in a written brief.");

  if (a.plan === "package") {
    if (a.budget === "1k-2k" && a.packagePrice > 2000)
      lines.push(`Stay is from £2,000, just above your range. We can scope it to fit, or spread it by paying monthly.`);
    if (a.budget === "unsure")
      lines.push(`Prices are “from” prices: ${a.packageName} starts at £${a.packagePrice.toLocaleString("en-GB")}, and we can shape it to your budget on the call.`);
  }

  if (a.timeline === "As soon as you can" && a.plan !== "landing")
    lines.push(`${a.packageName} takes ${a.packageTime.toLowerCase()} once we start, so you could be live within the month.`);

  return lines;
}
