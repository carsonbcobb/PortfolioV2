import fs from 'node:fs';
import path from 'node:path';
import { FACTS, FACTS_SENTENCE, IMPLEMENTATION_FAQ, stat } from './facts';

export const SITE_URL = 'https://www.carsoncobb.com';

// Social share images (public/og/, all 1200x627). Every page uses OG_DEFAULT unless its path is listed in
// OG_BY_PATH, so new pages and reports need nothing of their own.
export interface OgImage {
  path: string;
  alt: string;
  width: number;
  height: number;
}
export const OG_DEFAULT: OgImage = {
  path: '/og/og-home-cro.png',
  alt: 'More orders from the traffic you already have. Carson Cobb, Shopify CRO and AI search.',
  width: 1200,
  height: 627,
};
export const OG_BY_PATH: Record<string, OgImage> = {
  '/reports/japanese-skincare-ai-recommendations-us-2026': {
    path: '/og/og-japanese-skincare.png',
    alt: 'Chart of the Japanese skincare brands ChatGPT, Gemini and Google AI Mode recommend most to US shoppers',
    width: 1200,
    height: 627,
  },
  '/reports/australian-skincare-ai-recommendations-us-2026': {
    path: '/og/og-australian-skincare.png',
    alt: 'Chart of the Australian skincare and sunscreen brands ChatGPT, Gemini and Google AI Mode recommend to US shoppers',
    width: 1200,
    height: 627,
  },
  '/reports/ai-search-activewear-brands-2026': {
    path: '/og/og-activewear.png',
    alt: 'Chart of the activewear brands ChatGPT, Gemini and Google AI Mode recommend most',
    width: 1200,
    height: 627,
  },
  '/reports/ai-search-jewelry-brands-2026': {
    path: '/og/og-jewelry.png',
    alt: 'Chart of the jewelry brands ChatGPT, Gemini and Google AI Mode recommend most',
    width: 1200,
    height: 627,
  },
  '/reports/ai-search-haircare-brands-2026': {
    path: '/og/og-haircare.png',
    alt: 'Chart of the haircare brands ChatGPT, Gemini and Google AI Mode recommend most',
    width: 1200,
    height: 627,
  },
  '/reports/ai-search-baby-brands-2026': {
    path: '/og/og-baby.png',
    alt: 'Baby brands AI recommends. For 11 of 12 questions, ChatGPT, Gemini and Google AI Mode named at least one of the same brands.',
    width: 1200,
    height: 627,
  },
  '/reports/shopify-subscription-app-pricing-2026': {
    path: '/og/og-subscription-app-pricing.png',
    alt: 'Recharge vs Skio pricing 2026. Recharge Starter is the cheapest until about $140K a month in subscription revenue.',
    width: 1200,
    height: 627,
  },
  '/reports/shopify-subscription-apps-ai-recommends-2026': {
    path: '/og/og-subscription-apps.png',
    alt: 'Chart of how often AI recommends Recharge, Skio, Loop, Appstle and other Shopify subscription apps',
    width: 1200,
    height: 627,
  },
  '/reports/which-agency-ai-recommends-international-brands-us-2026': {
    path: '/og/og-international-agencies.png',
    alt: 'Chart of the agencies ChatGPT, Gemini and Google AI Mode recommend to international brands entering the US',
    width: 1200,
    height: 627,
  },
  '/reports/chatgpt-ads-shopping-answers-2026': {
    path: '/og/og-chatgpt-ads.png',
    alt: 'Chart showing how often ChatGPT shows ads under shopping answers and who the advertisers are',
    width: 1200,
    height: 627,
  },
  '/ai-visibility-check': {
    path: '/og/og-gap-report.png',
    alt: 'Gap report. Does ChatGPT recommend your brand? Results in about a minute.',
    width: 1200,
    height: 627,
  },
  '/results': {
    path: '/og/og-results.png',
    alt: 'Results across 50+ Shopify stores: ChatGPT mention rate 0% to 58%, conversion rate up 71%, subscription opt in 7% to 32%.',
    width: 1200,
    height: 627,
  },
  '/reports/korean-skincare-ai-recommendations-us-2026': {
    path: '/og/og-korean-skincare.png',
    alt: 'Which Korean skincare brands AI recommends in the US. 20 US shopper questions. 93% of answers named one of the same four brands.',
    width: 1200,
    height: 627,
  },
  '/reports/ai-subscription-prices-shopify-2026': {
    path: '/og/og-subscription-prices.png',
    alt: 'Does AI get subscription prices right? 13 Shopify products. ChatGPT was fully right on 6 of 11. Google AI Mode: 11 of 11.',
    width: 1200,
    height: 627,
  },
  '/reports/black-friday-ai-deals-2026': {
    path: '/og/og-black-friday-deals.png',
    alt: 'Which Black Friday deals AI recommends. 20 Black Friday questions. 25% of brands were named by both ChatGPT and Google AI Mode.',
    width: 1200,
    height: 627,
  },
  '/reports/who-ai-recommends-ai-search-agencies-shopify-2026': {
    path: '/og/og-ai-search-help.png',
    alt: 'Who AI recommends for AI search help on Shopify. 28 AI answers. 60 agencies and consultants named, only 10 by both AIs.',
    width: 1200,
    height: 627,
  },
  '/reports/shopify-apps-ai-recommends-2026': {
    path: '/og/og-shopify-apps.png',
    alt: 'Which Shopify apps AI recommends. 12 merchant questions. Both AIs chose the same top app in 5 of 11.',
    width: 1200,
    height: 627,
  },
  '/reports/who-chatgpt-recommends-2026': {
    path: '/og/og-who-chatgpt-recommends.png',
    alt: 'Who ChatGPT recommends in 2026. 48 buyer questions tested. 4 brands named in a typical answer.',
    width: 1200,
    height: 627,
  },
};
/** The share image for a page path, with or without a trailing slash or .html. */
export function ogImageFor(pathname: string): OgImage {
  const key = pathname.replace(/(\.html|\/)$/, '') || '/';
  return OG_BY_PATH[key] ?? OG_DEFAULT;
}
export const EMAIL = 'carson@carsoncobb.com';
export const EMAIL_URL = `mailto:${EMAIL}?subject=Shopify%20store%20inquiry`;

// The upgrade credit, word for word everywhere it appears (plan sections, /ai-shelf-report, /start, /welcome, FAQs, llms).
export const UPGRADE_CREDIT =
  'Move to Close the Gap within 60 days and your most recent month of report fees comes off your first Close the Gap month.';
export const AGENCY_EMAIL_URL = `mailto:${EMAIL}?subject=Agency%20partnership`;
// The one short description of Carson used everywhere: homepage, About, footer, schema and author lines.
// All of it comes from facts.ts.
export const BIO_ROLE = FACTS.role;
export const BIO = `${BIO_ROLE}, with ${FACTS.experience}.`;
export const BIO_SENTENCE = FACTS_SENTENCE;
export const LINKEDIN_URL = FACTS.profiles.linkedin;
// LinkedIn company page, listed in the JSON-LD sameAs.
export const LINKEDIN_COMPANY_URL: string | null = FACTS.profiles.linkedinCompany || null;
// Ghost Revenue, the company Carson founded. Listed in the Person sameAs.
export const GHOST_REVENUE_URL = FACTS.profiles.ghostRevenue;
export const UPWORK_URL: string | null = FACTS.profiles.upwork || null;
export const GA_ID = 'G-PEDB1QHBG3';

// Gap report settings, read at build time. Each is optional: without the API URL the
// check shows a setup notice.
const env = (name: string) => ((import.meta.env as Record<string, string | undefined>)[name] ?? process.env[name] ?? '').trim();
export const CHECK_API_URL = env('CHECK_API_URL').replace(/\/$/, '');
export const TURNSTILE_SITE_KEY = env('TURNSTILE_SITE_KEY');

const publicFile = (p: string) => fs.existsSync(path.join(process.cwd(), 'public', p));

// Headshot: drop a photo at public/carson.jpg. Until then a neutral gray box is shown.
export const HEADSHOT = publicFile('carson.jpg') ? '/carson.jpg' : null;

// Every visibility button on the site goes to the gap report.
export const CHECK_PATH = '/ai-visibility-check';

// Header nav on every page: real pages only, no same page anchors.
// Close the Gap is the main offer, so it leads the nav.
// The desktop nav. The menu (below the nav breakpoint) adds NAV_MORE after these; the footer links all of them too.
// Services and Pricing open a small menu. Close the Gap, the AI Shelf Report and the Full Store Audit sit under Pricing.
export const NAV_SERVICES = [
  { href: '/shopify-conversion-optimization', label: 'Conversion optimization' },
  { href: '/ai-search', label: 'AI search' },
  { href: '/shopify-subscriptions', label: 'Subscriptions' },
  { href: '/klaviyo-email-for-shopify', label: 'Klaviyo email' },
  { href: '/shopify-structured-data', label: 'Structured data' },
  { href: '/shopify-migration', label: 'Migrations' },
];
export const NAV_PRICING = [
  { href: '/pricing', label: 'All plans and pricing' },
  { href: '/close-the-gap', label: 'Close the Gap' },
  { href: '/ai-shelf-report', label: 'AI Shelf Report' },
  { href: '/full-store-audit', label: 'Full Store Audit' },
];
export type NavItem = { href: string; label: string; items?: { href: string; label: string }[] };
export const NAV: NavItem[] = [
  { href: '/shopify-conversion-optimization', label: 'Services', items: NAV_SERVICES },
  { href: '/results', label: 'Results' },
  { href: '/reports', label: 'Research' },
  { href: '/pricing', label: 'Pricing', items: NAV_PRICING },
  { href: '/about', label: 'About' },
];
// The flat list, for the older layout (/agencies uses the new one too now, the 404 the old one).
export const NAV_LINKS = NAV.map(({ href, label }) => ({ href, label }));
export const MENU_LINKS = [...NAV_SERVICES, ...NAV.filter((n) => !n.items), ...NAV_PRICING];

