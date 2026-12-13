import { createFileRoute } from "@tanstack/react-router";
import { Prose } from "@/components/prose";
import { Pill } from "@/components/ui/pill";
import type { Block } from "@/lib/blog";
import { openCookieSettings } from "@/lib/consent";
import { breadcrumbs, seo, webPage } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo({
      title: "Privacy and Cookies | CreatedByLewis",
      description:
        "What personal details CreatedByLewis collects through its forms, which cookies the site uses, and how to change your cookie choice or use your rights under UK GDPR.",
      path: "/privacy",
      schema: [webPage("/privacy", "Privacy and Cookies"), breadcrumbs([["Privacy and Cookies", "/privacy"]])],
    }),
  component: PrivacyPage,
});

const who: Block[] = [
  { type: "h2", text: "Who I am" },
  {
    type: "p",
    text: "This site is run by Lewis Stratford, trading as CreatedByLewis, a web design studio in the UK. I decide how your personal details are used, which makes me the data controller. You can reach me at [hello@createdbylewis.com](mailto:hello@createdbylewis.com).",
  },
];

const collect: Block[] = [
  { type: "h2", text: "What I collect and why" },
  {
    type: "p",
    text: "I only collect what you type into a form. I use it to reply to you, book your call, quote for your project and deliver the work. Each form is listed below.",
  },
  {
    type: "list",
    items: [
      "**Booking a call.** Your name, email address, phone number, business name (optional), what you would like to talk about, and the time you pick. I use these to ring you at that time and to send a confirmation with a calendar invite.",
      "**Starting a project or placing an order.** Your name, email address, business name, a description of what you sell and what the site should do, the package and extras you chose, your preferred start date and the prices shown to you. I use these to confirm your order and start the work.",
      "**Getting an estimate.** The same details as above, plus the answers you gave to the estimate questions (such as the package you were recommended and any extras you picked). I use these to send your estimate and follow it up.",
      "**Asking for the prices.** Your email address only. I use it to email you the price list.",
      "**Theme support.** Your name, email address, store address, the theme and topic you chose, your message, and any screenshots or files you attach (images, PDFs or text files). I use these to answer your support request.",
      "**Joining the marketing list.** Only if you tick the box on the website check, booking or order form. I keep your email address, name, business name, phone number (if you gave one), which form you ticked it on, the wording you agreed to and when. I use these to email you occasional website tips and offers. Your name and email address are also added to my contact list at Resend, which sends those emails. Every email has an unsubscribe link, and you can also ask me to remove you at hello@createdbylewis.com. The legal basis is your consent, which you can withdraw at any time.",
      "**Paying a deposit.** Card payments are handled by Stripe on its own checkout page. I never see your card details. If you have already given me your email address, it is passed to Stripe so the receipt goes to you. Stripe tells me whether the payment was made, the amount and the email address you used.",
    ],
  },
  { type: "h3", text: "Where your details go" },
  {
    type: "list",
    items: [
      "Form details are saved in a database that I use to keep track of enquiries and bookings. Only I can open the page that lists them.",
      "If you join the marketing list, your details are kept until you unsubscribe or ask me to remove them.",
      "Form details are emailed to me, and a confirmation is emailed to you. These emails are sent through Resend, an email delivery service. If the email service is unavailable, the enquiry form can fall back to FormSubmit, a form-to-email service, to get the message to me.",
      "Deposit payments go through Stripe, as described above.",
      "Booked calls include a calendar file in the confirmation email so you can add the call to your own calendar.",
    ],
  },
  {
    type: "p",
    text: "I do not sell your details or use them for anything unrelated to your request, apart from the marketing emails described above if you opted in to them. I keep them only for as long as needed to reply to you and deliver the work, and for any records I am required to keep.",
  },
  {
    type: "p",
    text: "The legal basis for this is that you asked me to get in touch or to quote for and carry out work for you (taking steps at your request before a contract, and performing a contract), and my legitimate interest in running a small business and answering enquiries.",
  },
  {
    type: "p",
    text: "When your order or estimate is placed, a copy of it is also kept in your own browser, so you can see it again on the same device. It stays on your device and I do not receive it from there.",
  },
  {
    type: "p",
    text: "The site also loads its fonts from Google Fonts and uses Vercel Speed Insights to measure how quickly pages load. It also uses Vercel Web Analytics to count visits, which pages are viewed and where visitors come from. Web Analytics sets no cookies and does not identify you; it reports totals only. Your browser contacts those services when you visit, so they receive technical details such as your IP address.",
  },
];

const cookiesIntro: Block[] = [
  { type: "h2", text: "Cookies and similar storage" },
  { type: "h3", text: "Essential" },
  {
    type: "list",
    items: [
      "**Your cookie choice.** When you accept or reject cookies, your choice is stored in your browser (in local storage) so I do not ask you again. It is not sent to me.",
      "**Your saved orders.** After you place an order or estimate, a copy is stored in your browser, as described above.",
      "**A page reload marker.** If the site has been updated while you were browsing, a short note is kept for the length of your visit so the page does not reload repeatedly.",
    ],
  },
  { type: "h3", text: "Optional" },
  {
    type: "p",
    text: "**Meta Pixel.** If you accept, I load the Meta Pixel from Meta (the company behind Facebook and Instagram). I use it to measure which Facebook and Instagram adverts lead to visits, bookings and enquiries. It only loads after you accept, and it does not load if you reject or have not chosen. When it loads, Meta sets its own cookie (called _fbp) and receives technical details such as your IP address, browser and the pages you visit here. No form contents are sent to Meta: not your name, email address, phone number or anything you type. Meta's own use of this data is covered by its privacy policy at [facebook.com/privacy/policy](https://www.facebook.com/privacy/policy).",
  },
];

const cookiesChange: Block[] = [
  {
    type: "p",
    text: "You can change your choice at any time. Rejecting is just as easy as accepting, and the site works the same either way.",
  },
];

const rights: Block[] = [
  { type: "h2", text: "Your rights under UK GDPR" },
  { type: "p", text: "You have the right to:" },
  {
    type: "list",
    items: [
      "ask for a copy of the personal details I hold about you (access)",
      "ask me to correct anything that is wrong (correction)",
      "ask me to delete your details (deletion)",
      "object to me using your details, or ask me to restrict it (objection)",
    ],
  },
  {
    type: "p",
    text: "To use any of these, email [hello@createdbylewis.com](mailto:hello@createdbylewis.com). If you are not happy with how I have handled your details, you can complain to the Information Commissioner's Office at [ico.org.uk](https://ico.org.uk).",
  },
];

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="eyebrow">Privacy</p>
      <h1 className="mt-4 font-display text-5xl leading-display font-medium text-ink sm:text-6xl">
        Privacy and Cookies
      </h1>
      <p className="mt-4 text-sm text-muted">Last updated: 10 December 2026</p>
      <div className="mt-10 space-y-6">
        <Prose blocks={who} />
        <Prose blocks={collect} />
        <Prose blocks={cookiesIntro} />
        <Prose blocks={cookiesChange} />
        <Pill tone="dark" onClick={() => openCookieSettings()}>
          Change cookie settings
        </Pill>
        <Prose blocks={rights} />
      </div>
    </main>
  );
}
