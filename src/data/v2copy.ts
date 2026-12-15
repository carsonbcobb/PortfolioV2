import { LUCIDE } from './icons';
// Copy for the v2 layout (December 2026): the homepage sections, the case notes, the closing call to action and
// the pricing teaser. Every number here is on /results (src/content/results.md and AI_CASES in site.ts).
import { FACTS } from './facts';
import { FULL_AUDIT, REPORT_PLANS } from './site';

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

// The trust row under the home hero.
export const TRUST = [
  '7+ years in Shopify',
  `${FACTS.stats.stores.value} stores built, rebuilt or run`,
  `${FACTS.stats.revenue.value} client revenue supported`,
];

// The three floating chips on the home hero photo. On phones only the last one shows.
export const HERO_CHIPS = [
  { big: '2.4% → 6.7%', small: 'conversion rate' },
  { big: '7% → 32%', small: 'subscription opt in' },
  { big: '0% → 58%', small: 'ChatGPT recommendations' },
];

// The results band under the home hero.
export const RESULTS_BAND = [
  { big: '2.4% → 6.7%', small: 'Conversion rate for a health and wellness brand' },
  { big: '7% → 32%', small: 'Subscription opt in, more than 4x the customers choosing subscribe and save' },
  { big: '+212%', small: 'Revenue from AI referred visitors in 4 months' },
  { big: '7.9s → 2.1s', small: 'Mobile load time after a rebuild that lifted conversion 24%' },
];
export const RESULTS_DISCLAIMER = 'Past client outcomes, shown as examples. Not a guarantee of results for any other store.';

// Icons: simple line icons, drawn at 22px in the icon cards.
export const ICONS = {
  ...LUCIDE,
  person: LUCIDE.user,
  bolt: LUCIDE.zap,
  growth: LUCIDE.trendingUp,
  shield: LUCIDE.shieldCheck,
  chart: LUCIDE.barChart,
  doc: LUCIDE.fileText,
};
export type IconName = keyof typeof ICONS;

export const WHY_ONE = {
  eyebrow: 'Why brands hire me',
  heading: 'Senior work without the agency layers.',
  cards: [
    {
      icon: 'person' as IconName,
      title: 'You talk to the person doing the work.',
      text: 'No account manager relaying messages. The person who finds the problem is the one who fixes it.',
    },
    {
      icon: 'bolt' as IconName,
      title: 'Decisions in days, not sprints.',
      text: 'No handoffs, no approval chains. A fix you approve on Monday can be live that week.',
    },
    {
      icon: 'growth' as IconName,
      title: 'Built for growing brands.',
      text: "Plans from $1,500 a month, month to month, with a set number of hours so you always know what you're getting.",
    },
  ],
};

export const TWO_LEAKS = {
  eyebrow: 'Where sales go missing',
  heading: 'Your store loses sales in two places.',
  cards: [
    {
      icon: 'chart' as IconName,
      title: 'Shoppers who land and leave.',
      text: "You already paid for these visitors. They open a product page on a phone, can't find the answer or the offer, and go.",
      link: { href: '/shopify-conversion-optimization', text: 'How I fix conversion' },
    },
    {
      icon: 'search' as IconName,
      title: 'Shoppers who never arrive.',
      text: "They asked ChatGPT, Gemini or Google's AI what to buy, and it named a competitor.",
      link: { href: '/ai-search', text: 'How I get you recommended' },
    },
  ],
};

export type CaseNote = { tag?: string; found: string; fixed: string; result: string };

export const CASE_NOTES: CaseNote[] = [
  {
    tag: 'Subscriptions',
    found: 'Subscribe and save was a checkbox under Add to cart, with the price shown twice.',
    fixed: 'I rebuilt it as a selector above the button, with one price, subscribe selected by default and a stronger discount.',
    result: 'Opt in from 7% to 32%.',
  },
  {
    tag: 'Speed',
    found: 'The mobile product page took 7.9 seconds to load, mostly app scripts nobody used.',
    fixed: "I rebuilt the theme and cut every script that wasn't earning its weight.",
    result: '2.1 seconds, conversion up 24%, paid for itself in 6 weeks.',
  },
  {
    tag: 'AI search',
    found: 'AI described the products wrong because the site, the review app and retailers all said different things.',
    fixed: 'I built one clean, consistent set of product data across hundreds of products.',
    result: 'Mention rate from 31% to 74%, AI referral traffic up 3.4x.',
  },
];