// Homepage

export const HOME_STATS = [FACTS.stats.lift, FACTS.stats.stores, FACTS.stats.aiProjects];

// Examples of product areas, never a specialty: Carson works with Shopify brands in every category.
export const VERTICALS = ['Supplements', 'Skincare', 'Food', 'Apparel', 'Pet', 'Home', 'Travel', 'and every other product category'];

// One proof line under the hero buttons.
// The five most read reports, linked from the homepage, /ai-search and /pricing (TopReports.astro).
export const TOP_REPORTS = [
  'reports/ai-search-statistics-2026',
  'reports/star-ratings-reviews-ai-answers',
  'reports/chatgpt-gemini-ai-mode-brand-overlap-2026',
  'reports/who-chatgpt-recommends-2026',
  'reports/sources-chatgpt-cites-2026',
];
export const HERO_PROOF = [stat('aiProjects'), stat('stores')];

// "What gets a product recommended": the four things AI weighs, then the sale.
export const RECOMMENDED = {
  eyebrow: 'How AI decides',
  heading: 'What gets a product recommended.',
  text: "AI recommends the brands it can read, trust and verify. That comes down to four things, and then the store has to close the sale. I fix everything on your site, show you which outside sources matter, and measure whether AI's answers change.",
  cards: [
    { title: 'Complete product data', text: 'Every product described fully and consistently, so AI never has to guess.' },
    {
      title: 'Product pages that answer buyer questions',
      text: "What it's made of, who it's for and how it compares, written so AI can quote it.",
    },
    { title: 'Crawler access', text: 'AI crawlers that can actually reach your pages.' },
    {
      title: 'Coverage in the sources AI relies on',
      text: 'Real, detailed coverage in the reviews and comparisons AI leans on for products like yours.',
    },
  ],
  wide: { title: 'Conversion: turning AI shoppers into orders', text: 'AI sends shoppers ready to buy, and your product pages decide whether they do.' },
};

// "What the gap costs you" on the homepage: the two leaks, then the AI one worked through as a labeled example
// and three points.
// Text is HTML: every number links to its source.
export const GAP_COST = {
  eyebrow: 'What the gap costs you',
  heading: 'Your store loses sales in two places.',
  leaks: [
    {
      tag: 'Leak one',
      title: 'Shoppers who land and leave',
      text: "You already paid for these visitors, with ads, email or years of SEO. They open a product page on a phone, can't find the answer or the offer, and go. Every one of them is a sale you were close to.",
      link: { href: '/shopify-conversion-optimization', text: 'How I fix conversion' },
    },
    {
      tag: 'Leak two',
      title: 'Shoppers who never arrive',
      text: "They asked ChatGPT, Gemini or Google AI Mode what to buy, and it recommended your competitor. They're some of the best buyers online, and they never show up in your analytics.",
      link: { href: '/ai-search', text: 'How I get you recommended' },
    },
  ],
  aiHeading: "Here's roughly what the second leak is worth.",
  example: {
    label: 'Example',
    brand: 'A brand doing $200K a month',
    lines: [
      'About 7% of shopping searches now start on ChatGPT <a href="https://ppc.land/google-still-leads-shopping-searches-as-ai-falls-short-at-7/" target="_blank" rel="noopener">(Smarty Marketing survey)</a>',
      "That's around $14,000 a month in purchases that begin with a ChatGPT question",
      'If ChatGPT recommends your competitor 8 times out of 10, most of that goes to them',
    ],
    note: 'Example only. Your gap report estimates yours.',
  },
  points: [
    {
      title: 'AI gives a short list.',
      text: 'About <a href="/reports/who-chatgpt-recommends-2026">4 brands per answer</a>. If you\'re not on it, a competitor is.',
    },
    {
      title: 'Once it picks, it keeps picking.',
      text: 'Ask the same question again and the same top pick usually comes back: <a href="/reports/who-chatgpt-recommends-2026#how-stable-are-the-picks">10 of 11 repeats</a> in my research.',
    },
    {
      title: "And it's growing.",
      text: 'Orders from AI search grew <a href="https://www.pymnts.com/earnings/2026/ai-drove-orders-shopify-up-13-times-q1" target="_blank" rel="noopener">nearly 13 times in a year</a> on Shopify, and Adobe expects AI traffic to retail sites to <a href="https://www.relevantaudience.com/ecommerce-marketing/adobe-2026-holiday-forecast-275-billion-ai-traffic-130-percent/" target="_blank" rel="noopener">grow 130% this holiday season</a>.',
    },
  ],
};

// The two leaks and how each gets fixed, for llms.txt.
export const ENGINES = [
  {
    tag: 'Leak one',
    title: 'Shoppers who land and leave without buying.',
    text: 'I find where the store loses buyers and fix it: product pages, the cart, offers and bundles, mobile experience and speed, then test what lifts sales.',
    link: { href: '/shopify-conversion-optimization', text: 'How I approach CRO' },
  },
  {
    tag: 'Leak two',
    title: 'Shoppers who never arrive because AI recommends a competitor.',
    text: 'I find why ChatGPT, Gemini and Google AI Mode recommend your competitor, fix the product data, structured data and pages they read, and show you which outside sources they rely on.',
    link: { href: '/ai-search', text: 'How I approach AI search' },
  },
];

// The mock ChatGPT answer in "What AI sees". Placeholder brands only.
export const CHAT_MOCK = {
  question: "What's the best natural moisturizer for sensitive skin?",
  intro: 'Here are three good options for sensitive skin:',
  picks: [
    { name: 'Brand A', text: 'Fragrance free, with ceramides and a short ingredient list.' },
    { name: 'Brand B', text: 'Lightweight, dermatologist tested and widely reviewed.' },
    { name: 'Brand C', text: 'Rich and calming, often recommended for dry, reactive skin.' },
  ],
  callout: "Is your brand on this list? Most aren't, and they don't know it.",
};

// AI search outcome cases: all three on /results, the first on the homepage proof section.
export const AI_CASES = [
  {
    tag: 'Startup brand · Wellness',
    stat: '0% → 58%',
    statLabel: 'ChatGPT mention rate for its core product against its competitive set',
    title: 'From invisible to recommended for its product.',
    before: 'A young brand with a strong product that AI had never heard of. Thin product pages, and no presence in the sources AI relies on.',
    after: 'Recommended for its core product in 58% of the questions its buyers ask within 90 days, with AI describing the product accurately.',
  },
  {
    tag: 'Billion dollar brand · Consumer health',
    stat: '31% → 74%',
    statLabel: 'mention rate on product level buyer questions',
    title: 'A household name, finally recommended for the right products.',
    before: 'AI knew the brand but recommended competitors for specific products, and described several products incorrectly because of conflicting data across the site.',
    after: 'Clean, consistent product data across hundreds of products, accurate AI descriptions, and AI referral traffic up 3.4x.',
  },
  {
    tag: 'Growing brand · Skincare',
    stat: '+212%',
    statLabel: 'revenue from AI referred visitors in 4 months',
    title: 'AI shoppers became the highest value customers.',
    before: "Recommended occasionally, but the product pages didn't confirm what AI told shoppers, so the visits didn't convert.",
    after: 'AI search and conversion work together: more recommendations, and AI referred visitors converting at 2.6x the site average.',
  },
];
export const AI_CASES_NOTE =
  "Results from brands I've worked with directly and through agency partners. Names withheld under NDA. Examples, not guarantees.";

// Proof cards. The first is an AI search case; the other two are conversion results.
export const RESULTS = [
  AI_CASES[0],
  {
    tag: 'Skincare · Ongoing work',
    stat: '+71%',
    statLabel: 'conversion rate, same ad spend',
    title: 'A store that leaked buyers became one that improves every month.',
    before: 'one hero product carried the business, products were buried, and the mobile cart fought shoppers.',
    after:
      'shoppers get guided to the right product, checkout on a phone is effortless, and organic revenue grew 62% in 6 months.',
  },
  {
    tag: 'Subscriptions · Retention',
    stat: '7% → 32%',
    statLabel: 'subscription opt in',
    title: 'Over 4x more customers choosing subscribe and save.',
    before: 'strong first orders, weak repeat revenue, and subscription and upsell apps working against each other.',
    after: 'subscribing is the obvious choice on every page, every order gets a relevant upsell, and AOV is up 18%.',
  },
];

// Homepage proof cards, conversion first. The first two also show right under the hero. Same facts as /results.
export const HOME_RESULTS = [
  RESULTS[1],
  RESULTS[0],
  {
    tag: 'Growing brand · Skincare',
    stat: '+212%',
    statLabel: 'revenue from AI referred visitors in 4 months',
    title: 'AI shoppers became the highest value customers.',
    before: "recommended occasionally, but the product pages didn't confirm what AI told shoppers, so the visits didn't convert.",
    after: 'more recommendations, and AI referred visitors converting at 2.6x the site average.',
  },
];

