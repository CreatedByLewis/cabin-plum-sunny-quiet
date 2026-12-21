import { createServerFn } from "@tanstack/react-start";
import { formatGBP, packages } from "@/lib/content";
import {
  CHECK_STEPS,
  checkAnswer,
  displayWebsite,
  normaliseMobile,
  normaliseWebsite,
  type CheckAnswers,
} from "@/lib/website-check";

const INBOX = "hello@createdbylewis.com";
const PHONE = "07484 686442";

export type EnquiryInput = {
  kind: "order" | "estimate";
  ref: string;
  name: string;
  email: string;
  business: string;
  about: string;
  packageName: string;
  timeline: string;
  meeting?: string;
  build: number;
  deposit: number;
  extras?: string;
  /** Estimate only: their budget range, the way they chose to start, and the advice they were shown */
  budget?: string;
  plan?: string;
  advice?: string;
  /** Replaces "from £x" in the confirmation, e.g. for pay monthly */
  priceText?: string;
  /** Ticked the box to join the marketing list */
  marketing?: boolean;
};

export type ConsultationInput = {
  ref: string;
  name: string;
  email: string;
  business: string;
  phone: string;
  meeting: string;
  when: string;
  startsAt: string;
  about: string;
};

export const sendConsultation = createServerFn({ method: "POST" })
  .inputValidator((input: ConsultationInput) => input)
  .handler(async ({ data }) => {
    const name = clip(data.name, 120);
    const email = clip(data.email, 200);
    const business = clip(data.business, 160);
    const phone = clip(data.phone, 40);
    const about = clip(data.about, 4000);
    if (!name || !business || !phone || about.length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false as const, message: "Check the name, email, phone, business, and what you want to talk about." };
    }

    const { consultationCalendar } = await import("@/lib/mail.server");
    const calendar = consultationCalendar({
      startsAt: clip(data.startsAt, 16),
      meeting: clip(data.meeting, 80),
      email,
      name,
      business,
      phone,
      ref: clip(data.ref, 20),
    });

    const message = [
      `Ref: ${clip(data.ref, 20)}`,
      "Type: Consultation",
      "Deposit: none",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Business: ${business}`,
      `Talk: ${clip(data.meeting, 80)}`,
      `When: ${clip(data.when, 160)}`,
      `Video: ${calendar?.joinUrl ?? "No time locked, so no link yet."}`,
      "",
      about,
    ]
      .filter(Boolean)
      .join("\n");

    return postToInbox({
      kind: "consultation",
      name,
      email,
      phone,
      business,
      message,
      subject: `Consultation ${clip(data.ref, 20)}: ${business}`,
      heading: "You’re booked.",
      paragraphs: calendar
        ? [
            `We'll talk ${clip(data.meeting, 80)}. Nothing to pay.`,
            `Join here: ${calendar.joinUrl}`,
            `If you need to change it, call ${PHONE}.`,
            "Lewis",
          ]
        : [
            `Thanks. You're booked for ${clip(data.when, 160)}.`,
            `We'll talk ${clip(data.meeting, 80)}. Nothing to pay.`,
            `If you need to change it, call ${PHONE}.`,
            "Lewis",
          ],
      appointment: calendar
        ? {
            weekday: calendar.weekday,
            date: calendar.date,
            time: calendar.time,
            detail: calendar.detail,
            googleUrl: calendar.googleUrl,
            outlookUrl: calendar.outlookUrl,
          }
        : undefined,
      ics: calendar?.ics,
    });
  });

export type BookingInput = {
  startsAt: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  about: string;
  marketing?: boolean;
};

/** Times already taken, from today on, for the booking calendar. */
export const takenSlots = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { getSql } = await import("@/lib/db");
    const { londonNow } = await import("@/lib/booking");
    const sql = await getSql();
    const rows = await sql<{ starts_at: string }>`
      select starts_at from call_bookings where starts_at >= ${londonNow().slice(0, 10)}
    `;
    return { taken: rows.map((r) => r.starts_at), ready: true };
  } catch {
    // `ready: false` means the calendar could not read its table
    return { taken: [] as string[], ready: false };
  }
});

