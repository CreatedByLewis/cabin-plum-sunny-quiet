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