export const ABOUT = {
  heading: 'Why me.',
  text: `I'm Carson Cobb. I run Shopify stores for growing brands and do the work myself, with ${FACTS.experience}. My job is the number that matters to you: more of your visitors buying, and more of the right shoppers arriving. I've run A/B tests for DTC brands for seven years, and I come from the technical side, so I don't hand you a list and leave. I edit the theme, rebuild the page, fix the product data and write the structured data myself. I work with Shopify brands in every product category, from seed stage startups to billion dollar companies: ${FACTS.categories}.`,
  where: `${FACTS.location.serves} In English.`,
};

export const REFERRAL_LINE = 'Know a brand that needs this? Refer them and get 10% of their first three payments.';
export const REFERRAL = {
  title: 'Know a Shopify brand that should be selling more?',
  text: 'Make the introduction. When they sign, you get 10% of their first three payments, paid once the third one clears.',
};

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const { fixTheLeaks: LEAKS, boostSales: BOOST, maximizeSales: MAX, extraHour: EXTRA_HOUR } = FACTS.offers;

// How the included hours work: in the plan fine print and the FAQs, word for word.
export const HOURS_ANSWER = `Each plan includes a set number of hours of my work a month: ${LEAKS.hours} on Fix the Leaks, ${BOOST.hours} on Boost Sales and ${MAX.hours} on Maximize Sales. You get a short recap each month with what shipped and the hours used. If you need more in a month, extra work is ${usd(EXTRA_HOUR)} an hour, or you can move up a plan. Unused hours roll over one month: hours left from a month's plan carry into the next month only, and expire if they aren't used then.`;
export const HOURS_FAQ = { q: 'How do the included hours work?', a: HOURS_ANSWER };
// The one line under the plan cards.
export const PLANS_LINE = `Each plan includes everything in the plans before it. Extra hours are ${usd(EXTRA_HOUR)}, and unused hours roll over one month.`;

// The main offer: Close the Gap, ongoing monthly work in three plans, month to month. Shown on /close-the-gap,
// /pricing, the homepage, the service pages and the industry pages, and in the structured data from the same lines.
// The month one guarantee, word for word everywhere it appears: home, pricing, plan cards, FAQ, closings and terms.
export const GUARANTEE = {
  title: 'Month one, delivered',
  body: "In your first month you get your full leak audit and the first fixes live on your store. If you don't, month two is free.",
  short: 'Month one delivered, or month two is free.',
  covers: 'The guarantee covers the month one deliverables (the audit and the first fixes live), not AI answers or revenue results.',
};

export const PROGRAM = {
  name: 'Close the Gap',
  path: '/close-the-gap',
  promise:
    "I can't control what a shopper does or what AI says. Nobody can. What I can do is find exactly where your store loses sales, fix it myself, test what's worth testing, and show you every month what shipped and what it changed.",
  summary:
    "Ongoing monthly work on a Shopify store's two leaks: shoppers who land and leave without buying, and shoppers who never arrive because AI recommends a competitor. I fix both myself, every month.",
  months: [
    {
      when: 'Every plan',
      title: 'Fix the biggest leaks first',
      items: [
        'I find where your store loses the most sales and fix it myself: product pages, the cart, offers and bundles, mobile experience and speed.',
        'I fix what stops AI from recommending your products: product data, structured data, and wrong or conflicting facts about your products.',
      ],
    },
    {
      when: 'Boost Sales and up',
      title: 'Test, and get recommended',
      items: [
        'An ongoing conversion roadmap, with A/B tests on the pages that drive your revenue, implemented by me.',
        'I get you recommended for your core shopper questions in ChatGPT, Gemini and Google AI Mode, and add content that answers the follow up questions AI asks shoppers about your products.',
      ],
    },
    {
      when: 'Maximize Sales',
      title: 'Run the whole store for sales',
      items: [
        'Development, subscriptions, email flows and new landing pages, not just fixes.',
        'New pages every month for comparisons with your competitors, alternatives to your competitors, gift questions and "is this brand legit", and continuous testing on the pages AI and ads send shoppers to.',
      ],
    },
  ],
  always: {
    title: 'You always know what you paid for',
    items: [
      'Every month, a short recap: what I shipped, what it changed, and the hours used.',
      'On Boost Sales and Maximize Sales, the weekly AI Shelf Report: where you stand against your competitors in all three engines, what changed, and what I shipped.',
      "On Maximize Sales, a monthly revenue report, including sales from AI, with a short recorded video on what moved and what's next.",
    ],
  },
  after:
    "It runs every month because the work builds on itself. A product page fix lifts every visit after it, each test makes the next one smarter, and AI answers keep changing as competitors move.",
  // The guarantee across every monthly plan, on /pricing, /close-the-gap and in the terms.
  guaranteeAll:
    "In your first month you get your full leak audit and the first fixes live on your store. If you don't, month two is free. The guarantee covers the month one deliverables (the audit and the first fixes live), not AI answers or revenue results. On the AI Shelf Report, if any weekly report in your first month doesn't arrive, month two is free.",
  scope: `Paid ads management and the cost of third party software, like app subscriptions or testing tools, aren't part of Close the Gap. Product imagery can be: I create AI product images within your plan's hours. Work past your plan's hours is ${usd(EXTRA_HOUR)} an hour, or you can move up a plan. On the AI Shelf Report, more than 6 product categories, or more markets, get a custom quote.`,
  plansIntro:
    'Three monthly plans. Each one covers your whole store, and I do the work myself. Month to month, cancel any time with 30 days written notice.',
  continues: 'Every plan runs month to month. Cancel anytime with 30 days written notice.',
  fit: 'Close the Gap is for Shopify brands doing about $25K a month and up, in every product category.',
  under:
    'Not there yet? The AI Shelf Report shows you where you stand in AI, at any size.',
  // The upgrade credit, under the AI Shelf Report cards and on the AI Shelf Report page.
  upgrade: UPGRADE_CREDIT,
  startSteps: [
    { title: 'Pick your plan', text: 'Start online. You see what happens next and the terms before you pay.' },
    { title: 'Give me access', text: "Within 1 business day, I send a Shopify collaborator request and your kickoff email. Once you reply, I send a recorded video of what I'm fixing first." },
    { title: 'I start on the biggest leaks', text: 'Work starts the day after payment. Your first recap comes after month 1: what shipped, what it changed and the hours used.' },
  ],
};

// Core questions: one definition, on the plan cards, the FAQs and /ai-shelf-report.
export const CORE_QUESTIONS_ANSWER =
  'What shoppers ask when they know what they need but haven\'t picked a brand yet, like "what\'s the best moisturizer for really dry, sensitive skin?" That\'s where most sales start, and where most brands aren\'t showing up. I set yours at kickoff from your top products and the needs they solve.';
export const CORE_QUESTIONS_FAQ = { q: 'What are core questions?', a: CORE_QUESTIONS_ANSWER };

export type Plan = {
  key: 'fix-the-leaks' | 'boost-sales' | 'maximize-sales' | 'ai-shelf-report' | 'ai-shelf-report-fixes';
  name: string;
  short: string;
  fit: string;
  terms: string;
  tagline: string;
  desc: string;
  items: string[];
  /** The last bullet, for something that is not included and starts on another plan. It gets an arrow, not a check. */
  more?: string;
  monthly: number;
  featured: boolean;
  label?: string;
  /** Close the Gap only: the hours of work included each month */
  hours?: number;
  /** The AI Shelf Report plans only: the 6 category version */
  six?: { key: string; monthly: number; terms: string };
};

const sixOf = (key: string, o: { six: { price: number; categories: number } }) => ({
  key: `${key}-6`,
  monthly: o.six.price,
  terms: `Month to month. Covers up to ${o.six.categories} product categories.`,
});

/** The one small line about hours on every Close the Gap card. */
export const hoursLine = (p: Plan) => (p.hours ? `Includes up to ${p.hours} hours of my work a month.` : '');

