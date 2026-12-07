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
  path: '/og/og-home.png',
  alt: 'AI search and CRO for Shopify. More customers from AI. More sales from every visit. Carson Cobb.',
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
    path: '/og/og-check.png',
    alt: 'AI Visibility Check. Does ChatGPT recommend your brand? Results in about a minute.',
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

// Every visibility button on the site goes to the AI Visibility Check.
export const CHECK_PATH = '/ai-visibility-check';

// Header nav on every page: real pages only, no same page anchors.
// The AI Shelf Report is the main offer, so it leads the nav, with Close the Gap (done for you) right after.
// The desktop nav. The menu (below the nav breakpoint) adds NAV_MORE after these; the footer links all of them too.
export const NAV_LINKS = [
  { href: '/ai-shelf-report', label: 'AI Shelf Report' },
  { href: '/close-the-gap', label: 'Close the Gap' },
  { href: '/results', label: 'Results' },
  { href: '/reports', label: 'Reports' },
  { href: '/pricing', label: 'Pricing' },
];
export const NAV_MORE = [
  { href: '/ai-search', label: 'AI Search' },
  { href: '/shopify-conversion-optimization', label: 'CRO' },
  { href: '/guides', label: 'Guides' },
];
export const MENU_LINKS = [...NAV_LINKS, ...NAV_MORE];

// Homepage

export const HOME_STATS = [FACTS.stats.aiProjects, FACTS.stats.aiSites, FACTS.stats.stores, FACTS.stats.lift];

// Examples of product areas, never a specialty: Carson works with Shopify brands in every category.
export const VERTICALS = ['Supplements', 'Skincare', 'Food', 'Apparel', 'Pet', 'Home', 'Travel', 'and every other product category'];
export const VERTICALS_NOTE = 'If people compare your product before they buy it, AI is already recommending someone in your market.';

// One proof line under the hero buttons.
// The five most read reports, linked from the homepage, /ai-search and /pricing (TopReports.astro).
export const TOP_REPORTS = [
  'reports/ai-search-statistics-2026',
  'reports/star-ratings-reviews-ai-answers',
  'reports/chatgpt-gemini-ai-mode-brand-overlap-2026',
  'reports/who-chatgpt-recommends-2026',
  'reports/sources-chatgpt-cites-2026',
];
export const HERO_PROOF = [stat('aiProjects'), stat('aiSites'), stat('stores')];

