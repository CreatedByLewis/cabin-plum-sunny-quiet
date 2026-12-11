export type PackageId = "order" | "box" | "complete";
export type ExtraId = "box" | "copy" | "brand" | "search" | "care";

export type Package = {
  id: PackageId;
  name: string;
  price: number;
  depositUrl: string;
  time: string;
  blurb: string;
  fit: string;
  story: string[];
  includes: string[];
  highlights: string[];
  retainer: { monthly: number; months: number } | null;
  featured?: boolean;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  summary: string;
  image: string;
  mobileImage?: string;
  hoverImage?: string;
  extraImage?: string;
  extraImageAlt?: string;
  screens?: { src: string; alt: string; label: string }[];
  previewUrl?: string;
  imageAlt: string;
  url: string;
  urlLabel: string;
  status?: "live" | "in-progress";
  /** Shown instead of "In the works" for projects that aren't live yet. */
  soonLabel?: string;
  /** What the address bar says in the showcase. Defaults to urlLabel. */
  browserLabel?: string;
  lede: string;
  role: string;
  year: string;
  focus: string;
  quote: string;
  result: string;
  brief: string[];
  built: { title: string; detail: string }[];
  specs: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "zanapoli",
    index: "01",
    name: "ZaNapoli",
    summary: "Wood-fired Napoletana pizza in Low Fell, with a second restaurant opening in Monkseaton.",
    image: "/work/zanapoli.webp",
    mobileImage: "/work/zanapoli-mobile.webp",
    imageAlt: "The ZaNapoli homepage: “Wood-fired Napoletana, properly.” over a film of a pizza, with Book a table, Order collection and See the menu.",
    url: "https://zanapoli.com",
    urlLabel: "zanapoli.com",
    browserLabel: "zanapoli.com",
    lede: "A one-page site for two pizza restaurants, opening on a film from the oven, with booking, collection, delivery and gift cards a tap away.",
    role: "Design and build",
    year: "2026",
    focus: "Two restaurants, one site",
    quote: "Wood-fired Napoletana, properly.",
    result:
      "Guests choose a restaurant and go straight to its booking page, order collection or delivery, or buy a gift card. Monkseaton has its own page, ready for bookings the day it opens.",
    brief: [
      "ZaNapoli makes wood-fired Napoletana pizza in Low Fell, Gateshead, and is opening a second restaurant on Front Street in Monkseaton.",
      "They wanted one site for both restaurants, with a page for each, while keeping DishCult, the booking system their staff already use.",
    ],
    built: [
      {
        title: "One page, two restaurants",
        detail: "Story, menu, reviews and both restaurants’ hours on a single scrolling page, with Monkseaton marked as opening soon.",
      },
      {
        title: "Book in two taps",
        detail: "Pick a restaurant and you’re on its DishCult booking page. Monkseaton says when bookings will open instead.",
      },
      {
        title: "Collection, delivery and gift cards",
        detail: "Order for collection, get it delivered through Uber Eats, or buy a gift card, each a tap from the homepage.",
      },
      {
        title: "The full menu",
        detail: "Small plates, sharing boards, red and white base pizzas, each with its price, in ZaNapoli’s own style.",
      },
    ],
    specs: [
      { label: "Restaurants", value: "Low Fell, Monkseaton soon" },
      { label: "Bookings", value: "DishCult, a tap away" },
      { label: "Ordering", value: "Collection and delivery" },
      { label: "Built on", value: "Custom build" },
    ],
  },
  {
    slug: "tayu",
    index: "02",
    name: "Tayu",
    summary: "A pan-Asian bar and restaurant in Low Fell, with booking, collection, delivery and gift cards a tap away.",
    image: "/work/tayu.webp",
    mobileImage: "/work/tayu-mobile.webp",
    imageAlt: "The Tayu homepage: “Come for the food. Stay for the whole thing.” beside a lantern-lit dining room, with Book a table and Order collection.",
    url: "https://tayupanasian.co.uk",
    urlLabel: "tayupanasian.co.uk",
    lede: "A bar and restaurant site that gets people where they want to go: a table, a collection order, delivery or a gift card.",
    role: "Design and build",
    year: "2026",
    focus: "Four ways in",
    quote: "Come for the food. Stay for the whole thing.",
    result:
      "Booking, collection, delivery and gift cards each sit one tap from the first screen. This week’s offers, the signatures, the full menu and reviews from Google, Tripadvisor and DishCult all sit on one page.",
    brief: [
      "Tayu is a pan-Asian bar and restaurant on Kells Lane in Low Fell, serving plates from Japan, Thailand, China and Korea.",
      "They wanted the site to feel like the room, with its lanterns, blossom and neon, in violets and electric pinks on charcoal. It had to link up the services they already use, rather than replace them.",
    ],
    built: [
      {
        title: "Four ways to Tayu",
        detail: "Book a table, order collection, get it delivered or buy a gift card, each one tap away.",
      },
      {
        title: "This week’s offers",
        detail: "Happi Awa and the 2 for £15 cocktails get their own section, plus a bar across the top of every page.",
      },
      {
        title: "The full menu",
        detail: "Sorted into sections, with spicy, peanut and nut dishes marked.",
      },
      {
        title: "Reviews from everywhere",
        detail: "Google, Tripadvisor and DishCult ratings side by side, with a link to leave a review.",
      },
    ],
    specs: [
      { label: "Location", value: "Low Fell, Gateshead" },
      { label: "Bookings", value: "DishCult" },
      { label: "Orders", value: "Collection and delivery" },
      { label: "Built on", value: "Custom build" },
    ],
  },
  {
    slug: "the-macro-kitchen",
    index: "03",
    name: "The Macro Kitchen",
    summary: "High-protein meal prep from County Durham, with a new menu every week.",
    image: "/work/macro-kitchen.webp",
    mobileImage: "/work/macro-kitchen-mobile.webp",
    imageAlt: "The Macro Kitchen homepage: “The Week, Already Cooked.” over a table of meal prep, with Build Your Plan and the protein, price and drop-day stats.",
    url: "https://www.themacrokitchen.co.uk",
    urlLabel: "themacrokitchen.co.uk",
    lede: "A weekly high-protein menu from a kitchen in County Durham, built so people can plan and order the whole week in one go.",
    role: "Design and build",
    year: "2026",
    focus: "A menu that changes every week",
    quote: "The week, already cooked.",
    result:
      "Customers say who’s eating, pick 5, 7, 10 or 14 meals a week, choose their dishes from this week’s menu, and pay once or subscribe. Every dish shows its macros, and delivery is chilled on Wednesday or Saturday within 20 miles of the kitchen.",
    brief: [
      "The Macro Kitchen cooks high-protein meals in County Durham and delivers them chilled on Wednesday and Saturday. The menu changes every week, with mains and breakfasts.",
      "The site had to make a changing menu easy to order from, show the macros on every dish, and let the kitchen change the week without touching the site.",
    ],
    built: [
      {
        title: "This week’s menu, updated on its own",
        detail: "The menu comes straight from the kitchen’s Shopify products, so changing the week never means editing the site.",
      },
      {
        title: "Build your plan",
        detail: "Say who’s eating, pick 5, 7, 10 or 14 meals a week, then choose the dishes. Pay once, or subscribe and save 5%.",
      },
      {
        title: "Macros on every dish",
        detail: "Protein, carbs, fat, calories and allergens sit on each dish, and the menu has a 30g+ protein filter.",
      },
      {
        title: "A week in shape",
        detail: "Pick a goal, from building muscle to staying lean, and the homepage lays out a week from this week’s menu with the protein and calories added up.",
      },
      {
        title: "Two drops a week",
        detail: "Chilled delivery on Wednesday or Saturday, with a countdown to the next cutoff and a postcode check for the 20-mile area.",
      },
    ],
    specs: [
      { label: "Kitchen", value: "County Durham" },
      { label: "Delivery", value: "Wednesday & Saturday, chilled" },
      { label: "Menu", value: "New every week" },
      { label: "Plans", value: "5 to 14 meals a week" },
    ],
  },
  {
    slug: "jkitchen-cooks",
    index: "04",
    name: "JKitchen Cooks",
    summary: "Premium meal prep. A new menu, delivered every Sunday.",
    image: "/work/jkitchen.webp",
    imageAlt: "The JKitchen Cooks homepage, with the “Premium, meets meal prep” headline and an Order Here button.",
    url: "https://www.jkitchencooks.com",
    urlLabel: "jkitchencooks.com",
    lede: "A private chef’s Sunday drop, turned into a site you can order from before Friday at five.",
    role: "Design and build",
    year: "2026",
    focus: "A weekly menu drop",
    quote: "Premium, meets meal prep.",
    result:
      "This week’s menu, the Friday cutoff and a postcode check are all on the page. Customers can subscribe and change their Sunday box without messaging the kitchen.",
    brief: [
      "JKitchen cooks a new menu every week and delivers on Sunday across the North West, North East and North Yorkshire. Boxes run from 6 to 15 meals, with breakfasts and juices as extras. Subscribe and your first box is 15% off.",
      "It had to feel like the food: considered, not mass-produced. It also had to do the practical jobs: check a postcode, show this week’s plates with calories, and make the Friday cutoff hard to miss.",
    ],
    built: [
      {
        title: "The menu is the product",
        detail: "This week’s plates, with calories and prices, up front instead of buried in a generic shop.",
      },
      {
        title: "Build a box",
        detail: "Choose 6, 8, 10, 12 or 15 meals, swap plates, and add breakfasts and juices if you want them.",
      },
      {
        title: "A deadline you can see",
        detail: "Orders close at 5pm on Friday so the kitchen can buy in and cook. The page tells you before you start.",
      },
      {
        title: "Postcode, then the box",
        detail: "A delivery check up front, so nobody builds an order the drivers can’t deliver on Sunday.",
      },
      {
        title: "The box remembers the choices",
        detail:
          "Meal count, swaps, breakfasts and juices all stay in one flow. Customers can change their Sunday order without starting again or messaging the kitchen.",
      },
    ],
    specs: [
      { label: "Delivery", value: "Every Sunday" },
      { label: "Cutoff", value: "Friday, 5pm" },
      { label: "Box sizes", value: "6 to 15 meals" },
      { label: "First box", value: "15% off if you subscribe" },
    ],
  },
  {
    slug: "real-food-delivered",
    index: "05",
    name: "Real Food Delivered",
    summary: "Chef-prepared meals. A custom box, or a set calorie plan.",
    image: "/work/real-food-dark.webp",
    imageAlt: "Real Food Delivered homepage: “Real food. To your door.” over a wall of meal prep photos, with Build Your Box, Set Calorie Plan and a countdown to the Friday 5pm menu lock.",
    url: "https://www.realfooddelivered.co.uk",
    urlLabel: "realfooddelivered.co.uk",
    lede: "Two ways to buy from the same kitchen, without the homepage turning into a catalogue.",
    role: "Design and build",
    year: "2026",
    focus: "Two ways to order",
    quote: "Real food. To your door.",
    result:
      "The kitchen owns its ordering. Customers build a box or pick a calorie plan, locally or nationwide, and can do it all on a phone. There’s no monthly fee to an outside box builder.",
    brief: [
      "Real Food Delivered cooks fresh and delivers locally on Sunday and Wednesday, or nationwide in one box on Tuesday. Customers either build every meal themselves or pick a set calorie plan between 1,250 and 3,500 kcal a day.",
      "The site had to make that choice obvious on one screen. The photos sell the food. The layout just has to get people into the right box.",
    ],
    built: [
      {
        title: "Two doors, one kitchen",
        detail: "Build Your Box and Set Calorie Plan sit side by side. Same kitchen, two levels of commitment.",
      },
      {
        title: "The menu starts the order",
        detail: "This week’s dishes are on the page with their macros and price, and tapping one starts the box. A countdown shows when the menu locks on Friday at 5pm.",
      },
      {
        title: "Delivery in plain language",
        detail: "Two local drops a week, or one nationwide courier box on Tuesday, with the weekly price of each spelled out.",
      },
      {
        title: "One-off or ongoing",
        detail: "Order for one week, or subscribe weekly and save 5%. Subscribers can pause any week.",
      },
      {
        title: "The phone has to finish the order",
        detail:
          "Most orders are made on a phone, so the box-or-plan choice and the week’s dishes are easy to tap, not a desktop page squeezed down.",
      },
    ],
    specs: [
      { label: "Local drops", value: "Sunday & Wednesday" },
      { label: "Nationwide", value: "One Tuesday box" },
      { label: "Plans", value: "1,250–3,500 kcal" },
      { label: "Also on the box", value: "Breakfasts & dessert" },
    ],
  },
  {
    slug: "the-farmers-box",
    index: "06",
    name: "The Farmers Box",
    summary: "Organic veg boxes from Lyncroft Farm. Order once, or every week.",
    image: "/work/farmers-box.webp",
    mobileImage: "/work/farmers-box-mobile.webp",
    imageAlt: "The Farmers Box homepage. Organic vegetable boxes from Lyncroft Farm, with an order button.",
    url: "https://thefarmersbox.co.uk",
    urlLabel: "thefarmersbox.co.uk",
    lede: "A farm’s weekly veg box, ordered on the site instead of over the phone.",
    role: "Design and build",
    year: "2026",
    focus: "A weekly farm box",
    quote: "From our farm to your table.",
    result:
      "Customers pick a box, add fruit, eggs or milk, and order for one week or every week. Delivery runs Wednesday to Friday across Liverpool, West Lancashire and Preston.",
    brief: [
      "Duncan and Jimmelyn Gielty grow certified organic vegetables at Lyncroft Farm in Aughton. The box changes with the harvest. The fruit is bought in, and the meat is raised on the farm.",
      "The site had to make the box easy to order and the weekly option obvious, without turning a farm into a generic shop.",
    ],
    built: [
      {
        title: "The box is the product",
        detail: "Four sizes, compared side by side. What goes in follows the week’s harvest, not a fixed catalogue.",
      },
      {
        title: "Add what you want",
        detail: "Fruit, eggs and milk go on the same order, and meat from the farm can be added too.",
      },
      {
        title: "Once, or every week",
        detail: "A one-off box, or the same box every week. Pause or change it with a call or an email.",
      },
      {
        title: "A cutoff you can see",
        detail: "Orders close at midday the day before delivery, so the farm can pack what’s just been picked.",
      },
      {
        title: "Postcode, then the day",
        detail: "Each area has its own day: Southport, Formby and Crosby on Wednesday, Bootle and Sefton on Thursday, Ormskirk and Skelmersdale on Friday. The page tells you before you order.",
      },
    ],
    specs: [
      { label: "From", value: "Lyncroft Farm, Aughton" },
      { label: "Delivery", value: "Wed to Fri, by area" },
      { label: "Cutoff", value: "Midday, the day before" },
      { label: "Repeat", value: "Every week, or once" },
    ],
  },
];

