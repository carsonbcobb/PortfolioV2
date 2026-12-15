// The homepage copy (sales page rebuild, December 2026). Every number is on /results or in a published report.
import type { LucideName } from './icons';

export const HERO = {
  eyebrow: 'Shopify conversion expert',
  h1: 'More sales from the traffic you already have.',
  sub: 'I find where your Shopify store is losing buyers and fix it myself. Then I make sure ChatGPT, Gemini and Google recommend you, so the traffic keeps growing too.',
  calcLink: 'What should your store be making? →',
  trust: ['7 years', '50+ Shopify stores', '$40M+ in client revenue supported'],
  chips: [
    { icon: 'cart' as LucideName, label: 'Conversion', before: '2.4%', after: '6.7%' },
    { icon: 'repeat' as LucideName, label: 'Subscribe opt in', before: '7%', after: '32%' },
    { icon: 'bot' as LucideName, label: 'ChatGPT mentions', before: '0%', after: '58%' },
  ],
  caption: 'Carson Cobb. I do the work myself.',
};

// before and after are the bar lengths; text is how each value is written.
export const RESULT_TILES = [
  {
    icon: 'cart' as LucideName,
    before: { v: 2.4, t: '2.4%' },
    after: { v: 6.7, t: '6.7%' },
    text: 'conversion rate for a health and wellness brand, nearly 3x the revenue from the same traffic',
  },
  {
    icon: 'repeat' as LucideName,
    before: { v: 7, t: '7%' },
    after: { v: 32, t: '32%' },
    text: 'subscription opt in after rebuilding subscribe and save',
  },
  {
    icon: 'gauge' as LucideName,
    before: { v: 7.9, t: '7.9s' },
    after: { v: 2.1, t: '2.1s' },
    text: 'mobile load time, conversion up 24%, paid for itself in 6 weeks',
  },
  {
    icon: 'bot' as LucideName,
    before: { v: 31, t: '31%' },
    after: { v: 74, t: '74%' },
    text: 'how often AI recommended a billion dollar health brand, AI referral traffic up 3.4x',
  },
];

export const LEAKS = {
  heading: 'Your store is leaking sales in two places.',
  cards: [
    {
      icon: 'store' as LucideName,
      label: 'On your site.',
      text: 'Shoppers land, hesitate and leave. The answer they needed was below the fold, the shipping cost showed up at checkout, or the page took too long on a phone. You paid for every one of those visits.',
      proof: 'Only 11% of 599 Shopify brand stores show a delivery estimate on the product page.',
      href: '/reports/shopify-cro-checklist-2026',
    },
    {
      icon: 'bot' as LucideName,
      label: 'Before they ever arrive.',
      text: "More shoppers now ask ChatGPT, Gemini or Google's AI what to buy. If AI recommends a competitor, that customer never reaches your store, and nothing in Shopify shows it happened.",
      proof: '77.6% of US shoppers have used AI to shop.',
      href: '/reports/ai-search-statistics-2026',
    },
  ],
  closer: "I fix both. The first one is usually worth more, so that's where I start.",
};

export const WHY = {
  heading: 'Why brands hire me instead of an agency.',
  cards: [
    {
      icon: 'award' as LucideName,
      title: 'Senior from day one.',
      text: '7 years and 50+ Shopify stores, from seed stage startups to billion dollar brands. No junior learning on your store.',
    },
    {
      icon: 'wrench' as LucideName,
      title: 'I fix it, not just flag it.',
      text: "You don't get a slide deck. I make the changes in your theme, test them and ship them.",
    },
    {
      icon: 'dollar' as LucideName,
      title: 'Every change is tied to revenue.',
      text: "I rank fixes by what they're costing you, so the biggest money gets fixed first.",
    },
    {
      icon: 'sparkles' as LucideName,
      title: 'AI recommends you, too.',
      text: "I make sure ChatGPT, Gemini and Google's AI describe your products correctly and pick you. Most CRO experts don't touch this.",
    },
    {
      icon: 'ghost' as LucideName,
      title: 'Ghost Revenue included.',
      text: 'My app reviews your store and checks sales and conversion every 6 hours between my work. A $149 a month value, included in every plan.',
    },
    {
      icon: 'unlock' as LucideName,
      title: 'No lock in.',
      text: "Month to month, with a set number of hours. If month one isn't delivered, month two is free.",
    },
  ],
};