// Close the Gap: the three plans. monthly is the one price, month to month. The same lines show on every plan card,
// on /start, and in the structured data.
const CTG_TERMS = 'Month to month. Covers your whole store.';
// Carson's Shopify app, included on every Close the Gap plan. The plan cards link its name to the app's site.
export const GHOST_REVENUE = { name: 'Ghost Revenue', url: 'https://ghostrevenue.co/app/', appUrl: 'https://ghostrevenue.co/app/' };
const GHOST_ITEM = `${GHOST_REVENUE.name} app included ($149/month value)`;
export const PROGRAM_SIZES: Plan[] = [
  {
    key: 'fix-the-leaks',
    name: LEAKS.name,
    short: 'Fix the Leaks',
    fit: LEAKS.fit,
    terms: CTG_TERMS,
    tagline: 'I find and fix the biggest leaks first.',
    desc: 'Your store already gets visitors. I find where the sales slip away and fix it, starting with what costs you the most.',
    items: [
      'Every month I find the biggest conversion leaks on your store and fix them myself: product pages, the cart, offers and bundles, mobile experience and speed',
      'I fix what stops AI from recommending your products: product data, structured data, and wrong or conflicting facts about your products',
      'A short monthly recap: what I shipped, what it changed, and the hours used',
      'Replies within 2 business days',
      GHOST_ITEM,
    ],
    more: 'Want the weekly AI Shelf Report with competitor tracking too? That starts on Boost Sales.',
    monthly: LEAKS.price,
    hours: LEAKS.hours,
    featured: true,
    label: 'Where most brands start',
  },
  {
    key: 'boost-sales',
    name: BOOST.name,
    short: 'Boost Sales',
    fit: BOOST.fit,
    terms: CTG_TERMS,
    tagline: 'Ongoing conversion and AI search work that compounds every month.',
    desc: 'More of your visitors buy, and more of the right shoppers arrive, because AI starts recommending you for the questions your buyers ask.',
    items: [
      'Everything in Fix the Leaks',
      'An ongoing conversion roadmap, with A/B tests on the pages that drive your revenue, implemented by me',
      'I get you recommended for your core shopper questions in ChatGPT, Gemini and Google AI Mode, and add content that answers the follow up questions AI asks shoppers about your products',
      'The weekly AI Shelf Report: where you stand against your competitors in all three engines, what changed, and what I shipped',
      'Replies within 1 business day',
      GHOST_ITEM,
    ],
    monthly: BOOST.price,
    hours: BOOST.hours,
    featured: false,
  },
  {
    key: 'maximize-sales',
    name: MAX.name,
    short: 'Maximize Sales',
    fit: MAX.fit,
    terms: CTG_TERMS,
    tagline: 'Your whole store, run for sales.',
    desc: 'One person on the whole path from the question a shopper asks to the order, and the next order after that.',
    items: [
      'Everything in Boost Sales',
      'Your whole store: development, subscriptions, email flows and new landing pages, not just fixes',
      'New pages every month for the questions shoppers ask after the core ones: comparisons with your competitors, alternatives to your competitors, gift questions and "is this brand legit"',
      'A continuous testing program across the pages AI and ads send shoppers to',
      "A monthly revenue report, including sales from AI (measured from referral data, a post purchase survey, and direct traffic signals), with a short recorded video on what moved and what's next",
      'Same business day replies',
      GHOST_ITEM,
    ],
    monthly: MAX.price,
    hours: MAX.hours,
    featured: false,
  },
];

// The AI Shelf Report plans, the report then + Fixes (Recommended): the same weekly testing, for brands whose team makes the changes.
export const REPORT = {
  name: 'AI Shelf Report',
  path: '/ai-shelf-report',
  sample: '/samples/ai-shelf-weekly-sample.pdf',
  // The + Fixes sample: the same report plus the site readiness and schema audit and the weekly fix list.
  sampleFixes: '/samples/ai-shelf-report-fixes-sample.pdf',
  // The secondary section on /pricing, and the one line under the Close the Gap cards everywhere else.
  sectionTitle: 'Only want the weekly AI report?',
  sectionIntro:
    "See where you rank against your competitors in ChatGPT, Gemini and Google AI Mode, and why the brands ahead of you get picked. + Fixes adds the exact changes that move you up, written for your own team to apply. If you'd rather I make the changes, that's Close the Gap.",
  teaser: 'Just want to see where you stand in AI?',
  sampleLabel: 'See a sample report',
  sampleFixesLabel: 'See a sample with the fix list',
  sampleCardLabel: 'See a sample report',
  moreLabel: 'More about the AI Shelf Report',
  guarantee: "If any weekly report in your first month doesn't arrive, month two is free.",
};

const REPORT_ITEMS = [
  'Where you rank against your main competitors in ChatGPT, Gemini and Google AI Mode, in each of your product categories, and what changed since last week',
  'Why the brands ahead of you get picked, traced to the pages and sources behind each recommendation',
  'What AI gets wrong about your products, like prices, ratings, ingredients or claims, and where each mistake comes from',
  "The outside sources AI relied on this week, and where you're missing from them",
  "Who's running ChatGPT ads under your shoppers' questions",
  "A running count of open issues, so you can see what's been fixed and what hasn't",
];

export const REPORT_PLANS: Plan[] = [
  {
    key: 'ai-shelf-report',
    name: FACTS.offers.report.name,
    short: 'Report',
    fit: FACTS.offers.report.fit,
    terms: `Month to month. Covers up to ${FACTS.offers.report.categories} product categories.`,
    tagline: 'Where you rank in AI, and why the brands ahead get picked.',
    desc: 'Your position against your competitors in all three engines every week, what moved, and the reasons behind it.',
    items: REPORT_ITEMS,
    monthly: FACTS.offers.report.price,
    featured: false,
    six: sixOf('ai-shelf-report', FACTS.offers.report),
  },
  {
    key: 'ai-shelf-report-fixes',
    name: FACTS.offers.reportFixes.name,
    short: 'Report + Fixes',
    fit: FACTS.offers.reportFixes.fit,
    terms: `Month to month. Covers up to ${FACTS.offers.reportFixes.categories} product categories.`,
    tagline: 'The exact changes that move you up, for your team to apply.',
    desc: 'The weekly AI Shelf Report, plus a fix list your own team can apply straight away.',
    items: [
      'Everything in the AI Shelf Report',
      "A fix list every week, ranked by what each fix is worth",
      'The exact changes, not just the problem: the product data, structured data and page copy to change, written so your developer, agency or AI coding tool can apply it directly',
    ],
    monthly: FACTS.offers.reportFixes.price,
    featured: true,
    label: 'Recommended',
    six: sixOf('ai-shelf-report-fixes', FACTS.offers.reportFixes),
  },
];

/** Every monthly plan, in the order they're sold: the three Close the Gap plans, then the AI Shelf Report plans. */
export const ALL_PLANS: Plan[] = [...PROGRAM_SIZES, ...REPORT_PLANS];
export const isReportPlan = (p: Plan) => p.key.startsWith('ai-shelf-report');

// "Which plan fits": the comparison on /close-the-gap and /pricing, in ALL_PLANS order.
const planPrice = (p: Plan) => `${usd(p.monthly)}/month${p.six ? `, or ${usd(p.six.monthly)} for 6 categories` : ''}`;
export const SIZE_COMPARE = {
  title: 'Which plan fits',
  rows: [
    ['Price', ...ALL_PLANS.map(planPrice)],
    ['Best for', '$25K to $75K a month', '$75K to $200K a month', '$200K a month and up', 'Seeing where you stand in AI', 'Teams that make their own changes'],
    ['Who does the work', 'I do', 'I do', 'I do', 'No changes included', 'Your team, from my fix list'],
    ['What it covers', 'Your whole store', 'Your whole store', 'Your whole store', 'Up to 3 product categories, or up to 6', 'Up to 3 product categories, or up to 6'],
    ['Conversion fixes: product pages, cart, offers, mobile and speed', 'The biggest leaks, every month', 'Yes', 'Yes', 'No', 'No'],
    ['A/B tests', 'No', 'On the pages that drive your revenue', 'A continuous program', 'No', 'No'],
    ['Product data and structured data fixes for AI', 'Done by me', 'Done by me', 'Done by me', 'No', 'Weekly fix list for your team'],
    ['Weekly competitor tracking in all three AIs', 'No', 'Yes, the weekly AI Shelf Report', 'Yes, the weekly AI Shelf Report', 'Yes', 'Yes, plus the weekly fix list'],
    ['Content for your core shopper questions', 'No', 'Yes', 'Yes', 'No', 'No'],
    ['Comparison, alternatives, gift and "is it legit" pages', 'No', 'No', 'New pages every month', 'No', 'No'],
    ['Development, subscriptions, email flows and landing pages', 'No', 'No', 'Yes', 'No', 'No'],
    ['Reporting', 'Monthly recap', 'Monthly recap and the weekly AI Shelf Report', 'Monthly recap, the weekly AI Shelf Report, and a revenue report with video', 'The weekly AI Shelf Report', 'The weekly AI Shelf Report'],
    [`${GHOST_REVENUE.name} app`, 'Included', 'Included', 'Included', 'No', 'No'],
    ['Hours of my work', ...PROGRAM_SIZES.map((p) => `Up to ${p.hours} a month`), 'Not applicable', 'Not applicable'],
    ['Replies', 'Within 2 business days', 'Within 1 business day', 'Same business day', 'Within 2 business days', 'Within 2 business days'],
  ],
  note: "Pick by where your store is today. Fix the Leaks if the basics are costing you sales. Boost Sales if they're solid and you want steady testing and AI recommendations. Maximize Sales if you want the whole store handled. You can move up a plan when you need more.",
};

// The cancellation line, on /start and /welcome.
export const SIZE_TERMS = 'Month to month. Cancel any time with 30 days written notice.';

// The CRO offer: one time, on /pricing and its own page at /full-store-audit.
export const FULL_AUDIT = {
  name: FACTS.offers.audit.name,
  price: FACTS.offers.audit.price,
  path: '/full-store-audit',
  covers: [
    'Every page of your store, reviewed on mobile and desktop.',
    'Your cart and checkout flow, step by step.',
    'Your email flows.',
    'Your analytics setup.',
    'Your subscription setup.',
    'How AI sees your products: whether AI can read your product pages and what they tell it.',
    "Every fix ranked by what it's worth.",
  ],
  timing: 'Delivered within 2 business days of getting store access.',
  walkthrough: 'Walked through by recorded video.',
  summary:
    "Every page on mobile and desktop, cart and checkout flow, email flows, analytics, subscription setup and how AI sees your products, with every fix ranked by what it's worth.",
  get includes(): string[] {
    return [...this.covers, this.timing, this.walkthrough];
  },
};