export const packages: Package[] = [
  {
    id: "order",
    name: "Shop",
    price: 1000,
    depositUrl: "https://buy.stripe.com/28EaEQ4u0dbk9bq7Wnawo02",
    time: "About 2 weeks",
    blurb:
      "A homepage and a store, designed around what you sell. People can land, browse and buy on a desktop or a phone.",
    fit: "You need a shop on the site, not a page that only describes the product.",
    story: [
      "Every site I build is shaped around what you actually sell, and made to be clear on a desktop and a phone, so people stay and order again.",
      "Shop is the homepage and the store. Someone lands, sees what you sell and buys it there.",
    ],
    includes: [
      "A discovery call and a clear brief before design begins",
      "Bespoke UI/UX design, built around the products you sell",
      "A responsive homepage, laid out for desktop and mobile",
      "A store customers can buy from, with a secure payment gateway",
      "A custom hero image, made for your offer",
      "Copywriting, content and media for your pages",
      "Tested across browsers and real devices, so people stay and come back",
      "A walkthrough, then SSL and launch on your domain",
      "A bug-fix window after launch",
    ],
    highlights: ["A homepage and a store", "Laid out for desktop and mobile", "Live on your domain"],
    retainer: null,
  },
  {
    id: "box",
    name: "Box",
    price: 1500,
    depositUrl: "https://buy.stripe.com/fZucMYaSo2wG5ZegsTawo03",
    time: "About 3 weeks",
    blurb:
      "Everything in Shop, plus a postcode check and a build-a-box your customers use themselves. No monthly fee to another company for the box.",
    fit: "Customers build the order themselves, within your limits and your cutoff.",
    story: [
      "The same starting point as Shop: a bespoke homepage, laid out for desktop and mobile, and shaped around what you sell.",
      "Box adds the practical pieces, starting with a postcode check, so people know you deliver to them before they start.",
      "The build-a-box is custom. Customers put their own order together, and it belongs to you, so you’re not paying an outside company every month to use theirs.",
    ],
    includes: [
      "Bespoke UI/UX design, built around the products you sell and the way customers order",
      "A responsive homepage, laid out for desktop and mobile",
      "A postcode check, so people know if you deliver to them",
      "A custom hero image, made for this offer",
      "A custom build-a-box, so customers can put their own order together",
      "The box is yours. No monthly fee to an outside builder",
      "Built to be clear and easy to use, so a half-finished order is still easy to complete",
      "Copywriting, content and media for your pages",
      "Launched on your domain, with a bug-fix window after launch",
    ],
    highlights: ["Everything in Shop", "Postcode delivery check", "Your own build-a-box, no monthly fee"],
    retainer: null,
  },
  {
    id: "complete",
    name: "Stay",
    price: 2000,
    depositUrl: "https://buy.stripe.com/cNi00c1hO3AKdrG1xZawo04",
    time: "About 4 weeks",
    featured: true,
    blurb:
      "Everything in Shop and Box, taken further: discovery and strategy, a bespoke UI/UX design system, subscriptions and integrations, technical SEO, and a full handover with support after launch.",
    fit: "You want a full-service build, from strategy to support, with customers coming back on a subscription.",
    story: [
      "Stay starts with discovery and strategy. We research your customers, map the user journeys and plan the information architecture, then agree it all in a clear project brief before any design begins.",
      "The design is original UI/UX, shaped around your brand and your conversion goals, backed by a reusable design system and set revision rounds. It includes everything in Shop and Box, with a build-a-box your customers use themselves and no monthly fee to another company.",
      "The build runs on a flexible CMS or a custom stack, with the integrations you need: weekly or monthly subscriptions, CRM, booking tools and payment gateways. Technical SEO, speed and analytics are set up as part of the work, and every page is tested across browsers and on real devices before launch.",
    ],
    includes: [
      "Everything in Shop and Box, including your own build-a-box with no monthly app fee",
      "Discovery and strategy: research, user journeys and information architecture, agreed in a clear project brief before design begins",
      "Bespoke UI/UX design, tailored to your brand and conversion goals, with a reusable design system and set revision rounds",
      "Custom development on a flexible CMS or custom stack, with integrations such as weekly or monthly subscriptions, CRM, booking tools and payment gateways",
      "Content and media: copywriting, custom graphics or photography sourcing, content migration from an older site, and clear ownership of every asset",
      "Technical SEO and performance: clean site structure, metadata, mobile responsiveness, speed optimisation, analytics and tracking, and redirects if we’re replacing a site",
      "QA, launch and handover: cross-browser and real-device testing, SSL and domain launch, source files and credentials handed over, and a walkthrough for your team",
      "Post-launch support: a bug-fix window after go-live, with Partner available as an optional care retainer for hosting, backups, security updates and minor edits",
    ],
    highlights: ["Everything in Box, plus discovery and strategy", "Subscriptions, CRM and payment integrations", "Technical SEO, real-device QA and a full handover"],
    retainer: null,
  },
];

