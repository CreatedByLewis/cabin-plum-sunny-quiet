// Blog posts. Body blocks are plain data so the same content feeds the page,
// the structured data, the sitemap and llms.txt.
// Inline text supports **bold** and [links](/path) only.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "callout"; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  /** Shorter title for search results, when the headline is long. */
  seoTitle?: string;
  description: string;
  published: string; // ISO date
  updated: string;
  readingMinutes: number;
  tags: string[];
  lede: string;
  body: Block[];
  sources: { label: string; url: string }[];
};

export const posts: Post[] = [
  {
    slug: "website-legal-requirements-uk",
    title: "What Your Website Legally Needs: A UK Guide to Privacy, Cookies and Terms",
    seoTitle: "Website Legal Requirements UK: Privacy, Cookies and Terms",
    description:
      "Website legal requirements in the UK in plain English: privacy notices, cookie banners after the 2026 changes, business details, shop terms and the ICO fee.",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingMinutes: 9,
    tags: ["Website Basics", "Legal", "Ecommerce", "Small Business"],
    lede: "Nobody starts a business because they love privacy policies. But a website that collects orders, emails or enquiries comes with a handful of legal duties, and most small business owners only find out about them when a customer, a competitor or a letter points it out. The good news is that the list is short, the rules changed in your favour on cookies in 2026, and none of it needs to make your site look like a solicitor’s office. This guide covers what a UK business website needs, what changed recently and how to get it done without drowning in jargon.",
    body: [
      {
        type: "callout",
        title: "I’m a web designer, not a lawyer",
        text: "This is a practical overview based on official UK guidance, written to help you ask the right questions. It isn’t legal advice. If your business handles sensitive information such as health data, or you’re unsure how a rule applies to you, speak to a solicitor or check the ICO’s guidance directly.",
      },

      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "For most UK small businesses, a website needs:",
      },
      {
        type: "list",
        items: [
          "**A privacy notice** explaining what personal data you collect, why, who you share it with, how long you keep it and what rights people have.",
          "**A cookie notice, and consent where it’s needed.** Advertising and tracking cookies still need a clear opt in. Some analytics and preference cookies no longer do, provided you explain them and let people object.",
          "**Your business details:** your name, a geographic address and an email address. Limited companies must also show their registered number, registered office and where they’re registered.",
          "**Terms of sale, if you sell online,** covering prices, delivery, how to pay and how to cancel.",
          "**The ICO data protection fee,** paid each year unless you’re exempt.",
        ],
      },
      {
        type: "p",
        text: "If you sell nothing and collect nothing, the list shrinks. But almost every site has a contact form or analytics, and that’s enough to bring most of this into play.",
      },

      { type: "h2", text: "A Privacy Notice That People Can Actually Read" },
      {
        type: "p",
        text: "Under UK GDPR, people have the right to be told how you use their personal data. On a website, that usually means a privacy page linked from your footer and from any form that collects details. A name and email on a contact form counts. So does a delivery address at checkout.",
      },
      {
        type: "p",
        text: "The ICO lists what the notice must cover. For data you collect directly from people, these items are always required:",
      },
      {
        type: "list",
        items: [
          "**Who you are** and how to contact you.",
          "**Why you’re using the data,** with each purpose spelled out separately, such as fulfilling orders, answering enquiries or sending a newsletter.",
          "**Your lawful basis** for each purpose, for example performing a contract for an order, or consent for marketing emails.",
          "**How long you keep it,** or how you decide.",
          "**People’s rights,** such as asking for a copy of their data or asking you to delete it.",
          "**That they can complain to the ICO,** with the ICO’s contact details.",
        ],
      },
      {
        type: "p",
        text: "Depending on your setup, you’ll also need to say who else receives the data (your payment provider, courier or email platform), whether it leaves the UK, and how people can withdraw consent. If you use Mailchimp, Klaviyo or a similar tool, or your platform stores data on servers abroad, that’s worth a sentence.",
      },
      {
        type: "callout",
        title: "Write it for your customers, not for a court",
        text: "A privacy notice copied from a huge company is usually wrong for a small one. It mentions things you don’t do and misses the things you do. A short page in plain English that describes your actual tools and processes is far better than five thousand words of someone else’s legalese.",
      },

      { type: "h2", text: "Cookies: What Changed in 2026" },
      {
        type: "p",
        text: "For years, the rule in the UK was simple and strict: any cookie that wasn’t strictly necessary needed consent first. That meant even basic visitor statistics needed a banner and a click before they could run.",
      },
      {
        type: "p",
        text: "The Data (Use and Access) Act 2025 relaxed that. The cookie changes came into force on 5 February 2026, and the ICO finalised its updated guidance on cookies and similar technologies on 29 April 2026. There are now two new categories that don’t need prior consent:",
      },
      {
        type: "list",
        items: [
          "**Statistics,** where the cookie is used only to measure how your site is used so you can improve it.",
          "**Appearance and functionality,** where the cookie adapts or enhances how the site looks or works for the visitor, such as remembering their preferences.",
        ],
      },
      {
        type: "p",
        text: "There are conditions. You must give clear and comprehensive information about what these cookies do, offer a simple, free way to object, and respect it when someone does. Statistics gathered this way can only be shared with someone helping you make those improvements. Cookies for security, fraud prevention and logging in remain exempt as strictly necessary, as they always were.",
      },
      {
        type: "table",
        caption: "How common cookies are treated after the 2026 changes.",
        head: ["Type of cookie", "Consent needed first?", "What you still need to do"],
        rows: [
          ["Basket, checkout and login", "No", "Mention them in your cookie information"],
          ["Security and fraud prevention", "No", "Mention them in your cookie information"],
          ["Analytics used only to improve your site", "No, if the conditions are met", "Explain them clearly and offer an easy way to object"],
          ["Remembering preferences or display choices", "No, if the conditions are met", "Explain them clearly and offer an easy way to object"],
          ["Advertising and retargeting", "Yes", "Opt in before they load"],
          ["Social media pixels and cross-site tracking", "Yes", "Opt in before they load"],
        ],
      },
      {
        type: "callout",
        title: "Check what your analytics actually does",
        text: "The statistics exemption only covers measuring your own site to improve it. If your analytics tool is linked to advertising, builds profiles for marketing or passes data to others for their own purposes, treat it as needing consent. When in doubt, keep it behind the banner.",
      },
      {
        type: "p",
        text: "The stakes went up at the same time. According to commentary on the Act, the maximum fine for breaking the cookie rules rose from £500,000 to £17.5 million or 4% of worldwide turnover, whichever is higher. Small businesses are rarely the ICO’s first target, but a banner that loads the Meta pixel before anyone clicks anything is an easy thing to fix.",
      },

      { type: "h2", text: "Show Who You Are" },
      {
        type: "p",
        text: "The Electronic Commerce Regulations 2002 require any business offering services online to make certain details easy to find. That includes your business name, the geographic address where you’re based, contact details including an email address, your VAT number if you’re registered, and your registration number if you’re on a public register such as Companies House. If you mention prices, you must say whether they include tax and delivery.",
      },
      {
        type: "p",
        text: "Company law adds to this. Trading Standards guidance says a limited company must show on its website:",
      },
      {
        type: "list",
        items: [
          "**Its registered name.**",
          "**Its registered number.**",
          "**Its registered office address.**",
          "**The part of the UK it’s registered in,** such as England and Wales.",
        ],
      },
      {
        type: "p",
        text: "If you’re a sole trader or partnership trading under a name that isn’t your own, you must show the owner’s or partners’ full names and an address where the business can be contacted and legal documents can be served.",
      },
      {
        type: "p",
        text: "A tidy footer line usually covers most of this. On the food sites I build, I put the company details in the footer of every page and repeat them on the contact page, so they’re always one scroll away.",
      },
      {
        type: "callout",
        title: "Working from home?",
        text: "Many small food and craft businesses run from a home address and don’t want it on every page. A registered office service or business address can help, but the address you show still needs to be one where you can genuinely be contacted. Don’t invent one.",
      },

      { type: "h2", text: "Terms and Information for Online Shops" },
      {
        type: "p",
        text: "If you take orders online, the Consumer Contracts Regulations apply. GOV.UK says that before someone orders, you need to give them, in a form they can save:",
      },
      {
        type: "list",
        items: [
          "**Your business name, contact details and address.**",
          "**A description** of what they’re buying.",
          "**The price including all taxes,** and how they can pay.",
          "**Delivery arrangements, costs and how long delivery will take.**",
          "**How they can cancel,** when they lose the right to cancel, and a standard cancellation form if they can cancel.",
          "**Minimum contract length and billing period,** which matters if you sell subscriptions.",
        ],
      },
      {
        type: "p",
        text: "You also need to make it clear that clicking the final button means paying, list the steps involved in ordering, let people correct mistakes, and make your terms downloadable or printable. After the order, you must confirm it no later than delivery, and deliver within 30 days unless you’ve agreed otherwise.",
      },
      {
        type: "p",
        text: "The right to cancel is where small shops most often slip. For most goods, customers can cancel up to 14 days after delivery without giving a reason. GOV.UK warns that if you don’t tell them about this right, they can cancel at any time in the next 12 months. That’s a long tail of risk for the sake of one paragraph.",
      },
      {
        type: "p",
        text: "Food is a special case. Goods that can deteriorate or expire rapidly are generally outside the cancellation right, which usually covers fresh meals and produce, and GOV.UK lists regularly supplied food and drink among the exceptions to the distance selling rules. Your terms should still say this plainly. I covered it in more detail in [selling subscriptions on Shopify](/blog/selling-subscriptions-on-shopify) and [what every meal prep website needs](/blog/what-every-meal-prep-website-needs).",
      },

      { type: "h2", text: "The ICO Fee" },
      {
        type: "p",
        text: "Most organisations that handle personal data must pay the ICO an annual data protection fee, unless they’re exempt. GOV.UK says it’s £52 or £78 for most organisations, including small and medium-sized businesses, and up to £3,763 for large ones with high turnover and many staff. If you don’t pay when you should, the ICO can fine you.",
      },
      {
        type: "p",
        text: "Some businesses are exempt, depending on what they use personal data for. The ICO has a short self-assessment on its website that tells you whether you need to pay and which tier you’re in. It takes a few minutes, and it’s worth doing before you launch.",
      },

      { type: "h2", text: "A Legal Checklist for Your Website" },
      {
        type: "list",
        items: [
          "**A privacy page** that names your real tools and suppliers, is linked in the footer and sits next to every form.",
          "**Cookie information** that explains each type of cookie you use in plain English.",
          "**A consent banner** that blocks advertising and tracking cookies until someone opts in, with a clear option to say no.",
          "**An easy way to object** to analytics and preference cookies, such as a cookie settings link in the footer.",
          "**Your business name, address and email** visible on every page or one click away.",
          "**Company number, registered office and place of registration,** if you’re a limited company.",
          "**Your VAT number,** if you’re registered.",
          "**Prices that say whether they include VAT and delivery.**",
          "**Terms of sale** covering delivery, payment and cancellation, downloadable or printable.",
          "**The ICO self-assessment done,** and the fee paid if you need to.",
          "**A review date in your diary.** Check these pages whenever you add a new app, plugin or marketing tool.",
        ],
      },

      { type: "h2", text: "Where Templates Help and Where They Don’t" },
      {
        type: "p",
        text: "Template generators for privacy notices and terms are a reasonable starting point, especially for a simple site. The problem is that a template doesn’t know what your site actually does. It can’t see that your booking plugin sends data to another company, or that the chat widget you added last spring sets advertising cookies.",
      },
      {
        type: "p",
        text: "That’s why I treat legal pages as part of the build, not an afterthought. When I plan a site, I list every tool that touches customer data, from the payment gateway to the email platform, so the privacy page and cookie setup match reality. I don’t write your legal terms for you, but I make sure the site gives you somewhere sensible to put them and that the technical side, such as blocking tracking scripts until consent, actually works.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Start with the quick wins. Add your business details to the footer, do the ICO self-assessment, and check whether any advertising or social media scripts load before someone accepts cookies. Then rewrite your privacy page so it describes the tools you really use. For most small businesses, that’s an afternoon’s work.",
      },
      {
        type: "p",
        text: "If you’re planning a new site, build these pages in from the start rather than bolting them on at the end. You can [see the sites I’ve built](/work), compare what’s included in my [packages](/packages), or [book a free consultation](/book) and I’ll look over your current site with you and point out anything that’s missing.",
      },
    ],
    sources: [
      {
        label: "ICO: What privacy information should we provide?",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide",
      },
      {
        label: "Policy Pros: Cookie consent changes under the Data (Use and Access) Act 2025",
        url: "https://www.policypros.co.uk/cookie-consent-changes-duaa-guide/",
      },
      {
        label: "legislation.gov.uk: Electronic Commerce (EC Directive) Regulations 2002, regulation 6",
        url: "https://www.legislation.gov.uk/uksi/2002/2013/regulation/6",
      },
      {
        label: "Business Companion: Company and business names",
        url: "https://www.businesscompanion.info/en/quick-guides/miscellaneous/company-and-business-names",
      },
      {
        label: "GOV.UK: Online and distance selling for businesses",
        url: "https://www.gov.uk/online-and-distance-selling-for-businesses",
      },
      {
        label: "GOV.UK: Pay the data protection fee",
        url: "https://www.gov.uk/data-protection-register-notify-ico-personal-data",
      },
    ],
  },
  {
    slug: "checkout-best-practice",
    title: "Checkout Best Practice: Getting More People to Finish Their Order",
    seoTitle: "Checkout Best Practice: Get More People to Finish Their Order",
    description:
      "Checkout best practice for UK shops: guest checkout, fewer fields, address lookup, express payments and recovery emails, so more people finish their order.",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 8,
    tags: ["Ecommerce", "Shopify", "WooCommerce", "Conversion", "Food Business"],
    lede: "The checkout is the shortest part of your website and the one that matters most. Everything before it, the photos, the menu, the product pages, is there to get someone to this point. Lose them here and all of that work is wasted. The good news is that most checkout problems are small, fixable and the same on almost every site I look at. This guide covers what a good checkout looks like, what to change on Shopify and WooCommerce, and how to win back the people who still leave.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "A checkout that people finish is short, predictable and easy on a phone. In practice that means:",
      },
      {
        type: "list",
        items: [
          "**Guest checkout as the obvious first choice,** with an account offered after the order, not before.",
          "**As few fields as possible,** with an address lookup and labels that stay visible.",
          "**No surprises.** Delivery cost, delivery day and the final total should all be known before checkout starts.",
          "**Express payment buttons** such as Apple Pay, Google Pay and PayPal, so returning shoppers can pay in a couple of taps.",
          "**Clear, specific errors** that never wipe what someone has already typed.",
          "**Recovery emails** for the people who leave anyway.",
        ],
      },
      {
        type: "p",
        text: "If you only have an hour, do the first and last items on that list. They’re usually settings, not development work.",
      },

      { type: "h2", text: "Why the Checkout Deserves Your Attention" },
      {
        type: "p",
        text: "Baymard Institute, which has researched online checkouts for years, puts average cart abandonment at around 70%. Plenty of that is people browsing or comparing prices, and no checkout will win them. But Baymard also estimates that better checkout design alone can lift conversion rates by up to 35% on larger sites. A small shop won’t see that from one change, but it shows where the leaks are.",
      },
      {
        type: "p",
        text: "I covered the wider reasons people leave, such as surprise delivery costs and slow pages, in [website mistakes that quietly cost you orders](/blog/website-mistakes-that-cost-you-orders). This article is about the checkout itself: the few screens between “Checkout” and “Thank you”.",
      },

      { type: "h2", text: "Make Guest Checkout the Easy Option" },
      {
        type: "p",
        text: "In Baymard’s most recent guide, 18% of surveyed US shoppers said they had abandoned an order in the previous three months because they were made to create an account. Baymard also found that 62% of sites don’t make guest checkout the most prominent choice, even when it’s allowed.",
      },
      {
        type: "p",
        text: "For a food business that’s a real cost. A new customer trying your meal prep for the first time doesn’t want a password. They want to know you deliver to them and that the food arrives on Thursday. Let them order as a guest, then offer an account on the thank-you page or in the confirmation email, when they’ve already said yes to you.",
      },
      {
        type: "callout",
        title: "Accounts still matter for subscribers",
        text: "If you sell subscriptions, customers will need a way to log in and skip a week or change their box. That’s fine. Create the account as part of the subscription, not as a hurdle before the first payment. I explain how this works in [selling subscriptions on Shopify](/blog/selling-subscriptions-on-shopify).",
      },

      { type: "h2", text: "Ask for Less" },
      {
        type: "p",
        text: "Baymard’s 2024 benchmark found the average checkout was 5.1 steps long with 11.3 form fields, and that most sites could manage with just 8 fields in total. Every extra box is another reason to stop, and on a phone each one means another tap, another keyboard and another chance to make a typo.",
      },
      {
        type: "p",
        text: "Go through your checkout and ask of each field: do I use this to deliver or charge for the order? If not, remove it or make it clearly optional. These are the usual suspects:",
      },
      {
        type: "table",
        caption: "Common checkout fields and whether you need them.",
        head: ["Field", "Keep it?", "Notes"],
        rows: [
          ["Email", "Yes", "Needed for the receipt and for recovery emails"],
          ["Full name", "Yes", "One field can often replace separate first and last names"],
          ["Address and postcode", "Yes", "Use a lookup so people type the postcode and pick their address"],
          ["Phone number", "Usually", "Worth it for food delivery drivers, but say why you’re asking"],
          ["Company name", "Hide or make optional", "Most home customers will never need it"],
          ["Second address line", "Optional", "Tuck it behind a link if your platform allows"],
          ["Date of birth", "Rarely", "Only if the law requires it for what you sell"],
          ["“How did you hear about us?”", "Move it", "Ask after the order, on the thank-you page"],
        ],
      },
      {
        type: "p",
        text: "On Shopify, you can choose which of these fields are required, optional or hidden in your checkout settings. On WooCommerce, the Checkout block lets you change a lot of this in the editor without code.",
      },

      { type: "h2", text: "Make Typing Painless" },
      {
        type: "p",
        text: "Most orders on the food sites I build are placed on phones. These details make the difference between a checkout that flows and one that feels like a form at the doctor’s:",
      },
      {
        type: "list",
        items: [
          "**Address lookup.** Baymard recommends automatic address lookup alongside full support for the browser’s autofill. In the UK, a postcode lookup is what people expect.",
          "**Labels above the fields.** Baymard advises labels that stay visible while and after someone types, rather than grey placeholder text that disappears.",
          "**The right keyboard.** Number pads for phone numbers and card numbers, an email keyboard for email. This is a small bit of code that saves a lot of frustration.",
          "**Specific error messages, next to the field.** “That postcode looks too short” is far more useful than “There was a problem”. Baymard found that 98% of sites don’t get this right.",
          "**Never clear what they’ve typed.** If one field has an error, keep everything else exactly as it was.",
        ],
      },
      {
        type: "callout",
        title: "Try it with one thumb",
        text: "Place a real order on your own phone, on mobile data, holding the phone in one hand. Note every moment you have to zoom, scroll back up or retype something. That list is your to-do list.",
      },

      { type: "h2", text: "Offer the Payment Methods People Already Use" },
      {
        type: "p",
        text: "Baymard found that 9% of US shoppers had left an order because the payment method they wanted wasn’t offered. Express payments fix more than that, though. Someone paying with Apple Pay or Google Pay skips the card number, expiry date and often the address too.",
      },
      {
        type: "p",
        text: "**On Shopify,** accelerated checkouts include Shop Pay, Apple Pay, Google Pay, Amazon Pay and PayPal. Shopify shows them in an express checkout section at the top of checkout, and some can also appear on product pages so customers skip the cart entirely. Shopify Plus stores can hide them, but Shopify itself warns this may reduce conversion.",
      },
      {
        type: "p",
        text: "**On WooCommerce,** the Checkout block shows an express checkout area only when your payment gateway supports it. WooCommerce gives WooPay, Apple Pay and Google Pay as examples, and the gateway you choose decides what’s available, so check this before you pick one.",
      },
      {
        type: "callout",
        title: "Express buttons and delivery rules",
        text: "If you only deliver to certain postcodes or on certain days, test the express buttons carefully. They can take the address from the customer’s wallet, so make sure your delivery rules still apply and an out-of-area order can’t slip through. I go into this in [local delivery and postcode checks on Shopify](/blog/local-delivery-postcode-checks-shopify).",
      },
      {
        type: "p",
        text: "One thing you can’t remove is the extra security step some banks ask for. Under UK rules in force since September 2019, many online card payments need the customer to confirm it’s really them, often in their banking app. Your payment provider handles this, but it’s worth knowing why a customer might mention being asked to approve a payment.",
      },

      { type: "h2", text: "One Page or Several?" },
      {
        type: "p",
        text: "Shopify now uses a one-page checkout by default, with contact, delivery and payment details on a single page. It collects the same information as the older three-page layout, and you can switch back in your checkout settings if you have a good reason. For most small shops, I’d leave it on one page. People can see how much is left to do, which makes it feel shorter.",
      },
      {
        type: "p",
        text: "On WooCommerce, the Checkout block also gives you a single-page layout that you can edit in the block editor. The main thing to check is that your payment gateway and any checkout extensions you rely on are compatible with it, because older extensions were built for the previous checkout.",
      },

      { type: "h2", text: "Win Back the People Who Leave" },
      {
        type: "p",
        text: "Even a great checkout loses people. The phone rings, the bus arrives, the baby wakes up. A friendly reminder brings a share of them back, and it costs very little to set up.",
      },
      {
        type: "p",
        text: "On Shopify, a checkout counts as abandoned when it’s left unfinished for more than ten minutes after the customer has entered their email. You can switch on automatic abandoned checkout emails in Shopify Messaging, choose who they go to and how long to wait before sending. Shopify won’t send one if the customer entered a phone number instead of an email, or if the problem was a payment error or an address you don’t ship to. Abandoned checkouts are deleted after three months, so don’t leave following up for a quarterly tidy.",
      },
      {
        type: "p",
        text: "A few tips for the email itself:",
      },
      {
        type: "list",
        items: [
          "**Sound like you.** A short note from the kitchen beats a generic “You forgot something”.",
          "**Remind them of the deadline.** For weekly menus, the order cutoff is the most persuasive thing you can say.",
          "**Don’t lead with a discount.** If every abandoned basket gets 10% off, regular customers learn to abandon on purpose. Try a plain reminder first.",
          "**Link straight back** to their filled basket, not your homepage.",
        ],
      },

      { type: "h2", text: "A Checkout Checklist" },
      {
        type: "list",
        items: [
          "**Guest checkout is the first, most obvious option,** and no one is forced to make an account to buy once.",
          "**Delivery cost and the next delivery day** are clear before checkout starts.",
          "**Every required field earns its place.** Anything else is optional, hidden or moved to after the order.",
          "**A UK postcode lookup works,** and browser autofill fills the address correctly.",
          "**Labels stay visible,** and the right keyboard appears for each field.",
          "**Errors appear next to the field,** say what’s wrong and keep everything else filled in.",
          "**Apple Pay, Google Pay and PayPal** (or your platform’s equivalents) work on a real phone.",
          "**Express orders respect your delivery areas** and days.",
          "**Discount codes work,** including on bundles, boxes and subscriptions.",
          "**Abandoned checkout emails are switched on,** written in your voice and link back to the basket.",
          "**You’ve placed a real order** on your own phone in the last month.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Start with the free fixes. Make guest checkout obvious, trim the fields, switch on express payments and turn on recovery emails. On Shopify and WooCommerce most of that is settings, and you can do it this week. Then place an order on your phone and fix whatever annoys you.",
      },
      {
        type: "p",
        text: "If your checkout has to cope with more, such as delivery days by postcode, build-a-box orders or subscriptions, that’s where a properly planned build pays off. On my Stay [package](/packages), the checkout, payment gateway and follow-up are planned as part of the site, so a half-finished order is less likely to disappear. You can [see the ordering flows I’ve built](/work) for food businesses, or [book a free consultation](/book) and I’ll walk through your current checkout with you and tell you honestly which changes are worth making.",
      },
    ],
    sources: [
      {
        label: "Baymard Institute: The Checkout UX Guide",
        url: "https://baymard.com/blog/checkout-flow-ux-optimization",
      },
      {
        label: "Baymard Institute: Checkout optimization, average number of form fields",
        url: "https://baymard.com/blog/checkout-flow-average-form-fields",
      },
      {
        label: "Shopify Help Center: One-page checkout",
        url: "https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/one-page-checkout",
      },
      {
        label: "Shopify Help Center: Accelerated checkouts",
        url: "https://help.shopify.com/en/manual/payments/accelerated-checkouts",
      },
      {
        label: "Shopify Help Center: Recovering abandoned checkouts",
        url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts",
      },
      {
        label: "WooCommerce: Checkout block",
        url: "https://woocommerce.com/document/woocommerce-store-editing/customizing-cart-and-checkout/checkout-block/",
      },
    ],
  },
  {
    slug: "build-a-box-ordering",
    title: "Build-a-Box Ordering: Letting Customers Choose Their Own Box",
    seoTitle: "Build-a-Box Ordering: Let Customers Choose Their Own Box",
    description:
      "Build-a-box ordering explained: how to let customers choose their own box on Shopify or WooCommerce, the rules to set first, the options and what each costs.",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingMinutes: 8,
    tags: ["Ecommerce", "Shopify", "Meal Prep", "Food Business", "WooCommerce"],
    lede: "A build-a-box lets a customer pick a box size and fill it with what they want, within limits you set. For meal prep kitchens, veg box farms, bakeries, coffee roasters and gift shops, it’s often the main way people order. Done well, it feels like filling a basket at a market stall. Done badly, it’s a maze of product pages and a cart that doesn’t add up. This guide covers how build-a-box ordering works, the choices you need to make before anyone builds it, and the honest trade-offs between the ways of doing it.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "A good build-a-box does four things: it asks for the box size first, lets people fill the slots on one screen, shows a running count and total, and stops them checking out until the box is valid. There are three ways to get one:",
      },
      {
        type: "list",
        items: [
          "**A bundle app on Shopify,** which is the quickest start but usually adds a monthly fee.",
          "**An extension on WooCommerce,** which is a yearly licence on top of your hosting.",
          "**A custom build,** which costs more up front but fits your rules exactly and has no ongoing fee to anyone else.",
        ],
      },
      {
        type: "p",
        text: "Shopify’s own free Bundles app won’t do it on its own. It handles fixed bundles and multipacks, where you decide what’s in the box, but Shopify says it doesn’t support mix-and-match bundles, which is what a build-a-box is.",
      },

      { type: "h2", text: "When a Build-a-Box Is Worth It" },
      {
        type: "p",
        text: "Not every shop needs one. If most customers buy one or two things, a normal shop with a good cart is simpler and cheaper. A build-a-box earns its place when:",
      },
      {
        type: "list",
        items: [
          "**The box is the product.** People think in terms of “10 meals” or “a medium veg box”, not individual items.",
          "**You price by the box,** or give a better price per item as the box gets bigger.",
          "**You need limits.** A minimum to make delivery worthwhile, or a maximum because the box only holds so much.",
          "**The range changes often,** such as a weekly menu or whatever the farm harvested this week.",
          "**Customers come back,** so remembering last week’s choices saves them time.",
        ],
      },
      {
        type: "p",
        text: "On the meal prep sites I’ve built, it’s the centre of the business. [JKitchen Cooks](/work/jkitchen-cooks) offers boxes of 6 to 15 meals with breakfasts and juices as extras, and [The Macro Kitchen](/work/the-macro-kitchen) lets people pick 5, 7, 10 or 14 meals a week and then choose their dishes from that week’s menu.",
      },

      { type: "h2", text: "Decide the Rules Before Anyone Builds It" },
      {
        type: "p",
        text: "Most of the work in a build-a-box isn’t design. It’s the rules. Write these down first, because they decide which tools can cope and which can’t:",
      },
      {
        type: "table",
        caption: "The decisions every build-a-box needs.",
        head: ["Decision", "Examples", "Why it matters"],
        rows: [
          ["Box sizes", "6, 10 or 15 meals; small, medium or large", "Sets the price and how many slots to fill"],
          ["Pricing", "Fixed price per box, or each item priced separately", "Some tools only handle one of these well"],
          ["Limits", "At least 5 items, no more than 3 of one dish", "Stops boxes you can’t pack or can’t make money on"],
          ["Extras", "Breakfasts, juices, eggs, a card", "Add-ons that sit outside the main slots"],
          ["What’s available", "This week’s menu, seasonal items, sold-out dishes", "Someone has to update it, so make it easy"],
          ["Delivery", "Postcode check, delivery day, cutoff", "Customers should know you deliver before they start"],
          ["Repeat orders", "One-off, weekly or both", "Subscriptions add a whole layer of complexity"],
        ],
      },
      {
        type: "callout",
        title: "Keep the choices few",
        text: "Every extra size, option and exception is another thing to explain, build and test. Three or four box sizes is usually plenty. If a rule exists only for one customer who asked once, handle it by email rather than building it into the site.",
      },

      { type: "h2", text: "What a Good Build-a-Box Looks Like" },
      {
        type: "p",
        text: "Most people will order on a phone, often in a spare five minutes. These are the things that make the difference:",
      },
      {
        type: "list",
        items: [
          "**Postcode first.** Check delivery before anyone spends time choosing. There’s nothing worse than filling a box and finding out at checkout that you don’t cover them. I wrote more about this in [local delivery and postcode checks on Shopify](/blog/local-delivery-postcode-checks-shopify).",
          "**Size before contents.** Ask how big the box is, then show the slots to fill. People find it easier to fill “4 of 10” than to work towards an invisible total.",
          "**Everything on one screen.** Show the items with a photo, the price or any extra charge, and a clear add button. Don’t send people to a separate product page and back again.",
          "**A running count that stays visible.** A bar at the bottom of the screen saying “7 of 10 chosen, £52” does more than any instruction text.",
          "**Clear limits.** If they can’t add an eleventh meal, grey out the button and say why. Don’t let them get to the cart and then show an error.",
          "**Easy changes.** Let people remove or swap an item from the summary without starting again.",
          "**The cutoff in plain sight.** If orders close on Friday at 5pm, say so before they start, not after.",
          "**The details that help them choose.** For food, that means calories, macros and allergens on each item. For gifts, it might be size or what’s inside.",
        ],
      },
      {
        type: "callout",
        title: "Test it with your thumb",
        text: "Open your box builder on your own phone and build a full box with one hand. If you have to scroll up and down to find the total, pinch to read a price or tap a tiny plus button twenty times, your customers are having the same trouble.",
      },

      { type: "h2", text: "Option 1: A Bundle App on Shopify" },
      {
        type: "p",
        text: "Shopify has the building blocks for customer-built boxes, which it calls customized or mix-and-match bundles, but they’re used through apps rather than by a setting in your admin. Shopify’s help pages say mix-and-match is available through third-party apps, or through its bundle APIs on Shopify Plus.",
      },
      {
        type: "p",
        text: "In practice that means installing a box builder app from the Shopify App Store. Most charge a monthly fee, and some step the price up as your order volume grows, so read the pricing page carefully and work out what it will cost when you’re busier than you are now. The upside is speed: a decent app can have a working box live in days, and it’s a sensible way to test whether customers want one at all.",
      },
      {
        type: "p",
        text: "A few things to know about how Shopify handles bundles generally:",
      },
      {
        type: "list",
        items: [
          "**Stock follows the items inside.** Shopify says the product with the lowest stock decides how many bundles can be sold, and bundles aren’t tracked by location.",
          "**Orders show the contents.** Each bundle appears as a group with the items listed under it, so your packing list still shows what to put in the box.",
          "**Bundles can’t contain other bundles,** and Shopify notes they can’t be used in exchanges.",
          "**The app keeps control.** Once an app has set up a bundle’s contents, Shopify’s developer documentation says only that app can manage them. Switching apps later means rebuilding your boxes.",
        ],
      },
      {
        type: "callout",
        title: "Subscriptions are the tricky part",
        text: "If customers will build a box and then subscribe to it, check that first. Shopify says subscriptions for customer-built bundles are still in early access, so you’ll usually need a subscription app that explicitly supports your box builder, or a custom build. I covered the wider picture in [selling subscriptions on Shopify](/blog/selling-subscriptions-on-shopify).",
      },

      { type: "h2", text: "Option 2: An Extension on WooCommerce" },
      {
        type: "p",
        text: "If your shop runs on WordPress with WooCommerce, the official extensions cover most box set-ups. WooCommerce’s own guide describes Product Bundles as suitable for a build-your-own box where you set the menu and the minimum and maximum number of items, and lists it at $79 a year. For more complicated boxes, where the customer picks one option at each step and later choices depend on earlier ones, it points to Composite Products, listed at $149 a year.",
      },
      {
        type: "p",
        text: "Those are yearly licences in US dollars, paid on top of hosting, so the pound cost will move with the exchange rate. You’ll also need someone to keep WordPress, WooCommerce and the extensions updated and working together. If you’re still deciding on a platform, my [Shopify, WordPress and Squarespace comparison](/blog/shopify-vs-wordpress-vs-squarespace) sets out the trade-offs.",
      },

      { type: "h2", text: "Option 3: A Custom Build-a-Box" },
      {
        type: "p",
        text: "A custom box builder is made for your rules, your products and your brand, and it’s part of your site rather than something you rent. On Shopify, developers can do this with Shopify’s own tools, so the products, stock and checkout all still run through Shopify as normal.",
      },
      {
        type: "p",
        text: "This is the route I take for food businesses whose box is central to how they sell. On [Real Food Delivered](/work/real-food-delivered), customers either build a box from this week’s dishes or pick a set calorie plan, and there’s no monthly fee to an outside box builder. The menu comes from the kitchen’s own Shopify products, so changing the week never means editing the site.",
      },
      {
        type: "p",
        text: "Here’s how the three routes compare:",
      },
      {
        type: "table",
        caption: "The three ways to offer build-a-box ordering.",
        head: ["", "Shopify app", "WooCommerce extension", "Custom build"],
        rows: [
          ["Up-front cost", "Low", "Low to medium", "Higher"],
          ["Ongoing cost", "Monthly app fee, often rising with orders", "Yearly licence plus hosting and updates", "None to an outside box tool"],
          ["Fits unusual rules", "Only if the app supports them", "Fairly flexible with the right extension", "Built around them"],
          ["Look and feel", "Limited to the app’s layout and settings", "Depends on your theme", "Designed for your brand"],
          ["Changing later", "Moving apps means rebuilding boxes", "Moderate", "You own it, so you decide"],
          ["Best for", "Testing the idea, simple boxes", "Existing WooCommerce shops", "Boxes at the heart of the business"],
        ],
      },
      {
        type: "callout",
        title: "Add up the years, not the months",
        text: "A monthly app fee looks small next to a one-off build, but you pay it for as long as you sell boxes. Multiply it by three years, add any per-order charges at the volume you’re aiming for, and compare that with building it once. Sometimes the app still wins. Often it doesn’t.",
      },

      { type: "h2", text: "A Checklist Before You Launch" },
      {
        type: "list",
        items: [
          "**Write the rules on one page:** sizes, prices, limits, extras, delivery days and cutoffs.",
          "**Build the smallest and largest box** and check the prices and totals are right in the cart and on the order.",
          "**Try to break it.** Add too many items, go back a step, refresh the page and change the box size halfway through.",
          "**Sell something out** and check it disappears or greys out, and that a half-built box copes.",
          "**Check the order screen** your team packs from shows every item clearly.",
          "**Order on a phone** over mobile data, not just on office wifi.",
          "**Check discounts.** Make sure any code or subscribe-and-save offer works on a built box.",
          "**Time how long it takes** a friend to build a box with no help. If it’s more than a couple of minutes, simplify.",
          "**Update next week’s menu** or range yourself before launch, so you know you can do it without help.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "If you’re not sure customers want to build their own box, start with an app and find out. Keep the box simple, watch how people use it and look at what they choose. If boxes become most of your orders, that’s the time to look at the long-term cost and consider having it built properly.",
      },
      {
        type: "p",
        text: "If you already know the box is your business, as it is for most meal prep kitchens and veg box schemes, I’d build it in from the start. My Grow and Stay [packages](/packages) both include custom ordering such as a build-a-box, with a delivery-area check and no monthly fee to an outside tool, and Stay adds subscriptions on top. You can [see the box builders I’ve made](/work), or [book a free consultation](/book) and tell me how your box works. I’ll tell you honestly whether an app would do the job for now.",
      },
    ],
    sources: [
      {
        label: "Shopify Help Center: Shopify Bundles",
        url: "https://help.shopify.com/en/manual/products/bundles/shopify-bundles",
      },
      {
        label: "Shopify Help Center: Bundles eligibility and considerations",
        url: "https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations",
      },
      {
        label: "Shopify.dev: Add a customized bundle function",
        url: "https://shopify.dev/docs/apps/build/product-merchandising/bundles/add-customized-bundle-function",
      },
      {
        label: "WooCommerce: Product Bundles, Product Recommendations, Composite Products or Product Add-Ons?",
        url: "https://woocommerce.com/document/product-bundles-product-recommendations-composite-products-or-product-add-ons/",
      },
      {
        label: "WooCommerce Marketplace: Product Bundles",
        url: "https://woocommerce.com/products/product-bundles/",
      },
    ],
  },
  {
    slug: "what-to-prepare-before-hiring-a-web-designer",
    title: "What to Prepare Before Hiring a Web Designer",
    description:
      "What to prepare before hiring a web designer: goals, budget, content, photos, logins and legal details, plus a simple brief template and questions to ask.",
    published: "2026-12-21",
    updated: "2026-12-21",
    readingMinutes: 9,
    tags: ["Web Design", "Small Business", "Planning", "Ecommerce", "Shopify"],
    lede: "You don’t need to know anything about websites before you speak to a web designer. You do need to know your business, and to have a few things written down. An hour or two of preparation gets you a more accurate quote, a quicker build and a site that fits how you sell. This guide covers what to gather, what can wait, and what to ask before you pay anyone.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "Before you contact a web designer, try to have these six things ready, even if they’re only rough notes:",
      },
      {
        type: "list",
        items: [
          "**One main goal.** What should someone do on the site: order, book, subscribe or get in touch?",
          "**How you sell.** Your products, prices, delivery areas, cutoffs and anything unusual about ordering.",
          "**A budget range and a date,** with the reason for the date if there is one.",
          "**Two or three websites you like,** and a sentence on why.",
          "**Your content so far.** Logo, photos, product list and any words you already have.",
          "**A list of your accounts.** Domain, email, current website and social media, and who has the logins.",
        ],
      },
      {
        type: "p",
        text: "You don’t need finished copy, a page plan or a technical specification. If a designer expects all of that before a first conversation, they’re asking you to do part of their job.",
      },

      { type: "h2", text: "Start With What the Website Is For" },
      {
        type: "p",
        text: "“We need a new website” is hard to quote for. “We take 40 orders a week by direct message and want people to order and pay themselves” is easy, because it describes a problem that can be solved. Try finishing these three sentences:",
      },
      {
        type: "list",
        items: [
          "**The most important thing a visitor can do is** place an order, book a table, start a subscription or ask for a quote. Pick one. The others can still be there, but one has to lead.",
          "**At the moment, the problem is** what’s costing you time or sales. Perhaps you answer the same question ten times a day, or people start an order and give up.",
          "**In a year, I’ll know it worked if** something you can count has changed: more orders, fewer phone calls, more repeat customers.",
        ],
      },
      {
        type: "p",
        text: "If you have a website now, write down what works as well as what doesn’t. It’s easy to throw away a page that quietly brings in customers. My guide to [website mistakes that cost you orders](/blog/website-mistakes-that-cost-you-orders) will help you spot the weak points.",
      },

      { type: "h2", text: "Write Down How You Actually Sell" },
      {
        type: "p",
        text: "This is the most useful thing you can bring, and the one most people leave out. The look of a site is rarely what makes a project bigger. The rules behind the ordering are. Walk through an order from first contact to delivery, and note every decision along the way:",
      },
      {
        type: "list",
        items: [
          "What you sell, roughly how many products, and what options each one has, such as size or flavour.",
          "Whether customers choose the contents of a box, and any minimum or maximum.",
          "Where you deliver, on which days, what it costs and whether people can collect.",
          "The latest someone can order, and what happens if they miss it.",
          "Whether people buy once, subscribe or both.",
          "What changes regularly, such as a weekly menu, and who will update it.",
          "Anything the site has to work with, such as a booking system, courier or accounting software.",
        ],
      },
      {
        type: "callout",
        title: "Mention the awkward bits early",
        text: "“We don’t deliver frozen on a Monday” or “trade customers pay a different price” sounds like a small detail. It can change which platform suits you and how long the build takes. Raised at the start, it’s part of the plan. Raised in the final week, it’s a delay and possibly an extra cost.",
      },

      { type: "h2", text: "Set a Budget Range and a Realistic Date" },
      {
        type: "p",
        text: "People often hold back their budget in case the quote rises to meet it. I understand the worry, but a designer who doesn’t know your range can only guess, and you may both spend a week on a proposal that was never going to fit. A range is enough. A good designer will tell you what it buys, and what to leave until later.",
      },
      {
        type: "p",
        text: "Remember the running costs too: the platform, domain, card fees, apps and any ongoing help. I’ve set out typical figures in [how much a website costs in the UK](/blog/how-much-does-a-website-cost-uk).",
      },
      {
        type: "p",
        text: "For timing, work backwards from the date that matters and leave room for testing. Then be honest about your own time. Projects often stall because the designer is waiting for photos, prices or a decision. Choose one person to give final approval, and block out time to reply to questions each week.",
      },

      { type: "h2", text: "Gather Your Content" },
      {
        type: "p",
        text: "Put everything in one shared folder. It doesn’t need to be perfect, but it does need to be findable. Here’s what helps, and what can wait:",
      },
      {
        type: "table",
        caption: "What to have ready at each stage.",
        head: ["What", "For the first chat", "Before the build starts"],
        rows: [
          ["Logo", "Whatever you have", "The original file, ideally SVG, AI, EPS or PDF"],
          ["Colours and fonts", "Not needed", "Any brand guidelines, or packaging you’re happy with"],
          ["Photos", "A few examples", "Full-size originals, not screenshots or images saved from social media"],
          ["Products", "A rough number and price range", "A spreadsheet of names, prices, options and stock"],
          ["Words", "Not needed", "Rough notes about you, your products and common questions"],
          ["Reviews", "Not needed", "Real ones, with where each came from"],
          ["Policies", "Not needed", "Delivery, returns, privacy and terms"],
        ],
      },
      { type: "h3", text: "Photos" },
      {
        type: "p",
        text: "Send the largest originals you have, because a photo can be made smaller but not sharper. As a guide, Shopify says square product images usually look best at 2048 by 2048 pixels, and it accepts files under 20 MB and up to 25 megapixels. Keep your main product photos the same shape so your shop pages line up neatly. Only send images you have permission to use, which rules out anything lifted from Google or a competitor.",
      },
      { type: "h3", text: "Words" },
      {
        type: "p",
        text: "Ask early who is writing the copy, because it’s one of the most common gaps in a quote. Even when the designer writes it, the raw material comes from you. Voice notes are fine. So are the messages you send customers every week, which often explain things better than a polished paragraph would.",
      },

      { type: "h2", text: "Sort Out Your Accounts and Logins" },
      {
        type: "p",
        text: "Few things hold up a launch like discovering that nobody knows who controls the domain. Check these before you start:",
      },
      {
        type: "list",
        items: [
          "**Your domain name.** Find out which company it’s registered with, whose name it’s in and which email address is on the account. If a previous designer registered it, ask them to put it in your name now, while nothing is urgent.",
          "**Your business email.** Note who provides it, especially if it uses the same domain. It needs protecting when the website moves.",
          "**Your current website.** Make sure you have the owner’s login, not just an editor’s.",
          "**Google.** Check who manages your Business Profile, Analytics and Search Console, if you have them.",
          "**Payments.** Know which bank account the money should go into.",
        ],
      },
      {
        type: "callout",
        title: "Don’t send passwords by email",
        text: "Most platforms let you invite someone with their own login. On Shopify, designers registered as partners can request a collaborator account using a four-digit code from your settings. You choose what they can see, they don’t count towards your user limit, and you can remove them when the work is done. Shopify bans partners from asking for your password at all.",
      },
      {
        type: "p",
        text: "If you’re opening a Shopify store, get your payment paperwork together too. Shopify Payments needs a UK bank account in pounds that isn’t a savings account, and the name on it has to match your business or its representative. You may be asked for photo ID and proof of address, and limited companies also give their company number and details of directors and major owners. The account has to be verified before Shopify will pay you out, so don’t leave it until launch day.",
      },

      { type: "h2", text: "Have Your Legal Details Ready" },
      {
        type: "p",
        text: "Your designer can put this information on the site, but only you can supply it. According to GOV.UK, a business selling online to consumers must provide details including:",
      },
      {
        type: "list",
        items: [
          "Your business name, address, email address and other contact details.",
          "Your VAT number, if you’re VAT registered.",
          "The full price including taxes, or how it’s worked out.",
          "Delivery options, costs and how long orders take to arrive.",
          "How to cancel, and when the right to cancel ends.",
          "For subscriptions, the minimum length and how to end them.",
        ],
      },
      {
        type: "p",
        text: "A limited company’s website must also show its registered name, company number, registered office address and where in the UK it’s registered. This is a summary rather than legal advice. The rules vary with what you sell, so read the GOV.UK pages below and ask a solicitor if you’re unsure.",
      },

      { type: "h2", text: "A Simple Website Brief You Can Copy" },
      {
        type: "p",
        text: "One page is plenty. Copy these headings into an email and write a line or two under each:",
      },
      {
        type: "list",
        items: [
          "**1. The business.** What you sell, who buys it and where you’re based.",
          "**2. The goal.** The one thing visitors should do.",
          "**3. The problem.** What isn’t working today.",
          "**4. How ordering works.** Products, delivery, cutoffs, subscriptions and any odd rules.",
          "**5. Must-haves and nice-to-haves.** Keep them as two separate lists.",
          "**6. Websites you like.** Say what you like about each: the layout, the tone or how easy it was to order.",
          "**7. What you already have.** Current site, domain, logo, photos and copy.",
          "**8. Budget and date.** A range, a deadline and the reason for it.",
          "**9. Who decides.** The person giving final approval.",
        ],
      },
      {
        type: "p",
        text: "Send the same brief to everyone you’re considering. It’s the only fair way to compare quotes, because they’ll all be pricing the same job.",
      },

      { type: "h2", text: "Questions to Ask Before You Pay" },
      {
        type: "list",
        items: [
          "**Can I see live sites you’ve built?** Open them on your phone and try to order something.",
          "**What’s included, and what isn’t?** Ask about copy, photos, adding products, training and fixes after launch.",
          "**How many rounds of changes do I get?** And what does an extra one cost?",
          "**When do I pay?** Get the deposit, the balance and what triggers it in writing.",
          "**What will it cost to run each month?** Include every app and subscription.",
          "**Can I update it myself?** Ask to be shown how, using your own site.",
          "**Who owns it when it’s finished?** This one deserves a closer look.",
        ],
      },
      {
        type: "callout",
        title: "Paying for a website doesn’t automatically mean you own it",
        text: "Under UK rules, the person or company that creates commissioned work normally owns the copyright first, unless you’ve agreed otherwise in writing. Without that, you may only have permission to use it for its original purpose. Ask for the contract to say what transfers to you and when, and what doesn’t, such as fonts, stock photos and paid themes.",
      },

      { type: "h2", text: "What You Don’t Need to Worry About Yet" },
      {
        type: "p",
        text: "Don’t delay the first conversation until everything is perfect. You can leave the platform, the number of pages, the layout and the search keywords for the planning stage. If you already have a view on platforms, my [Shopify, WordPress and Squarespace comparison](/blog/shopify-vs-wordpress-vs-squarespace) is a good place to test it. Otherwise, bring the problem and let the designer suggest the answer.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "If you only have half an hour, do two things: write down how an order works from start to finish, and check that your domain is in your name. The first shapes the whole project, and the second avoids the most stressful kind of delay. Everything else can be gathered as you go.",
      },
      {
        type: "p",
        text: "You don’t need a finished brief to talk to me. Every one of my [packages](/packages) starts with working out who your customers are and how they order, and we agree a written brief before any design begins. Copywriting is included too. You can [get a rough estimate](/estimate) in a minute, or [book a free consultation](/book) and bring whatever notes you have. I’ll tell you what’s missing, what can wait and whether you need a new website at all.",
      },
    ],
    sources: [
      {
        label: "GOV.UK: Ownership of copyright works",
        url: "https://www.gov.uk/guidance/ownership-of-copyright-works",
      },
      {
        label: "GOV.UK: Online and distance selling for businesses",
        url: "https://www.gov.uk/online-and-distance-selling-for-businesses",
      },
      {
        label: "GOV.UK: Limited company signs, stationery and promotional material",
        url: "https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material",
      },
      {
        label: "Shopify Help Center: Collaborator accounts",
        url: "https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts",
      },
      {
        label: "Shopify Help Center: Shopify Payments requirements for the UK",
        url: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/united-kingdom/requirements",
      },
      {
        label: "Shopify Help Center: Product media types",
        url: "https://help.shopify.com/en/manual/products/product-media/product-media-types",
      },
    ],
  },
  {
    slug: "moving-from-squarespace-or-wix-to-shopify",
    title: "Moving From Squarespace or Wix to Shopify",
    description:
      "Moving from Squarespace or Wix to Shopify: what transfers, what you rebuild by hand, how to protect your Google rankings, and a step-by-step launch checklist.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readingMinutes: 9,
    tags: ["Shopify", "Squarespace", "Wix", "Ecommerce", "Small Business"],
    lede: "Squarespace and Wix are good places to start a business. Plenty of shops outgrow them, though, and the worry is always the same: will I lose my products, my customers or my place on Google? Handled carefully, you keep the things that matter. But this isn’t a one-click job, and some of it has to be rebuilt by hand. Here’s what moves, what doesn’t, and the order I’d do it in.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "You can move a Squarespace or Wix shop to Shopify while your old site carries on taking orders, then switch your domain over once the new one is tested. In short:",
      },
      {
        type: "list",
        items: [
          "**Products and customers move** using spreadsheet (CSV) exports. Wix shops can also use Shopify’s free Store Migration app.",
          "**The design doesn’t move.** Your pages, menus and layout are rebuilt on Shopify.",
          "**Reviews, passwords and order history need a plan.** None of them comes across in a standard import.",
          "**Your web addresses will change,** so every old page needs a redirect to its new one. This is the step that protects your Google rankings.",
          "**Don’t cancel the old site early.** Keep it running until everything has been checked on the new one.",
        ],
      },

      { type: "h2", text: "Should You Move at All?" },
      {
        type: "p",
        text: "Moving costs time and money, so start with an honest reason. If you sell a handful of products, your site works and customers aren’t complaining, staying put is a perfectly good decision. A tired homepage can usually be fixed where it is.",
      },
      {
        type: "p",
        text: "I’d think seriously about moving when one or more of these is true:",
      },
      {
        type: "list",
        items: [
          "The shop has become the main way you earn, not a side feature of the website.",
          "You’re working around the platform every week: copying orders into spreadsheets, or fixing stock by hand.",
          "You want subscriptions, build-a-box ordering or local delivery rules that your current set-up can’t handle.",
          "The tools you need to connect to, such as your courier or stock system, work with Shopify but not with what you have.",
        ],
      },
      {
        type: "p",
        text: "Compare the running costs too. Shopify’s plan, card fees and any paid apps may come to more than you pay now. My guides to [choosing between Shopify, WordPress and Squarespace](/blog/shopify-vs-wordpress-vs-squarespace) and [what a website costs in the UK](/blog/how-much-does-a-website-cost-uk) cover both questions in detail.",
      },

      { type: "h2", text: "What Moves and What Doesn’t" },
      {
        type: "p",
        text: "This is where expectations and reality tend to part company. The table below is based on the current help pages from Shopify, Squarespace and Wix.",
      },
      {
        type: "table",
        caption: "What transfers to Shopify, checked December 2026.",
        head: ["What you have", "From Squarespace", "From Wix"],
        rows: [
          [
            "Physical products",
            "CSV export, edited to fit Shopify’s template",
            "CSV export, through the Store Migration app or edited by hand",
          ],
          ["Digital products", "Not in the export. Add them again", "Not in the export. Add them again"],
          [
            "Customers",
            "CSV export, edited to fit Shopify’s template",
            "CSV export, through the Store Migration app or edited by hand",
          ],
          ["Customer passwords", "Can’t be moved", "Can’t be moved"],
          [
            "Past orders",
            "CSV export, then a third-party import app",
            "CSV export, then a third-party import app",
          ],
          ["Product reviews", "Can’t be exported", "Can’t be exported"],
          ["Pages and blog posts", "Copied across by hand, or with a migration app", "Copied across by hand"],
          ["Design and layout", "Rebuilt", "Rebuilt"],
        ],
      },
      { type: "h3", text: "Moving From Squarespace" },
      {
        type: "p",
        text: "Squarespace exports up to 10,000 physical and service products in one go, which is plenty for most small shops. The gaps are in the detail. Featured images, the images attached to individual variants and image alt text (the description read out by screen readers) are all left out, so set aside time to check every product photo.",
      },
      {
        type: "p",
        text: "Customer exports leave out notes and saved addresses, apart from the address on the latest physical order. Squarespace can also export site content, but only as a WordPress file, which Shopify can’t import. For most shops, copying the pages and articles worth keeping is the simplest route, and a good excuse to drop the ones that aren’t.",
      },
      { type: "h3", text: "Moving From Wix" },
      {
        type: "p",
        text: "Wix is slightly easier because Shopify’s own Store Migration app supports it. The app is free, reads the files Wix exports without you editing them first, and brings products in as drafts so nothing goes live by accident. At the time of writing it doesn’t list Squarespace as a supported platform.",
      },
      {
        type: "p",
        text: "Two limits are worth knowing. Wix exports up to 5,000 rows per file, so a big catalogue needs several. And a Shopify product can have at most three options, such as size, colour and material, where Wix allows six. A Wix product with four or more options arrives without its variants, so decide how to simplify it before you import.",
      },
      {
        type: "callout",
        title: "Keep the old site live until the images are checked",
        text: "When you import from Wix, Shopify fetches your product photos from their Wix web addresses. Close the Wix shop first and there’s nothing left to fetch. Whichever platform you’re leaving, download your own copy of every photo and export before you cancel anything.",
      },

      { type: "h2", text: "Protecting Your Google Rankings" },
      {
        type: "p",
        text: "This is the part that gets skipped, and it does the most damage. Shopify uses fixed patterns for its web addresses: products sit under /products/, collections under /collections/ and articles under /blogs/. A Wix product at /product-page/blue-mug becomes /products/blue-mug. Even with the same domain name, the old link stops working.",
      },
      {
        type: "p",
        text: "A redirect fixes that. It sends visitors, and Google, from the old address to the new one automatically. The job looks like this:",
      },
      {
        type: "list",
        items: [
          "**List every old address.** Your sitemap, usually at yourdomain.co.uk/sitemap.xml, is a good start. Add any pages that get visits or links from other websites.",
          "**Match each one to its closest new page.** A discontinued product should go to the most relevant collection, rather than everything landing on the homepage.",
          "**Import them into Shopify.** You can upload redirects as a spreadsheet, and standard plans allow up to 100,000.",
          "**Test them after launch.** Click through your most visited old links and check each lands in the right place.",
          "**Leave them in place.** Shopify’s own advice is at least a year, and ideally for good.",
        ],
      },
      {
        type: "callout",
        title: "Is your Squarespace store page at /shop?",
        text: "Shopify’s help pages say you can’t create a redirect from any address that begins with /shop, /services, /cart, /orders or a few other reserved words. Plenty of small business sites use /shop or /services. If yours does, raise it at the start of the project, because those pages need a different solution and it’s much harder to fix after launch.",
      },
      {
        type: "p",
        text: "Carry over your page titles and descriptions as well. The Store Migration app doesn’t bring them, so copy them by hand for your important pages. Then submit your new sitemap in Google Search Console once the site is live.",
      },
      {
        type: "p",
        text: "Expect some movement even when it’s done well. Shopify’s guidance is that small sites typically recover within a few weeks, while larger ones can take months. Nobody can promise you won’t see a dip, so be wary of anyone who does.",
      },

      { type: "h2", text: "Customers, Subscribers and Reviews" },
      {
        type: "p",
        text: "**Customer accounts.** Passwords can’t be transferred between platforms, so people with an account will need to sign in afresh. Send a short, friendly email on launch day that explains the new site and tells them what to do, so nobody thinks something has gone wrong.",
      },
      {
        type: "p",
        text: "**Marketing permission.** Shopify’s customer file has a yes or no column for email marketing, with separate ones for SMS and WhatsApp. Only mark yes for people who actually opted in. Someone who bought a candle in 2023 and never ticked a box is not a newsletter subscriber, and importing them as one can cause you legal trouble as well as complaints.",
      },
      {
        type: "p",
        text: "**Active subscriptions.** This is the one to be most careful with. Customers on a recurring plan are tied to saved payment details, and those don’t travel in a spreadsheet. Shopify has documented routes for some payment providers, including Stripe and PayPal Express, but they run through a subscription app and depend on how you take payment today. Speak to the app’s support team before you commit to a date. If it can’t be done, you’ll need to ask subscribers to sign up again, and a small thank-you helps. My guide to [selling subscriptions on Shopify](/blog/selling-subscriptions-on-shopify) explains how the new set-up works.",
      },
      {
        type: "p",
        text: "**Reviews.** Neither platform lets you export them. Save a copy of what you have, then choose a Shopify review app and ask recent customers to leave a fresh one. Reviews on your Google Business Profile aren’t affected, because they don’t live on your website.",
      },

      { type: "h2", text: "Your Domain and Email" },
      {
        type: "p",
        text: "You don’t have to transfer your domain to move your website. You can leave it registered where it is and change its settings to point at Shopify, which is the approach I’d take for launch. Wix confirms you can do this with a domain bought from them, and that the change can take up to 48 hours to spread everywhere.",
      },
      {
        type: "p",
        text: "Moving the registration itself can wait. Domains can be locked against transfer for 60 days, for example after they’re bought or the owner’s details change. When you do transfer, be careful with email. If your business address uses the same domain, its mail settings (called MX records) may need adding again, and until they are, messages can go missing. Write down every domain setting before you touch anything.",
      },

      { type: "h2", text: "The Move, Step by Step" },
      {
        type: "p",
        text: "Here’s the order I’d follow. The old site keeps trading until step nine.",
      },
      {
        type: "list",
        items: [
          "**1. Take stock.** List your products, pages, apps, forms and integrations, and decide what isn’t coming with you.",
          "**2. Save everything.** Export products, customers and orders, and download your photos and reviews.",
          "**3. Map your addresses.** Build the redirect list now, while the old site is still there to check against.",
          "**4. Import products as drafts.** Try a few first, fix what’s wrong, then bring in the rest.",
          "**5. Build the design and pages.** Treat it as a chance to improve the site, not just copy it.",
          "**6. Set up the business side.** Payments, shipping rates, delivery areas, tax, policies and order emails.",
          "**7. Test real orders.** Use a phone, try every delivery option, and refund yourself at the end.",
          "**8. Catch up.** Import customers and update stock levels just before you switch, so nothing is out of date.",
          "**9. Switch the domain.** Choose your quietest day, never the week before Christmas or a big promotion.",
          "**10. Turn on the redirects and check them.** Shopify only redirects addresses that no longer load, so test on your live domain.",
          "**11. Watch closely for a month.** Look at orders, broken links and Search Console every few days.",
          "**12. Cancel the old plan last.** Only once orders, images, email and redirects are all confirmed.",
        ],
      },

      { type: "h2", text: "Doing It Yourself or Getting Help" },
      {
        type: "p",
        text: "If you have a few dozen simple products, no subscriptions and some patience, you can do this yourself with a ready-made Shopify theme. Give yourself several evenings rather than one, and spend the most care on the redirects.",
      },
      {
        type: "p",
        text: "I’d get help if you have a large catalogue, active subscribers, lots of search traffic or an unusual way of ordering. Those are the jobs where a mistake costs more than the help would have. Whoever you ask, get three things in writing: who moves the content, who sets up the redirects, and what happens if something breaks in the first few weeks.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Move because Shopify will let you sell in a way you can’t today, not because someone told you it’s better. If that’s you, plan the redirects first, keep the old site running, and launch in a quiet week. Done in that order, customers should notice a better shop rather than a disruption.",
      },
      {
        type: "p",
        text: "My [Stay package](/packages) includes moving content from an older site and setting up redirects when I’m replacing one, and you can [see the shops I’ve built](/work) for an idea of where you could end up. If you’re weighing it up, [book a free consultation](/book). I’ll look at your current site with you and tell you honestly whether moving is worth it, or whether you’re better off staying where you are.",
      },
    ],
    sources: [
      {
        label: "Shopify Help Center: Migrate from Squarespace",
        url: "https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-squarespace",
      },
      {
        label: "Shopify Help Center: Migrate from Wix",
        url: "https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-wix",
      },
      {
        label: "Shopify: Store Migration app",
        url: "https://www.shopify.com/blog/store-migration-shopify-app",
      },
      {
        label: "Shopify Help Center: URL redirects",
        url: "https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect",
      },
      {
        label: "Shopify UK: SEO migration guide",
        url: "https://www.shopify.com/uk/blog/shopify-seo-migration",
      },
      {
        label: "Wix Help Center: Connecting a Wix domain to an external site",
        url: "https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site",
      },
    ],
  },
  {
    slug: "local-delivery-postcode-checks-shopify",
    title: "Local Delivery and Postcode Checks on Shopify",
    description:
      "How local delivery and postcode checks work on Shopify: delivery zones by UK postcode or radius, pricing, minimum orders, delivery days and the common pitfalls.",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 9,
    tags: ["Shopify", "Delivery", "Ecommerce", "Food Businesses", "Small Business"],
    lede: "If you deliver yourself, in your own van, to the towns around your kitchen, farm or shop, your website has one question to answer before anything else: do you deliver to me? Get that wrong and you either turn away people you could serve, or take orders you can’t fulfil and spend Friday night writing apology emails. This guide covers how Shopify’s built-in local delivery works, how to set up delivery areas by UK postcode, what it can’t do on its own, and why I nearly always add a postcode check long before the checkout.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "Shopify has local delivery built in. You switch it on for a location, draw your delivery area either as a radius or as a list of postcodes, set a price and an optional minimum order, and customers inside the area see “Local delivery” as an option at checkout. For many small businesses that’s a good start, but it has gaps worth knowing about:",
      },
      {
        type: "list",
        items: [
          "**It only checks the address at checkout,** so customers find out whether you cover them after they’ve built their order.",
          "**UK postcodes work by area or outward code,** such as “NE” or “NE26”, not by full postcode or street.",
          "**There’s no built-in delivery date or time slot picker,** so fixed delivery days or slots need an app or custom work.",
          "**Express buttons such as Apple Pay and PayPal can hide local delivery,** which surprises a lot of shop owners.",
          "**A postcode check on the site itself,** before people start shopping, fixes the biggest of these problems.",
        ],
      },

      { type: "h2", text: "How Shopify’s Local Delivery Works" },
      {
        type: "p",
        text: "Local delivery is one of Shopify’s three built-in delivery methods, alongside pickup in store and pickup points. It’s designed for orders you, your staff or a delivery service take directly to the customer’s door, rather than sending through a courier.",
      },
      {
        type: "p",
        text: "You set it up per location in **Settings, then Shipping and delivery,** under the local delivery option. Each location that delivers needs it switched on separately, needs to be able to fulfil online orders, and needs stock of what it’s delivering. Once that’s done, when a customer types an address inside your area at checkout, local delivery appears as one of their choices, with the price you’ve set.",
      },
      {
        type: "p",
        text: "For each delivery zone you can also write a short piece of delivery information, such as which days you deliver or what happens if nobody’s in. Shopify adds that text to the order confirmation email for local delivery orders. Customers also give a phone number at checkout and can leave instructions for the driver, both of which matter when you’re the one knocking on the door.",
      },

      { type: "h2", text: "Postcodes or a Radius: Choosing Your Delivery Area" },
      {
        type: "p",
        text: "Each location’s delivery area is defined in one of two ways. You choose one per location.",
      },
      {
        type: "table",
        caption: "The two ways to define a Shopify local delivery area.",
        head: ["Method", "How it works", "Good for", "Watch out for"],
        rows: [
          [
            "Radius",
            "A distance from your verified business address, up to 100 miles or 160 km",
            "A simple circle around a kitchen or shop",
            "Circles ignore roads, rivers and bridges, and stop at the border",
          ],
          [
            "Postcodes",
            "A list of postcode areas or outward codes, up to 3,000 characters",
            "Real delivery rounds that follow towns and routes",
            "You need to know exactly which codes your drivers cover",
          ],
        ],
      },
      {
        type: "p",
        text: "A radius is quick, and it’s what most people reach for first. The trouble is that a circle on a map rarely matches where a van can sensibly go. Here in the North East, a 15 mile radius from one side of the Tyne can take in places that are a long drive away at teatime once you account for the crossings. Postcodes take a little longer to set up, but they let you describe the round you actually drive.",
      },
      { type: "h3", text: "How UK Postcode Matching Works" },
      {
        type: "p",
        text: "A UK postcode has two halves. The first half, the outward code, such as NE26, covers a district. The second half narrows it down to a handful of addresses. Shopify’s UK postcode matching works on the first half only: you enter either a whole postcode area, such as “NE”, or a full outward code, such as “NE26”.",
      },
      {
        type: "p",
        text: "Matching is exact to what you type, which catches people out. Shopify’s own examples show that an area code like “E” matches E1 and E2 postcodes but not EH1, and that “EH1” matches EH1 postcodes but not EH11. In other words, “NE2” won’t quietly include NE25 or NE26. If you cover all three, list all three.",
      },
      {
        type: "callout",
        title: "You can’t split a district",
        text: "Because matching stops at the outward code, you can’t include half of a district, one village but not the next, or specific streets. If your round ends halfway through a postcode district, decide whether to include it and accept the odd long trip, or leave it out and offer courier delivery there instead.",
      },

      { type: "h2", text: "Pricing, Minimum Orders and Free Delivery" },
      {
        type: "p",
        text: "Each location can have up to 10 delivery zones, and each zone has its own price and optional minimum order. That makes it easy to charge more for the places further out, or to deliver close to home for free.",
      },
      {
        type: "p",
        text: "Within a zone you can also add up to three extra price rules based on order value, so the delivery charge falls as the basket grows. A typical set-up might look like this:",
      },
      {
        type: "table",
        caption: "An example of order-value pricing in a single zone. The figures are illustrative.",
        head: ["Order value", "Delivery charge"],
        rows: [
          ["Under £30", "Not available (minimum order)"],
          ["£30 to £49.99", "£4.95"],
          ["£50 to £74.99", "£2.50"],
          ["£75 and over", "Free"],
        ],
      },
      {
        type: "p",
        text: "If zones overlap, Shopify charges the customer the lowest delivery price that applies to them, so check that a cheap inner zone doesn’t undercut the outer one by accident. Free delivery is set by entering a price of zero.",
      },

      { type: "h2", text: "What Shopify’s Local Delivery Won’t Do on Its Own" },
      {
        type: "p",
        text: "Built-in local delivery is genuinely useful, but there are limits I always talk through before a build, because they shape how the rest of the site works.",
      },
      {
        type: "list",
        items: [
          "**It only appears at checkout.** Nothing on your shop pages tells a customer whether they’re covered until they’ve filled a basket and typed their address.",
          "**The whole order must come from one location** that has every item in stock. Customers can’t have some items delivered locally and others posted in the same order.",
          "**The address has to be verified,** and customers choose it from a list of suggested addresses. New builds that aren’t on the map yet can cause trouble.",
          "**There’s no date or time slot picker.** You can describe delivery days in the delivery information text, but customers can’t choose one.",
          "**The option name is fixed** as “Local delivery”, so you can’t rename it to something like “Sunday van delivery”.",
          "**Some third-party shipping apps can conflict with it,** so test carefully if you already use one.",
        ],
      },
      {
        type: "callout",
        title: "Check your express checkout buttons",
        text: "Shopify’s help pages say local delivery won’t be offered if a customer starts with Apple Pay, Google Pay, Amazon Pay or PayPal as an express checkout. Shop Pay is the exception. If most of your orders are local, a big express button near the top of your cart can quietly send local customers down a path where delivery isn’t on offer. Test it yourself on a phone.",
      },

      { type: "h2", text: "Why the Postcode Check Belongs Before Checkout" },
      {
        type: "p",
        text: "This is the change that makes the biggest difference. Instead of letting customers discover your delivery area at the very end, ask for their postcode at the very start, and tell them straight away whether you cover them, which day you’ll come and what it costs.",
      },
      {
        type: "p",
        text: "It saves frustration on both sides. A customer outside your area finds out in five seconds rather than five minutes, and can be pointed to a courier option or a waiting list. A customer inside your area gets a clear yes, which is reassuring before they start spending. And you stop receiving orders you then have to cancel and refund.",
      },
      {
        type: "p",
        text: "It’s become a standard part of how I build for delivery businesses. On [JKitchen Cooks](/work/jkitchen-cooks), the delivery check comes first, so nobody builds a Sunday box the drivers can’t deliver. [The Macro Kitchen](/work/the-macro-kitchen) checks the postcode against its delivery area around the kitchen alongside a countdown to the next cutoff. And on [The Farmers Box](/work/the-farmers-box), each area has its own delivery day, so the postcode tells customers which day their box will come before they order.",
      },
      {
        type: "p",
        text: "One thing to get right: the check on the page and the zones in Shopify must agree. If the homepage says yes and the checkout says no, you’ve made the problem worse. I keep both driven by the same list of postcodes so they can’t drift apart.",
      },

      { type: "h2", text: "Delivery Days, Cutoffs and Time Slots" },
      {
        type: "p",
        text: "Most of the food and veg box businesses I work with don’t deliver every day. They cook or pack for fixed days, with an order cutoff before each one. Shopify’s local delivery doesn’t know about any of that, so you have three options:",
      },
      {
        type: "list",
        items: [
          "**Write it down clearly.** For one delivery day and one area, plain text on the site and in the delivery information is often enough.",
          "**Use a delivery date app.** The Shopify App Store has many apps that add a date or time slot picker, blackout dates and cutoffs. Most charge a monthly fee, so check the price and whether it supports postcode-based days.",
          "**Build it into the ordering.** On a custom box or menu, the delivery day can be part of the order itself, chosen from the days that the customer’s postcode allows, with a visible countdown to the cutoff.",
        ],
      },
      {
        type: "p",
        text: "Whichever you choose, put the cutoff where people can see it. A deadline that only appears in the small print leads to late orders and awkward conversations. For subscriptions, the same thinking applies to the weekly box. I’ve written more about that in [selling subscriptions on Shopify](/blog/selling-subscriptions-on-shopify).",
      },

      { type: "h2", text: "Show Delivery Costs Honestly" },
      {
        type: "p",
        text: "The Competition and Markets Authority’s guidance on price transparency says that where a delivery charge can’t be avoided but varies, for example by area, you need to give customers enough information to work it out, and show it as clearly as the price itself. A postcode check at the start does this neatly. So does a simple table of areas and charges on your delivery page, linked from every product. A surprise delivery fee at the last step is now a legal risk as well as a reason people abandon their basket. This is a practical summary rather than legal advice, so read the guidance if your pricing is complicated.",
      },

      { type: "h2", text: "Setting It Up: A Step-by-Step Checklist" },
      {
        type: "p",
        text: "If you’re setting up local delivery on an existing Shopify shop, work through this in order.",
      },
      {
        type: "list",
        items: [
          "Write down the towns your drivers actually cover, then turn them into postcode areas and outward codes.",
          "Decide on zones: which codes are close, which are further out, and what each should cost.",
          "Set a minimum order for each zone that makes the trip worth it.",
          "Switch on local delivery for the right location and enter your zones, prices and minimums.",
          "Write delivery information for each zone: days, cutoffs and what happens if nobody’s home.",
          "Add a postcode check near the top of the homepage and on the menu or shop page, using the same postcode list.",
          "Publish a delivery page with every area, day and charge in a simple table.",
          "Test an order with an address inside each zone and one just outside, on a phone.",
          "Test again starting from Apple Pay, Google Pay or PayPal, and decide whether those buttons belong in your cart.",
          "Review the list every few months as your rounds change, and update the check and the zones together.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "If you deliver to a small, simple area, Shopify’s built-in local delivery with postcode zones will cover most of what you need. Spend an hour getting the codes right, write clear delivery information, and test the express buttons.",
      },
      {
        type: "p",
        text: "If you have several delivery days, different areas on different days, or a weekly menu with a cutoff, the built-in tools start to strain, and that’s where a postcode check at the front of the site and delivery days built into the ordering earn their keep. It’s exactly what the delivery-area check in my [Grow and Stay packages](/packages) is for, with no monthly fee to another company. You can [see how I’ve handled delivery for other food businesses](/work), or [book a free consultation](/book) and I’ll look at your delivery area and your current shop with you, and tell you honestly whether you need more than Shopify gives you out of the box.",
      },
    ],
    sources: [
      {
        label: "Shopify Help Center: Setting up local delivery for online orders",
        url: "https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery",
      },
      {
        label: "Shopify Help Center: Delivery methods",
        url: "https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods",
      },
      {
        label: "GOV.UK: Price transparency (CMA209) summary",
        url: "https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary",
      },
    ],
  },
  {
    slug: "how-to-write-product-pages-that-sell",
    title: "How to Write Product Pages That Sell",
    description:
      "How to write product pages that sell: what to put above the fold, how to write descriptions, photos, prices and delivery info, with a checklist for UK shops.",
    published: "2026-12-09",
    updated: "2026-12-09",
    readingMinutes: 9,
    tags: ["Ecommerce", "Copywriting", "Shopify", "Small Business", "SEO"],
    lede: "Your product page is where the decision gets made. The homepage brings people in and the checkout takes the money, but the product page is where someone looks at what you sell and decides whether it’s worth it. Most small shops treat it as a box to fill in: a photo, a price, a line or two copied from the supplier. This guide covers what a product page actually needs to do, how to write one that answers the questions customers really have, and the UK rules on prices and food information you can’t skip.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "A product page that sells answers the customer’s questions before they have to ask them, in the order they ask them. On a phone, in the first screen, they want to know what it is, what it costs and how they get it. Further down, they want the detail that settles any doubt. In practice:",
      },
      {
        type: "list",
        items: [
          "**Lead with a clear name, a real photo and the full price,** including any fees they can’t avoid.",
          "**Say who it’s for and what it does for them** in a sentence or two, before the specifications.",
          "**Put the practical details close to the button:** delivery days, cutoffs, sizes, what’s in the box.",
          "**Write for scanning,** with short paragraphs, plain headings and a list of the facts people compare.",
          "**Answer the objections** you hear on the phone or in messages, right there on the page.",
          "**Show honest proof,** such as real reviews and real photos, never invented ones.",
        ],
      },

      { type: "h2", text: "What a Product Page Has to Do" },
      {
        type: "p",
        text: "It helps to think of a product page as doing three jobs at once. It has to persuade, because someone needs a reason to choose you over the shop in the next tab. It has to reassure, because people won’t pay until they’re confident about what turns up and when. And it has to inform, because some information is required by law. Most weak pages only manage the last job; the best do all three without feeling long.",
      },

      { type: "h2", text: "The First Screen on a Phone" },
      {
        type: "p",
        text: "Most of your visitors will see your product page on a phone, so start there. Before anyone scrolls, they should be able to see these things without hunting:",
      },
      {
        type: "table",
        caption: "What belongs in the first screen, and why.",
        head: ["Element", "What good looks like", "Why it matters"],
        rows: [
          ["Product name", "Plain words people would search for, not an internal code", "Confirms they’re in the right place"],
          ["Main photo", "The real product, well lit, filling the frame", "People buy what they can see"],
          ["Price", "The full price, with any unavoidable fees included", "No surprises later, and it’s the law"],
          ["Key choice", "Size, flavour or box size, with the default clear", "They can’t buy until they choose"],
          ["Add to basket", "One obvious button, big enough for a thumb", "The page exists to get this tapped"],
          ["Delivery promise", "When it arrives, or the next cutoff", "Often the deciding question"],
        ],
      },
      {
        type: "p",
        text: "Everything else can live further down. Long descriptions, care instructions and reviews are important, but they belong below the point where someone can already decide to buy.",
      },

      { type: "h2", text: "Writing the Description" },
      {
        type: "p",
        text: "This is the part most owners dread, and the part most likely to be copied from a supplier. Copied text reads like everyone else’s, says nothing about why you’re different, and gives search engines no reason to prefer your page. Writing your own doesn’t need to be hard if you follow a simple order.",
      },
      { type: "h3", text: "Start With Who It’s For" },
      {
        type: "p",
        text: "Open with one or two sentences that tell the right customer this is for them. “High-protein meals for people who train and don’t want to cook every night” does more work than “Delicious, nutritious meals made with love”. The first tells someone whether to keep reading. The second could be on any food site in the country.",
      },
      { type: "h3", text: "Turn Features Into Outcomes" },
      {
        type: "p",
        text: "A feature is what the product has. An outcome is what that means for the person buying it. You need both, but lead with the outcome and back it up with the feature. “Ready in three minutes from the fridge, so lunch at your desk takes less time than queuing for a sandwich” beats “microwaveable tray”.",
      },
      { type: "h3", text: "Write It Like You’d Say It" },
      {
        type: "p",
        text: "Read your description out loud. If you wouldn’t say it to a customer across a counter, cut it. Words like “premium”, “high quality” and “artisan” are so common that people skim past them. Specific details are more convincing: where it’s made, what goes in it, how big the portion is, how long it keeps.",
      },
      { type: "h3", text: "Make It Easy to Scan" },
      {
        type: "p",
        text: "Few people read a product page from top to bottom. They skim for the detail they care about. Keep paragraphs short, use small headings such as “What’s Inside” or “Delivery”, and put the facts people compare, such as weights, sizes or nutrition, in a list or table rather than buried in a sentence.",
      },
      {
        type: "callout",
        title: "Your inbox is a copywriting brief",
        text: "Look at the last twenty questions customers asked by message, email or phone. Every one of them is something your product pages didn’t answer. Write the answers onto the pages and you’ll usually see fewer questions and more orders.",
      },

      { type: "h2", text: "Photos That Do the Selling" },
      {
        type: "p",
        text: "On most shops, photos do more persuading than words. You don’t need a studio, but you do need honest, consistent pictures. Aim for a set that answers the visual questions in order: what it looks like, how big it is, what’s inside, and what it looks like in use.",
      },
      {
        type: "list",
        items: [
          "**A clean main shot** on a simple background, the same style across every product so the range looks tidy.",
          "**A scale shot** with a hand, a plate or a familiar object, because people misjudge size from close-ups.",
          "**A detail shot** of texture, ingredients or stitching, whatever shows quality in your product.",
          "**An in-use shot** that helps people picture it in their own kitchen, home or day.",
          "**The real thing,** not a supplier render, if what arrives can look different from the catalogue.",
        ],
      },
      {
        type: "p",
        text: "Every image should also have alt text, a short description that’s read aloud by screen readers and shown if the picture fails to load. Shopify lets you add it to each product image in the admin and recommends keeping it to 125 characters or fewer. Describe what’s in the picture plainly, such as “Chicken katsu curry with rice in a meal prep tray”, rather than stuffing it with keywords.",
      },

      { type: "h2", text: "Prices, Fees and Delivery: Get These Right" },
      {
        type: "p",
        text: "This is where the law and good selling point the same way. The Competition and Markets Authority’s price transparency guidance says the price you show should be the total price, including charges the customer can’t avoid, such as mandatory fees and VAT. Showing a compulsory fee separately is not normally enough. Mandatory delivery charges should be included in the total where they can reasonably be worked out, and where delivery varies, for example by area, you need to give enough information for people to work it out, as prominently as the price itself.",
      },
      {
        type: "p",
        text: "Optional extras, such as next-day delivery, can be shown separately from the headline price, but they still need to be clear on the page. The guidance points out that the CMA can fine businesses up to 10% of turnover for breaking these rules, so a surprise charge at checkout is no longer just bad for sales.",
      },
      {
        type: "p",
        text: "For subscriptions, show what someone pays each time and how often, not just the first box. If there’s an introductory discount, say what the price becomes after it. My guide to [selling subscriptions on Shopify](/blog/selling-subscriptions-on-shopify) covers the rest of that set-up.",
      },
      {
        type: "callout",
        title: "I’m not a lawyer",
        text: "This is a practical summary, not legal advice. If your pricing is complicated, with booking fees, deposits or variable charges, read the CMA guidance in full or speak to a solicitor before you launch.",
      },

      { type: "h2", text: "Extra Rules for Food Businesses" },
      {
        type: "p",
        text: "If you sell food online, your product pages carry more weight. The Food Standards Agency’s advice to online sellers is that the information that would appear on a label, apart from the best-before or use-by date, must be available to customers free of charge before they complete the purchase. That includes the name of the food, the ingredients, the 14 regulated allergens emphasised so they stand out, storage instructions and, where required, nutrition information.",
      },
      {
        type: "p",
        text: "In practice, the product page is the natural place for it. On [The Macro Kitchen](/work/the-macro-kitchen), protein, carbs, fat, calories and allergens sit on every dish, so customers check them while choosing rather than after they’ve paid. On a menu that changes weekly, the trick is to keep this information with the product in Shopify, so it updates when the dish does, instead of in a PDF someone forgets to replace.",
      },
      {
        type: "p",
        text: "I’ve covered the rest of what a food site needs in [what every meal prep website needs](/blog/what-every-meal-prep-website-needs).",
      },

      { type: "h2", text: "Proof and Reassurance" },
      {
        type: "p",
        text: "People buying from a small business for the first time are taking a risk. Your job is to make that risk feel small. Useful reassurance includes:",
      },
      {
        type: "list",
        items: [
          "**Real reviews,** ideally on the product they relate to. Never write your own or pay for them; it isn’t worth the damage to trust.",
          "**Customer photos** if you have them, because they show the product as it really arrives.",
          "**A short, plain returns or refunds line** near the button, with a link to the full policy.",
          "**Who you are,** such as where it’s made and by whom, because a real business behind the product makes a difference.",
          "**Clear contact details,** so someone with a question can ask rather than leave.",
        ],
      },

      { type: "h2", text: "Help Google Understand the Page" },
      {
        type: "p",
        text: "Good product pages are also good for search. A clear, specific name and a description written in your own words give search engines something to work with. Behind the scenes, product structured data describes the product, price and availability in a format Google reads, and Google’s merchant listing results can show price, availability, shipping and returns information from it. Most modern Shopify themes add the basics automatically, but it’s worth checking yours does, and that the price it reports matches what customers see. Clear text about what you sell also helps you [get found in AI search](/blog/get-found-in-ai-search).",
      },

      { type: "h2", text: "A Checklist for Every Product Page" },
      {
        type: "p",
        text: "Go through your best-selling product first, on your phone, and tick these off. Then work through the rest of the range.",
      },
      {
        type: "list",
        items: [
          "The name says what it is in words a customer would use.",
          "The main photo, price and add to basket button are visible without scrolling.",
          "The price includes every fee the customer can’t avoid.",
          "Delivery cost, days or the next cutoff are on the page, not just at checkout.",
          "The first lines say who it’s for and why they’d want it.",
          "Key facts sit in a list or table that’s easy to scan.",
          "There are at least three honest photos, including one that shows size.",
          "Every image has short, descriptive alt text.",
          "Food products show ingredients, allergens and storage before purchase.",
          "The top three customer questions are answered on the page.",
          "Reviews, returns and contact details are easy to find.",
          "The description is your own writing, not the supplier’s.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Don’t try to rewrite every product in one go. Pick your five best sellers, fix them properly using the checklist above, and watch whether questions drop and orders rise. Then use what you learn as a template for the rest. Better product pages are one of the cheapest improvements you can make, because the traffic is already arriving.",
      },
      {
        type: "p",
        text: "Sometimes the page itself is the problem: a theme that hides delivery details, buries the button on a phone, or can’t show a weekly menu properly. That’s the kind of thing I design around. You can [see how I’ve laid out menus and products for food businesses](/work), [get a rough estimate](/estimate) for a new site, or [book a free consultation](/book) and I’ll look at your product pages with you and tell you honestly what I’d change first.",
      },
    ],
    sources: [
      {
        label: "GOV.UK: Price transparency (CMA209) summary",
        url: "https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary",
      },
      {
        label: "Food Standards Agency: Advice to businesses selling food online",
        url: "https://www.food.gov.uk/sites/default/files/media/document/advice-to-businesses-selling-food-online_0.pdf",
      },
      {
        label: "Shopify Help Center: Adding alt text to media",
        url: "https://help.shopify.com/en/manual/products/product-media/add-alt-text",
      },
      {
        label: "Google Search Central: Merchant listing structured data",
        url: "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing",
      },
    ],
  },
  {
    slug: "template-vs-custom-website",
    title: "Template vs Custom Website: Which Do You Need?",
    description:
      "Template vs custom website: what each really means, what they cost, where templates fall short and how to decide which your UK small business actually needs.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 8,
    tags: ["Web Design", "Ecommerce", "Shopify", "Small Business", "Pricing"],
    lede: "Almost everyone who gets in touch about a new website asks some version of the same question: can’t I just buy a template? Sometimes the honest answer is yes. A good template on a good platform has launched plenty of successful businesses. Other times a template ends up costing more than it saves, because the business doesn’t sell the way the template expects. This guide explains what “template” and “custom” actually mean, where each one works, and how to tell which you need.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "Choose a template if you sell in a standard way, your range is fairly simple and your budget is tight. Choose a custom design if the way people order from you is part of what makes the business work, or if you keep bolting apps onto a template to make it do things it wasn’t built for. In short:",
      },
      {
        type: "list",
        items: [
          "**A template suits** a new business testing an idea, a shop with ordinary products and ordinary delivery, or anyone comfortable setting it up themselves.",
          "**A custom design suits** businesses with a weekly menu, build-your-own boxes, delivery areas, order cutoffs or subscriptions, and anyone whose brand has to stand out from competitors on the same platform.",
          "**Most good small business sites sit in between:** a solid platform such as Shopify, with a design and ordering flow made for that business rather than a theme with the logo swapped.",
          "**Judge the choice on running costs and orders, not just the build price.** A cheap template plus several monthly apps can overtake a custom build within a couple of years.",
        ],
      },

      { type: "h2", text: "What “Template” and “Custom” Actually Mean" },
      {
        type: "p",
        text: "The words get used loosely, and that’s where a lot of confusion comes from. It helps to think of four levels rather than two:",
      },
      {
        type: "table",
        caption: "The four common levels, from least to most bespoke.",
        head: ["Level", "What it is", "Who usually builds it"],
        rows: [
          ["Template as it comes", "A ready-made theme with your logo, colours, words and photos added", "You, on a website builder or Shopify"],
          ["Customised template", "A theme rearranged and restyled, sometimes with small code changes", "You or a freelancer"],
          ["Custom design on a platform", "A design made for your business, built on Shopify or WordPress so you keep their checkout, payments and admin", "A web designer"],
          ["Fully custom build", "A site written from scratch, often connected to the services you already use", "A web designer or developer"],
        ],
      },
      {
        type: "p",
        text: "When people say they want a custom website, they usually mean the third level. You don’t need someone to reinvent the checkout or the order emails. You need the pages and the way people order to fit your business, while the platform handles the dull, important parts like payments and security.",
      },

      { type: "h2", text: "What a Template Gets Right" },
      {
        type: "p",
        text: "I build custom sites for a living, but I’d be doing you a disservice if I pretended templates were bad. They’re not. On Shopify, the Theme Store has free themes made by Shopify itself and paid themes made by independent designers. Shopify lets you try a paid theme in your own store before you buy it, customise it in the theme editor and keep those changes if you go ahead. That’s a fair way to shop.",
      },
      {
        type: "list",
        items: [
          "**It’s quick.** You can have a decent-looking shop live in days rather than weeks.",
          "**It’s cheap to start.** A free theme costs nothing, and even a paid one is usually a small cost next to a design fee.",
          "**It’s tested.** Popular themes are used by many stores, so the basics tend to work on phones and in most browsers.",
          "**It gets updates.** Shopify can add theme updates to your store as a draft copy, so you can check them before publishing, and it applies bug and security fixes automatically.",
          "**You can see it before you commit.** What you preview is roughly what you’ll get.",
        ],
      },
      {
        type: "callout",
        title: "Read the small print on paid themes",
        text: "Shopify says a paid theme bought from the Theme Store is licensed only to the store you bought it for, and third-party theme purchases are final sale, so refunds aren’t offered. Use the free trial properly before you pay, on a phone as well as a laptop.",
      },

      { type: "h2", text: "Where Templates Fall Short" },
      {
        type: "p",
        text: "Templates are built to suit as many shops as possible. That’s their strength and their weakness. The trouble starts when your business doesn’t look like the average shop the theme was designed around.",
      },
      { type: "h3", text: "Your Ordering Doesn’t Fit the Shape" },
      {
        type: "p",
        text: "A standard theme assumes someone browses products, adds a few to a basket and checks out. That works for candles and T-shirts. It works less well when customers need to pick ten meals from this week’s menu, check you deliver to their postcode, see Friday’s cutoff and choose a delivery day. The usual fix is to add apps for each job, and each one tends to bring its own look, its own monthly fee and its own code on every page.",
      },
      { type: "h3", text: "Support Stops at Customisation" },
      {
        type: "p",
        text: "This catches a lot of people out. Shopify’s own guidance says support for paid themes comes from the theme developer, and that third-party theme developers don’t provide customisations. Shopify Support itself doesn’t write custom code, and won’t troubleshoot themes with significant code changes. So once a template has been heavily changed to fit your business, you’re usually relying on whoever changed it.",
      },
      { type: "h3", text: "Updates Can Clash With Your Changes" },
      {
        type: "p",
        text: "Settings you change in the theme editor carry across to an updated theme. Changes made directly in the theme’s code are only carried across if they don’t conflict with the update, and if they do, someone has to copy them over by hand. A lightly customised template updates smoothly. A heavily edited one can turn every update into a small project.",
      },
      { type: "h3", text: "You Look Like Everyone Else" },
      {
        type: "p",
        text: "Popular themes are popular. If three other meal prep companies in your area use the same one, customers can struggle to tell you apart. For a business that relies on trust and a premium feel, that matters more than people expect.",
      },

      { type: "h2", text: "What Custom Gets You" },
      {
        type: "p",
        text: "A custom design starts from your business rather than from a layout. The question isn’t “where does my logo go” but “what does someone need to see and do before they’ll order”. In practice, that means:",
      },
      {
        type: "list",
        items: [
          "**The ordering flow fits how you sell.** For [The Macro Kitchen](/work/the-macro-kitchen), customers say who’s eating, choose how many meals a week, pick dishes from this week’s menu and pay once or subscribe, all in one flow. The menu comes straight from the kitchen’s Shopify products, so changing the week never means editing the site.",
          "**Practical details sit up front.** On [JKitchen Cooks](/work/jkitchen-cooks), the postcode check and the Friday 5pm cutoff come before the box, so nobody builds an order the drivers can’t deliver.",
          "**Fewer monthly app fees.** On [Real Food Delivered](/work/real-food-delivered), the build-a-box belongs to the kitchen, so there’s no monthly fee to an outside box builder.",
          "**It works with what you already use.** For restaurants like [ZaNapoli](/work/zanapoli), a custom build linked to the booking system the staff already know, rather than forcing a new one on them.",
          "**It looks like you.** The design comes from your food, your photos and your brand, not from a demo store.",
        ],
      },

      { type: "h2", text: "The Trade-Offs of Going Custom" },
      {
        type: "p",
        text: "Custom isn’t automatically better, and anyone who tells you it is wants to sell you something. The honest downsides:",
      },
      {
        type: "list",
        items: [
          "**It costs more up front.** You’re paying for design and build time rather than a ready-made theme.",
          "**It takes longer.** Weeks rather than days, because the planning is part of the work.",
          "**You can’t see it fully until it’s designed.** You’re trusting the designer’s process, so look at their past work closely.",
          "**You depend on someone who knows the code.** Make sure you can change prices, products and pages yourself, and that a handover is part of the deal.",
          "**It can be overdone.** A custom site with features nobody uses is just an expensive template. The extra work should go into the things that win orders.",
        ],
      },

      { type: "h2", text: "Cost Over Three Years, Not Just at Launch" },
      {
        type: "p",
        text: "The build price is the number everyone compares, but it’s rarely the full story. Your platform plan, domain and card fees are the same either way. The difference usually shows up in apps and fixes. A template that needs a box builder, a delivery date picker, a postcode checker and a subscription app can end up with several monthly bills, plus someone’s time whenever they don’t play nicely together. A custom build costs more on day one and can cost less every month after.",
      },
      {
        type: "p",
        text: "I’ve broken down typical UK build and running costs in [how much a website costs in the UK](/blog/how-much-does-a-website-cost-uk). Before you decide, add up twelve months of every app you’d need on a template and compare the total, not the headline.",
      },
      {
        type: "callout",
        title: "Own it either way",
        text: "Template or custom, the domain, the platform account and any paid apps should be in your name. If you ever change designer, you should be able to take the site with you.",
      },

      { type: "h2", text: "How to Decide: A Practical Checklist" },
      {
        type: "p",
        text: "Work through these questions. The more you answer yes to, the more a custom design is likely to pay for itself.",
      },
      {
        type: "list",
        items: [
          "Do customers need to build or customise their order, such as picking meals or filling a box?",
          "Do you only deliver to certain postcodes, on certain days, or with an order cutoff?",
          "Do you want people on a weekly or monthly subscription?",
          "Does your menu or range change every week?",
          "Would you need three or more apps to make a template do what you need?",
          "Are you competing with businesses that already use the same popular themes?",
          "Do you need the site to link up with booking, delivery or stock systems you already use?",
          "Have you already outgrown a template and found yourself working around it?",
        ],
      },
      {
        type: "p",
        text: "If you answered no to almost everything, a well-chosen template is probably the right call for now. Pick one built for your catalogue size, trial it on your phone, write good product pages and spend the money you’ve saved on photography. You can always go custom when the business proves it needs it.",
      },
      {
        type: "p",
        text: "If you’re unsure which platform to put it on, my [Shopify vs WordPress vs Squarespace guide](/blog/shopify-vs-wordpress-vs-squarespace) covers the differences.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Start from how your customers order, not from how the site looks. If a template lets them order easily on a phone without a pile of add-ons, use it and keep your money. If you’re already bending a template out of shape, or your business depends on boxes, menus, delivery areas or subscriptions, a custom design on a proper platform is usually the better long-term buy.",
      },
      {
        type: "p",
        text: "Every site I build is designed around what the business sells rather than dropped into a template, on clear [packages](/packages) that start at £1,000, with the price shaped to your budget. You can [see the sites I’ve built](/work), [get a rough estimate](/estimate) online, or [book a free consultation](/book) and I’ll tell you honestly whether you need custom work or whether a good template would do the job.",
      },
    ],
    sources: [
      {
        label: "Shopify Help Center: Choosing themes",
        url: "https://help.shopify.com/en/manual/online-store/themes/choose-themes",
      },
      {
        label: "Shopify Help Center: Adding, previewing and buying themes",
        url: "https://help.shopify.com/en/manual/online-store/themes/adding-themes",
      },
      {
        label: "Shopify Help Center: Theme support",
        url: "https://help.shopify.com/en/manual/online-store/themes/theme-support",
      },
      {
        label: "Shopify Help Center: Updating themes",
        url: "https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes",
      },
    ],
  },
  {
    slug: "website-speed-how-to-fix-a-slow-site",
    title: "Why Website Speed Matters and How to Fix a Slow Site",
    description:
      "Why website speed matters for sales and Google, how to test your site properly, and how to fix a slow site on Shopify, WordPress or custom, step by step.",
    published: "2026-12-01",
    updated: "2026-12-01",
    readingMinutes: 8,
    tags: ["Website Speed", "SEO", "Shopify", "WordPress", "Small Business"],
    lede: "Most people never tell you your website is slow. They just leave. They tapped a link on Instagram or in Google, watched a blank screen for a few seconds, and went back to whatever they were doing. You don’t see them in your orders and you don’t get an email about it. That’s what makes speed such an easy problem to ignore. This guide explains why it matters, how to measure it without getting lost in scores, and what actually fixes a slow site, whichever platform you’re on.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "A faster site loses fewer visitors before they’ve seen anything, and Google prefers pages that give people a good experience. You don’t need a perfect score to benefit. You need your real visitors, mostly on phones, to see your main content quickly, be able to tap things without lag, and not have the page jump around as it loads. In practice:",
      },
      {
        type: "list",
        items: [
          "**Test with real-world data first.** Google’s PageSpeed Insights and, on Shopify, the Web Performance dashboard both show how real visitors experience your site.",
          "**Aim for “good” Core Web Vitals on mobile**, not a score of 100.",
          "**Fix images first.** Oversized photos are the most common reason small business sites are slow.",
          "**Cut apps, plugins and tracking scripts** you don’t really use.",
          "**On WordPress, look hard at your hosting.** Cheap shared hosting can undo everything else.",
          "**Re-test after each change**, so you know what actually helped.",
        ],
      },

      { type: "h2", text: "Why Speed Matters More Than It Looks" },
      {
        type: "p",
        text: "There are two reasons speed is worth your time: people and Google. The people side is the bigger one. A study commissioned by Google and carried out by Deloitte looked at 37 European and American brands and over 30 million mobile sessions. It found that shaving a tenth of a second off a range of speed measures was linked to retail conversion rates rising by 8.4%, and shoppers spending 9.2% more. That was a study of big brands in 2019, so I wouldn’t promise the same numbers for a local bakery. But the direction is clear, and it matches what I see when I rebuild slow sites: when pages appear quickly, more people get as far as the basket.",
      },
      {
        type: "p",
        text: "The Google side is more modest than some people make out. Google says good Core Web Vitals line up with what its core ranking systems want to reward, and recommends that site owners achieve them. It doesn’t say a fast site will jump to the top. Relevant, useful content still matters far more. Think of speed as something that stops you being held back, not something that wins on its own.",
      },
      {
        type: "callout",
        title: "Speed is mostly a phone problem",
        text: "Your site probably feels fine on your laptop on office wifi. Your customers are more likely to be on a mid-range phone on 4G, standing in a queue. Google tests the mobile version of your site, and that’s the version to judge yourself on.",
      },

      { type: "h2", text: "What “Fast” Actually Means: Core Web Vitals" },
      {
        type: "p",
        text: "Google measures page experience with three numbers called Core Web Vitals. They sound technical, but each one maps to something a customer would notice:",
      },
      {
        type: "table",
        caption: "Thresholds from Google’s Core Web Vitals guidance. Shopify’s Web Performance dashboard uses the same “good” lines.",
        head: ["Metric", "What the customer notices", "Good", "Poor"],
        rows: [
          ["Largest Contentful Paint (LCP)", "How long until the main image or heading appears", "2.5 seconds or less", "Over 4 seconds"],
          ["Interaction to Next Paint (INP)", "How quickly the page reacts when they tap a button or menu", "200 milliseconds or less", "Over 500 milliseconds"],
          ["Cumulative Layout Shift (CLS)", "Whether the page jumps about while loading, so they tap the wrong thing", "0.1 or less", "0.25 or more"],
        ],
      },
      {
        type: "p",
        text: "These are judged at the 75th percentile, which means three out of every four visits need to hit the “good” line. That’s deliberate. It stops a fast experience on new phones hiding a slow one for everybody else.",
      },

      { type: "h2", text: "How to Test Your Site Properly" },
      {
        type: "p",
        text: "Most people run a speed test, see a red number and panic. Before you do anything, it helps to know what you’re looking at.",
      },
      { type: "h3", text: "PageSpeed Insights" },
      {
        type: "p",
        text: "Google’s free PageSpeed Insights tool shows two kinds of data. The top section, when your site has enough visitors, is **field data**: how real Chrome users experienced your page over the previous 28 days. This is what matters. Underneath is **lab data**, a simulated test on a mid-range phone, with a score out of 100. Google itself says good lab results don’t necessarily mean real visitors are having a good time, and the reverse is also true. Use the lab score to find problems, and the field data to judge whether you’ve got one.",
      },
      {
        type: "p",
        text: "For the record, Google treats a lab score of 90 or above as good, 50 to 89 as needing improvement and under 50 as poor. Plenty of successful shops sit in the amber band, especially on mobile. If your Core Web Vitals pass with real users, an amber score isn’t an emergency.",
      },
      { type: "h3", text: "Shopify’s Web Performance Dashboard" },
      {
        type: "p",
        text: "If you’re on Shopify, you have a better tool built in. The Web Performance dashboard on your Themes page shows your Core Web Vitals from real visitors to your store, with full reports under Analytics. Shopify notes that the data can be up to 36 hours behind, and the over-time reports mark when you installed an app or changed your theme. That makes it easy to spot the exact day something slowed you down.",
      },
      { type: "h3", text: "Google Search Console" },
      {
        type: "p",
        text: "Search Console has a Core Web Vitals report that groups your pages into good, needing improvement and poor. It’s the best way to see whether a problem is on one page or across the whole site.",
      },

      { type: "h2", text: "The Usual Suspects on Small Business Sites" },
      {
        type: "p",
        text: "When I look at a slow site, the cause is almost always one of a handful of things. In rough order of how often I see them:",
      },
      {
        type: "list",
        items: [
          "**Huge images.** Photos straight off a camera or phone can be several times wider than any screen. Food and product sites are photo-heavy, so this adds up fast.",
          "**Too many apps or plugins.** Each one can add its own code to every page, whether that page needs it or not. Shopify names your theme, your apps and any extra code you’ve added as the biggest factors in store speed.",
          "**Tracking and marketing scripts.** Chat widgets, pop-ups, review badges, several analytics tools and pixels all compete for the phone’s attention.",
          "**A heavy header.** Auto-playing video or a large slideshow at the top of the homepage delays the very first thing people see.",
          "**Slow hosting.** On WordPress, cheap shared hosting is often the bottleneck before the page even starts to load.",
          "**An old or bloated theme.** Themes that try to do everything tend to load everything.",
        ],
      },

      { type: "h2", text: "How to Fix a Slow Site, Step by Step" },
      { type: "h3", text: "1. Sort Out Your Images" },
      {
        type: "p",
        text: "Resize photos to roughly the largest size they’ll ever be shown at before you upload them, and compress them. Use JPG for photos and PNG only when you need transparency. Shopify’s own image service then serves modern formats such as WebP automatically. On WordPress, a reputable image optimisation plugin can do the same job.",
      },
      {
        type: "callout",
        title: "Don’t lazy load the hero image",
        text: "Lazy loading means images further down the page wait until someone scrolls to them, which is a good thing. But the main image at the top of the page should load straight away. Both Google’s web.dev guidance and Shopify’s theme guidance warn against lazy loading that first big image, because it makes your Largest Contentful Paint worse, not better.",
      },
      { type: "h3", text: "2. Audit Your Apps and Plugins" },
      {
        type: "p",
        text: "List every app or plugin you have and ask what each one has earned you in the last six months. If you can’t answer, remove it. On Shopify, there’s a catch worth knowing: Shopify says uninstalling an app doesn’t automatically remove its code from your theme, so you may need to ask the developer how to clean it out fully. Leftover code from apps people tried once is something I find on most Shopify stores I audit.",
      },
      { type: "h3", text: "3. Trim Tracking and Third-Party Scripts" },
      {
        type: "p",
        text: "Check your tag manager and theme for pixels and scripts from tools you no longer use. Shopify specifically recommends removing unused or low-value tags. Keep the analytics you actually look at and the ad pixels for campaigns you’re actually running.",
      },
      { type: "h3", text: "4. Simplify the Top of the Homepage" },
      {
        type: "p",
        text: "A single, well-compressed image with a clear heading and button will almost always beat a five-slide carousel or a background video, both for speed and for sales. Most people never see slide three anyway. Shopify also suggests not stacking too many sections on a page template.",
      },
      { type: "h3", text: "5. Get the Hosting and Theme Right" },
      {
        type: "p",
        text: "Shopify handles hosting for you, including a global content delivery network, caching and file compression, so speed tests that tell a Shopify merchant to “enable compression” can be ignored. What you control is the theme: Shopify recommends an up-to-date, optimised theme such as its own free Online Store 2.0 or Horizon themes. On WordPress, you control everything, which means good managed hosting, a caching setup and keeping WordPress, the theme and plugins updated. I covered typical hosting costs in [how much a website costs in the UK](/blog/how-much-does-a-website-cost-uk).",
      },
      { type: "h3", text: "6. Stop the Page Jumping" },
      {
        type: "p",
        text: "Layout shift usually comes from images without a set size, banners that slide in after the page loads and fonts that swap late. Giving images fixed dimensions and putting announcement bars into the theme, rather than injecting them with an app, fixes most of it.",
      },

      { type: "h2", text: "Your Website Speed Checklist" },
      {
        type: "list",
        items: [
          "Run your homepage, a product page and your checkout start page through PageSpeed Insights on mobile.",
          "Note whether real-user Core Web Vitals pass, and which one fails if not.",
          "On Shopify, open the Web Performance dashboard and look for drops around app installs.",
          "Resize and compress every image over a few hundred kilobytes.",
          "Make sure the main homepage image isn’t lazy loaded.",
          "Remove apps and plugins you can’t justify, and clean out leftover app code.",
          "Delete tracking tags for tools and campaigns you no longer use.",
          "Swap any header slideshow or video for one strong image.",
          "On WordPress, check your hosting plan and caching, and update everything.",
          "Re-test a few days later and compare against your first results.",
        ],
      },
      {
        type: "callout",
        title: "When to rebuild instead",
        text: "If your theme is years out of date, your site depends on a dozen plugins to work, or every fix breaks something else, tidying up has limits. At that point a clean rebuild is often cheaper than paying someone to keep patching it.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Start with the free tools and the checklist above. Images, apps and tracking scripts are where most of the gains are, and you can do a lot of it yourself in an afternoon. Judge the result by your real-user Core Web Vitals and, more importantly, by whether more people are finishing their orders, not by chasing a perfect score.",
      },
      {
        type: "p",
        text: "If you’d rather hand it over, speed is part of every site I build: properly sized images, no unnecessary apps and a homepage that shows people what you sell straight away. For an existing site, my [technical SEO service](/technical-seo) covers speed and Core Web Vitals, measured before and after so you can see what changed. You can look at [recent projects](/work), or [book a free consultation](/book) and I’ll run your site through these tests and tell you honestly whether it needs a tidy-up or a rebuild.",
      },
    ],
    sources: [
      {
        label: "Google Search Central: Understanding Core Web Vitals and Google search results",
        url: "https://developers.google.com/search/docs/appearance/core-web-vitals",
      },
      {
        label: "Google: About PageSpeed Insights",
        url: "https://developers.google.com/speed/docs/insights/v5/about",
      },
      {
        label: "web.dev: Milliseconds make millions",
        url: "https://web.dev/case-studies/milliseconds-make-millions",
      },
      {
        label: "Shopify Help Center: Improving your online store performance",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance",
      },
      {
        label: "Shopify Help Center: Web performance reports",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
      },
      {
        label: "Shopify Dev: Never lazy load the LCP image",
        url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/never-lazy-load-lcp-image",
      },
    ],
  },
  {
    slug: "get-found-in-ai-search",
    seoTitle: "Get Your Business Found in AI Search",
    title: "How to Get Your Business Found in AI Search (ChatGPT, Google AI Overviews, Perplexity)",
    description:
      "How UK small businesses get found in AI search: what ChatGPT, Google AI Overviews and Perplexity look for, what to skip, and a practical checklist to follow.",
    published: "2026-11-29",
    updated: "2026-11-29",
    readingMinutes: 8,
    tags: ["AI Search", "SEO", "Small Business", "Marketing", "Google"],
    lede: "More of your customers are asking questions instead of typing keywords. “Who does high-protein meal prep near Newcastle?” goes into ChatGPT, Google answers it with an AI Overview at the top of the page, and Perplexity writes a short reply with a handful of links underneath. If your business is one of those links, you get the visit. If it isn’t, you might never know the question was asked. The good news is that getting found here is far less mysterious than it’s made out to be. This is what actually matters, and what you can safely ignore.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "AI search tools mostly build their answers from pages they can find, read and trust, which is the same thing good search engine optimisation has always aimed for. Google says plainly that there are no extra requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for normal Search. ChatGPT and Perplexity run their own search crawlers that need to be allowed in. So the short version is:",
      },
      {
        type: "list",
        items: [
          "**Let the right crawlers in.** Google’s normal crawler, OpenAI’s OAI-SearchBot and PerplexityBot all need access to your site.",
          "**Make sure your pages are indexed by Google and Bing.** If a page isn’t in a search index, it’s unlikely to be quoted.",
          "**Say clearly, in text, what you sell, where and for whom.** AI tools can’t cite what they can’t read.",
          "**Write things only you can write**: your prices, your delivery days, your process, your answers to real customer questions.",
          "**Keep your Google Business Profile and product information accurate**, because Google uses them too.",
          "**Skip the gimmicks.** There’s no special AI markup, file or writing style you have to adopt.",
        ],
      },

      { type: "h2", text: "How AI Search Actually Finds You" },
      {
        type: "p",
        text: "It helps to know roughly what happens behind the answer. When someone asks a question, these tools don’t just rely on what the model learned in training. They run searches, pull back pages that look relevant, read them, and write a reply that links to some of those pages as sources. Google describes this as grounding the answer in search results, and says AI Overviews and AI Mode may use a “query fan-out”, running several related searches across subtopics at once to gather a wider set of pages.",
      },
      {
        type: "p",
        text: "That has a practical consequence. A question like “best veg box delivery in Tyne and Wear” might quietly become separate searches about veg box sizes, delivery areas, organic produce and prices. Each of those is a chance for one of your pages to be picked up, as long as that page exists and answers the sub-question well. A site with a single vague homepage gives the tool very little to work with. A site with a clear page on delivery areas, a clear page on what’s in the box and an honest FAQ gives it plenty.",
      },
      {
        type: "table",
        caption: "Based on each company’s own documentation at the time of writing. Crawler names and rules do change, so check them once a year.",
        head: ["Tool", "Where its answers come from", "What you need to allow"],
        rows: [
          ["Google AI Overviews and AI Mode", "Google’s own Search index, plus Business Profile and Merchant Center data", "Googlebot, and pages that are indexed and allowed to show a snippet"],
          ["ChatGPT search", "OpenAI’s search crawler and live page visits when a user asks", "OAI-SearchBot, and ChatGPT-User for live visits"],
          ["Perplexity", "Perplexity’s own crawler and live fetches for user questions", "PerplexityBot, and Perplexity-User for live visits"],
        ],
      },

      { type: "h2", text: "Step One: Make Sure the Crawlers Can Get In" },
      {
        type: "p",
        text: "This is the dull part, and it’s where I most often find problems. Every crawler checks a small file on your site called robots.txt to see what it’s allowed to read. If that file blocks a crawler, or a security setting on your hosting turns it away, you’re invisible to that tool no matter how good your content is.",
      },
      {
        type: "p",
        text: "There’s an important distinction here between crawlers that collect content for training AI models and crawlers that power search results. OpenAI, for example, runs GPTBot for training and OAI-SearchBot for ChatGPT’s search features, and says each setting is independent. You can block training while still allowing search, and OpenAI says sites that opt out of OAI-SearchBot won’t be shown in ChatGPT search answers. Perplexity works the same way: PerplexityBot surfaces and links websites in its results and, according to Perplexity, isn’t used to train AI models.",
      },
      {
        type: "callout",
        title: "Google-Extended won’t hide you from AI Overviews",
        text: "Google has a separate token called Google-Extended, but Google says it covers training and grounding in some of its other AI systems, not AI Overviews. Whether you appear in Google’s AI features in Search is controlled by the normal Googlebot rules and your snippet settings. Blocking Google-Extended won’t remove you, and allowing it won’t get you in.",
      },
      {
        type: "p",
        text: "If you use a firewall or bot protection service in front of your site, check that it isn’t quietly blocking these crawlers too. Perplexity’s own documentation mentions this, and suggests allowing its crawlers by user agent and published IP addresses. Changes to robots.txt aren’t instant either. Perplexity says it can take up to 24 hours for its systems to pick them up.",
      },

      { type: "h2", text: "Step Two: Get Indexed Properly" },
      {
        type: "p",
        text: "Google’s guidance for its AI features is that a page needs to be indexed and eligible to appear in Google Search with a snippet. There are no additional technical requirements. That means the basics matter more than ever:",
      },
      {
        type: "list",
        items: [
          "**Set up Google Search Console** and check your important pages are indexed. Traffic from AI features is counted within your normal Search performance figures, not in a separate box.",
          "**Set up Bing Webmaster Tools as well.** Bing runs the other major search index, and setting it up takes ten minutes.",
          "**Submit a sitemap** so both search engines know every page you want found.",
          "**Link your pages to each other.** If a page is only reachable through a search box or a pop-up, crawlers may never reach it.",
          "**Don’t hide your key content behind snippet controls.** Settings like nosnippet stop Google using that text in results, including AI answers.",
        ],
      },

      { type: "h2", text: "Step Three: Write Pages Worth Quoting" },
      {
        type: "p",
        text: "This is the part that makes the real difference, and Google says so too. Its guidance is to create valuable, non-commodity content, meaning content that only you could have written, and it rates this above every other suggestion it makes. A generic “10 Benefits of Meal Prep” article is the same as a thousand others, so there’s no reason to cite yours. A page explaining exactly how your kitchen plans the weekly menu, what time orders close and which postcodes you reach on a Wednesday is unique, and it answers questions people really ask.",
      },
      {
        type: "p",
        text: "For a small business, the most quotable content is usually sitting in your inbox. Every question a customer has emailed or messaged you is a question someone else is asking an AI tool. Some good examples:",
      },
      {
        type: "list",
        items: [
          "**Where you deliver and when**, written out in plain words with town names, not just a map image.",
          "**What things cost**, including delivery, minimum orders and any subscription saving.",
          "**What’s in the product**: ingredients, allergens, sizes, portions, nutrition.",
          "**How ordering works**, from cutoff times to pausing a subscription.",
          "**Who you are**: your story, where you’re based, how long you’ve been doing it, and real photos.",
          "**Honest comparisons**, such as which box size suits a family of four, or when a one-off order makes more sense than a subscription.",
        ],
      },
      {
        type: "callout",
        title: "Put it in text, not just in pictures",
        text: "Menus as PDFs, prices inside images and delivery areas shown only on a map are all hard for crawlers to read reliably. Google’s guidance specifically says to keep important content in text form. Use images to show the food, and words to say what it is and what it costs.",
      },

      { type: "h2", text: "Step Four: Back It Up Off Your Website" },
      {
        type: "p",
        text: "AI answers to local questions often draw on more than your website. Google lists keeping your Business Profile information up to date as one of the basics for its AI features, and if you sell products it also points to Merchant Center. If you haven’t set up your profile properly yet, my [Google Business Profile guide](/blog/google-business-profile-guide) walks through it.",
      },
      {
        type: "p",
        text: "Reviews, local press, supplier pages and directories all help search engines understand that you’re a real, established business. Do it naturally, though. Google’s own guide warns that chasing mentions across the web isn’t as helpful as it might seem, and that mass-producing pages to target every possible variation of a question breaks its spam policies. One good page beats twenty thin ones.",
      },

      { type: "h2", text: "What You Can Safely Ignore" },
      {
        type: "p",
        text: "A whole industry has sprung up around “AI optimisation”, often under names like GEO or AEO. Google’s view is that this is still just search engine optimisation. Some things you might be sold that its guidance says you don’t need:",
      },
      {
        type: "list",
        items: [
          "**Special AI files.** Google says you don’t need new machine readable files or AI text files to appear in its AI features. That includes llms.txt. I add one to sites I build because it’s quick and harmless, but I don’t treat it as a ranking factor, and neither should you.",
          "**Special schema markup.** Structured data is still useful for normal search features, and it should match what’s visible on the page, but there’s no AI-specific schema you need to add.",
          "**Rewriting everything “for AI”.** Google says there’s no need to write in a particular way for generative search or to break content into tiny chunks. Write clearly for people.",
          "**Guaranteed AI rankings.** Nobody controls what these tools say. Anyone promising you’ll appear in ChatGPT for a phrase is guessing.",
        ],
      },

      { type: "h2", text: "Your AI Search Checklist" },
      {
        type: "p",
        text: "If you only do one thing after reading this, work through this list. Most of it takes an afternoon:",
      },
      {
        type: "list",
        items: [
          "Open yoursite.com/robots.txt and check it doesn’t block Googlebot, Bingbot, OAI-SearchBot or PerplexityBot.",
          "Ask your host or developer whether any firewall or bot protection is turning AI crawlers away.",
          "Set up Google Search Console and Bing Webmaster Tools, and submit your sitemap to both.",
          "Check your homepage says in its first lines what you sell, where you are and who it’s for.",
          "Write or tidy a delivery page, a pricing page and an FAQ, using real customer questions.",
          "Move any prices, menus or areas out of images and PDFs and into page text.",
          "Bring your Google Business Profile fully up to date.",
          "Ask ChatGPT, Perplexity and Google the questions your customers ask, and note who gets mentioned. Repeat every few months.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Don’t treat AI search as a separate project with a separate budget. Treat it as a good reason to fix the basics: a site that crawlers can reach, pages that are indexed, and clear, specific words about what you sell and where. Those are the same things that win you customers from normal Google results, and they’ll still matter whichever AI tool is popular next year.",
      },
      {
        type: "p",
        text: "That’s how I build sites anyway. On my [Stay package](/packages), search is part of the build: I write the copy, set up the page titles and links, and make sure every page can be read by search engines, AI crawlers included. You can see the kind of sites I make on [my work page](/work), or [book a free consultation](/book) and I’ll check how your current site looks to Google and the AI tools, and tell you honestly what’s worth fixing first.",
      },
    ],
    sources: [
      {
        label: "Google Search Central: AI features and your website",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
      },
      {
        label: "Google Search Central: Optimizing your website for generative AI features on Google Search",
        url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      },
      {
        label: "OpenAI: Overview of OpenAI crawlers",
        url: "https://developers.openai.com/api/docs/bots",
      },
      {
        label: "Perplexity: Perplexity crawlers",
        url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
      },
    ],
  },
  {
    slug: "google-business-profile-guide",
    seoTitle: "Google Business Profile Guide for Local Businesses",
    title: "Google Business Profile: A Complete Guide for Local Businesses",
    description:
      "A plain guide to Google Business Profile for UK local businesses: who qualifies, set-up, verification, service areas, reviews and how to rank on the map.",
    published: "2026-11-25",
    updated: "2026-11-25",
    readingMinutes: 9,
    tags: ["Local SEO", "Google", "Small Business", "Marketing", "Food Business"],
    lede: "When someone nearby searches for what you do, the first thing they often see isn’t a website at all. It’s a map with three businesses underneath it, each with a star rating, opening hours and a button to call or get directions. That listing is your Google Business Profile. It’s free, it takes an afternoon to set up properly, and for a lot of local businesses it brings in more enquiries than anything else online. This is how to get it right.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "A Google Business Profile is the free listing that shows your business on Google Search and Google Maps. If you serve customers face to face, at your premises or at theirs, you should almost certainly have one. The short version of doing it well:",
      },
      {
        type: "list",
        items: [
          "**Check you’re eligible.** Google wants businesses that meet customers in person during their stated hours.",
          "**Claim or create your profile** using the business’s own Google Account, not one belonging to a designer or agency.",
          "**Verify it.** Google picks the method, often a short video, and review can take up to five business days.",
          "**Fill in everything**: the right category, accurate hours, your service area, photos and a link to your website.",
          "**Ask every happy customer for a review**, and reply to the ones you get, good and bad.",
          "**Keep it current.** Holiday hours, new products and fresh photos all tell Google and customers that you’re open and active.",
        ],
      },

      { type: "h2", text: "What a Google Business Profile Actually Does" },
      {
        type: "p",
        text: "Your profile is the information panel Google shows about your business. It appears when someone searches your name, and it can also appear in the map results when someone searches for something like “meal prep near me” or “bakery in Whitley Bay”. From there people can call you, get directions, read reviews, see photos, check whether you’re open and click through to your website.",
      },
      {
        type: "p",
        text: "A profile is brilliant at getting you noticed, but it can’t take an order, check a delivery postcode or sell a subscription. The best set-ups treat the profile as the shop window and the website as the shop. If the window is great and the shop is hard to use, you lose the sale at the door.",
      },

      { type: "h2", text: "Are You Eligible?" },
      {
        type: "p",
        text: "This catches people out more than anything else. Google’s eligibility guidelines say a business needs to make in-person contact with customers during the hours it lists. In practice, that splits businesses into three types:",
      },
      {
        type: "table",
        caption: "Based on Google’s eligibility and service area guidance. If you’re unsure which you are, read Google’s own wording before you set up.",
        head: ["Type", "What it means", "Examples"],
        rows: [
          ["Storefront", "Customers come to you at a staffed address", "A café, a shop, a salon, a kitchen with a collection counter"],
          ["Service-area business", "You go to customers or deliver, but don’t serve them at your address", "A plumber, a cleaner, a delivery-only meal prep kitchen"],
          ["Hybrid", "Customers can visit you, and you also deliver or travel to them", "A restaurant that also delivers, a farm shop with a veg box round"],
        ],
      },
      {
        type: "p",
        text: "Some businesses can’t have a profile at all. Google lists online-only businesses and brands, lead generation companies, rental properties and P.O. box or remote mailbox addresses among those that aren’t eligible. So if you only sell online and post everything nationally, a profile isn’t for you, and your effort is better spent on your website and search. Google does allow delivery-only food businesses, with some conditions, which matters for a lot of meal prep kitchens I work with.",
      },
      {
        type: "callout",
        title: "Don’t invent an address",
        text: "Using a virtual office, a mailbox or a friend’s address to get a pin on the map breaks Google’s rules and can get the profile suspended. If customers don’t visit you, set yourself up as a service-area business instead. It’s allowed, and it works.",
      },

      { type: "h2", text: "Setting It Up Step by Step" },
      {
        type: "p",
        text: "Before you start, search for your business name on Google Maps. There may already be a profile, created by Google or by a customer, waiting to be claimed. If there is, claim it rather than making a second one, because duplicates confuse Google and split your reviews.",
      },
      {
        type: "list",
        items: [
          "**Use the right Google Account.** Ideally one tied to a business email you control. If someone else sets it up for you, make sure you’re the owner and they’re added as a manager.",
          "**Enter your business name exactly as customers see it**, on your signage, packaging and paperwork. Resist adding keywords or your town to the name.",
          "**Pick your primary category carefully.** It’s one of the strongest signals of what you do. Choose the most specific one that fits, then add a few secondary categories.",
          "**Add your address or service area**, depending on which type of business you are.",
          "**Add your phone number and website.** Use your main number and your own website, not a link to a third-party ordering page if you can avoid it.",
          "**Set your hours**, including any times you’re only open for collection.",
          "**Verify the profile** and wait for Google to confirm it.",
        ],
      },

      { type: "h2", text: "Verification: What to Expect" },
      {
        type: "p",
        text: "Google needs to know you really run the business before your profile goes fully live. You don’t get to pick the method. Google offers whichever options suit your business type, location and hours, and sometimes asks for more than one.",
      },
      {
        type: "list",
        items: [
          "**Video:** Google’s recommended option where it’s available. You record or join a call during your opening hours, showing your location and something that proves you manage the business, such as signage, equipment or paperwork.",
          "**Phone or text:** a code sent to the business number. It needs to reach a real phone, as automated answering systems won’t pass the code on.",
          "**Email:** a code sent to an address shown on screen.",
          "**Postcard:** not available to every business. Most cards arrive within 14 days and the code expires after 30.",
        ],
      },
      {
        type: "p",
        text: "Once you’ve done your part, Google says its review can take up to five business days, occasionally longer. The most common way to slow things down is to start editing your name, address or category while you wait, or to request a new postcard before the first has had time to arrive. Set the details correctly first, then leave it alone until you hear back.",
      },

      { type: "h2", text: "Service Areas for Delivery Businesses" },
      {
        type: "p",
        text: "If you deliver, the service area is where you tell Google where you go. You can add up to 20 areas, using towns, cities or postcodes, but not a simple radius around your base. Google also asks that the whole area stays within roughly two hours’ drive of where you operate from.",
      },
      {
        type: "p",
        text: "If customers never come to your premises, remove the address from the profile and show only the service area. A delivery-only kitchen in Wallsend, for example, might list Newcastle, North Tyneside, South Tyneside and Sunderland rather than a pin on an industrial estate that nobody should turn up to. A hybrid business, such as a takeaway that also delivers, can show both its address and its service area.",
      },
      {
        type: "callout",
        title: "Match it to your website",
        text: "Your service area on Google and the postcodes your website accepts should agree. If the profile says you deliver to Durham and the postcode check on your site says no, that customer won’t trust either. It’s one of the reasons I build a postcode check into delivery sites from the start.",
      },

      { type: "h2", text: "How to Show Up Higher in the Map Results" },
      {
        type: "p",
        text: "Google says local results are mainly decided by three things. **Relevance** is how well your profile matches what someone searched for. **Distance** is how far you are from the person searching, or from the place they named. **Prominence** is how well known your business is, which takes in your reviews and rating and how much the rest of the web mentions and links to you.",
      },
      {
        type: "p",
        text: "You can’t change where your customers are standing, so distance is out of your hands. Google is also clear that there’s no way to pay for a better local ranking. What you can influence is relevance and prominence:",
      },
      {
        type: "list",
        items: [
          "**Complete every section.** Categories, hours, attributes, products or services and a description in plain words about what you do.",
          "**Keep your hours right**, including bank holidays and Christmas. Wrong hours lead to frustrated customers and bad reviews.",
          "**Add real photos regularly**: your food, your premises, your team, your packaging. Phone photos taken in good light are fine.",
          "**Build up reviews steadily.** A slow, steady flow of genuine reviews looks far healthier than a burst followed by silence.",
          "**Have a good website behind it.** Your site should say clearly what you do and where you do it, with the same name, address and phone number as your profile.",
          "**Get mentioned locally.** Local press, suppliers, markets and business groups linking to your site all add to how well known you are.",
        ],
      },

      { type: "h2", text: "Reviews: Getting Them and Replying to Them" },
      {
        type: "p",
        text: "Reviews do two jobs. They help you appear in the first place, and they’re often what makes someone choose you over the business listed above you. Most happy customers will leave one if you ask at the right moment and make it easy.",
      },
      {
        type: "p",
        text: "Google lets you share a review link or a QR code straight from your profile. Put the link in your order confirmation email, on a card in the box, or in a follow-up message a day after delivery. Customers need to be signed in to a Google Account to post a review, though they can make one with any email address.",
      },
      {
        type: "callout",
        title: "Never pay for reviews",
        text: "Google treats offering a discount, freebie or any other reward in return for a review as fake and misleading content, and it’s strictly prohibited. That includes “10% off your next order for a review”. Ask everyone, reward no one, and you’re fine.",
      },
      {
        type: "p",
        text: "Reply to your reviews, all of them if you can. Google recommends keeping replies short, friendly and specific, and never using them to push offers. With a negative review, stay calm, apologise where it’s deserved, take responsibility for what was in your control and offer to put it right. Never share the customer’s details or get personal. A fair, polite reply is read by every future customer, and Google notes it can even encourage the reviewer to update what they wrote.",
      },

      { type: "h2", text: "Your Monthly Checklist" },
      {
        type: "p",
        text: "A profile isn’t something you set up once and forget. Twenty minutes a month keeps it healthy:",
      },
      {
        type: "list",
        items: [
          "Reply to any new reviews.",
          "Add a few new photos, ideally of this month’s products or menu.",
          "Check your hours, and add special hours for any holidays coming up.",
          "Post an update about anything new: a menu change, a new delivery area, a seasonal box.",
          "Check that the website link, phone number and service area are still right.",
          "Glance at your profile’s performance figures to see how many people called, clicked or asked for directions.",
        ],
      },

      { type: "h2", text: "Common Mistakes" },
      {
        type: "list",
        items: [
          "**Letting a designer or agency own the profile.** If you fall out or they disappear, getting it back is slow. You should be the owner.",
          "**Stuffing keywords into the business name.** It might help briefly, but it risks suspension and looks spammy to customers.",
          "**Two profiles for one business**, often after a move or a rebrand. Merge or remove duplicates.",
          "**Out-of-date hours**, especially over Christmas and bank holidays.",
          "**Linking to a slow or confusing website.** All that visibility is wasted if people bounce off the site.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "If you serve customers locally, set up your Google Business Profile this week. It costs nothing, and for many small businesses it’s the single most useful thing they can do online after having a good website. Get eligible the honest way, fill in every section, set a sensible service area, and make asking for reviews part of how every order ends.",
      },
      {
        type: "p",
        text: "Then make sure the website it points to can finish the job. On my Stay package, search is part of the build, so your site and your profile tell Google the same story about what you sell and where. You can see how that plays out on [my work page](/work), read more about working with a [web designer in Newcastle](/web-designer-newcastle), or [book a free consultation](/book) and I’ll look at your profile and your site together and tell you honestly what would make the biggest difference.",
      },
    ],
    sources: [
      {
        label: "Google Business Profile Help: Business eligibility and ownership guidelines",
        url: "https://support.google.com/business/answer/13763036",
      },
      {
        label: "Google Business Profile Help: Manage your service areas",
        url: "https://support.google.com/business/answer/9157481",
      },
      {
        label: "Google Business Profile Help: Verify your business on Google",
        url: "https://support.google.com/business/answer/7107242",
      },
      {
        label: "Google Business Profile Help: How to improve your local ranking on Google",
        url: "https://support.google.com/business/answer/7091?hl=en-GB",
      },
      {
        label: "Google Business Profile Help: Tips to get more reviews",
        url: "https://support.google.com/business/answer/3474122",
      },
    ],
  },
  {
    slug: "selling-subscriptions-on-shopify",
    title: "Selling Subscriptions on Shopify: How It Works",
    description:
      "Selling subscriptions on Shopify explained: which app to use, payment rules, pause and skip, failed payments, UK law and how to set it up for a food business.",
    published: "2026-11-21",
    updated: "2026-11-21",
    readingMinutes: 8,
    tags: ["Subscriptions", "Shopify", "Ecommerce", "Food Business", "Meal Prep"],
    lede: "A subscription turns a one-off customer into a regular one. For a meal prep kitchen, a veg box scheme or a coffee roaster, it’s often the difference between guessing next week’s orders and knowing them. Shopify makes subscriptions possible on almost any store, but there are a few decisions and a few catches worth understanding before you switch it on. This is how it works, in plain words.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "Shopify doesn’t run subscriptions on its own. You add a subscription app, and the app creates the plans, takes the repeat payments and gives customers a way to manage what they’ve signed up for. For most small businesses, the starting point looks like this:",
      },
      {
        type: "list",
        items: [
          "**Start with the free Shopify Subscriptions app** unless you already know you need something it can’t do.",
          "**Use Shopify Payments** if you can, because it supports the widest range of ways to pay on repeat orders.",
          "**Offer a clear reason to subscribe**, usually a modest saving, without hiding the one-off option.",
          "**Let customers pause, skip and cancel themselves.** It feels risky, but it keeps more subscribers than it loses.",
          "**Decide what happens when a payment fails** before your first renewal, not after.",
          "**Get your terms right**, because UK rules on subscriptions are tightening.",
        ],
      },

      { type: "h2", text: "How Subscriptions Work on Shopify" },
      {
        type: "p",
        text: "On a Shopify store, a subscription is really a purchase option attached to a product. Alongside the normal price, the product page shows a choice such as “Deliver every week and save 5%”. When someone picks it and pays, Shopify stores their payment method securely and the app creates a contract that renews on the schedule you set. Each renewal becomes a normal order in your admin, so it flows into your fulfilment the same way a one-off order does.",
      },
      {
        type: "p",
        text: "For each product you can sell it as a subscription only, or offer both a one-off purchase and a subscription. Shopify notes that products sold only as a subscription can only be sold through the online store, so if you also sell in person or through other channels, offering both is usually the safer choice. Shopify also adds a subscription cancellation policy to your store automatically and shows subscription wording at checkout, so customers know what they’re agreeing to.",
      },

      { type: "h2", text: "Choosing a Subscription App" },
      {
        type: "p",
        text: "There are two broad routes. Shopify’s own app is free and covers the essentials. Paid apps add more control over retention, bundles and the customer portal, in return for a monthly fee and often a percentage of every subscription order.",
      },
      {
        type: "table",
        caption: "A simplified comparison. Paid app pricing changes often and is usually charged in US dollars, so check the current listing before you commit.",
        head: ["", "Shopify Subscriptions", "Paid subscription apps"],
        rows: [
          ["Cost", "Free", "Monthly fee, and often a fee per transaction"],
          ["Frequencies", "Weekly, monthly or yearly", "Usually more flexible"],
          ["Discounts", "Percentage, fixed amount and subscribe and save", "Similar, often with tiered or loyalty rewards"],
          ["Customer self-service", "Skip, pause, resume, cancel, update payment and address", "Often adds swapping products and changing dates"],
          ["Bundles", "Not compatible with bundles", "Some support customer-built boxes"],
          ["Best for", "Simple repeat products and most new subscription offers", "Larger stores with complex boxes or retention needs"],
        ],
      },
      {
        type: "p",
        text: "Recharge is the best-known paid option. Its listing shows a monthly plan fee plus a percentage and a fixed amount on each transaction, which adds up quickly once you have a few hundred subscribers. Other apps such as Appstle, Seal and Loop sit at different price points, and several have free tiers for small stores. None of this makes them a bad choice. It just means the app becomes a running cost that grows with your success, and that’s worth knowing at the start.",
      },
      {
        type: "callout",
        title: "Don’t uninstall casually",
        text: "Shopify warns that uninstalling the Shopify Subscriptions app deletes all of your plans, contracts and subscription discounts. If you ever move to a different app, plan the migration properly so your existing subscribers carry on being billed.",
      },

      { type: "h2", text: "Payments: The Part People Miss" },
      {
        type: "p",
        text: "A subscription only works if the payment method can be charged again without the customer being present. That rules out some ways of paying. Shopify lists Shopify Payments, PayPal Express, Authorize.net, Adyen and, for selected merchants, Stripe as gateways that support subscriptions, depending on your region.",
      },
      {
        type: "p",
        text: "With Shopify Payments, customers can subscribe using Shop Pay, Apple Pay, Google Pay or PayPal as well as a card, although Shopify says Apple Pay for subscriptions is limited to Visa and Mastercard. Other gateways are more restrictive. On Authorize.net, for example, Apple Pay and Google Pay aren’t supported. Since so many food and drink orders happen on a phone, those express payment buttons matter, and it’s one more reason I’d use Shopify Payments where possible.",
      },
      {
        type: "p",
        text: "Gift cards are another small trap. Shopify says a gift card used on a subscription only covers the first payment, so customers paying that way need a card on file for the renewals.",
      },

      { type: "h2", text: "Pause, Skip and Cancel: Let Customers Do It" },
      {
        type: "p",
        text: "The instinct is to make cancelling hard. It usually backfires. A customer who can’t find the cancel button disputes the charge with their bank instead, and you lose the customer, the money and possibly a fee. A customer who can skip a week while they’re on holiday often just comes back the week after.",
      },
      {
        type: "p",
        text: "With Shopify Subscriptions, customers manage their subscription from their account on your store, and the emails they receive include a link to manage it. They can skip, pause, resume or cancel, and update their payment method and delivery address. Make that link easy to find in your menu and in every confirmation email. For a meal prep or veg box business, “skip next week” should be the most obvious button on the page.",
      },
      {
        type: "callout",
        title: "UK subscription rules are changing",
        text: "The Digital Markets, Competition and Consumers Act 2024 brings in a new regime for consumer subscriptions, currently expected to take effect in 2027. It covers clear information before sign-up, reminders before renewals, cooling-off rights and making it easy to leave. Building easy self-service in now means you won’t be scrambling later. I’m not a lawyer, so check the detail with a legal adviser once the final guidance is published.",
      },

      { type: "h2", text: "When a Payment Fails" },
      {
        type: "p",
        text: "Cards expire and accounts run low, so some renewals will fail. Shopify Subscriptions lets you set how many times it retries a failed payment and how many days it waits between attempts, with customers notified each time. You also choose what happens once the retries run out: skip that order, pause the subscription or cancel it. There’s a separate setting for when a renewal can’t go through because you’ve run out of stock.",
      },
      {
        type: "p",
        text: "For perishable food, timing matters more than it does for most shops. If your kitchen shops on Thursday for Sunday delivery, a payment that succeeds on Saturday after three retries is no use. Set the renewal date and the retry window so that you know who has paid before you buy ingredients, and pick skip rather than cancel as the final step, so a missed payment doesn’t lose you the customer for good.",
      },

      { type: "h2", text: "Subscriptions for Food, Meal Prep and Veg Boxes" },
      {
        type: "p",
        text: "Food businesses are where subscriptions shine, and also where they get complicated. A simple product such as a weekly coffee bag or a fixed veg box fits the standard model perfectly. A meal prep box where the menu changes every week and customers choose their own dishes does not, because the subscription renews a product, not a set of choices.",
      },
      {
        type: "p",
        text: "The approach that tends to work is to make the subscription about the box rather than the dishes. The customer subscribes to “10 meals a week”, and the kitchen either chooses for them or lets them pick next week’s dishes before the cutoff. Because Shopify Subscriptions doesn’t work with bundles, a customer-built box on subscription usually needs either a paid app or a custom build. On the meal prep sites I’ve built, the subscribe option sits right next to the one-off order. Real Food Delivered and The Macro Kitchen both take 5% off for subscribing, and JKitchen Cooks takes 15% off the first box. You can see them on [my work page](/work).",
      },
      {
        type: "p",
        text: "One legal point is specific to food. Under the Consumer Contracts Regulations, online buyers of goods normally have 14 days to cancel after delivery, but that right doesn’t apply to goods that can deteriorate or expire rapidly. Fresh meals and produce usually fall into that exception, though your terms should still say so clearly. I covered the other essentials, including allergens and delivery cutoffs, in [what every meal prep website needs](/blog/what-every-meal-prep-website-needs).",
      },

      { type: "h2", text: "Setting It Up: A Step-by-Step Checklist" },
      {
        type: "list",
        items: [
          "**Check your payment set-up.** Make sure you’re on a gateway that supports subscriptions, ideally Shopify Payments.",
          "**Install the subscription app** and decide which products can be bought on subscription.",
          "**Choose your frequencies.** Weekly for food and fresh produce, monthly for most other repeat products.",
          "**Set the saving.** A small percentage is usually enough. Make sure your margins can carry it on every order, not just the first.",
          "**Check your theme** shows the subscription option clearly on the product page, the cart and the order confirmation.",
          "**Set your failed payment rules**, matched to when you need to know who has paid.",
          "**Write your terms**: how renewals work, how to skip or cancel and any cutoffs.",
          "**Customise the emails** so the link to manage the subscription is easy to find.",
          "**Place a test subscription yourself**, on your phone, then skip, pause and cancel it to see what your customers will see.",
        ],
      },

      { type: "h2", text: "Common Mistakes to Avoid" },
      {
        type: "list",
        items: [
          "**Hiding the one-off option.** Some people want to try you first. Forcing a subscription puts them off entirely.",
          "**A saving you can’t afford.** A 20% discount feels generous until it applies to every order for a year.",
          "**No skip button.** Without one, a holiday becomes a cancellation.",
          "**Renewals that ignore your production schedule**, so you’re buying stock before you know who has paid.",
          "**Choosing a paid app before you need it.** Start simple and move up when the features earn their fee.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "If you sell something people buy again and again, a subscription is one of the best things you can add to your site. For most small businesses, the free Shopify Subscriptions app and Shopify Payments are the right place to start. Keep the offer simple, make the saving clear, let customers skip and cancel without contacting you, and set renewals around how your business actually runs. If your box is customer-built or your menu changes weekly, plan that part carefully, because that’s where off-the-shelf set-ups tend to struggle.",
      },
      {
        type: "p",
        text: "Subscriptions are part of my Stay package, alongside a delivery-area check and a custom build-a-box with no monthly fee to an outside company. You can compare what’s included on my [packages page](/packages) or get a quick figure from the [estimate tool](/estimate). If you’d rather talk it through, [book a free consultation](/book) and I’ll tell you honestly whether subscriptions suit your business and the simplest way to set them up.",
      },
    ],
    sources: [
      {
        label: "Shopify Help Center: Shopify Subscriptions",
        url: "https://help.shopify.com/en/manual/products/purchase-options/shopify-subscriptions",
      },
      {
        label: "Shopify Help Center: Subscription considerations and payment gateways",
        url: "https://help.shopify.com/en/manual/products/purchase-options/subscriptions/considerations",
      },
      {
        label: "Shopify Help Center: Managing Shopify Subscriptions",
        url: "https://help.shopify.com/en/manual/products/purchase-options/shopify-subscriptions/manage-subscriptions",
      },
      { label: "Shopify App Store: Recharge Subscriptions", url: "https://apps.shopify.com/subscription-payments" },
      {
        label: "legislation.gov.uk: Consumer Contracts Regulations 2013, Part 3",
        url: "https://www.legislation.gov.uk/uksi/2013/3134/part/3",
      },
      {
        label: "DWF: DMCCA subscription contracts regime, preparing for the new restrictions",
        url: "https://dwfgroup.com/en/news-and-insights/insights/2026/10/dmcca-subscription-contracts-regime-preparing-for-the-new-restrictions",
      },
    ],
  },
  {
    slug: "what-every-meal-prep-website-needs",
    title: "What Every Meal Prep Website Needs",
    description:
      "What every meal prep website needs: a weekly menu, postcode check, build-a-box, macros, allergens, flexible subscriptions and a visible cutoff, in plain words.",
    published: "2026-11-17",
    updated: "2026-11-17",
    readingMinutes: 9,
    tags: ["Meal Prep", "Food Business", "Ecommerce", "Subscriptions", "Shopify"],
    lede: "A meal prep website has a harder job than most shops. The menu changes every week, orders close on a deadline, delivery only reaches certain postcodes and half your customers want to count their protein before they pay. I’ve built sites for several meal prep kitchens, and these are the pieces I’d never launch without.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "If you’re planning a new site or reviewing the one you have, these are the essentials. Everything else in this article explains why each one matters and how to get it right.",
      },
      {
        type: "list",
        items: [
          "**This week’s menu, front and centre**, with a photo, price and macros for every dish.",
          "**A postcode check before anything else**, so nobody builds a box you can’t deliver.",
          "**Delivery days and the order cutoff on the homepage**, ideally with a countdown.",
          "**A build-a-box** that lets people choose a box size and fill it, within your limits.",
          "**Allergen information for every dish**, available before people pay.",
          "**Subscriptions customers can pause and skip**, so a holiday doesn’t become a cancellation.",
          "**A menu you can change yourself** each week without touching the design.",
          "**A site that works on a phone**, because that’s where most orders happen.",
        ],
      },

      { type: "h2", text: "Why Meal Prep Is Different From a Normal Shop" },
      {
        type: "p",
        text: "A normal online shop sells the same products month after month, ships anywhere and takes orders at any hour. A meal prep kitchen sells a menu that changes weekly, cooks to a production schedule, delivers chilled food to a limited area on set days and needs to know exactly how many portions of each dish to make before the shopping is done.",
      },
      {
        type: "p",
        text: "That’s why a standard theme with a product grid rarely works well. It can take the money, but it doesn’t answer the questions customers actually have, and it doesn’t protect the kitchen from orders it can’t fulfil. The best meal prep sites are built around the way the kitchen runs, not the other way round.",
      },

      { type: "h2", text: "Put the Menu Where People Can See It" },
      {
        type: "p",
        text: "The menu is the product. People come to see what’s cooking this week, so don’t make them click through three pages to find it. Show the dishes on the homepage with a real photo, the price and the key numbers, and let a tap on any dish start the order.",
      },
      {
        type: "p",
        text: "Behind the scenes, the menu should be easy for you to change. On The Macro Kitchen, the weekly menu comes straight from the kitchen’s Shopify products, so changing the week means editing products rather than editing the website. If updating your menu currently means emailing a developer or wrestling with a page builder every Thursday, that’s a sign the site wasn’t built for a weekly menu.",
      },

      { type: "h2", text: "Answer “Do You Deliver to Me?” First" },
      {
        type: "p",
        text: "Delivery is the first question every new customer has, and it should be the first thing your site answers. A postcode check at the start of the order saves people from spending ten minutes choosing meals for an address your drivers don’t cover, and it saves you the awkward refund.",
      },
      {
        type: "list",
        items: [
          "**Check the postcode before the box**, not at checkout.",
          "**Name the delivery days.** If different areas get different days, say which day applies once someone enters their postcode.",
          "**Make the cutoff impossible to miss.** A countdown to the moment orders close tells people when to act and stops the “can I still order?” messages.",
          "**Explain the options outside your area**, such as a nationwide courier box or collection, with the price of each.",
        ],
      },
      {
        type: "p",
        text: "You can see this pattern across [my work](/work). JKitchen Cooks closes orders at 5pm on Friday for Sunday delivery and checks the postcode before the box. Real Food Delivered shows a countdown to its Friday menu lock and spells out two local drops and a nationwide Tuesday box.",
      },

      { type: "h2", text: "Let Customers Build Their Own Box" },
      {
        type: "p",
        text: "Most meal prep customers want some control. They want to pick a box size, choose the dishes and maybe add breakfasts or snacks. A good build-a-box makes that feel simple: choose how many meals, fill the slots, see the running total and check out. A poor one sends people back and forth between product pages trying to remember what they’ve picked.",
      },
      {
        type: "p",
        text: "The rules matter as much as the layout. Your box should enforce your limits, such as fixed box sizes, a maximum number of one dish or dishes that sell out once a batch is gone, so you never receive an order you can’t cook. On The Macro Kitchen, customers say who’s eating, pick 5, 7, 10 or 14 meals a week and then choose dishes. JKitchen Cooks runs boxes from 6 to 15 meals with breakfasts and juices as extras.",
      },
      {
        type: "callout",
        title: "Watch the monthly app fees",
        text: "Many kitchens run their box through a third-party bundle app with a monthly fee that rises as they grow. That can be a sensible way to start. But if the box is central to your business, it’s worth knowing it can be built into your own site instead. On my Box and Stay packages the build-a-box is custom and belongs to you, with no monthly fee to an outside company.",
      },
      {
        type: "p",
        text: "It also helps to offer a simpler route for people who don’t want to choose. Real Food Delivered puts Build Your Box next to set calorie plans between 1,250 and 3,500 kcal a day, so a customer can either pick every meal or hand the decision to the kitchen.",
      },

      { type: "h2", text: "Show the Numbers on Every Dish" },
      {
        type: "p",
        text: "A lot of meal prep customers are training, cutting or tracking. For them, the macros aren’t a nice extra, they’re the reason to buy. Put the numbers on the dish, not in a PDF, and consider a filter for things like high protein.",
      },
      {
        type: "table",
        caption: "What I’d show on each dish. Allergen information is a legal requirement; the rest is what customers expect.",
        head: ["Information", "Why it matters"],
        rows: [
          ["Photo of the actual dish", "Sells the food and sets honest expectations"],
          ["Price", "No surprises when the box total updates"],
          ["Calories", "The first number most customers look for"],
          ["Protein, carbs and fat", "Essential for anyone tracking their intake"],
          ["Allergens", "Required by law before purchase when selling food online"],
          ["Storage and reheating", "Reduces questions and keeps food safe at home"],
        ],
      },

      { type: "h2", text: "Get Allergen Information Right" },
      {
        type: "p",
        text: "This is the part with legal weight. In the UK, when you sell food online or over the phone, customers must be able to get allergen information before they complete the order, and again when the food is delivered. That covers the 14 major allergens, including milk, eggs, gluten-containing cereals, peanuts, tree nuts, sesame, soya, fish, crustaceans, molluscs, celery, mustard, lupin and sulphites.",
      },
      {
        type: "p",
        text: "How you provide it depends on whether your food counts as prepacked. Prepacked food needs a full ingredients list with allergens emphasised, and you should show the same information online. Non-prepacked food doesn’t need a full ingredients list, but the allergen information still has to be accurate at both stages. The Food Standards Agency recommends giving it in writing at both points. If you’re unsure which category your meals fall into, ask your local council’s food team before launch, because it affects your labels as well as your website.",
      },
      {
        type: "callout",
        title: "Make it part of the dish, not a separate page",
        text: "The safest set-up is allergens stored against each dish, shown on the menu and the dish page, and printed on the label from the same source. When a recipe changes, you update it once and the website and labels stay in step.",
      },

      { type: "h2", text: "Subscriptions That Bend Instead of Break" },
      {
        type: "p",
        text: "Regular customers are what make a meal prep business work, and a subscription means the next order doesn’t rely on someone remembering to come back. The catch is that life gets in the way. Holidays, a week of eating out or a change in training plans are the moments subscribers cancel, unless they can simply skip a week.",
      },
      {
        type: "p",
        text: "On Shopify, the free Shopify Subscriptions app supports weekly and monthly renewals and subscribe-and-save discounts, and customers can pause, skip, resume or cancel from their account. They sign in with their email and a one-time code rather than a password, which keeps it painless. Make the saving clear without hiding the one-off option. Real Food Delivered and The Macro Kitchen both offer a 5% saving for subscribing, and JKitchen Cooks takes 15% off the first box.",
      },

      { type: "h2", text: "Build It for the Phone" },
      {
        type: "p",
        text: "Real Food Delivered was designed on the basis that most of its orders are made on a phone, and the same goes for most food businesses I speak to. People order in spare moments, often just before the cutoff. That means the box builder needs big, easy-to-tap buttons, a running total that stays visible and a checkout with Apple Pay, Google Pay or Shop Pay switched on. Test the whole order on your own phone over mobile data, not just on a laptop.",
      },
      {
        type: "p",
        text: "Speed matters here too. Food sites are photo-heavy, so images need to be properly sized and compressed or the menu will crawl on a 4G connection. I covered the most common speed and checkout problems in [website mistakes that quietly cost you orders](/blog/website-mistakes-that-cost-you-orders).",
      },

      { type: "h2", text: "Give People Reasons to Trust Your Kitchen" },
      {
        type: "p",
        text: "Buying a week of food from a kitchen you’ve never visited takes trust. Show who cooks it, where and how. Real photos of the team and the kitchen go a long way, as do genuine reviews close to the order button.",
      },
      {
        type: "p",
        text: "Your food hygiene rating is worth showing too. Displaying it online isn’t a legal requirement in England, Wales or Northern Ireland, but the Food Standards Agency strongly encourages it, and its own audit found only around one in ten businesses do. If you have a good rating, it’s an easy way to stand out.",
      },

      { type: "h2", text: "Don’t Forget the Basics Behind the Site" },
      {
        type: "p",
        text: "A website makes a meal prep business look established, but the legal groundwork still has to be in place. Any business that prepares and sells food must register with its local council, including home kitchens and businesses that only sell online, and the usual advice is to do it around 28 days before you start trading. Chilled food must be kept at 8°C or below in England, Wales and Northern Ireland, which affects how you deliver as well as how you store. None of this lives on the website, but it shapes what the website promises, such as delivery areas and times.",
      },

      { type: "h2", text: "Must-Haves and Nice-to-Haves" },
      {
        type: "table",
        head: ["Must-have at launch", "Worth adding as you grow"],
        rows: [
          ["Weekly menu with photos, prices and macros", "Filters such as high protein or vegetarian"],
          ["Postcode check and delivery days", "Different days or prices by area"],
          ["Visible cutoff", "A live countdown"],
          ["Build-a-box with your limits", "Set calorie plans alongside"],
          ["Allergens on every dish", "Reheating and storage guides"],
          ["Guest checkout with express payments", "Subscriptions with pause and skip"],
          ["A menu you can edit yourself", "Goal-based example weeks"],
        ],
      },

      { type: "h2", text: "A Checklist Before You Launch" },
      {
        type: "list",
        items: [
          "Can a new visitor see this week’s menu within one scroll of the homepage?",
          "Does the postcode check happen before anyone starts a box?",
          "Are your delivery days and cutoff on the homepage?",
          "Does the box stop customers going over your limits or ordering sold out dishes?",
          "Does every dish show its allergens, and do they match your labels?",
          "Can subscribers skip a week without contacting you?",
          "Can you change next week’s menu yourself in under an hour?",
          "Have you placed a full test order on your phone over mobile data?",
          "Is your food hygiene rating and a way to contact you easy to find?",
          "Are you registered with your local council, with chilled delivery planned?",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "If you’re just starting, get the must-haves right and keep everything else simple. A clear menu, a postcode check, a visible cutoff and accurate allergens will do more for your orders than any clever feature. If you’re already trading and paying for several apps to hold it all together, it may be time for a site built around how your kitchen actually works.",
      },
      {
        type: "p",
        text: "You can [see the meal prep sites I’ve built](/work), or look at my [packages](/packages), where Grow adds the postcode check and a custom build-a-box and Stay adds subscriptions on top. If you’d like to talk it through, [book a free consultation](/book). I’m based in the North East and can meet in person or on a video call, and I’ll tell you honestly what your kitchen needs and what it doesn’t.",
      },
    ],
    sources: [
      {
        label: "CIEH: Selling food online, allergen responsibilities explained",
        url: "https://www.cieh.org/training-and-courses/resources/food-safety/selling-food-online-allergen-responsibilities-explained/",
      },
      { label: "GOV.UK: Food business registration", url: "https://www.gov.uk/guidance/food-business-registration" },
      {
        label: "GOV.UK: Food hygiene for businesses, chilling and freezing",
        url: "https://www.gov.uk/food-hygiene-businesses/chilling-and-freezing",
      },
      {
        label: "Food Standards Agency: Most businesses are missing out on promoting their hygiene rating online",
        url: "https://food.gov.uk/news-alerts/news/majority-of-businesses-are-missing-out-on-the-opportunity-to-promote-their-food-hygiene-rating-online",
      },
      { label: "Shopify App Store: Shopify Subscriptions", url: "https://apps.shopify.com/shopify-subscriptions" },
      {
        label: "Shopify Help Center: Shopify Subscriptions customer experience",
        url: "https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/customer-experience",
      },
    ],
  },
  {
    slug: "website-mistakes-that-cost-you-orders",
    title: "Website Mistakes That Quietly Cost You Orders",
    description:
      "The website mistakes that quietly cost you orders: surprise delivery costs, forced accounts, slow pages and awkward phone checkouts, plus how to fix each one.",
    published: "2026-11-13",
    updated: "2026-11-13",
    readingMinutes: 9,
    tags: ["Conversion", "Ecommerce", "Checkout", "Shopify", "Small Business"],
    lede: "Most websites don’t lose orders in a dramatic way. Nothing crashes and nobody complains. People just look, hesitate and leave, and you never hear about it. These are the mistakes I see most often when I look at a small business site, why they matter and how to put each one right.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "p",
        text: "If you only have ten minutes, check these first. They are the problems that come up again and again, and most of them can be fixed without rebuilding anything.",
      },
      {
        type: "list",
        items: [
          "**Delivery costs that only appear at checkout.** Show the price of delivery, or the threshold for free delivery, before anyone adds to basket.",
          "**Making people create an account to order.** Let them check out as a guest and offer an account afterwards.",
          "**No clear answer to “do you deliver to me, and when?”** Put the area, the days and the order cutoff where people can see them.",
          "**A site designed on a laptop and ordered from on a phone.** Test every step of an order on your own phone.",
          "**Slow pages.** Big images and too many apps are the usual causes.",
          "**Not enough reasons to trust you.** Real photos, contact details, reviews and a clear refund policy.",
          "**A checkout that asks for too much.** Remove every field you don’t need.",
        ],
      },

      { type: "h2", text: "Why Small Leaks Add Up" },
      {
        type: "p",
        text: "Baymard Institute, which has studied online checkouts for well over a decade, puts the average documented cart abandonment rate at around 70%. In other words, roughly seven in ten baskets that get started are never paid for. Some of that is just people browsing, and you’ll never win those back. But a large share leave because of something on the site itself.",
      },
      {
        type: "p",
        text: "In Baymard’s latest survey, once you set aside people who were only looking, the most common reasons for leaving were these:",
      },
      {
        type: "table",
        caption: "Reasons shoppers gave for abandoning an order, from Baymard Institute’s survey of US online shoppers. People could give more than one reason.",
        head: ["Reason for leaving", "Share of shoppers"],
        rows: [
          ["Extra costs such as delivery, tax or fees were too high", "40%"],
          ["Delivery was too slow", "20%"],
          ["Didn’t trust the site with card details", "19%"],
          ["Had to create an account", "18%"],
          ["Checkout was too long or complicated", "17%"],
          ["The website had errors or crashed", "17%"],
          ["Returns policy wasn’t good enough", "13%"],
          ["Couldn’t see the total cost up front", "12%"],
          ["Not enough ways to pay", "9%"],
        ],
      },
      {
        type: "callout",
        title: "A note on the numbers",
        text: "Baymard’s survey is of US shoppers and the exact figures won’t match a UK veg box or meal prep business perfectly. I use it because the pattern is the same one I see here: people rarely leave because they changed their mind about the food. They leave because something about the site made ordering feel uncertain or like hard work.",
      },
      {
        type: "p",
        text: "Baymard also estimates that a typical large ecommerce site could lift its conversion rate by around 35% through better checkout design alone. You won’t get that from one tweak, but it shows how much is usually sitting on the table.",
      },

      { type: "h2", text: "Mistake 1: Surprise Costs at the Last Step" },
      {
        type: "p",
        text: "This is the big one. Someone fills a basket, gets to checkout and finds a delivery charge they weren’t expecting. Even if the charge is fair, the surprise feels like a trick, and a lot of people close the tab.",
      },
      {
        type: "p",
        text: "The fix is simple: tell people early. Put your delivery price, or the spend needed for free delivery, in the header bar, on product pages and in the basket. If delivery depends on where someone lives, let them check their postcode before they start building an order. On my Box and Stay [packages](/packages) the postcode check comes first for exactly this reason, so nobody spends five minutes choosing meals for an address you can’t reach.",
      },

      { type: "h2", text: "Mistake 2: Forcing People to Create an Account" },
      {
        type: "p",
        text: "Asking a first-time customer to make an account with a password before they can pay is one of the easiest ways to lose them. They came to buy dinner, not to sign up for something.",
      },
      {
        type: "p",
        text: "On Shopify there is a checkout setting that requires customers to sign in before checking out. For almost every small shop, I’d leave it switched off. Let people check out as a guest, then invite them to save their details afterwards. Shopify’s Shop sign-in can still give returning customers a fast checkout with their details filled in, without forcing it on anyone. The exception is subscriptions, where customers do need an account to manage deliveries, and even then it should feel like part of the order rather than a hurdle in front of it.",
      },

      { type: "h2", text: "Mistake 3: Leaving People Guessing About Delivery" },
      {
        type: "p",
        text: "Slow delivery was the second biggest reason in Baymard’s survey, and for food businesses the question is usually less about speed and more about certainty. People want to know three things: do you deliver to me, which day will it arrive and when do I need to order by.",
      },
      {
        type: "list",
        items: [
          "**Say where you deliver** in plain words, and back it up with a postcode check rather than a long list of towns.",
          "**Name the delivery days**, not just “we deliver weekly”.",
          "**Show the cutoff.** A visible deadline, such as orders closing on Friday at 5pm, answers the question before it’s asked and gives people a gentle reason to order now.",
          "**Explain collection or courier options** if you offer them, with the price of each.",
        ],
      },
      {
        type: "p",
        text: "You can see how I’ve handled this for meal prep and veg box businesses on [my work page](/work). Several of them put the cutoff front and centre, because that’s the first thing a new customer asks.",
      },

      { type: "h2", text: "Mistake 4: Designed on a Laptop, Ordered on a Phone" },
      {
        type: "p",
        text: "Ofcom’s 2025 research on how the UK goes online found that adults spend around four and a half hours online a day, and most of that time is on a smartphone. Yet many small business sites are still designed and signed off on a big screen.",
      },
      {
        type: "p",
        text: "The result is buttons that are too small to tap, menus that hide the shop, pop-ups that cover the page and can’t be closed, and product options that need sideways scrolling. None of it looks broken on a desktop, which is why it goes unnoticed for months.",
      },
      {
        type: "callout",
        title: "Order from your own site",
        text: "Once a month, place a real order on your own phone over mobile data, not office wifi. Time how long it takes and note every moment you have to pinch, zoom or hunt for something. Then refund yourself. It’s the cheapest piece of testing you’ll ever do.",
      },

      { type: "h2", text: "Mistake 5: A Slow Site" },
      {
        type: "p",
        text: "Speed matters twice over: people leave pages that take too long to appear, and Google uses page experience signals when it ranks sites. Google’s Core Web Vitals give a useful benchmark. A page is considered good when its main content appears within 2.5 seconds, it responds to a tap within 200 milliseconds and the layout doesn’t jump around as it loads, all measured across three quarters of real visits.",
      },
      {
        type: "p",
        text: "On small business sites, the usual causes are photos uploaded straight from a camera at full size, several apps each loading their own code on every page, auto-playing video in the header and, on WordPress, cheap hosting. Compressing images and removing apps you no longer use often makes a noticeable difference in an afternoon. You can check any page for free with Google’s PageSpeed Insights.",
      },

      { type: "h2", text: "Mistake 6: Not Giving People Enough Reasons to Trust You" },
      {
        type: "p",
        text: "Nearly one in five shoppers in Baymard’s survey left because they didn’t trust the site with their card details. Big brands get trust for free. A small business has to earn it on the page.",
      },
      {
        type: "list",
        items: [
          "**Real photos** of your food, your products and ideally the people behind them, not stock images.",
          "**A way to reach you:** an email address, a phone number if you can, and where you’re based.",
          "**Genuine reviews** close to where people decide to buy, not tucked away on one page.",
          "**A clear refund and returns policy**, written in plain English, including what happens if a delivery is missed or something arrives damaged.",
          "**A tidy, up-to-date site.** Last season’s menu or a broken link tells people nobody is minding the shop.",
        ],
      },

      { type: "h2", text: "Mistake 7: A Checkout That Asks Too Much" },
      {
        type: "p",
        text: "Every extra field is another reason to stop. Shopify lets you decide whether fields such as company name, the second address line and the delivery phone number are hidden, optional or required. Unless you really need one, don’t make it required. If your driver needs a phone number, say why next to the field so it doesn’t feel nosy.",
      },
      {
        type: "p",
        text: "The same goes for payment. Not having enough ways to pay was a smaller reason in Baymard’s survey, but it’s an easy one to remove. Make sure the express options your platform supports, such as Apple Pay, Google Pay and Shop Pay on Shopify, are switched on and appear on a phone.",
      },

      { type: "h2", text: "Mistake 8: Errors Nobody Has Noticed" },
      {
        type: "p",
        text: "Website errors were behind 17% of abandoned orders in Baymard’s survey. On a small site these are rarely dramatic crashes. They’re a discount code that no longer works, an app that stopped talking to the checkout after an update, a sold out item that can still be added to the basket or a contact form that sends messages nowhere.",
      },
      {
        type: "p",
        text: "These are the problems that hurt most, because you only find out when someone takes the trouble to tell you, and most people won’t. Regular test orders catch most of them. So does having someone who keeps an eye on the site after launch, which is what my Partner plan is for.",
      },

      { type: "h2", text: "A Checklist You Can Run This Week" },
      {
        type: "list",
        items: [
          "Can a new visitor see the price of delivery, or the free delivery threshold, before they add anything to the basket?",
          "Can they check whether you deliver to their postcode before building an order?",
          "Are your delivery days and order cutoff visible on the homepage?",
          "Can someone check out without creating an account?",
          "Have you placed a real order on your phone, over mobile data, in the last month?",
          "Does your homepage pass Core Web Vitals in PageSpeed Insights on mobile?",
          "Are your photos your own, and is every product and menu item current?",
          "Is your refund policy easy to find and written in plain English?",
          "Is every checkout field you require really necessary?",
          "Are Apple Pay, Google Pay or Shop Pay showing on a phone?",
          "Do your discount codes, contact form and order emails still work?",
          "Have you removed apps and plugins you no longer use?",
        ],
      },
      {
        type: "p",
        text: "If you answer no to two or three of these, you’re very likely losing orders you could be keeping. The good news is that most of them are an afternoon’s work rather than a new website.",
      },

      { type: "h2", text: "When It’s Time for More Than a Fix" },
      {
        type: "p",
        text: "Sometimes the problems run deeper. If ordering on your site means picking from a generic product grid when customers really want to build a box, or if you’re paying for three or four apps to do something the site should do on its own, patching it can cost more over time than building it properly. I wrote about the real costs in [how much a website costs in the UK](/blog/how-much-does-a-website-cost-uk), including the running costs that catch people out.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Start with the checklist. Fix what you can yourself, and keep placing test orders so you see your site the way customers do. If you find more than you’d like, or you’re not sure why people are leaving, [book a free consultation](/book). I’ll go through your site with you, in person around the North East or on a video call, and tell you honestly whether it needs a few fixes or a fresh start. You can also [see the sites I’ve built](/work) for food and subscription businesses, or look at my [packages](/packages) if you already know you want something new.",
      },
    ],
    sources: [
      {
        label: "Baymard Institute: Cart abandonment rate statistics",
        url: "https://baymard.com/blog/cart-abandonment-rate-statistics",
      },
      {
        label: "web.dev: How the Core Web Vitals thresholds were defined",
        url: "https://web.dev/articles/defining-core-web-vitals-thresholds",
      },
      {
        label: "Shopify Help Center: Editing the checkout form options",
        url: "https://help.shopify.com/manual/checkout-settings/checkout-form-options",
      },
      { label: "Shopify Help Center: Customer accounts", url: "https://help.shopify.com/manual/customers/customer-accounts" },
      {
        label: "Ofcom: From apps to AI search, how the UK goes online in 2025",
        url: "https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025",
      },
    ],
  },
  {
    slug: "how-much-does-a-website-cost-uk",
    title: "How Much Does a Website Cost in the UK?",
    description:
      "How much does a website cost in the UK? Real 2026 prices for builders, freelancers and agencies, plus the running costs, card fees and apps quotes often miss.",
    published: "2026-11-09",
    updated: "2026-11-09",
    readingMinutes: 8,
    tags: ["Pricing", "Web Design", "Ecommerce", "Shopify", "Small Business"],
    lede: "It’s the question everyone wants answered first, and plenty of web designers dodge it. I’d rather not. Here’s what a website really costs in the UK right now, what pushes the price up or down, and the running costs that tend to get left off the quote.",
    body: [
      { type: "h2", text: "The Quick Answer" },
      {
        type: "list",
        items: [
          "**Doing it yourself on a website builder:** roughly £100 to £350 a year all in for the plan, domain and email, plus a fair amount of your own time.",
          "**A freelance web designer:** a small brochure site is commonly £500 to £1,500, a fuller small business site £1,500 to £3,000, and an online shop commonly £3,000 to £10,000, though a focused shop built on a fixed package can cost less.",
          "**An agency:** usually from around £2,000 to £3,000 for a small site, with specialist ecommerce agencies often quoting £5,000 to £35,000 or more.",
          "**Running costs:** a properly looked after business site typically costs somewhere between £50 and £300 a month once you add the platform, apps, hosting and someone to maintain it.",
        ],
      },
      {
        type: "p",
        text: "Those ranges are wide because “a website” covers everything from three pages and a contact form to a shop that takes weekly subscriptions and checks delivery postcodes. The rest of this guide breaks down where the money goes, so you can tell a fair quote from a bad one.",
      },

      { type: "h2", text: "What You’re Actually Paying For" },
      {
        type: "p",
        text: "A quote for a website is mostly a quote for time. Whoever builds it is charging for some or all of these:",
      },
      {
        type: "list",
        items: [
          "**Planning:** working out what the site needs to do, who it’s for and how people will order.",
          "**Design:** how each page looks on a desktop and a phone, built around your products rather than a generic layout.",
          "**Build:** turning the design into a working site, setting up products, payments, shipping and tax.",
          "**Content:** the words, photos and product descriptions. This is the part that’s most often missing from cheap quotes.",
          "**Testing and launch:** checking every page and the full checkout on real devices, then putting it live on your domain.",
          "**Handover:** showing you how to change a price, add a product and see your orders.",
        ],
      },
      {
        type: "p",
        text: "When two quotes look very different, it’s usually because one includes planning and content and the other doesn’t. Those are the parts that decide whether anyone actually orders, so they’re worth paying for.",
      },

      { type: "h2", text: "Typical UK Prices by Type of Website" },
      {
        type: "p",
        text: "These are typical ranges from UK pricing guides updated this year. Treat them as a sense check rather than a price list, because scope matters far more than the label.",
      },
      {
        type: "table",
        caption: "Typical UK build costs, 2026. Prices vary with location, scope and whether VAT is included.",
        head: ["Type of site", "Freelancer", "Agency", "What it usually means"],
        rows: [
          ["Brochure site", "£500 to £1,500", "From about £2,000", "Three to five pages, a contact form, no shop"],
          ["Small business site", "£1,500 to £3,000", "£2,000 to £8,000", "Five to ten pages you can edit yourself"],
          ["Online shop", "£3,000 to £10,000", "£5,000 to £35,000 or more", "Products, checkout, shipping and payments"],
          ["Complex custom build", "£10,000 to £50,000 or more", "Quoted individually", "Custom features, integrations, many page types"],
        ],
      },
      {
        type: "p",
        text: "Hourly rates follow the same pattern. Freelance web designers in the UK typically charge around £25 to £50 an hour, small agencies around £50 to £150, and larger agencies £75 to £200 or more. You’re paying for the team, the project management and the overheads, which can be worth it on a big project and wasted on a small one.",
      },

      { type: "h2", text: "The Running Costs Nobody Mentions" },
      {
        type: "p",
        text: "The build is a one-off. These costs keep coming, and for a shop they can add up to more than the build over a few years.",
      },
      {
        type: "table",
        caption: "Typical UK running costs, November 2026. Always check the provider’s own pricing before you budget.",
        head: ["Cost", "Typical price", "Worth knowing"],
        rows: [
          ["Domain name", "About £8 to £20 a year", "Cheap first-year deals often renew at a higher price"],
          ["Website builder plan", "About £9 to £259 a month", "Most builders charge less if you pay yearly"],
          ["Shopify plan", "£19, £49 or £259 a month paid yearly", "£25, £65 or £344 if you pay month to month"],
          ["Card fees on Shopify", "2% + 25p down to 1.5% + 25p online", "The rate drops on higher plans"],
          ["WordPress hosting", "About £20 to £300 or more a year", "Cheap hosting is usually the reason a WordPress site is slow"],
          ["Paid theme", "Free to around £400, one-off", "A good free theme is often fine with the right design work"],
          ["Apps and plugins", "£0 to £100 or more a month", "Subscription, review and delivery apps are the usual culprits"],
          ["Maintenance", "£50 to £150 a month from a freelancer", "Agencies often charge £100 to £500 a month"],
        ],
      },
      {
        type: "callout",
        title: "Watch the Shopify platform fee",
        text: "If you take payments on Shopify through a provider other than Shopify Payments, Shopify adds its own fee on top of the card fees: 2% on Basic, 1% on Grow and 0.6% on Advanced. For most small shops, Shopify Payments is the cheaper route.",
      },
      {
        type: "p",
        text: "Apps deserve a special mention. As one example, the Appstle subscriptions app for Shopify has a free tier for very small volumes, then paid plans from about $10 to $100 a month depending on how much subscription revenue you take. That’s a fair price for what it does, but add a box builder, a delivery date picker and a reviews app on top and the monthly bill grows quickly.",
      },

      { type: "h2", text: "What Pushes the Price Up" },
      {
        type: "list",
        items: [
          "**The number of different page designs.** Ten pages that share one layout cost less than five that are all different.",
          "**Selling features beyond a basic shop.** Subscriptions, build-a-box ordering, postcode checks, delivery days and order cutoffs all take real work to get right.",
          "**Content.** If I’m writing the copy, sourcing images or styling product photos, that’s time on top of the build.",
          "**Integrations.** Connecting the site to accounting software, a courier, a CRM or a stock system adds setup and testing.",
          "**Moving from another platform.** Migrating products, customers and order history, and keeping your search rankings, needs care.",
          "**Brand work.** A new logo, colours and type is a project in its own right.",
          "**Tight deadlines.** A site needed in a week means other work gets moved, and that usually costs more.",
        ],
      },

      { type: "h2", text: "Where Cheap Websites Get Expensive" },
      {
        type: "p",
        text: "I’m not against cheap websites. A simple builder site can be exactly right for a new business testing an idea. The problem is a cheap site that quietly costs you orders, or one that has to be rebuilt within a year.",
      },
      {
        type: "p",
        text: "The common ones I see are sites that look fine on a laptop but are awkward to order from on a phone, shops with no clear delivery information, and food businesses paying three or four separate monthly app fees to do something that could have been built once. Over a few years, those subscriptions can cost more than a proper build. That’s why on my Box and Stay packages the build-a-box is made for the business and there’s no monthly fee to an outside company for it.",
      },
      {
        type: "callout",
        title: "Ask who owns it",
        text: "Before you pay anyone, check that the domain, the platform account and any paid apps will be in your name, not the designer’s. If you ever want to move on, you should be able to take the whole site with you.",
      },

      { type: "h2", text: "Freelancer, Agency or Doing It Yourself" },
      {
        type: "list",
        items: [
          "**Doing it yourself** is cheapest in cash and most expensive in time. It suits a new business with a small range and a tight budget, as long as you’re comfortable writing your own copy and taking your own photos.",
          "**A freelancer** gives you one person who designs, builds and answers the phone. You’ll usually pay less than an agency for the same site, and you deal with the person doing the work. The trade-off is capacity: one person can only take on so many projects at once.",
          "**An agency** brings a team, which helps on large or complicated projects with lots of people involved. For a small business site, much of that cost is overhead you don’t need.",
        ],
      },

      { type: "h2", text: "What I Charge" },
      {
        type: "p",
        text: "I’d be a bit of a hypocrite writing this without being open about my own prices. I build ecommerce sites on three [packages](/packages):",
      },
      {
        type: "list",
        items: [
          "**Start, from £1,000, about 2 weeks.** A homepage and a way to enquire, book or buy, designed around your business, laid out for desktop and mobile and launched on your domain.",
          "**Grow, from £1,500, about 3 weeks.** Everything in Start, plus a delivery-area check and custom ordering or booking your customers use themselves.",
          "**Stay, from £2,000, about 4 weeks.** Everything in Grow, plus weekly or monthly subscriptions, search-ready copy and a refresh of your branding.",
        ],
      },
      {
        type: "p",
        text: "These are “from” prices, and I confirm the exact figure once I know what your site needs. Payment is 25% to start, and the balance only once the site is live and you’re happy with it, with flexible options to spread the cost. If you want ongoing help, Partner is £150 a month for six months after launch and covers product and menu changes, fixes and one planned improvement a month. Your platform plan, domain and card fees are separate from the build, so include them in your first year’s budget.",
      },

      { type: "h2", text: "How to Budget for Your Website" },
      {
        type: "list",
        items: [
          "**Write down what the site has to do.** Sell products, take subscriptions, deliver locally, take bookings. This is the biggest driver of cost.",
          "**Pick the platform for how you sell.** My [Shopify vs WordPress vs Squarespace guide](/blog/shopify-vs-wordpress-vs-squarespace) goes through the trade-offs.",
          "**Budget for the first year, not just the build.** Add the build, twelve months of the plan, the domain, any apps, card fees on the sales you expect and any maintenance.",
          "**Get two or three quotes that cover the same things.** Ask each one to list what’s included so you’re comparing like with like.",
          "**Ask what isn’t included.** Copywriting, photos, product upload, training and fixes after launch are the usual gaps.",
          "**Check ownership and handover.** Your name on every account, and a walkthrough before launch.",
          "**Keep a little back.** Something always comes up once real customers start using the site, so leave room for a few small changes.",
        ],
      },
      {
        type: "callout",
        title: "A worked example",
        text: "Say a meal prep business spends £1,500 on the build and goes on Shopify Basic, paid yearly at £19 a month, which is £228. Add a .co.uk domain at roughly £15. If it then takes £20,000 online across 500 orders through Shopify Payments, card fees at 2% + 25p come to about £525. That’s a first year of around £2,270 before any apps or ongoing support, and only the plan, domain and fees repeat in year two.",
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "Don’t judge a website on the build price alone. Look at what it will cost to run for a year, who will look after it and whether it does the job your customers need, especially on a phone. A site that’s a little more expensive up front but saves you a few monthly fees, or brings in more orders, usually pays for itself.",
      },
      {
        type: "p",
        text: "If you’d like a straight number for your business, [book a free consultation](/book) and I’ll talk it through with you, in person around the North East or on a video call. You can also [get a rough estimate](/estimate) online, or [see the sites I’ve built](/work) for businesses like yours.",
      },
    ],
    sources: [
      {
        label: "Startups.co.uk: How much does a website cost?",
        url: "https://startups.co.uk/websites/how-much-does-a-website-cost",
      },
      {
        label: "ExpertSure: Website design costs guide UK",
        url: "https://www.expertsure.com/uk/web-design/website-design-costs-guide/",
      },
      { label: "ExpertSure: Shopify pricing UK", url: "https://www.expertsure.com/uk/web-design/shopify-pricing-uk/" },
      { label: "Appstle Subscriptions on the Shopify App Store", url: "https://apps.shopify.com/subscriptions-by-appstle" },
      { label: "DomainOffer: .co.uk price comparison", url: "https://domainoffer.net/price-compare-co.uk" },
    ],
  },
  {
    slug: "shopify-vs-wordpress-vs-squarespace",
    seoTitle: "Shopify vs WordPress vs Squarespace: Which to Choose",
    title: "Shopify vs WordPress vs Squarespace: Which Is Right for Your Business?",
    description:
      "An honest UK comparison of Shopify, WordPress with WooCommerce and Squarespace: monthly costs, transaction fees, subscriptions, upkeep and which suits you.",
    published: "2026-11-08",
    updated: "2026-11-08",
    readingMinutes: 7,
    tags: ["Platforms", "Ecommerce", "Shopify", "WordPress", "Squarespace"],
    lede: "It’s the first question almost every client asks me. The honest answer is that none of them is the best. Each is the best at something, and the right one depends on how you sell, how much you want to look after yourself and where you want the business to be in three years.",
    body: [
      { type: "h2", text: "The Short Answer" },
      {
        type: "list",
        items: [
          "**Shopify** if selling products online is the heart of the business and you want it to just work, every day, without you thinking about servers or updates.",
          "**WordPress with WooCommerce** if content matters as much as the shop, you need something unusual built, or you want to own every part of the site outright.",
          "**Squarespace** if you’re a small brand, a service business or a portfolio with a modest shop on the side, and you want something simple you can edit yourself.",
        ],
      },
      {
        type: "p",
        text: "That’s the summary. The detail is where businesses get caught out, usually on fees, subscriptions and who keeps the site running once it’s live.",
      },

      { type: "h2", text: "What Each One Actually Costs" },
      {
        type: "p",
        text: "Headline prices only tell part of the story. Card fees on every order, paid apps and plugins, and the time spent keeping things updated all add up. Here’s how the running costs compare in the UK, before any design or build work.",
      },
      {
        type: "table",
        caption: "UK running costs, November 2026. Prices change, so always check the platform’s own pricing page.",
        head: ["", "Shopify", "WordPress + WooCommerce", "Squarespace"],
        rows: [
          [
            "Monthly plan",
            "£19 to £259 a month (paid yearly), £25 to £344 paid monthly",
            "Software is free. Hosting from about £5 to £50 a month",
            "About £12 to £79 a month (paid yearly)",
          ],
          [
            "Card fees",
            "From 2% + 25p on Basic, down to 1.5% + 25p on Advanced",
            "Set by your payment provider, such as Stripe or PayPal",
            "Set by Squarespace Payments, Stripe or PayPal",
          ],
          [
            "Extra platform fee",
            "Up to 2% more if you use a payment provider other than Shopify Payments",
            "None",
            "2% on the Basic plan, none on higher plans",
          ],
          [
            "Subscriptions",
            "Through apps such as Appstle, usually a monthly fee",
            "WooCommerce Subscriptions, a paid extension",
            "Built in on higher plans, fewer options",
          ],
          [
            "Upkeep",
            "Handled by Shopify",
            "You or your developer: updates, security, backups",
            "Handled by Squarespace",
          ],
        ],
      },
      {
        type: "p",
        text: "WordPress looks cheapest on paper, but a realistic first year with decent hosting, a premium theme and the plugins a shop needs often lands somewhere between a few hundred and a few thousand pounds. Shopify is the reverse: the plan costs more, but very little is hidden.",
      },

      { type: "h2", text: "Shopify: Built to Sell" },
      {
        type: "p",
        text: "Shopify does one thing exceptionally well. Checkout is fast and trusted, payments, stock, shipping and tax are all in one place, and it stays up on your busiest day without you doing anything. Apple Pay, Google Pay and Shop Pay come built in, and those make a real difference on mobile.",
      },
      {
        type: "p",
        text: "The trade-offs are that you’re renting the platform rather than owning it, and the more specific features you want, the more monthly app subscriptions you pick up. Content pages and blogs are fine but basic compared with WordPress.",
      },
      {
        type: "callout",
        title: "Good fit",
        text: "Product brands, food and meal prep businesses, anyone selling every day who wants the shop to run itself. Most of the sites I build for businesses taking regular orders are on Shopify.",
      },

      { type: "h2", text: "WordPress and WooCommerce: Total Freedom" },
      {
        type: "p",
        text: "WordPress runs a huge share of the web, and WooCommerce turns it into a shop. You own everything, you can host it anywhere, and there’s almost nothing it can’t be made to do. It’s also the strongest of the three for content, which matters if articles, recipes, guides or SEO are a big part of how customers find you.",
      },
      {
        type: "p",
        text: "That freedom comes with responsibility. Plugins and WordPress itself need regular updates, and a site that’s left alone for a year can become slow or insecure. Quality also varies hugely between themes and plugins. Built properly and looked after, it’s superb. Built cheaply, it’s where most of the broken websites I’m asked to fix come from.",
      },
      {
        type: "callout",
        title: "Good fit",
        text: "Content-heavy businesses, unusual ordering flows, members’ areas, and businesses that want full ownership and have someone to look after the site.",
      },

      { type: "h2", text: "Squarespace: Simple and Polished" },
      {
        type: "p",
        text: "Squarespace is the easiest of the three to manage yourself. The templates look good straight away, hosting and security are handled, and editing a page is genuinely simple. For a service business, a café, a studio or a small product range, it can be all you need.",
      },
      {
        type: "p",
        text: "Where it struggles is growth. There are far fewer integrations than Shopify or WordPress, checkout and subscription options are more limited, and custom features are hard to add. Businesses that start to scale often end up moving, and migrating a shop is never free.",
      },
      {
        type: "callout",
        title: "Good fit",
        text: "Service businesses, portfolios and small shops with a handful of products, where ease of editing matters more than advanced selling features.",
      },

      { type: "h2", text: "Five Questions to Help You Decide" },
      {
        type: "list",
        items: [
          "**How much of your income comes through the website?** If it’s most of it, lean towards Shopify.",
          "**Do you sell subscriptions, boxes or anything with rules?** Shopify with the right apps, or a well-built WooCommerce site, will handle it. Squarespace may not.",
          "**Is content a big part of how people find you?** WordPress is the strongest here.",
          "**Who will look after the site after launch?** If the answer is nobody, avoid an unmaintained WordPress site.",
          "**Where will the business be in three years?** Pick the platform for that business, not just today’s. Moving later costs more than choosing well now.",
        ],
      },

      { type: "h2", text: "What I’d Recommend" },
      {
        type: "p",
        text: "For most businesses that sell products online, especially food, subscriptions and anything with regular orders, I’d start with Shopify. It’s the platform that lets you spend your time on the business rather than the website. Where content and flexibility matter more, WordPress built properly is the better tool. And for a simple site with a small shop, Squarespace is a perfectly sensible choice.",
      },
      {
        type: "p",
        text: "I build on all of them, so I don’t have a reason to push you one way. If you’re not sure which fits, [book a free consultation](/book) and I’ll give you a straight answer based on how you actually sell. You can also [see the sites I’ve built](/work) or [get a rough estimate](/estimate) for your project.",
      },
    ],
    sources: [
      { label: "Shopify UK pricing", url: "https://www.shopify.com/uk/pricing" },
      { label: "Squarespace pricing", url: "https://www.squarespace.com/pricing" },
      {
        label: "ExpertSure: Squarespace pricing UK",
        url: "https://www.expertsure.com/uk/web-design/squarespace-pricing-uk/",
      },
      { label: "WooCommerce", url: "https://woocommerce.com/" },
    ],
  },
];

export const findPost = (slug: string) => posts.find((post) => post.slug === slug);

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

// Plain text of a post, for llms.txt and word counts.
export const postText = (post: Post) =>
  post.body
    .map((block) => {
      if (block.type === "list") return block.items.join(" ");
      if (block.type === "table") return [...block.head, ...block.rows.flat()].join(" ");
      if (block.type === "callout") return `${block.title} ${block.text}`;
      return block.text;
    })
    .join(" ")
    .replace(/\*\*|\[|\]\([^)]*\)/g, "");