// The Quick Conversion Audit: a limited one time offer, on its own page and /start only. Not in the nav, on the
// homepage, /pricing, /full-store-audit or the sitemap: Carson links to it directly. On sale while QUICK_AUDIT_OPEN
// (src/config/payment-links.ts) is true.
export const QUICK_AUDIT = {
  key: 'quick-conversion-audit',
  name: 'Quick Conversion Audit',
  price: 300,
  path: '/quick-conversion-audit',
  short: 'Your homepage and best seller, reviewed on mobile and desktop.',
  summary: "Your homepage and best seller, reviewed on mobile and desktop, with every fix ranked by what it's worth.",
  includes: [
    'Your homepage, reviewed on mobile and desktop the way a shopper sees it.',
    'Your best selling product page, reviewed the same way.',
    "Every fix ranked by what it's worth, with the exact copy to use.",
    "What ChatGPT, Gemini and Google's AI Mode say when shoppers ask about your product.",
    'Delivered as a written report within 2 business days of ordering.',
    'No store access or call needed.',
  ],
  // Step 3 links "Fix the Leaks" on the page, so it is split around the link.
  steps: [
    'You pay securely online and tell me your store and your best seller.',
    "Within 2 business days you get your report, with every fix ranked by what it's worth.",
    "Your team can make the fixes straight away. If you'd rather I make them, start Fix the Leaks within 14 days and the $300 comes off your first month.",
  ],
  soldOut: 'All 10 spots are taken. Email me to get on the list for the next round.',
};

// What happens after paying: on /start before the payment button, and on /welcome after checkout.
const CTG_STEPS = (last: string) => [
  'Within 1 business day, I send a Shopify collaborator request and your kickoff email, with a few short questions about your goals, best sellers and main competitors.',
  "I go through your store and send a recorded video of what I'm fixing first and why. Work starts the day after payment.",
  last,
];
// The guarantee on /start, which names the plan's own month 1 deliverables.
export const startGuarantee = (_plan: Plan) => `${GUARANTEE.title}: ${GUARANTEE.body} ${GUARANTEE.covers}`;
const REPORT_STEPS = [
  'Within 1 business day, I email you to confirm your product categories and your main competitors. No store access needed.',
  'I map where you and your competitors rank in ChatGPT, Gemini and Google AI Mode today.',
  'Your first weekly report arrives within your first week, then every week after that.',
];
export const AFTER_PAY = {
  'fix-the-leaks': CTG_STEPS('After month 1, your first recap: what I shipped, what it changed and the hours used.'),
  'boost-sales': CTG_STEPS('Your first AI Shelf Report arrives within your first week. After month 1, your first recap: what I shipped, what it changed and the hours used.'),
  'maximize-sales': CTG_STEPS('Your first AI Shelf Report arrives within your first week. After month 1, your first recap and revenue report, with a recorded video on what moved and what\'s next.'),
  'ai-shelf-report': REPORT_STEPS,
  'ai-shelf-report-fixes': [...REPORT_STEPS.slice(0, 2), `${REPORT_STEPS[2]} Each one includes your fix list.`],
  audit: [
    'Within 1 business day, I send a Shopify collaborator request and ask for access to your email platform, analytics and subscription app.',
    'Your audit is back within 2 business days of getting access.',
    'You get a recorded video walking through every fix.',
  ],
};
// /welcome: where the payment links land. Text keyed by plan changes with the offer in the URL; `all` is the version
// with no offer. A line with `only` shows for those plans, and with no offer.
type ByOffer = { 'fix-the-leaks': string; 'boost-sales': string; 'maximize-sales': string; all: string };
type WelcomeLine = { title: string; text: string | ByOffer | { report: string; fixes: string }; when?: string; only?: Plan['key'][] };
const COLLAB_STEP: WelcomeLine = {
  when: 'Within 1 business day',
  title: 'Approve my collaborator request',
  text: "I send a Shopify collaborator request using the store and code you entered at checkout. Shopify emails you a link to approve it. If you skipped the code, I'll ask for it by email.",
};
const WELCOME_CLOSING = {
  title: 'Questions before my first email?',
  text: "Email me anytime and I'll get back to you.",
  button: 'Email Carson',
  href: `mailto:${EMAIL}?subject=Question%20about%20getting%20started`,
};
const welcomeSub = (name: string) =>
  `Thanks for starting ${name}. Here's exactly what happens in your first month, and the few things I need from you. Your receipt is on its way from Stripe.`;
export const WELCOME = {
  program: {
    sub: {
      'fix-the-leaks': welcomeSub(LEAKS.name),
      'boost-sales': welcomeSub(BOOST.name),
      'maximize-sales': welcomeSub(MAX.name),
      all: welcomeSub('Close the Gap'),
    } as ByOffer,
    timelineTitle: 'Your first month, step by step',
    timeline: [
      COLLAB_STEP,
      {
        when: 'Within 1 business day',
        title: 'Reply to your kickoff email',
        text: "A few short questions: your goals, your best sellers, your main competitors, and anything you already have planned. Reply when it suits you.",
      },
      {
        when: 'Week 1',
        title: 'Your kickoff video',
        text: "I go through your store the way a shopper does, on a phone first, and check what AI can read about your products. Then I send a recorded video of the biggest leaks and what I'm fixing first.",
      },
      {
        when: 'Week 1',
        title: 'Your first AI Shelf Report',
        text: 'Where you stand against your competitors in ChatGPT, Gemini and Google AI Mode, and why the brands ahead get picked. After that, a new one every week.',
        only: ['boost-sales', 'maximize-sales'],
      },
      {
        when: 'Month 1',
        title: 'The fixes go live',
        text: {
          'fix-the-leaks': 'I fix the biggest conversion leaks first, along with the product data and structured data AI reads. You sign off before anything goes live.',
          'boost-sales': 'I fix the biggest conversion leaks first, along with the product data and structured data AI reads. Then I set your conversion roadmap and start on the content for your core shopper questions. You sign off before anything goes live.',
          'maximize-sales': 'I fix the biggest conversion leaks first, along with the product data and structured data AI reads. Then I plan the bigger work with you: tests, new landing pages, subscriptions and email flows. You sign off before anything goes live.',
          all: 'I fix the biggest conversion leaks first, along with the product data and structured data AI reads. You sign off before anything goes live.',
        },
      },
      {
        when: 'After month 1',
        title: 'Your first recap',
        text: {
          'fix-the-leaks': 'What I shipped, what it changed, the hours used, and what comes next. You get one every month.',
          'boost-sales': 'What I shipped, what it changed, the hours used, and what comes next. You get one every month.',
          'maximize-sales': "What I shipped, what it changed and the hours used, plus your revenue report, including sales from AI, and a recorded video on what moved and what's next. You get all of it every month.",
          all: 'What I shipped, what it changed, the hours used, and what comes next. You get one every month.',
        },
      },
    ] as WelcomeLine[],
    scope: {
      title: 'Your whole store is covered',
      by: {
        'fix-the-leaks': `Your plan includes up to ${LEAKS.hours} hours of my work a month.`,
        'boost-sales': `Your plan includes up to ${BOOST.hours} hours of my work a month.`,
        'maximize-sales': `Your plan includes up to ${MAX.hours} hours of my work a month.`,
        all: 'Your plan includes a set number of hours of my work a month.',
      } as ByOffer,
      text: `Your monthly recap shows the hours used. If you need more in a month, extra work is ${usd(EXTRA_HOUR)} an hour, or you can move up a plan. Hours left from a month's plan carry into the next month only, and expire if they aren't used then.`,
    },
    checklistIntro: "Here's the full list, so nothing surprises you.",
    checklist: [
      { text: 'Approve the Shopify collaborator request' },
      { text: `Google Analytics 4: add ${EMAIL} as a Viewer` },
      { text: `Google Search Console: add ${EMAIL} as a user` },
      { text: 'Reply to the kickoff email with your goals, best sellers and main competitors' },
      { text: 'Access to your email platform, subscription app and post purchase survey app, for the ones you use', only: ['maximize-sales'] as Plan['key'][] },
    ],
    checklistNote: 'You can do all of this from the emails I send.',
    work: [
      {
        title: 'Updates by email and video',
        text: 'You get written updates and recorded videos you can watch when it suits you.',
      },
      {
        title: 'Fast replies',
        text: {
          'fix-the-leaks': 'Replies within 2 business days.',
          'boost-sales': 'Replies within 1 business day.',
          'maximize-sales': 'Same business day replies.',
          all: 'Within 2 business days on Fix the Leaks, 1 business day on Boost Sales, and the same business day on Maximize Sales.',
        },
      },
      {
        title: 'You stay in control',
        text: "Nothing that costs money or speaks for your brand happens without your team's approval.",
      },
    ] as WelcomeLine[],
    termsTitle: 'Billing and terms',
    terms: [
      'Your plan bills on the same date each month. Your receipt and invoice come from Stripe, with the business name and tax ID you entered at checkout.',
      `Month to month. Cancel any time with 30 days written notice by email to ${EMAIL}.`,
      `${GUARANTEE.title}: ${GUARANTEE.body} ${GUARANTEE.covers}`,
      'No refunds once a month has started.',
    ],
    closing: {
      title: 'Questions before then?',
      text: `Email ${EMAIL}. I'll be in touch within 1 business day.`,
      button: 'Email Carson',
      href: `mailto:${EMAIL}?subject=Question%20about%20getting%20started`,
    },
  },
  // The AI Shelf Report plans: ?offer=ai-shelf-report (report) and ?offer=ai-shelf-report-fixes (fixes).
  report: {
    sub: {
      report: "Thanks for starting the AI Shelf Report. Here's exactly what happens next. Your receipt is on its way from Stripe.",
      fixes: "Thanks for starting the AI Shelf Report + Fixes. Here's exactly what happens next. Your receipt is on its way from Stripe.",
    },
    timelineTitle: 'Your first weeks, step by step',
    timeline: [
      {
        when: 'Within 1 business day',
        title: 'Confirm your categories and competitors',
        text: "I'll email you to confirm the product categories you entered at checkout, or suggest them if you left it blank, and your main competitors. Reply with any changes.",
      },
      {
        when: 'Week 1',
        title: 'Your first weekly report',
        text: {
          report: "Where you stand in ChatGPT, Gemini and Google AI Mode against your competitors, what AI gets wrong, the sources it relied on and who's running ChatGPT ads under your shoppers' questions.",
          fixes: "Where you stand in ChatGPT, Gemini and Google AI Mode against your competitors, what AI gets wrong, the sources it relied on and who's running ChatGPT ads under your shoppers' questions. Plus your first fix list, ranked by what each fix is worth.",
        },
      },
      {
        when: 'Every week',
        title: 'A new report',
        text: 'A new report, with what changed since last week and the running count of open issues.',
      },
    ] as WelcomeLine[],
    checklistIntro: 'No store access needed. Just one thing.',
    checklist: [{ text: 'Confirm your categories and competitors' }],
    checklistNote: 'You can do this by replying to my first email.',
    work: [
      {
        title: 'Updates by email',
        text: 'Your report arrives by email every week, to read when it suits you.',
      },
      { title: 'Fast replies', text: 'Replies within 2 business days.' },
      {
        title: 'You stay in control',
        text: "Nothing that costs money or speaks for your brand happens without your team's approval.",
      },
    ] as WelcomeLine[],
    termsTitle: 'Billing and terms',
    terms: [
      'Your plan bills on the same date each month. Your receipt and invoice come from Stripe, with the business name and tax ID you entered at checkout.',
      `Month to month. Cancel any time with 30 days written notice by email to ${EMAIL}.`,
      "Month one, delivered: if any weekly report in your first month doesn't arrive, month two is free.",
      `Upgrade: ${UPGRADE_CREDIT}`,
      'No refunds once a month has started.',
    ],
    closing: WELCOME_CLOSING,
  },
  audit: {
    sub: "Thanks for starting your Full Store Audit. Here's exactly what happens next, and the access I need so I can start. Your receipt is on its way from Stripe.",
    timelineTitle: 'From access to your audit',
    timeline: [
      COLLAB_STEP,
      {
        when: 'Same day',
        title: 'Share your tools',
        text: 'Add me to the tools on the checklist below, so the audit covers your whole funnel, not just the pages.',
      },
      {
        when: 'Within 2 business days of access',
        title: 'Your audit',
        text: 'Every page on mobile and desktop, checkout, email flows, analytics and how AI reads your products, with every fix ranked by what it\'s worth and the math behind each estimate.',
      },
      {
        when: 'With your audit',
        title: 'Your walkthrough',
        text: 'A recorded video walking through every fix, so your team knows exactly what to do first.',
      },
    ] as WelcomeLine[],
    checklistIntro: `The more of these I can see, the more the audit can find. Add ${EMAIL} to each one you use.`,
    checklist: [
      { text: 'Approve the Shopify collaborator request' },
      { text: 'Google Analytics 4: Viewer access' },
      { text: 'Your email platform (Klaviyo or similar): view access' },
      { text: 'Your heatmap or session recording tool (Clarity, Hotjar or similar), if you use one' },
      { text: 'Your subscription app, if you sell subscriptions' },
    ],
    work: [
      {
        title: 'Questions by email',
        text: "If anything comes up while I'm working, I'll email you. Reply whenever it suits you.",
      },
      {
        title: 'A video, not a meeting',
        text: 'Your audit comes with a recorded walkthrough you can share with your team.',
      },
    ] as WelcomeLine[],
    termsTitle: 'Terms',
    terms: ['Your receipt comes from Stripe.', "Refunds aren't offered once the audit has started."],
    closing: WELCOME_CLOSING,
  },
  quick: {
    sub: "Thanks for ordering your Quick Conversion Audit. Here's exactly what happens next. Your receipt is on its way from Stripe.",
    timelineTitle: 'From your order to your report',
    timeline: [
      {
        when: 'At checkout',
        title: 'Your store and best seller',
        text: "You told me your store and your best seller at checkout. If you didn't name a product, reply to my email with the product you most want to sell and I'll review that one.",
      },
      { when: 'Within 2 business days', title: 'Your report', text: QUICK_AUDIT.steps[1] },
      { when: 'After your report', title: 'The fixes', text: QUICK_AUDIT.steps[2] },
    ] as WelcomeLine[],
    work: [
      {
        title: 'Questions by email',
        text: "If anything comes up while I'm working, I'll email you. Reply whenever it suits you.",
      },
      { title: 'No store access or call needed', text: 'Everything comes to you in writing.' },
    ] as WelcomeLine[],
    termsTitle: 'Terms',
    terms: ['Your receipt comes from Stripe.', 'One payment, nothing ongoing.'],
    closing: WELCOME_CLOSING,
  },
};