export const practice = [
  {
    title: "Shaped to the Business",
    body: "The package is a starting point. In discovery we map the user journeys and work out the pages, the words and the way people order for your business: how you deliver, what you won’t sell, and what has to happen before anything goes out the door. Nothing is dropped in from a template.",
  },
  {
    title: "They Can Finish the Order",
    body: "People can check you deliver to them, build their order and pay through a secure payment gateway on their phone, without having to call you.",
  },
  {
    title: "The Box Is Yours",
    body: "On Box and Stay, customers put the order together themselves. It’s a custom build for your menu, and you don’t pay another company a monthly fee to use theirs.",
  },
  {
    title: "They Come Back",
    body: "On Stay, customers can sign up to a weekly or monthly subscription, connected to your CRM if you use one, so the next order doesn’t rely on them remembering to come back.",
  },
  {
    title: "Built to Be Found",
    body: "On Stay, technical SEO is built in: a clean site structure, metadata, fast pages and analytics, with titles, images and links written around what you sell. It’s part of the build, not a separate marketing contract.",
  },
  {
    title: "A Handover You Can Use",
    body: "Every page is tested across browsers and real devices. Then we sit down, in person or on a call, and I show you how orders come in and how to change a price, a product or a page. Partner, the optional care retainer, keeps that support going afterwards.",
  },
];