/** Book a call. The database's unique index decides who gets a time if two people ask at once. */
export const bookCall = createServerFn({ method: "POST" })
  .inputValidator((input: BookingInput) => input)
  .handler(async ({ data }) => {
    const { isOpenSlot, dayLabel, clockLabel, SLOT_MINUTES } = await import("@/lib/booking");
    const startsAt = clip(data.startsAt, 16);
    const name = clip(data.name, 120);
    const email = clip(data.email, 200);
    const phone = clip(data.phone, 40);
    const business = clip(data.business, 160);
    const about = clip(data.about, 2000);

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, "").length < 9) {
      return { ok: false as const, reason: "details" as const, message: "Check your name, email and phone number." };
    }
    if (!isOpenSlot(startsAt)) {
      return { ok: false as const, reason: "closed" as const, message: "That time is no longer available. Pick another." };
    }

    const ref = `CALL-${startsAt.replace(/\D/g, "").slice(2)}`;
    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();
      const rows = await sql<{ id: number }>`
        insert into call_bookings (starts_at, ref, name, email, phone, business, about)
        values (${startsAt}, ${ref}, ${name}, ${email}, ${phone}, ${business}, ${about})
        on conflict (starts_at) do nothing
        returning id
      `;
      if (rows.length === 0) {
        return { ok: false as const, reason: "taken" as const, message: "Someone has just taken that time. Pick another." };
      }
    } catch {
      return { ok: false as const, reason: "error" as const, message: `That didn’t save. Try again, or ring ${PHONE}.` };
    }

    const [date, time] = startsAt.split("T");
    const when = `${dayLabel(date)} at ${clockLabel(time)}`;
    const { consultationCalendar, sendThemedMail } = await import("@/lib/mail.server");
    const calendar = consultationCalendar({
      startsAt,
      meeting: "A 30-minute phone call",
      email,
      name,
      business: business || "New enquiry",
      phone,
      ref,
      minutes: SLOT_MINUTES,
      byPhone: true,
    });
    const appointment = calendar
      ? {
          weekday: calendar.weekday,
          date: calendar.date,
          time: calendar.time,
          detail: calendar.detail,
          googleUrl: calendar.googleUrl,
          outlookUrl: calendar.outlookUrl,
        }
      : undefined;
    const message = [
      `Ref: ${ref}`,
      "Type: Phone call, 30 minutes",
      `When: ${when} (UK time)`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      business ? `Business: ${business}` : "",
      "",
      about,
    ]
      .filter(Boolean)
      .join("\n");

    const { saveEnquiry } = await import("@/lib/enquiries");
    await saveEnquiry({ kind: "call", name, email, phone, business, subject: `Call booked: ${when}`, message });
    await optIn(data.marketing, { email, name, phone, business, source: "Booked a call" });

    // The booking is saved either way, so tell both people separately: one failing must not stop the other.
    const [customer] = await Promise.all([
      sendThemedMail({
        to: email,
        subject: "Your call is booked",
        heading: "Your call is booked.",
        paragraphs: [
          `${when}, UK time. I’ll ring you on ${phone}.`,
          "It’s a 30-minute chat about your business and whether a new site would help. Nothing to pay.",
          `If you need to change it, call ${PHONE} or reply to this email.`,
          "Lewis",
        ],
        replyTo: INBOX,
        text: `Your call is booked: ${when}, UK time. I’ll ring you on ${phone}. If you need to change it, call ${PHONE}.`,
        appointment,
        ics: calendar?.ics,
      }),
      sendThemedMail({
        to: INBOX,
        subject: `Call booked: ${when}, ${name}`,
        heading: `Call booked: ${when}`,
        paragraphs: message.split("\n").filter(Boolean),
        replyTo: email,
        text: message,
        appointment,
        ics: calendar?.ics,
      }),
    ]);

    return {
      ok: true as const,
      when,
      emailed: customer.ok,
      googleUrl: calendar?.googleUrl ?? "",
      outlookUrl: calendar?.outlookUrl ?? "",
    };
  });

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: EnquiryInput) => input)
  .handler(async ({ data }) => {
    const name = clip(data.name, 120);
    const email = clip(data.email, 200);
    const business = clip(data.business, 160);
    const about = clip(data.about, 4000);
    if (!name || !business || !about || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false as const, message: "Check the name, email, and what you sell." };
    }

    const pounds = (value: number) =>
      new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(
        value,
      );

    const message = [
      `Ref: ${clip(data.ref, 20)}`,
      `Type: ${data.kind === "order" ? "Order" : "Estimate"}`,
      `Package: ${clip(data.packageName, 80)}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Business: ${business}`,
      `Timeline: ${clip(data.timeline, 80)}`,
      data.meeting ? `Meeting: ${clip(data.meeting, 80)}` : "",
      `Price: ${pounds(data.build)}`,
      data.deposit ? `Deposit: ${pounds(data.deposit)}` : "",
      data.extras ? `Extras: ${clip(data.extras, 240)}` : "",
      data.budget ? `Budget: ${clip(data.budget, 60)}` : "",
      data.plan ? `Chose: ${clip(data.plan, 80)}` : "",
      "",
      about,
      data.advice ? `\nWhat they were told:\n${clip(data.advice, 1500)}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const kind = data.kind === "order" ? "order" : "estimate";
      await optIn(data.marketing, { email, name, business, source: kind === "order" ? "Started a project" : "Got an estimate" });
      return await postToInbox({
        kind,
        name,
        email,
        business,
        message,
        subject: `${data.kind === "order" ? "Order" : "Estimate"} ${clip(data.ref, 20)}: ${business}`,
        heading: kind === "order" ? "You’re in the queue." : "Estimate received.",
        paragraphs: [
          kind === "order"
            ? `Thanks. ${business} is in the queue for ${clip(data.packageName, 80)}${data.extras ? `, with ${clip(data.extras, 240)}` : ""}.`
            : `Thanks. I've got your estimate for ${clip(data.packageName, 80)}${data.extras ? `, with ${clip(data.extras, 240)}` : ""}, ${data.priceText ? clip(data.priceText, 120) : `from ${pounds(data.build)}`}.`,
          kind === "order"
            ? `The deposit to start is ${pounds(data.deposit)}. I'll reply to this email, or call ${PHONE}.`
            : `I'll reply to this email. You can also call ${PHONE}.`,
          "Lewis",
        ],
      });
    } catch {
      return { ok: false as const, message: "That didn’t send. Try again in a moment." };
    }
  });