export const HOW_I_WORK = {
  eyebrow: 'How I work',
  heading: 'Find the leaks. Fix them. Build on it.',
  steps: [
    {
      icon: 'search' as IconName,
      title: 'A full breakdown in week one.',
      text: 'Every page that drives revenue, reviewed on a phone the way a first time buyer sees it, plus what AI says about you. Each leak is ranked by what it costs.',
    },
    {
      icon: 'wrench' as IconName,
      title: 'I fix the biggest leaks first.',
      text: 'Product pages, cart, offers, speed and the product data AI reads. Built on a duplicate theme, live only after you approve it.',
    },
    {
      icon: 'repeat' as IconName,
      title: 'Every month, more of what works.',
      text: "I test what isn't obvious, keep what sells and show you what shipped and what it did.",
    },
  ],
};

export const PRICING_TEASER = {
  eyebrow: 'Pricing',
  heading: 'Plans from $1,500 a month.',
  sub: 'Month to month. A set number of hours. Month one delivered, or month two is free.',
  other: [
    { href: '/start?offer=quick-conversion-audit', text: 'Quick Conversion Audit, $300 one time' },
    { href: '/full-store-audit', text: `Full Store Audit, ${usd(FULL_AUDIT.price)} one time` },
    { href: '/ai-shelf-report#ai-shelf-report-fixes', text: `AI Shelf Report + Fixes from ${usd(REPORT_PLANS[1].monthly)} a month` },
    { href: '/ai-shelf-report', text: `AI Shelf Report from ${usd(REPORT_PLANS[0].monthly)} a month` },
    { href: '/ai-visibility-check', text: 'Gap report, takes a minute' },
  ],
};

export const ABOUT_HOME = {
  eyebrow: "Who you'll work with",
  heading: 'Carson Cobb',
  text: "I've spent 7+ years in Shopify conversion and development, from seed stage startups to billion dollar brands, and the last two getting brands recommended by AI. I edit the theme, rebuild the pages and write the product data myself, so nothing gets lost in a handoff.",
  where: 'Based in California. Working with Shopify brands anywhere.',
};

// Three report cards above the home FAQ.
export const HOME_RESEARCH = [
  {
    href: '/reports/ai-search-statistics-2026',
    title: 'AI search statistics 2026',
    text: '77.6% of US shoppers used AI to shop, and AI traffic to retail converted 90% better.',
  },
  {
    href: '/reports/chatgpt-gemini-ai-mode-brand-overlap-2026',
    title: 'ChatGPT vs Gemini vs Google AI Mode',
    text: 'Asked the same 48 buyer questions, they agreed on only 23% of brands.',
  },
  {
    href: '/reports/shopify-cro-checklist-2026',
    title: 'The Shopify CRO checklist',
    text: 'Pass rates from 599 brand stores: only 11% show a delivery estimate.',
  },
];

export const HOME_FAQ_HEAD = { eyebrow: 'Questions', heading: 'What brands ask before they start.' };

export const HOME_FAQS = [
  {
    q: 'Why hire one expert instead of a Shopify agency?',
    a: 'You work directly with the person doing the work, so nothing gets lost between an account manager and a junior developer. For brands under about $200K a month, that usually means faster results for less money.',
  },
  {
    q: 'How much does Shopify conversion optimization cost?',
    a: 'My plans are $1,500, $2,500 or $5,000 a month with 12 to 40 hours of work. Agency CRO programs commonly run $3,000 to $10,000 a month, often for testing alone.',
  },
  {
    q: "What if you're out sick or on vacation?",
    a: 'Every store has a documented breakdown and plan, version history on every change, and the Ghost Revenue app watching sales every 6 hours. Nothing about your store lives only in my head, and you hear from me before any planned time off.',
  },
  {
    q: 'How fast will I see results?',
    a: 'The first fixes ship in month one. Clear conversion fixes usually show in your numbers within weeks, while tests and AI recommendations take longer to read.',
  },
  {
    q: 'Can you get my products recommended by ChatGPT?',
    a: "It's part of every plan. I rebuild the product data and pages AI reads. No one can guarantee an AI answer, but one wellness startup went from 0% to 58% of its buyers' questions within 90 days.",
  },
  {
    q: 'Is there a contract?',
    a: 'No. Month to month with 30 days written notice. Month one delivered, or month two is free.',
  },
];

// The closing call to action on the homepage and every inner page.
export const CLOSING = {
  heading: 'Every month you wait, the same leaks cost you the same sales.',
  sub: 'Pick a plan and I start the day after payment. Month one delivered, or month two is free.',
};
// AI search pages only.
export const CLOSING_AI = {
  heading: 'See who ChatGPT recommends instead of you.',
  sub: "Free, and it takes a minute. Then I'll fix what's keeping you out of the answer.",
};
// The second button wherever the CRO call to action shows.
export const QUICK_START = { label: 'Start with a $300 Quick Audit', href: '/start?offer=quick-conversion-audit' };


// The footer line about Carson.
export const FOOTER_BIO =
  'Carson Cobb runs Shopify stores for growing brands: conversion, retention and AI search, done by the person who finds the problem.';