// The gap report, as an offer on /pricing.
export const CHECK_OFFER = {
  name: 'Gap report',
  summary: 'See how often ChatGPT recommends you and your top competitor, in about a minute.',
  note: 'Takes about a minute, no login.',
};

// 4.3 and 4.5 of the round 2 brief: the same answers wherever they're asked.
const NOT_INCLUDED =
  "Paid ads management and the cost of third party software, like app subscriptions or testing tools, aren't included. Product imagery can be. I create AI product images that hold up next to studio shots, within your plan's hours.";
const GUARANTEE_ANSWER =
  "Nobody can honestly guarantee what an AI says. What I can promise is that I know what gets brands recommended, because I test it every month, and I'll do that work on your store and show you where you stand every step of the way.";
const NON_SHOPIFY_FAQ = {
  q: "Do you work with stores that aren't on Shopify?",
  a: "Yes. I've worked on plenty of stores on other platforms. The plans are hours based, so they work the same way. Some setups need a different approach, and I'll tell you up front what changes.",
};
// Fit and terms, shown under the pricing cards. The structured data reuses these lines.
export const TERMS = {
  bestFit: `Shopify brands in every product category. Fix the Leaks fits about $25K to $75K a month, Boost Sales about $75K to $200K, and Maximize Sales about $200K and up. The AI Shelf Report fits brands of any size that only want to see where they stand in AI, or whose own team makes the changes.`,
  notFit:
    'You need paid ads management, a one off development task, or a brand new store with no traffic yet.',
  start:
    'For Close the Gap: store collaborator access, analytics access, your goals and your main competitors. For the AI Shelf Report: your store, your product categories and your main competitors. No store access needed.',
  startProgram: 'Store collaborator access, analytics access, your goals and your main competitors. After that, your sign off before changes go live.',
  who: 'You work with me directly. I do the work myself, with no handoff to a junior team or an offshore team. If something needs a specialist skill, I tell you up front and either quote it or recommend someone you hire directly.',
  cancel: 'Yes. Every plan runs month to month. Cancel anytime with 30 days written notice.',
  refunds: 'No refunds once a month has started.',
  guarantee: PROGRAM.guaranteeAll,
  ownership: "You do. Once you've paid, everything I make for your store is yours.",
  costs: 'App subscriptions and paid tools are paid by you directly. Nothing is added without your approval.',
  scope: PROGRAM.scope,
};

export const TERMS_LIST = [
  { q: 'Who is the best fit?', a: TERMS.bestFit },
  { q: "Who isn't a fit?", a: TERMS.notFit },
  { q: 'What do you need to start?', a: TERMS.start },
  { q: 'Who does the work?', a: TERMS.who },
  { q: 'Can I cancel any time?', a: TERMS.cancel },
  { q: 'Do you offer refunds?', a: `${TERMS.refunds} ${TERMS.guarantee}` },
  { q: 'Who owns the work?', a: TERMS.ownership },
  { q: 'Who pays for apps and tools?', a: TERMS.costs },
  { q: "What's not included?", a: NOT_INCLUDED },
  { q: 'Can you guarantee ChatGPT will recommend us?', a: GUARANTEE_ANSWER },
  NON_SHOPIFY_FAQ,
];

export const STEPS = [
  {
    when: 'Step 1',
    title: 'Find the leaks',
    text: 'I go through your store the way your shoppers do, check what AI says about you, and rank what costs you the most sales.',
  },
  {
    when: 'Step 2',
    title: 'Fix them',
    text: 'I make the changes myself, biggest first: product pages, cart, offers, speed, and the product data AI reads before it recommends anyone.',
  },
  {
    when: 'Step 3',
    title: 'Build on it every month',
    text: 'Test what is worth testing, keep what sells, and see every month what shipped and what it changed.',
  },
];

export const CTA_LABEL = 'Get your gap report';
export const HEADER_CTA_LABEL = 'Get your gap report';
// The primary button in the nav and every repeated call to action. The gap report is the second one.
export const NAV_CTA = { label: 'See plans', href: '/pricing' };
// Under every Start now button.
export const GAP_FIRST_LABEL = 'Get your gap report first';
// The second call to action, next to See the plans.
export const CHECK_ALT_LABEL = 'Get your gap report';

// The one answer about calls, wherever it's asked.
export const CALL_ANSWER =
  "No. Pick a plan and I start the day after payment. Once you're a client, if you'd rather talk something through, I'm happy to hop on a call.";