export const sendPrices = createServerFn({ method: "POST" })
  .inputValidator((input: { email: string; confirm?: boolean; company?: string; startedAt?: number }) => input)
  .handler(async ({ data }) => {
    const email = clip(data.email, 200);
    if (data.company?.trim()) {
      return { ok: true as const, message: "" };
    }
    if (!data.confirm) {
      return { ok: false as const, message: "Tick the box so I know it isn’t a bot." };
    }
    if (data.startedAt && Date.now() - data.startedAt < 2500) {
      return { ok: false as const, message: "Wait a moment, then send it again." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false as const, message: "That email doesn’t look right." };
    }

    const summaries: Record<string, string> = {
      order: "A homepage and a way to enquire, book or buy.",
      box: "A delivery-area check and custom ordering or booking you own.",
      complete: "Custom ordering, subscriptions, search and a refresh of your branding.",
    };
    const priceRows = packages.map((pkg) => ({
      name: pkg.name,
      detail: summaries[pkg.id] ?? pkg.fit,
      price: formatGBP(pkg.price),
      start: formatGBP(Math.round(pkg.price * 0.25)),
      time: pkg.time,
      extra: pkg.retainer ? `then ${formatGBP(pkg.retainer.monthly)} a month for ${pkg.retainer.months} months` : undefined,
      featured: pkg.featured,
    }));

    return postToInbox({
      kind: "prices",
      name: email,
      email,
      message: `Asked for the prices.\nEmail: ${email}`,
      subject: `Prices: ${email}`,
      heading: "The prices.",
      paragraphs: [
        "25% now. The balance is only due once the site is live and you’re happy with it.",
        "Partner is optional: £150 a month for six months after launch. It covers product changes, fixes and one improvement a month, and isn’t included in the build price.",
        "These are “from” prices. I’ll confirm the exact figure once I know what your site needs. Questions? Call 07484 686442.",
        "Lewis",
      ],
      prices: priceRows,
    });
  });

export type WebsiteCheckInput = CheckAnswers & { company?: string; startedAt?: number; marketing?: boolean };

