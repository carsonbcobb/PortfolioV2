// The single source of truth for who Carson is, what he sells and the numbers behind the work.
// site.ts, schema.ts, llms.txt, llms-full.txt and the page templates read from here. Markdown copy can't
// import it, so markdown repeats these lines word for word; scripts/check-terms.mjs fails the build when the
// built site carries an old variant (old prices, old role lines, retired positioning).

export const FACTS = {
  name: 'Carson Cobb',
  role: 'Independent Shopify CRO and AI search specialist',
  location: {
    text: 'California, United States',
    region: 'CA',
    country: 'US',
    serves: 'Based in California. Working remotely with Shopify brands anywhere.',
  },
  experience: '6+ years of Shopify development and conversion work',
  /** Product areas, always as examples, never as a specialty. */
  categories: 'supplements, skincare, food, apparel, travel and more',
  abTesting: "I've run A/B tests for DTC brands for six years.",
  // Who does the work. Match the plan cards: on every Close the Gap plan Carson does the work himself.
  implementation: {
    headline: 'I do the work myself.',
    what: 'I edit the Shopify theme, rebuild the product pages, fix the cart, restructure the product data and write the structured data, with your sign off before anything goes live.',
    plans:
      'Every Close the Gap plan covers both leaks: the pages that lose shoppers, and the product facts that stop AI from recommending you. Boost Sales adds an ongoing roadmap with A/B tests, and content that gets you recommended for your core shopper questions. Maximize Sales adds development, subscriptions, email flows and new landing pages.',
    fixes: 'On the AI Shelf Report + Fixes, I write the fix list and your team ships it.',
    audit: 'The Full Store Audit is a ranked list of conversion fixes, walked through on video, for your team to ship.',
  },
  // The same, in the third person, for llms.txt and the JSON-LD.
  implementationThird: [
    "Carson does the work himself. He edits the Shopify theme, rebuilds product pages, fixes the cart, restructures product data and writes the structured data, with the client's sign off before anything goes live.",
    'On Close the Gap: Fix the Leaks, he finds and fixes the biggest conversion leaks every month, and fixes what stops AI from recommending the products.',
    'On Close the Gap: Boost Sales, he also runs an ongoing conversion roadmap with A/B tests, gets the brand recommended for its core shopper questions, and sends the weekly AI Shelf Report.',
    'On Close the Gap: Maximize Sales, he works on the whole store: development, subscriptions, email flows, new landing pages and a continuous testing program.',
    "On the AI Shelf Report + Fixes, he writes a weekly fix list and the brand's team ships it.",
    "The Full Store Audit is a ranked list of conversion fixes, walked through on video, for the brand's team to ship.",
  ],
  offers: {
    // Close the Gap: three monthly plans, each covering the whole store. hours is the work included each month.
    fixTheLeaks: {
      name: 'Close the Gap: Fix the Leaks',
      price: 1500,
      hours: 12,
      fit: 'For brands doing about $25K to $75K a month',
    },
    boostSales: {
      name: 'Close the Gap: Boost Sales',
      price: 2500,
      hours: 20,
      fit: 'For brands doing about $75K to $200K a month',
    },
    maximizeSales: {
      name: 'Close the Gap: Maximize Sales',
      price: 5000,
      hours: 40,
      fit: 'For brands doing about $200K a month and up',
    },
    /** Work past the month's plan hours, in dollars an hour */
    extraHour: 125,
    report: {
      name: 'AI Shelf Report',
      price: 750,
      billing: 'month to month, cancel with 30 days notice',
      fit: 'For brands that only want to see where they stand in AI',
      categories: 3,
      // The 6 category version: same plan, more categories tested.
      six: { price: 1250, categories: 6 },
    },
    reportFixes: {
      name: 'AI Shelf Report + Fixes',
      price: 1000,
      billing: 'month to month, cancel with 30 days notice',
      fit: 'For brands with a team or developer who makes the changes',
      categories: 3,
      // The 6 category version: same plan, more categories tested.
      six: { price: 1500, categories: 6 },
    },
    audit: {
      name: 'Full Store Audit',
      price: 1997,
      billing: 'one time',
      fit: 'A one time conversion audit, not an AI search product',
    },
  },
  // The canonical stats, exactly as /results shows them. No other version anywhere.
  stats: {
    aiProjects: { value: '50+', label: 'AI search projects' },
    aiSites: { value: '30+', label: 'sites optimized for AI search' },
    products: { value: '4,000+', label: 'products restructured with machine readable attributes' },
    stores: { value: '50+', label: 'Shopify stores built, rebuilt or run' },
    revenue: { value: '$40M+', label: 'in client revenue supported' },
    lift: { value: '2.1x', label: 'average conversion lift on rebuilt pages' },
  },
  knowsAbout: [
    'Conversion rate optimization',
    'A/B testing',
    'Shopify development',
    'AI search optimization',
    'Generative engine optimization',
    'Answer engine optimization',
    'Shopify structured data',
    'JSON-LD',
    'Ecommerce subscriptions',
  ],
  profiles: {
    linkedin: 'https://www.linkedin.com/in/carsoncobb/',
    linkedinCompany: 'https://www.linkedin.com/company/carsoncobb',
    // Placeholder: paste Carson's Upwork profile URL here. Left empty, it stays out of sameAs.
    upwork: '',
    // Ghost Revenue, the company Carson founded (named on /about). Kept in sameAs for that reason.
    ghostRevenue: 'https://ghostrevenue.co',
  },
};

const s = FACTS.stats;
export const stat = (k: keyof typeof FACTS.stats) => `${s[k].value} ${s[k].label}`;

/** One sentence: who Carson is. Used in the footer, schema, llms.txt and author lines. */
export const FACTS_SENTENCE = `${FACTS.name} is an independent Shopify CRO and AI search specialist, with ${FACTS.experience}.`;

/** The Person and business description in the JSON-LD and the llms.txt summary. */
export const FACTS_DESCRIPTION = `${FACTS_SENTENCE} He turns Shopify stores into conversion machines AI recommends: more of the shoppers who land on the store buy, and ChatGPT, Gemini and Google AI Mode recommend its products. He does the work himself: theme changes, product pages, cart, testing, product data and structured data, with the client's sign off before anything goes live. ${FACTS.location.serves} He works with Shopify brands in every product category.`;

/** The implementation statement as one paragraph. */
export const IMPLEMENTATION_TEXT = `${FACTS.implementation.headline} ${FACTS.implementation.what} ${FACTS.implementation.plans}`;

export const IMPLEMENTATION_FAQ = {
  q: 'Do you implement the changes or just give recommendations?',
  a: 'On Close the Gap, I implement them. On all three plans I make the changes on your store myself, once you sign off: product pages, the cart, offers, mobile and speed, and the product data and structured data AI reads. On the AI Shelf Report + Fixes, you get a weekly fix list written so your own team can apply it directly. The Full Store Audit is a list of conversion fixes, ranked by what each is worth and walked through on video.',
};