export const CALL_FAQ = { q: 'Do we need a call to get started?', a: CALL_ANSWER };

const DIFF_ANSWER =
  "How much of the store I take on. Fix the Leaks finds and fixes the biggest conversion leaks every month, and the product data that stops AI from recommending you. Boost Sales adds an ongoing roadmap with tests, content that gets you recommended for your core shopper questions, and the weekly AI Shelf Report. Maximize Sales covers the whole store: development, subscriptions, email flows, new landing pages, continuous testing and a monthly revenue report.";
const REPORT_DIFF_FAQ = {
  q: "What's the difference between Fix the Leaks and the AI Shelf Report + Fixes?",
  a: "With Fix the Leaks, I make the changes on your store myself every month, within 12 hours. That includes fixing what AI gets wrong about your products. It doesn't include the weekly AI Shelf Report or competitor tracking. The AI Shelf Report + Fixes is a weekly report on where you rank against competitors in ChatGPT, Gemini and Google AI Mode, with a paste ready fix list your team or Claude applies. Boost Sales and Maximize Sales both include the weekly report and me making the changes.",
};
const MEASURE_ANSWER =
  "Tracked AI sales are a floor, not the total. Many shoppers who get a recommendation from AI type the site in directly or come back later, so their visit shows up as direct. So the monthly revenue report on Maximize Sales combines referral data from the AI tools, your post purchase survey, and signals like direct traffic rising while search falls, with those visitors converting well above the rest.";
// On /pricing and /ai-shelf-report: the 6 category versions of the AI Shelf Report plans.
export const MORE_CATEGORIES_FAQ = {
  q: 'What if we have more than 3 categories on the AI Shelf Report?',
  a: 'The AI Shelf Report and the AI Shelf Report + Fixes each come in a 6 category version, at $1,250 and $1,500 a month. More than 6 categories gets a custom quote. Close the Gap covers your whole store, however many categories you sell.',
};
const WHICH_PLAN_FAQ = {
  q: 'Which plan fits my store?',
  a: "Go by monthly revenue. About $25K to $75K a month: Fix the Leaks. About $75K to $200K: Boost Sales, the plan I recommend most. About $200K and up: Maximize Sales. If you only want to see where you stand in AI, that's the AI Shelf Report. You can move up a plan when you need more.",
};
const GHOST_FAQ = {
  q: 'What is the Ghost Revenue app?',
  a: "Ghost Revenue is my Shopify app. It reviews your store the way I do, explains your numbers and tells you what to fix next, so you always know where sales are leaking between my updates. Every monthly plan includes it at no extra cost. On its own it's $149 a month.",
  link: { text: ' See Ghost Revenue →', href: 'https://ghostrevenue.co/app/' },
};
const SIZE_FAQS = [
  WHICH_PLAN_FAQ,
  { q: "What's the difference between the plans?", a: DIFF_ANSWER },
  HOURS_FAQ,
  GHOST_FAQ,
  IMPLEMENTATION_FAQ,
  CORE_QUESTIONS_FAQ,
  REPORT_DIFF_FAQ,
  { q: 'How do you measure sales from AI when most of it shows up as direct?', a: MEASURE_ANSWER },
  {
    q: 'Which AI tools do you work on?',
    a: "ChatGPT, Gemini and Google AI Mode, because that's where shoppers ask for product recommendations today. If shopping moves to another tool, the work moves with it. I also built my own tools to run and track those answers at scale, so you see real numbers, not guesses.",
  },
];

const WHO_FOR = `Shopify brands doing about $25K a month and up, in every product category. It isn't a fit if you need paid ads management, a one off development task, or a brand new store with no traffic yet.`;

export const FAQS: { q: string; a: string; link?: { href: string; text: string } }[] = [
  {
    q: 'What is Close the Gap?',
    a: "My monthly plans for Shopify brands. Your store loses sales in two places: shoppers who land and leave without buying, and shoppers who never arrive because AI recommends a competitor. I fix both myself, every month. There are three plans: Fix the Leaks at $1,500 a month, Boost Sales at $2,500 and Maximize Sales at $5,000.",
  },
  WHICH_PLAN_FAQ,
  HOURS_FAQ,
  GHOST_FAQ,
  IMPLEMENTATION_FAQ,
  {
    q: 'Is this CRO or AI search?',
    a: 'Both, because they work on the same pages. Conversion work turns more of the visitors you already have into buyers. AI search work gets your products recommended by ChatGPT, Gemini and Google AI Mode, which sends you shoppers who already know why you fit. One person doing both means nothing gets lost in between.',
  },
  { q: 'Who is it for?', a: WHO_FOR },
  { q: 'Can you guarantee ChatGPT will recommend us?', a: GUARANTEE_ANSWER },
  { q: 'Do we need a call to get started?', a: CALL_ANSWER },
  {
    q: 'Do I stay in control?',
    a: 'Always. I propose, you decide, and nothing goes live without your sign off.',
  },
  {
    q: 'Will I work with you directly?',
    a: 'Yes. You work with me directly, and I do the work myself, with no handoff to a junior team or an offshore team. I work over email and recorded video, plus Slack if your team uses it.',
  },
];

// The /close-the-gap FAQ, also in its FAQPage structured data.
export const PROGRAM_FAQS = [
  ...SIZE_FAQS,
  {
    q: 'How soon will I see a difference?',
    a: 'Fixes to speed and product pages usually show up in conversion within the first few weeks, because every visitor sees them right away. AI recommendations usually take 60 to 90 days to move. Testing builds on both.',
  },
  { q: 'What do you need from us?', a: TERMS.startProgram },
  { q: 'What does the month one guarantee cover?', a: TERMS.guarantee },
  { q: 'Can you guarantee ChatGPT will recommend us?', a: GUARANTEE_ANSWER },
  {
    q: 'Do you get us placed on outside sites?',
    a: "No. The weekly AI Shelf Report, included in Boost Sales and Maximize Sales, shows which outside sources AI relied on and where you're missing, so your team can decide which ones to go after. My work is on your site, where you have full control and changes show fastest.",
  },
  CALL_FAQ,
];

export const PRICING_FAQS = [
  ...SIZE_FAQS,
  MORE_CATEGORIES_FAQ,
  {
    q: 'How do I pay?',
    a: 'Press Start now on the plan you want. You see what happens after you pay and the terms, and pay online. Questions first? Email me.',
  },
  {
    q: 'What does the month one guarantee cover?',
    a: TERMS.guarantee,
  },
  {
    q: 'Can you guarantee results?',
    a: `No one controls what shoppers do or what AI answers. What I guarantee is month one: ${GUARANTEE.body[0].toLowerCase()}${GUARANTEE.body.slice(1)} Every recap shows you what shipped and what it changed.`,
  },
  {
    q: 'Can I start with the AI Shelf Report and upgrade later?',
    a: `Yes. ${UPGRADE_CREDIT}`,
  },
  CALL_FAQ,
];

// /pricing: the same questions, with every answer over 60 words cut to two short sentences.
const PRICING_SHORT: Record<string, string> = {
  "What's the difference between the plans?":
    'Fix the Leaks fixes your biggest conversion leaks and the product data AI reads, every month. Boost Sales adds A/B tests, content for your core shopper questions and the weekly AI Shelf Report, and Maximize Sales covers the whole store, including development, subscriptions, email flows and landing pages.',
  'How do the included hours work?': `Each plan includes a set number of hours of my work a month (${LEAKS.hours} on Fix the Leaks, ${BOOST.hours} on Boost Sales and ${MAX.hours} on Maximize Sales), with a monthly recap of what shipped and the hours used. Extra work is ${usd(EXTRA_HOUR)} an hour, or you can move up a plan, and unused hours roll over one month.`,
  'Do you implement the changes or just give recommendations?':
    'On Close the Gap I make every change on your store myself once you sign off, from product pages and the cart to the product data AI reads. On the AI Shelf Report + Fixes your own team applies a weekly fix list, and the Full Store Audit is a ranked list of fixes walked through on video.',
  'How do you measure sales from AI when most of it shows up as direct?':
    'Tracked AI sales are a floor, because many shoppers who get an AI recommendation come back later or type your site in directly. So the monthly revenue report on Maximize Sales combines AI referral data, your post purchase survey and direct traffic signals.',
  'What does the month one guarantee cover?': `${GUARANTEE.body} ${GUARANTEE.covers}`,
};
export const PRICING_FAQS_SHORT = PRICING_FAQS.map((f) => (PRICING_SHORT[f.q] ? { ...f, a: PRICING_SHORT[f.q] } : f));