/** A request for Lewis to check someone's website personally. */
export const requestWebsiteCheck = createServerFn({ method: "POST" })
  .inputValidator((input: WebsiteCheckInput) => input)
  .handler(async ({ data }) => {
    // the hidden field only bots fill in: pretend it worked
    if (data.company?.trim()) return { ok: true as const, message: "" };
    if (data.startedAt && Date.now() - data.startedAt < 4000) {
      return { ok: false as const, message: "Wait a moment, then send it again." };
    }
    for (const step of CHECK_STEPS) {
      const problem = checkAnswer(step.field, String(data[step.field] ?? ""));
      if (problem) return { ok: false as const, message: problem, field: step.field };
    }

    const website = normaliseWebsite(data.website) as string;
    const mobile = normaliseMobile(data.mobile) as string;
    const first = clip(data.firstName, 60);
    const name = `${first} ${clip(data.lastName, 60)}`;
    const business = clip(data.business, 160);
    const location = clip(data.location, 120);
    const email = clip(data.email, 200);
    const site = displayWebsite(website);

    const message = [
      `Website: ${website}`,
      `Name: ${name}`,
      `Business: ${business}`,
      `Location: ${location}`,
      `Email: ${email}`,
      `Mobile: ${mobile}`,
    ].join("\n");

    try {
      await optIn(data.marketing, { email, name, phone: mobile, business, source: "Free website check" });
      return await postToInbox({
        kind: "website-check",
        name,
        email,
        phone: mobile,
        business,
        message,
        subject: `Website check: ${business} (${site})`,
        heading: "Your website check is booked in.",
        paragraphs: [
          `Thanks, ${first}. I'll go through ${site} myself: how quickly it loads on a phone, what Google sees, and how easy it is to order, book or get in touch.`,
          `You'll get my review by email within 48 hours. If anything's urgent, call ${PHONE}.`,
          "Lewis",
        ],
      });
    } catch {
      return { ok: false as const, message: "That didn’t send. Try again in a moment." };
    }
  });

function postToInbox(input: {
  kind: string;
  name: string;
  email: string;
  phone?: string;
  business?: string;
  message: string;
  subject: string;
  heading: string;
  paragraphs: string[];
  appointment?: {
    weekday: string;
    date: string;
    time: string;
    detail: string;
    googleUrl: string;
    outlookUrl: string;
  };
  ics?: string;
  prices?: { name: string; detail: string; price: string; start: string; time: string; extra?: string; featured?: boolean }[];
}) {
  return deliver(input);
}

async function deliver(input: {
  kind: string;
  name: string;
  email: string;
  phone?: string;
  business?: string;
  message: string;
  subject: string;
  heading: string;
  paragraphs: string[];
  appointment?: {
    weekday: string;
    date: string;
    time: string;
    detail: string;
    googleUrl: string;
    outlookUrl: string;
  };
  ics?: string;
  prices?: { name: string; detail: string; price: string; start: string; time: string; extra?: string; featured?: boolean }[];
}) {
  const { saveEnquiry } = await import("@/lib/enquiries");
  await saveEnquiry({
    kind: input.kind,
    name: input.name,
    email: input.email,
    phone: input.phone,
    business: input.business,
    subject: input.subject,
    message: input.message,
  });
  const { sendThemedMail } = await import("@/lib/mail.server");
  const customer = await sendThemedMail({
    to: input.email,
    subject: input.heading,
    heading: input.heading,
    paragraphs: input.paragraphs,
    replyTo: INBOX,
    text: input.paragraphs.join("\n\n"),
    appointment: input.appointment,
    prices: input.prices,
    ics: input.ics,
  });

  if (customer.missingKey) return postViaForm(input);

  if (customer.ok) {
    await sendThemedMail({
      to: INBOX,
      subject: input.subject,
      heading: input.subject,
      paragraphs: input.message.split("\n").filter(Boolean),
      replyTo: input.email,
      text: input.message,
      appointment: input.appointment,
      ics: input.ics,
    });
  }

  return { ok: customer.ok, message: customer.ok ? "" : customer.message || "That didn’t send. Try again in a moment." };
}

function postViaForm(input: { name: string; email: string; message: string; subject: string; paragraphs: string[] }) {
  return fetch(`https://formsubmit.co/ajax/${INBOX}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: "https://www.createdbylewis.com",
      Referer: "https://www.createdbylewis.com/",
    },
    body: JSON.stringify({
      name: input.name,
      email: input.email,
      message: input.message,
      _subject: input.subject,
      _replyto: input.email,
      _autoresponse: input.paragraphs.join("\n\n"),
      _template: "box",
      _captcha: "false",
    }),
  })
    .then(async (response) => {
      const body = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
      const ok = response.ok && (body?.success === true || body?.success === "true");
      return {
        ok,
        message: body?.message || (ok ? "" : "That didn’t send. Try again in a moment."),
      };
    })
    .catch(() => ({ ok: false, message: "That didn’t send. Try again in a moment." }));
}

/** Adds them to the marketing list only when they ticked the box. */
async function optIn(
  ticked: boolean | undefined,
  person: { email: string; name: string; phone?: string; business?: string; source: string },
) {
  if (ticked !== true) return;
  const { recordOptIn } = await import("@/lib/marketing.server");
  await recordOptIn(person);
}

function clip(value: string, max: number) {
  return value.trim().slice(0, max);
}