// "What gets a product recommended": the four things AI weighs, then the sale.
export const RECOMMENDED = {
  eyebrow: 'How AI decides',
  heading: 'What gets a product recommended.',
  text: "AI recommends the brands it can read, trust and verify. That comes down to four things, and then the store has to close the sale. I fix everything on your site, show you which outside sources matter, and measure whether AI's answers change, category by category.",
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

export const APPROACH_FAQ = {
  q: 'What makes your approach different?',
  a: "I work category by category. In each category that matters, I find the questions its buyers actually ask, which competing products AI recommends instead and why, and what AI gets wrong about your products. Then I fix the store side myself, from product data built for each product to the pages that close the sale, and measure whether AI's answers change. The store work and the conversion work are done by the same person, so the traffic AI sends actually turns into orders.",
};

// "What the gap costs you" on the homepage. A worked example, clearly labeled, then three points.
// Text is HTML: every number links to its source.
export const GAP_COST = {
  eyebrow: 'What the gap costs you',
  heading: "Your competitor is getting your AI customers. Here's roughly what that's worth.",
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

// "Close the gap, then close the sale." AI search first, CRO second.
export const ENGINES = [
  {
    tag: 'Step one',
    title: 'Close the gap.',
    text: 'I find exactly why AI recommends your competitor, category by category, on ChatGPT, Gemini and Google AI Mode. Then I fix everything on your site and show you which outside sources AI relies on.',
    link: { href: '/close-the-gap', text: 'See the program' },
  },
  {
    tag: 'Step two',
    title: 'Close the sale.',
    text: 'A product page that confirms what AI told the shopper, so they buy. The same goes for everyone else who lands on it.',
    link: { href: '/shopify-conversion-optimization', text: 'How I approach CRO' },
  },
];
export const ENGINES_NOTE =
  'Winning the recommendation is step one. Step two is a product page that confirms what AI told the shopper, so they buy.';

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
    after: 'Clean, consistent product data across thousands of products, accurate AI descriptions, and AI referral traffic up 3.4x.',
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

// Homepage proof cards: two AI search cases and one conversion case. Same facts as /results.
export const HOME_RESULTS = [
  RESULTS[0],
  RESULTS[1],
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
  text: `I'm Carson Cobb, an independent AI search and CRO specialist for Shopify brands, with ${FACTS.experience}. I work with Shopify brands in every product category, from seed stage startups to billion dollar companies: ${FACTS.categories}. I do the work myself. I write the structured data, edit the theme, restructure the product data and ship the fixes, and I've run A/B tests for DTC brands for six years. That combination is the point: I know what makes AI recommend a brand, and I know what makes the visitor buy.`,
  where: `${FACTS.location.serves} In English.`,
};

export const REFERRAL = {
  title: 'Know a Shopify brand that should be showing up in AI search?',
  text: 'Make the introduction. When they sign, you get 10% of their first three payments, paid once the third one clears.',
};

// The main offer: Close the Gap, ongoing monthly work, month to month. Shown on /close-the-gap,
// /pricing, the homepage and /ai-search, and described in the structured data from the same lines.
export const PROGRAM = {
  name: 'Close the Gap',
  path: '/close-the-gap',
  promise:
    "I can't control what AI says. Nobody can. What I can do is find exactly why your competitor gets picked, fix everything on your site, show your team which outside sources matter, and show you how it moves every week.",
  summary:
    'Ongoing monthly work: I show you where your competitors beat you in ChatGPT, Gemini and Google AI Mode, category by category, fix what AI gets wrong on your site, get you named for your core questions, and send a report every week on every plan.',
  months: [
    {
      when: 'First',
      title: 'Find the gap and fix your site',
      items: [
        "I test what ChatGPT, Gemini and Google AI Mode recommend when real shoppers ask about what you sell, in each of your product categories: how often you're named, who's named instead, and which sources drive each pick.",
        'I fix what AI gets wrong about your products, on your site, myself: product data and structured data, and product pages that answer the questions buyers ask AI.',
        'On Full, I also start conversion work on the pages AI sends shoppers to, tested and implemented by me.',
      ],
    },
    {
      when: 'Next',
      title: 'Get named for your core questions',
      items: [
        "Every month, I add or update content on your site that answers the follow up questions AI asks shoppers about your products, starting with your core questions: what shoppers ask when they know what they need but haven't picked a brand yet.",
      ],
    },
    {
      when: 'Then',
      title: 'Get named everywhere shoppers ask (Full)',
      items: [
        'On Full, I build new pages every month for the questions after the core ones: comparisons with your competitors, alternatives to your competitors, gift questions and "is this brand legit."',
      ],
    },
  ],
  always: {
    title: 'Every week, a report',
    items: [
      "Every plan gets a weekly report: where you stand in each AI against your competitors, what changed, what AI gets wrong, the outside sources AI relied on and where you're missing, who's running ChatGPT ads under your shoppers' questions, and what I shipped.",
      "On Full, a monthly AI revenue report and a short recorded video on what moved and what's next.",
    ],
  },
  after:
    "It keeps running every month, because AI answers don't stay fixed. They change week to week as competitors move and AI picks up new sources.",
  guarantee: "If I don't deliver everything listed for month 1, you don't pay for month 2.",
  guaranteeNote: "The guarantee covers the month 1 deliverables listed above, not what AI says. No one controls AI answers.",
  // The guarantee across every monthly plan, on /pricing, /close-the-gap and in the terms.
  guaranteeAll:
    "On Close the Gap, if I don't deliver everything listed for month 1, you don't pay for month 2. On the AI Shelf Report, if any weekly report in your first month doesn't arrive, you don't pay for month 2. The guarantee covers deliverables, not what AI says. No one controls AI answers.",
  scope: 'More than 6 product categories, or more markets, get a custom quote.',
  // The line above the Close the Gap cards, and the note under them.
  plansIntro:
    'Close the Gap is the work done for you. Both plans are month to month with 30 days notice, and work starts the day after payment.',
  plansNote: 'One product category? Every plan covers your whole store. More than 6 categories, or more markets, get a custom quote.',
  // How scope works: one explanation, reused on /pricing and /close-the-gap.
  scopeTitle: 'Your whole catalog, tracked by category',
  scopeText:
    'Every fix covers your whole catalog. I group your products the way shoppers compare them (for example walking pads, or cleansers), and test what AI recommends in each category. Full covers up to 6 product categories. The other plans cover 3, or 6 for a little more. What I learn and fix in a category is applied to every product in it.',
  continues: 'Every plan runs month to month. Cancel any time with 30 days written notice.',
  fit: 'Close the Gap is for brands doing about $50K a month and up, competing with brands their own size or a few times bigger.',
  fitNote:
    'Brands whose competitors are household names on every question are slower to move, so I focus on the specific questions real shoppers ask, where a focused brand can win.',
  under:
    'Brands under $50K a month should start with the AI Shelf Report, or the Full Store Audit if you want your whole store reviewed for conversion.',
  // The upgrade credit, under both plan sections and on the AI Shelf Report page.
  upgrade: UPGRADE_CREDIT,
  startSteps: [
    { title: 'Get your gap report', text: 'See how often AI recommends you against your top competitor.' },
    { title: 'Watch your gap video', text: "I'll send a short video of your full gap and what it's worth, within 1 business day." },
    { title: 'Start', text: 'Pick your plan and start online. Work starts the day after payment.' },
  ],
};

// Core questions: one definition, on the plan cards, the FAQs and /ai-shelf-report.
export const CORE_QUESTIONS_ANSWER =
  'What shoppers ask when they know what they need but haven\'t picked a brand yet, like "what\'s the best moisturizer for really dry, sensitive skin?" That\'s where most sales start, and where most brands aren\'t showing up. I set yours at kickoff from your top products and the needs they solve.';
export const CORE_QUESTIONS_FAQ = { q: 'What are core questions?', a: CORE_QUESTIONS_ANSWER };

export type Plan = {
  key: 'full' | 'focus' | 'ai-shelf-report-fixes' | 'ai-shelf-report';
  name: string;
  short: string;
  fit: string;
  terms: string;
  tagline: string;
  desc: string;
  items: string[];
  monthly: number;
  featured: boolean;
  label?: string;
  /** The 6 category version (AI Shelf Report, + Fixes and Focus). Full has one price, up to 6 categories. */
  six?: { key: string; monthly: number; terms: string };
};

const sixOf = (key: string, o: { six: { price: number; categories: number } }) => ({
  key: `${key}-6`,
  monthly: o.six.price,
  terms: `Month to month. Covers up to ${o.six.categories} product categories.`,
});

// Close the Gap, Focus then Full, shown after the AI Shelf Report plans. monthly is the one price, month to month. The same lines show on /close-the-gap,
// /pricing, /ai-search, the industry pages and /start: terms under the price, then the heading, the description and the list.
export const PROGRAM_SIZES: Plan[] = [
  {
    key: 'focus',
    name: FACTS.offers.focus.name,
    short: 'Focus',
    fit: FACTS.offers.focus.fit,
    terms: `Month to month. Covers up to ${FACTS.offers.focus.categories} product categories.`,
    tagline: 'I get you named for your core questions.',
    desc: `Core questions are what shoppers ask when they know what they need but haven't picked a brand yet, like "what's the best moisturizer for really dry, sensitive skin?" That's where most sales start, and where most brands aren't showing up. I set yours at kickoff from your top products and the needs they solve.`,
    items: [
      'The weekly AI Shelf Report, plus what I shipped each week and what it changed',
      'I make the fixes on your site myself: product data, structured data, wrong or conflicting facts, and product pages that answer what AI needs before it picks you',
      'Every month I add or update content on your site that answers the follow up questions AI asks shoppers about your products',
    ],
    monthly: FACTS.offers.focus.price,
    featured: false,
    six: sixOf('focus', FACTS.offers.focus),
  },
  {
    key: 'full',
    name: FACTS.offers.full.name,
    short: 'Full',
    fit: FACTS.offers.full.fit,
    terms: `Month to month. Covers up to ${FACTS.offers.full.categories} product categories.`,
    tagline: 'I get you named everywhere shoppers ask, and make that traffic buy.',
    desc: 'Core questions are where it starts. After that, shoppers compare brands, look for alternatives, buy gifts and check whether a brand is legit. Across the brands I work with, visitors from AI often convert at 2.6x the site average. Full gets you into those answers too, then makes sure those shoppers buy.',
    items: [
      'Everything in Focus',
      'New pages on your site every month for the questions after the core ones: comparisons with your competitors, alternatives to your competitors, gift questions and "is this brand legit"',
      'Conversion work on the pages AI sends shoppers to, tested and implemented by me',
      "A monthly AI revenue report, measured from referral data, a post purchase survey, and signals like direct traffic rising while search falls with visitors converting well above the rest, plus a short recorded video on what moved and what's next",
      'Same business day replies',
    ],
    monthly: FACTS.offers.full.price,
    featured: false,
  },
];

// The AI Shelf Report plans, the report then + Fixes (Recommended): the same weekly testing, for brands whose team makes the changes.
export const REPORT = {
  name: 'AI Shelf Report',
  path: '/ai-shelf-report',
  sample: '/samples/ai-shelf-weekly-sample.pdf',
  // The + Fixes sample: the same report plus the site readiness and schema audit and the 30 day fix list.
  sampleFixes: '/samples/ai-shelf-report-fixes-sample.pdf',
  sectionTitle: 'If your team makes the changes',
  sectionIntro:
    'The same weekly testing I run for Close the Gap clients, sent to your team. Month to month, cancel any time with 30 days notice.',
  sampleLabel: 'See a sample report',
  sampleFixesLabel: 'See a sample with the fix list',
  sampleCardLabel: 'See a sample report',
  moreLabel: 'More about the AI Shelf Report',
  // The one line under the Close the Gap cards where the plan block is compact.
  // The divider above the Close the Gap cards, wherever the plans show as a set.
  ctgDivider: 'Want me to make the fixes for you?',
  ctgDividerText:
    'Close the Gap is for teams without the developer time, the AI expertise or the capacity to make the changes every week. I make them myself, every month.',
  guarantee: "If any weekly report in your first month doesn't arrive, you don't pay for month 2.",
};

const REPORT_ITEMS = [
  'Every week I test what ChatGPT, Gemini and Google AI Mode recommend when real shoppers ask about what you sell, in each of your product categories',
  'Where you stand against your main competitors in each AI, and what changed since last week',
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
    tagline: 'See exactly where you stand in AI, every week.',
    desc: 'Every week you see who ChatGPT, Gemini and Google AI Mode recommend when shoppers ask about what you sell, where you stand against your competitors, and what changed.',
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
    tagline: 'Know where you stand, and exactly what to fix.',
    desc: 'The weekly AI Shelf Report, plus a fix list your team can apply straight away.',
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

/** Every monthly plan, in page order: Report, Report + Fixes, Focus, Full. */
export const ALL_PLANS: Plan[] = [...REPORT_PLANS, ...PROGRAM_SIZES];
export const isReportPlan = (p: Plan) => p.key.startsWith('ai-shelf-report');

// "Which plan fits": the four column comparison on /close-the-gap and /pricing, in ALL_PLANS order.
export const SIZE_COMPARE = {
  title: 'Which plan fits',
  rows: [
    ['Price', '$750/month, or $1,250 for 6 categories', '$1,000/month, or $1,500 for 6 categories', '$2,500/month, or $3,500 for 6 categories', '$5,000/month'],
    ['Product categories covered', 'Up to 3, or up to 6', 'Up to 3, or up to 6', 'Up to 3, or up to 6', 'Up to 6'],
    ['Weekly report: where you stand, what changed, competitors, sources and ChatGPT ads', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Fixes on your site', 'Not included', 'Weekly fix list for your team', 'Done by me', 'Done by me'],
    ['Named for your core questions', 'Tracked', 'Your team, from the fix list', 'Yes, done by me', 'Yes, done by me'],
    ["Monthly content that answers AI's follow up questions", 'No', 'No', 'Yes', 'Yes'],
    ['Comparison, alternatives, gift and "is it legit" pages', 'No', 'No', 'No', 'New pages every month'],
    ['Conversion work on the pages AI sends shoppers to', 'No', 'No', 'No', 'Yes, tested and implemented by me'],
    ['Monthly AI revenue report and video', 'No', 'No', 'No', 'Yes'],
    ['Replies', 'Within 2 business days', 'Within 2 business days', 'Within 2 business days', 'Same business day'],
  ],
  note: 'The AI Shelf Report shows where you stand. + Fixes tells your team exactly what to change. Focus gets you named for your core questions. Full gets you named everywhere shoppers ask, and makes that traffic buy.',
};

// The cancellation line, on /start and /welcome.
export const SIZE_TERMS = 'Month to month. Cancel any time with 30 days notice.';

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

// What happens after paying: on /start before the payment button, and on /welcome after checkout.
const AFTER_PAY_FIRST =
  'Within 1 business day, I send a Shopify collaborator request and a short email to confirm your product categories and your main competitors.';
const AFTER_PAY_AUDIT =
  'I start testing what ChatGPT, Gemini and Google AI Mode recommend in your categories, and reviewing how your site describes your products.';
// The guarantee on /start, which names the month 1 deliverables because that page doesn't list month 1.
export const startGuarantee = () =>
  "Month 1 delivery guarantee: If I don't deliver your first weekly reports and the first round of on site fixes in month 1, you don't pay for month 2. The guarantee covers these deliverables, not what AI says. No one controls AI answers.";
const CTG_THIRD = 'Your first weekly report arrives within your first week, and I start fixing what AI gets wrong about your products on your site.';
const REPORT_STEPS = [
  'Within 1 business day, I email you to confirm your product categories and your main competitors. No store access needed.',
  'I set up your questions and run your first tests in ChatGPT, Gemini and Google AI Mode.',
  'Your first weekly report arrives within your first week, then every week after that.',
];
export const AFTER_PAY = {
  full: [AFTER_PAY_FIRST, AFTER_PAY_AUDIT, CTG_THIRD],
  focus: [AFTER_PAY_FIRST, AFTER_PAY_AUDIT, CTG_THIRD],
  'ai-shelf-report': REPORT_STEPS,
  'ai-shelf-report-fixes': [...REPORT_STEPS.slice(0, 2), `${REPORT_STEPS[2]} Each one includes your fix list.`],
  audit: [
    'Within 1 business day, I send a Shopify collaborator request and ask for access to your email platform, analytics and subscription app.',
    'Your audit is back within 2 business days of getting access.',
    'You get a recorded video walking through every fix.',
  ],
};
// /welcome: where the payment links land. Lines with `by` change with the offer in the URL: focus, full, or
// both (no offer). Lines with `only: 'full'` show for full and both.
type ByOffer = { focus: string; full: string; both: string };
type WelcomeLine = { title: string; text: string | ByOffer | { report: string; fixes: string }; when?: string; only?: 'full' };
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
  `Thanks for starting ${name}. Here's exactly what happens over the next two weeks, and the few things I need from you. Your receipt is on its way from Stripe.`;
export const WELCOME = {
  program: {
    sub: {
      focus: welcomeSub('Close the Gap: Focus'),
      full: welcomeSub('Close the Gap: Full'),
      both: welcomeSub('Close the Gap'),
    } as ByOffer,
    timelineTitle: 'Your first month, step by step',
    timeline: [
      COLLAB_STEP,
      {
        when: 'Same email',
        title: 'Confirm your categories',
        text: "I'll confirm the product categories you entered at checkout, or suggest them if you left it blank, along with the lead product I'll track in each. Reply with any changes.",
      },
      {
        when: 'Week 1',
        title: 'I test your categories and review your site',
        text: 'I review your whole catalog the way AI reads it: product data, structured data, product pages, and the facts AI looks for before it recommends a product. Then I run the questions your shoppers ask through ChatGPT, Gemini and Google AI Mode, category by category, and record who gets recommended and why.',
      },
      {
        when: 'Week 1',
        title: 'Your first report',
        text: 'In your first week: where you stand in each AI, who is named instead and what gets fixed first. After that, a new report every week.',
      },
      {
        when: 'Month 1',
        title: 'The fixes start',
        text: {
          focus: 'I fix what AI gets wrong about your products, on your site, myself, and start the content that answers the follow up questions AI asks shoppers. Every fix in a category applies to every product in it.',
          full: 'I fix what AI gets wrong about your products, on your site, myself, and start the conversion work on the pages AI sends shoppers to. From month 2, I add new comparison, alternatives and gift pages every month. Every fix in a category applies to every product in it.',
          both: 'I fix what AI gets wrong about your products, on your site, myself. On Full, I also start the conversion work on the pages AI sends shoppers to, and from month 2 add new comparison, alternatives and gift pages every month. Every fix in a category applies to every product in it.',
        },
      },
      {
        when: 'Every month',
        title: 'Your AI revenue report and strategy video',
        text: 'Each month you get a report on the revenue AI is driving and a short recorded video on what moved, what\'s next, and what your team should approve.',
        only: 'full',
      },
    ] as WelcomeLine[],
    scope: {
      title: 'How your plan is scoped',
      text: 'Every fix covers your whole catalog. What the plan sets is how many product categories I test, and what I learn in each category is applied to every product in it.',
      by: {
        focus: 'Your plan covers up to 3 product categories.',
        full: 'Your plan covers up to 6 product categories.',
        both: 'Focus covers up to 3 product categories, or 6 on the 6 category plan. Full covers up to 6.',
      } as ByOffer,
      // Focus, 6 categories.
      six: 'Your plan covers up to 6 product categories.',
    },
    checklistIntro: "Here's the full list, so nothing surprises you.",
    checklist: [
      { text: 'Approve the Shopify collaborator request' },
      { text: `Google Analytics 4: add ${EMAIL} as a Viewer` },
      { text: `Google Search Console: add ${EMAIL} as a user` },
      { text: 'Confirm your categories and competitors' },
      { text: 'Access to your post purchase survey app, if you use one', only: 'full' as const },
    ],
    checklistNote: 'You can do all of this from the emails I send.',
    work: [
      {
        title: 'Updates by email and video',
        text: 'You get written reports and recorded videos you can watch when it suits you. No meetings to schedule.',
      },
      {
        title: 'Fast replies',
        text: {
          focus: 'Replies within 2 business days.',
          full: 'Same business day replies.',
          both: 'Same business day replies on Full, within 2 business days on Focus.',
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
      "If I don't deliver everything listed for month 1, you don't pay for month 2.",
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
        text: 'Your report arrives by email every week, to read when it suits you. No meetings to schedule.',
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
      "Month 1 delivery guarantee: if any weekly report in your first month doesn't arrive, you don't pay for month 2.",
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
};

// The AI Visibility Check, as an offer on /pricing.
export const CHECK_OFFER = {
  name: 'Gap report',
  summary: 'See how often ChatGPT recommends you and your top competitor, in about a minute.',
  note: 'Takes about a minute, no login.',
};

// Fit and terms, shown under the pricing cards. The structured data reuses these lines.
export const TERMS = {
  bestFit: `${PROGRAM.fit} ${PROGRAM.fitNote} The AI Shelf Report fits brands of any size with a team or developer who makes the changes. Brands under $50K a month should start with the AI Shelf Report, or the Full Store Audit for conversion.`,
  notFit:
    'You need paid ads management, one off development tasks, a brand new store with no traffic yet, or someone who guarantees a ChatGPT ranking. Stores not on Shopify get partial service.',
  start:
    'For Close the Gap: store collaborator access, your product categories and your main competitors. For the AI Shelf Report: your store, your product categories and your main competitors. No store access needed.',
  startProgram: 'Store collaborator access, your product categories and your main competitors.',
  who: 'You work with me directly. I do the work myself, with no handoff to a junior team or an offshore team. If something needs a specialist skill like photography, I tell you up front and either quote it or recommend someone you hire directly.',
  cancel: 'Yes. Every plan runs month to month. Cancel any time with 30 days written notice.',
  refunds: 'No refunds once a month has started.',
  guarantee: PROGRAM.guaranteeAll,
  ownership: 'You own all on site work once it is paid.',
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
  { q: "What's not included?", a: TERMS.scope },
];

export const STEPS = [
  {
    when: 'Step 1',
    title: 'See the gap',
    text: 'Get your gap report: your store against your top competitor, in about a minute. Then I send you a short video of your full gap.',
  },
  {
    when: 'Step 2',
    title: 'Close the gap',
    text: 'Fix what AI gets wrong on your site, get named for your core questions, then expand to every question shoppers ask.',
  },
  {
    when: 'Step 3',
    title: 'Watch it move',
    text: 'A report every week, so you always know where you stand.',
  },
];

export const CTA_LABEL = 'Get your gap report';
export const HEADER_CTA_LABEL = 'Get your gap report';
// The nav's button: the AI Shelf Report, the main offer.
export const NAV_CTA = { label: 'See the AI Shelf Report', href: '/ai-shelf-report' };
// Under every Start now button.
export const GAP_FIRST_LABEL = 'Get your gap report first';
// The text link that follows a See the AI Shelf Report button where a gap report button used to be.
export const CHECK_ALT_LABEL = 'Or run the AI Visibility Check';

// The one answer about calls, wherever it's asked.
export const CALL_ANSWER =
  "No. You get your gap report and a recorded video walking through it, and you can start straight from there. Everything after that happens by email and recorded video, so nothing waits on finding a time on everyone's calendar. If you'd still like to talk before starting, email me.";
export const CALL_FAQ = { q: 'Do we need a call to get started?', a: CALL_ANSWER };

const DIFF_ANSWER =
  "Every plan gets the same weekly report: where you stand in ChatGPT, Gemini and Google AI Mode against your competitors, what changed, what AI gets wrong, the sources it relied on and who's running ChatGPT ads under your shoppers' questions. The AI Shelf Report is just that report. + Fixes adds a weekly fix list for your team. Focus is where I do the work: I get you named for your core questions, the ones shoppers ask when they know what they need but haven't picked a brand. Full gets you named everywhere shoppers ask, with new comparison, alternatives and gift pages every month, conversion work on the pages AI sends shoppers to, and a monthly AI revenue report.";
const ONE_CATEGORY_FAQ = {
  q: 'I only sell one type of product. Which plan fits?',
  a: 'Any of them. A single category brand is fully covered on every plan at the 3 category price. The choice comes down to who makes the changes, and whether you want the extra pages and conversion work in Full.',
};
const MEASURE_ANSWER =
  "Tracked AI sales are a floor, not the total. Many shoppers who get a recommendation from AI type the site in directly or come back later, so their visit shows up as direct. So the monthly AI revenue report on Full combines referral data from the AI tools, your post purchase survey, and signals like direct traffic rising while search falls, with those visitors converting well above the rest.";
// Plans are scoped by category, not product count. On /pricing and /close-the-gap, and in their FAQPage data.
export const CATEGORY_FAQ = {
  q: 'Do I only get help on a few products?',
  a: 'No. Every fix covers your whole catalog. The plan sets how many product categories I test: up to 6 on Full, and 3 or 6 on the other plans. What I learn and fix in each category is applied to every product in it.',
};
// After CATEGORY_FAQ on /pricing and /ai-shelf-report.
export const MORE_CATEGORIES_FAQ = {
  q: 'What if we have more than 3 categories?',
  a: 'The AI Shelf Report, the AI Shelf Report + Fixes and Focus each come in a 6 category version: $1,250, $1,500 and $3,500 a month. Full covers up to 6 at $5,000. More than 6 categories gets a custom quote.',
};
const SIZE_FAQS = [
  IMPLEMENTATION_FAQ,
  { q: "What's the difference between the plans?", a: DIFF_ANSWER },
  CORE_QUESTIONS_FAQ,
  ONE_CATEGORY_FAQ,
  CATEGORY_FAQ,
  { q: 'How do you measure AI traffic when most of it shows up as direct?', a: MEASURE_ANSWER },
  {
    q: 'Which AI tools do you track?',
    a: "ChatGPT, Gemini and Google AI Mode, because that's where shoppers ask for product recommendations today. If shopping moves to another tool, the tracking moves with it.",
  },
];

const WHO_FOR = `Close the Gap is for Shopify brands doing about $50K a month and up, competing with brands their own size or a few times bigger. Under $50K a month, or if your team makes the changes, start with the AI Shelf Report. It isn't a fit if you need paid ads management, one off development tasks, a brand new store with no traffic yet, or someone who guarantees a ChatGPT ranking.`;
const GUARANTEE_ANSWER =
  "No one can. What I do guarantee: everything listed for month 1, or you don't pay for month 2, and honest numbers in every report.";

export const FAQS: { q: string; a: string; link?: { href: string; text: string } }[] = [
  {
    q: 'What is Close the Gap?',
    a: 'Ongoing monthly work for Shopify brands. I show you where your competitors beat you in ChatGPT, Gemini and Google AI Mode, category by category, fix what AI gets wrong on your site, get you named for your core questions, and send a report every week so you can see it move. On Full, I also build the pages that get you named everywhere shoppers ask, and make that traffic buy.',
  },
  IMPLEMENTATION_FAQ,
  { q: 'Do we need a call?', a: CALL_ANSWER },
  { q: 'Can you guarantee ChatGPT will recommend us?', a: GUARANTEE_ANSWER },
  { q: 'Who is it for?', a: WHO_FOR },
  { q: 'How do you measure AI traffic when most of it shows up as direct?', a: MEASURE_ANSWER },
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
  CALL_FAQ,
  {
    q: 'What does the gap report show?',
    a: "How often ChatGPT recommends you against your top competitor, for questions built from your best sellers, plus what AI says about your brand and whether it can read your store. Brands doing $50K a month or more also get a short recorded video of the full gap: how your top products compare with your competitors, roughly what it's worth each month, and which plan fits.",
  },
  {
    q: 'How do you estimate what the gap is worth?',
    a: "From your store's revenue, the share of shopping that now starts in AI, and how often each competitor gets recommended instead of you. It's always shown as an estimate, with the math.",
  },
  ...SIZE_FAQS,
  { q: 'What do you need from our team?', a: TERMS.startProgram },
  { q: 'Can you guarantee ChatGPT will recommend us?', a: GUARANTEE_ANSWER },
  {
    q: 'Do you get us placed on outside sites?',
    a: "No. Every weekly report shows which outside sources AI relied on and where you're missing, so your team can decide which ones to go after. My work is on your site, where you have full control and changes show fastest.",
  },
];

export const PRICING_FAQS = [
  CALL_FAQ,
  {
    q: 'Where should I start?',
    a: "With your gap report. It takes about a minute, no login, and shows how often ChatGPT recommends you against your top competitor. Brands doing $50K a month or more get a short video of the full gap and the plan that fits. If your team makes the changes, start with the AI Shelf Report. If you'd rather have every page of your store reviewed for conversion, that's the Full Store Audit.",
  },
  ...SIZE_FAQS.flatMap((f) => (f === CATEGORY_FAQ ? [f, MORE_CATEGORIES_FAQ] : [f])),
  {
    q: 'How do I pay?',
    a: 'Press Start now on the plan you want. You see what happens after you pay and the terms, and pay online. Questions first? Email me.',
  },
  {
    q: 'What does the month 1 guarantee cover?',
    a: TERMS.guarantee,
  },
  {
    q: 'Can you guarantee results?',
    a: 'No one controls AI answers. I measure how often each brand gets recommended for the questions your buyers ask, before and during the work, so you can see what moved.',
  },
  {
    q: 'How do I lock in 2026 pricing?',
    a: 'Start any monthly plan before January 1 and keep your monthly price for 12 months.',
  },
  {
    q: 'Can I start with the AI Shelf Report and upgrade later?',
    a: `Yes. ${UPGRADE_CREDIT}`,
  },
];

export const CHECK_FAQS = [
  {
    q: 'What happens after I submit?',
    a: "The gap report reads your store, asks ChatGPT the questions a shopper would ask about products like yours, and counts how often it recommends you and your competitor. Your results open on the page in about a minute, and a copy goes to your email. If your store does $50K a month or more, I follow up within 1 business day with a short video of your full gap and what it's worth.",
  },
  {
    q: 'Do I need a call?',
    a: 'No. You get the video by email and can start straight from it.',
  },
  {
    q: 'What do you do with my email?',
    a: 'Send your report and video. No newsletter unless you ask.',
  },
  {
    q: 'Does ChatGPT recommend my brand?',
    a: "The gap report asks questions built from your best sellers through OpenAI, using a smaller, faster OpenAI model with web search on. That shows how AI answers with live search, but it isn't the exact model a shopper gets in the ChatGPT app. Answers also vary by wording, person and day, so treat the result as a snapshot. Close the Gap tracks the lead product in each of your categories against your main competitors, question by question.",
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
    a: 'AI answers change with the exact wording, location, chat history and day. Close the Gap tests your products on the questions your buyers ask, with retests every week, to get a reliable picture.',
  },
  {
    q: 'Does it work for stores that are not on Shopify?',
    a: "It's built for Shopify. The product data and some page checks use Shopify's standard URLs, so other stores get partial results.",
  },
  {
    q: 'How do I improve my score?',
    a: "The three findings at the top of your report show where you're losing the most. Some gaps close quickly once they're found. Visibility takes longer, because it depends on what your store tells AI about each product and on the sources AI relies on for products like yours. Close the Gap works through all of it.",
  },
];

// Agencies page: AI search and CRO implementation partner, white label.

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
  FACTS.stats.products,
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
    text: 'A senior AI search and CRO specialist on payroll only works if the work is steady every single month.',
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
    price: '$2,500',
    unit: '/month',
    commit: 'Month to month',
    other: 'Full $5,000/month, up to 6 product categories. Focus $2,500/month, up to 3 product categories, or $3,500 for up to 6. Both run month to month, at the same prices brands pay.',
    summary: 'Same program, reported in your branding.',
    includes: [
      "Weekly testing of what AI recommends against your client's main competitors in each of their product categories",
      "I fix what AI gets wrong about your client's products on their site myself, on both plans",
      'On Full, new comparison, alternatives and gift pages every month, conversion work and a monthly AI revenue report',
      'Weekly reports in your branding on every plan',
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