export const CHECK_FAQS = [
  {
    q: 'What happens after I submit?',
    a: "The gap report reads your store, asks ChatGPT the questions a shopper would ask about products like yours, and counts how often it recommends you and your competitor. Your results open on the page in about a minute, and a copy goes to your email.",
  },
  {
    q: 'Do I need a call?',
    a: "No. Your results open on the page, and a copy goes to your email. When you're ready, you can start a plan online.",
  },
  {
    q: 'What do you do with my email?',
    a: 'Send you your report. No newsletter unless you ask.',
  },
  {
    q: 'Does ChatGPT recommend my brand?',
    a: "The gap report asks questions built from your best sellers through OpenAI, using a smaller, faster OpenAI model with web search on. That shows how AI answers with live search, but it isn't the exact model a shopper gets in the ChatGPT app. Answers also vary by wording, person and day, so treat the result as a snapshot. The weekly AI Shelf Report covers all three engines against your main competitors, and comes with Close the Gap: Boost Sales and up.",
  },
  {
    q: 'How does the gap report work?',
    a: 'It reads your store and your top products, writes the questions a shopper would ask about products like them, and asks ChatGPT each one. It counts how often those answers recommend you and how often they recommend the competitor you entered. It also asks ChatGPT what your brand sells, tests whether AI crawlers can reach your store, and reads your top product pages to see what they tell AI.',
  },
  {
    q: 'How long does it take, and how often can I run it?',
    a: 'It takes about a minute, no login. You can run 3 gap reports a day. Results for each store are saved for 7 days, so running it again shows the saved answers, counted against the competitor you enter.',
  },
  {
    q: 'Why are my results different from what I see in ChatGPT?',
    a: 'AI answers change with the exact wording, location, chat history and day. The weekly AI Shelf Report covers far more questions, in all three engines, so you get a reliable picture instead of one run.',
  },
  {
    q: 'Does it work for stores that are not on Shopify?',
    a: "It's built for Shopify. The product data and some page checks use Shopify's standard URLs, so other stores get partial results.",
  },
  {
    q: 'How do I improve my score?',
    a: "The three findings at the top of your report show where you're losing the most. Some gaps close quickly once they're found. Visibility takes longer, because it depends on what your store tells AI about each product and on the sources AI relies on for products like yours. With Close the Gap, I fix the store side for you, along with the pages that lose shoppers after they arrive.",
  },
];

// Agencies page: CRO and AI search implementation partner, white label.

export const AGENCY_TICKET_STATS = [
  { label: 'Avg turnaround', value: '1.4 days' },
  { label: 'Active clients', value: '4' },
  { label: 'AI retests run', value: '3' },
];

// status: live, review, or building (sets the pill color).
export const AGENCY_TICKETS = [
  { client: 'Skincare client', title: 'Structured data rollout across the catalog', status: 'live', label: 'Live' },
  { client: 'Supplement client', title: 'AI visibility retest on top products', status: 'live', label: 'Live' },
  { client: 'Wellness client', title: 'Product page conversion test', status: 'building', label: 'Building' },
  { client: 'Food client', title: 'Conflicting product data cleaned up', status: 'review', label: 'In review' },
  { client: 'Pet client', title: 'Buyer question answers on top product pages', status: 'building', label: 'Building' },
];

export const AGENCY_STATS = [
  FACTS.stats.aiProjects,
  FACTS.stats.revenue,
  FACTS.stats.stores,
  { value: '100%', label: 'white label, NDA signed upfront' },
];

export const AGENCY_PAINS = [
  {
    tag: '01',
    title: 'You say no',
    text: 'A client asks why ChatGPT recommends a competitor, and nobody on your team can fix it. They take the work elsewhere.',
  },
  {
    tag: '02',
    title: 'You learn it on their account',
    text: 'Structured data, crawler access and AI visibility tracking are new to most teams. Guessing on a client store is a risk.',
  },
  {
    tag: '03',
    title: 'You hire full time',
    text: 'A senior CRO and AI search specialist on payroll only works if the work is steady every single month.',
  },
];

// icon is the inner SVG markup for a 24x24 stroke icon.
export const AGENCY_SCOPE = [
  {
    icon: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    title: 'Competitor gap reports',
    text: "How often AI recommends your client against each competitor, across ChatGPT, Gemini and Google AI Mode, why the competitors win, and what to fix first, in your agency's branding.",
  },
  {
    icon: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    title: 'Product data rollout',
    text: 'Complete, consistent product data across every product, so AI describes each one correctly.',
  },
  {
    icon: '<path d="M4 6h16M4 12h10M4 18h7"/>',
    title: 'Product pages that answer buyer questions',
    text: 'Product content written around the questions shoppers actually ask AI about each product.',
  },
  {
    icon: '<path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>',
    title: 'Outside source map',
    text: 'Which in depth reviews, comparisons and retail listings AI relies on for each product, and where your client is missing from them.',
  },
  {
    icon: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    title: 'Conversion rebuilds and testing',
    text: 'Product pages, offers and funnels rebuilt and tested, so the traffic AI sends turns into sales.',
  },
  {
    icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    title: 'AI visibility tracking',
    text: 'Retests of the same buyer questions, AI referral traffic and reporting in your branding.',
  },
];

// Agency offers, white label, at the same prices brands pay.
export const AGENCY_PARTNER_INTRO =
  'Every offer, delivered under your name. Agencies pay the same prices as brands. You set your client price and keep the margin.';

export const AGENCY_PARTNER_PLANS = [
  {
    tag: 'Month to month',
    name: 'AI Shelf Report, white label',
    price: '$750',
    unit: '/month',
    commit: 'Month to month',
    other: 'AI Shelf Report, white label: $750/month, or $1,000 with the weekly fix list, for 3 categories. Add 3 more categories for $500 a month. Weekly reports in your branding for each client.',
    summary: 'The weekly AI Shelf Report, branded in your name, at the same prices brands pay.',
    includes: [
      "Weekly testing of what ChatGPT, Gemini and Google AI Mode recommend against your client's main competitors",
      'What changed, what AI gets wrong, the sources it relied on and who runs ChatGPT ads',
      'On + Fixes, a weekly fix list your team or the client can apply directly',
      'Weekly reports in your branding for each client',
    ],
    featured: false,
  },
  {
    tag: 'Month to month',
    name: 'Close the Gap, white label',
    price: '$1,500',
    unit: '/month',
    commit: 'Month to month',
    other: 'Fix the Leaks $1,500/month, up to 12 hours of my work. Boost Sales $2,500/month, up to 20 hours. Maximize Sales $5,000/month, up to 40 hours. All three run month to month, at the same prices brands pay.',
    summary: 'The same three plans brands buy, delivered in your branding.',
    includes: [
      "Every plan: I fix your client's biggest conversion leaks, and the product data and structured data AI reads",
      'On Boost Sales, A/B tests, content for core shopper questions and the weekly AI Shelf Report',
      'On Maximize Sales, the whole store: development, subscriptions, email flows, new pages and a monthly revenue report',
      'A monthly recap in your branding on every plan',
    ],
    featured: true,
  },
  {
    tag: 'One time',
    name: 'Full Store Audit, white label',
    price: '$1,997',
    unit: '',
    commit: 'One time, per store',
    other: 'Delivered under your brand within 2 business days of getting store access.',
    summary: 'Every page of the store reviewed for conversion, in your branding.',
    includes: [
      'Every page on mobile and desktop',
      'Cart and checkout flow, email flows, analytics and subscription setup',
      "Every fix ranked by what it's worth",
      'Walked through by recorded video, under your brand',
    ],
    featured: false,
  },
];

export const AGENCY_STEPS = [
  {
    when: 'Step 1',
    title: 'Email me about the client',
    text: "Tell me about the client, what they're asking for in AI search or CRO, and how your team likes to work. I sign your NDA and non solicit.",
  },
  {
    when: 'Step 2',
    title: 'Pick the offer',
    text: 'Start a client on Close the Gap, the AI Shelf Report or the Full Store Audit, at the same prices brands pay.',
  },
  {
    when: 'Step 3',
    title: 'Hand over the account',
    text: 'Hand me the account or the project. I take it from strategy to launch, as part of your team.',
  },
];

export const AGENCY_PROMISE = [
  'I work under your brand, in your tools and email',
  "On client calls, I'm introduced as part of your team",
  'I never contact your clients outside your channels',
  'NDA and non solicit signed before I start',
  'Your clients never appear in my portfolio',
];

export const AGENCY_FAQS = [
  {
    q: 'Can you deliver AI search reporting in our branding?',
    a: 'Yes. Competitor reports, retests of the same buyer questions and Full Store Audits go out as your agency\'s work, with no mention of me.',
  },
  {
    q: 'How does agency pricing work?',
    a: 'Close the Gap, the AI Shelf Report and the Full Store Audit are all available white label. Agencies pay the same prices as brands. You set your client price and keep the margin.',
  },
  {
    q: 'How fast can you start?',
    a: "Usually within a week. Email me your first client, and you'll have a scope and date back within one business day.",
  },
  {
    q: 'How fast do you turn work around?',
    a: 'Most tickets ship in 1 to 2 business days. Larger projects are scoped upfront with a fixed delivery date, so you can promise your client a date and hit it.',
  },
  {
    q: 'What if the scope changes?',
    a: "I flag it before any work changes, never after. You approve a fixed quote for the extra work or I adjust the scope, so your client's bill never surprises anyone, including you.",
  },
  {
    q: 'Can you be client facing?',
    a: 'Yes. I join calls, present work, and lead technical conversations as part of your team, under your brand. Or I stay fully behind the scenes. You decide account by account.',
  },
  {
    q: 'Will you ever work with our clients directly?',
    a: 'No. The NDA and non solicit are signed before I start. If one of your clients ever reaches out to me on their own, I send them straight back to you.',
  },
  {
    q: 'How do I know the work will hold up?',
    a: "I've led AI search work for national brands and worked inside 50+ Shopify stores, from startups to billion dollar brands. Every ticket ships tested on desktop and mobile, with a short video walkthrough your team can forward to the client.",
  },
  {
    q: "What's outside your scope?",
    a: 'Media buying and high volume content production stay with your team. AI search, structured data, product data and conversion work on Shopify and Shopify Plus, I handle.',
  },
];