export const GHOST = {
  eyebrow: 'Included in every plan',
  heading: "Your store gets watched even when I'm not in it.",
  body: "Every plan includes Ghost Revenue, the conversion app I built from 7 years of audits. It reviews every page on mobile and desktop, ranks what to fix by what it's costing you, and checks your sales and conversion every 6 hours. If something breaks on a Saturday, it catches it before Monday.",
  tiles: [
    { icon: 'devices' as LucideName, text: 'Every page reviewed on mobile and desktop' },
    { icon: 'listOrdered' as LucideName, text: 'Fixes ranked by revenue impact, with steps and copy' },
    { icon: 'activity' as LucideName, text: 'Sales and conversion checked every 6 hours' },
    { icon: 'message' as LucideName, text: 'Ask it anything about your store' },
  ],
  badge: '$149 a month value, $0 on any plan',
  link: { text: 'See Ghost Revenue →', href: 'https://ghostrevenue.co/app/' },
};

// The case notes: the same three cases, each with a mini visual of its result.
import { CASE_NOTES } from './v2copy';
export const CASES = [
  { chip: 'Subscriptions', icon: 'repeat' as LucideName, viz: { before: { v: 7, t: '7%' }, after: { v: 32, t: '32%' }, caption: 'Subscribe and save opt in' } },
  { chip: 'Speed', icon: 'gauge' as LucideName, viz: { before: { v: 7.9, t: '7.9s' }, after: { v: 2.1, t: '2.1s' }, caption: 'Mobile load time' } },
  { chip: 'AI search', icon: 'bot' as LucideName, viz: { before: { v: 31, t: '31%' }, after: { v: 74, t: '74%' }, caption: 'AI mention rate' } },
].map((c, i) => ({ ...c, found: CASE_NOTES[i].found, fixed: CASE_NOTES[i].fixed, result: CASE_NOTES[i].result }));

export const TIMELINE = {
  heading: 'How the first 30 days go.',
  steps: [
    {
      title: 'Find the leaks',
      time: 'Week 1',
      text: "I go through your store on mobile and desktop, your analytics and what AI says about you. You get a ranked list of leaks with what each one is costing you.",
    },
    {
      title: 'Fix the biggest first',
      time: 'Weeks 2 to 4',
      text: 'I build fixes on a draft copy of your theme. You approve, I publish. Everything is version controlled, so nothing is ever lost.',
    },
    {
      title: 'Compound every month',
      time: 'Ongoing',
      text: 'New fixes, A/B tests and AI checks every month, plus a short recap of what shipped, what it changed and the hours used.',
    },
  ],
  guarantee: { title: 'Month 1 delivery guarantee', text: "If I don't deliver month one, month two is free." },
};

export const RESEARCH = {
  eyebrow: 'Original research',
  heading: "I don't guess. I test it, then publish the numbers.",
  body: "Every month I run my own studies on real Shopify stores and live AI answers. It's how I know what actually moves sales and recommendations, and it's why my fixes aren't based on opinions.",
  counters: [
    { big: '617', small: 'Shopify stores checked' },
    { big: '599', small: 'stores scored on conversion basics' },
    { big: '48', small: 'buyer questions tested in three AI engines' },
  ],
  featured: [
    {
      href: '/reports/ai-search-statistics-2026',
      stat: '77.6%',
      title: 'AI search statistics 2026',
      text: 'of US shoppers used AI to shop',
    },
    {
      href: '/reports/chatgpt-gemini-ai-mode-brand-overlap-2026',
      stat: '23%',
      title: 'ChatGPT vs Gemini vs Google AI Mode',
      text: 'They agreed on only 23% of brands',
    },
    {
      href: '/reports/shopify-cro-checklist-2026',
      stat: '11%',
      title: 'The Shopify CRO checklist',
      text: 'Only 11% show a delivery estimate',
    },
  ],
  link: { text: 'See all research →', href: '/reports' },
};