export const timelines = [
  "As soon as you can",
  "Within a month",
  "This quarter",
  "Just looking",
] as const;

export const faqs = [
  {
    q: "Are the prices fixed?",
    a: "They’re a starting point, and they’re negotiable. Tell me your budget and I’ll shape the work to fit.",
  },
  {
    q: "Can we talk it through first?",
    a: "Yes. Book a consultation and I’ll meet you in person or on a video call before anything is built. No cost and no deposit.",
  },
  {
    q: "How do I pay?",
    a: "25% to start and the rest when the site goes live. You can spread the cost with flexible payment options, which helps if you’re a small or new business. Partner, if you want it, is £150 a month for six months after launch.",
  },
  {
    q: "Will I hear from you during the build?",
    a: "Yes. While the site’s being built I’m on call, pretty much any time, to talk about how it’s going.",
  },
  {
    q: "What does Partner cover?",
    a: "£150 a month for six months after launch. It’s an optional care retainer: I keep hosting, backups and security updates in hand, make product and menu changes up to an agreed hour a week, fix anything that breaks, and make one planned improvement a month. A new brand, a new sales channel or a feature that’s really a second project is quoted separately.",
  },
  {
    q: "Is this a template?",
    a: "No. Every site is original UI/UX, built around your brand and the products you sell, so it’s clear on desktop and mobile and people come back to order again. If something on the list doesn’t fit, we take it out.",
  },
  {
    q: "Where do you work?",
    a: "I’m based in the North East and work with businesses in Newcastle and across the UK. We can meet in person around the North East, or on a video call if that suits.",
  },
  {
    q: "Do I still pay for a build-a-box tool?",
    a: "Not on Box or Stay. The box is made for your products and it stays yours, so there’s no monthly fee to an outside company.",
  },
  {
    q: "What happens if someone leaves the checkout?",
    a: "On Stay, checkout, payment and the follow-up are integrated into the build, so a half-finished order is less likely to disappear. On Shop and Box we can add that if the business needs it.",
  },
];