export const PRICING_HEAD = {
  heading: 'Plans from $1,500 a month.',
  sub: 'Month to month. A set number of hours. Month 1 delivery guarantee. Ghost Revenue included.',
};

export const WHO = {
  heading: 'You work with me. Directly.',
  paras: [
    "I'm Carson Cobb. For 7 years I've been the person brands bring in when the store should be selling more than it is.",
    "I've led a team of designers and developers, run conversion in house, managed accounts at a growth agency and rebuilt stores from scratch. At one supplement brand, affiliates drove 85% of revenue, and the company tripled in size while I ran its site, landing pages and affiliate tech.",
    'Today I run stores end to end for growing brands. I find the leaks, fix them myself and keep AI recommending you, with nobody in between.',
  ],
  creds: [
    { icon: 'clock' as LucideName, text: '7 years in Shopify' },
    { icon: 'store' as LucideName, text: '50+ stores' },
    { icon: 'trendingUp' as LucideName, text: '$40M+ revenue supported' },
    { icon: 'layers' as LucideName, text: '15+ industries' },
    { icon: 'book' as LucideName, text: 'Original research published monthly' },
  ],
  where: 'Based in California. Working with brands worldwide.',
};

export const FAQ_HEAD = 'What brands ask before they start.';
export const FAQS = [
  {
    q: 'Why hire one expert instead of an agency?',
    a: 'You get the senior person doing the work, not an account manager passing notes to a junior developer. Decisions happen in days, nothing gets lost in handoffs, and you pay for work, not overhead. For stores under about $200K a month, that usually means faster results for less.',
  },
  {
    q: 'What do I actually get in the first month?',
    a: 'A ranked list of the leaks costing you the most, with fixes for the biggest ones built and shipped by me. You also get Ghost Revenue installed and watching your store, and a recap of what shipped and what it changed.',
  },
  {
    q: 'How fast will I see results?',
    a: 'Most stores see the first fixes live within two weeks. Conversion changes usually show in your numbers within 30 days. AI recommendations typically move within 60 to 90 days.',
  },
  {
    q: "What if it doesn't work?",
    a: "If I don't deliver month one, month two is free. Plans are month to month with 30 days written notice, so you're never locked in.",
  },
  {
    q: 'Do you need access to my store?',
    a: 'Yes, a standard Shopify collaborator invite. I build every change on a draft copy of your theme, you approve it before it goes live, and everything is version controlled so any change can be rolled back.',
  },
  {
    q: 'What is Ghost Revenue, and why is it included?',
    a: "It's the conversion app I built from years of running audits. It reviews your pages, ranks fixes by impact and checks your sales and conversion every 6 hours. It's a $149 a month value, included in every plan so your store is watched between my work.",
  },
  {
    q: 'Can you get my products recommended by ChatGPT?',
    a: "Yes. I fix what AI reads about your products on your site and beyond, then track how often ChatGPT, Gemini and Google's AI recommend you against your competitors. One wellness brand went from never mentioned to recommended in 58% of its buyers' questions in 90 days.",
  },
  {
    q: "What if you're out sick or on vacation?",
    a: 'Your work lives in version control and a shared task list, not in my head. Unused hours roll over to the next month, and Ghost Revenue keeps watching your store either way.',
  },
  {
    q: 'How much does Shopify conversion optimization cost?',
    a: 'My plans are $1,500, $2,500 or $5,000 a month for a set number of hours, or you can start with a $300 Quick Audit. Use the calculator above to see what a lift is worth at your traffic.',
  },
];