export function formatGBP(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return projects[0];
  return projects[(index + 1) % projects.length];
}

export const extras: {
  id: ExtraId;
  name: string;
  price: number;
  monthly?: boolean;
  detail: string;
  packages: PackageId[];
}[] = [
  {
    id: "care",
    name: "Partner",
    price: 150,
    monthly: true,
    detail:
      "For six months after launch: product and menu changes up to an agreed hour a week, fixes, and one planned improvement a month. A new brand, a new sales channel or a second project is quoted separately.",
    packages: ["order", "box", "complete"],
  },
];

export function extrasFor(packageId: PackageId) {
  return extras.filter((item) => item.packages.includes(packageId));
}

export function isExtraId(value: unknown): value is ExtraId {
  return value === "box" || value === "copy" || value === "brand" || value === "search" || value === "care";
}

export function getPackage(id: PackageId) {
  const found = packages.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown package: ${id}`);
  return found;
}

export function quote(packageId: PackageId, selected: ExtraId[] = []) {
  const pkg = getPackage(packageId);
  const chosen = extras.filter((item) => selected.includes(item.id) && item.packages.includes(packageId));
  const addOns = chosen.filter((item) => !item.monthly);
  const build = pkg.price + addOns.reduce((sum, item) => sum + item.price, 0);
  const deposit = Math.round(build * 0.25);
  const care = chosen.find((item) => item.monthly);
  return {
    pkg,
    chosen,
    build,
    deposit,
    balance: build - deposit,
    retainer: pkg.retainer ?? (care ? { monthly: care.price, months: 6 } : null),
  };
}

export function isPackageId(value: unknown): value is PackageId {
  return value === "order" || value === "box" || value === "complete";
}
