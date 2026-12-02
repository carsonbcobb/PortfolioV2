// The single source of truth for who Carson is, what he sells and the numbers behind the work.
// site.ts, schema.ts, llms.txt, llms-full.txt and the page templates read from here. Markdown copy can't
// import it, so markdown repeats these lines word for word; scripts/check-terms.mjs fails the build when the
// built site carries an old variant (old prices, old role lines, retired positioning).

export const FACTS = {
  name: 'Carson Cobb',
  role: 'Independent AI search and CRO specialist for Shopify brands',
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
  // Who does the work, per tier. Match the plan cards: on both plans Carson fixes the site himself; Full adds conversion work.
  implementation: {
    headline: 'I do the work myself.',
    what: 'I write the structured data, edit the Shopify theme, restructure the product data and ship the fixes, with your sign off before anything goes live.',
    focus: 'On Close the Gap: Focus, I fix what AI gets wrong about your products on your site myself, and add the content that answers the follow up questions AI asks shoppers.',
    full: 'On Full, I also build the comparison, alternatives and gift pages, and test and implement conversion work on the pages AI sends shoppers to.',
    fixes: 'On the AI Shelf Report + Fixes, I write the fix list and your team ships it.',
    audit: 'The Full Store Audit is a ranked list of conversion fixes, walked through on video, for your team to ship.',
  },
  // The same, in the third person, for llms.txt and the JSON-LD.
  implementationThird: [
    'Carson does the work himself. He writes the structured data, edits the Shopify theme, restructures the product data and ships the fixes, with the client\'s sign off before anything goes live.',
    'On Close the Gap: Focus, he fixes what AI gets wrong about the brand\'s products on its site himself, and adds the content that answers the follow up questions AI asks shoppers, to get the brand named for its core questions.',
    'On Full, he also builds new comparison, alternatives and gift pages every month, and tests and implements conversion work on the pages AI sends shoppers to.',
    'On the AI Shelf Report + Fixes, he writes a weekly fix list and the brand\'s team ships it.',
    'The Full Store Audit is a ranked list of conversion fixes, walked through on video, for the brand\'s team to ship.',
  ],
  offers: {
    report: {
      name: 'AI Shelf Report',
      price: 1000,
      billing: 'month to month, cancel with 30 days notice',
      fit: 'For brands with a team or developer who makes the changes, and brands under $50K a month',
      categories: 3,
      // The 6 category version: same plan, more categories tested.
      six: { price: 1500, categories: 6 },
    },
    reportFixes: {
      name: 'AI Shelf Report + Fixes',
      price: 1500,
      billing: 'month to month, cancel with 30 days notice',
      fit: 'For brands with a team or developer who makes the changes',
      categories: 3,
      // The 6 category version: same plan, more categories tested.
      six: { price: 2000, categories: 6 },
    },
    focus: {
      name: 'Close the Gap: Focus',
      price: 2500,
      billing: 'month to month, cancel with 30 days notice',
      fit: 'For brands doing about $50K to $150K a month',
      categories: 3,
      // The 6 category version: same plan, more categories tested.
      six: { price: 3500, categories: 6 },
    },
    full: {
      name: 'Close the Gap: Full',
      price: 5000,
      billing: 'month to month, cancel with 30 days notice',
      fit: 'For brands doing about $150K a month and up',
      categories: 6,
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
    'AI search optimization',
    'Generative engine optimization',
    'Answer engine optimization',
    'Shopify structured data',
    'JSON-LD',
    'Conversion rate optimization',
    'A/B testing',
    'Shopify development',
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
export const FACTS_SENTENCE = `${FACTS.name} is an independent AI search and CRO specialist for Shopify brands, with ${FACTS.experience}.`;

/** The Person and business description in the JSON-LD and the llms.txt summary. */
export const FACTS_DESCRIPTION = `${FACTS_SENTENCE} He gets Shopify brands recommended by ChatGPT, Gemini and Google AI Mode, then makes sure the shoppers AI sends actually buy. He does the work himself: structured data, theme changes, product data and conversion work, with the client's sign off before anything goes live. ${FACTS.location.serves} He works with Shopify brands in every product category.`;

/** The implementation statement, per tier, as one paragraph. */
export const IMPLEMENTATION_TEXT = `${FACTS.implementation.headline} ${FACTS.implementation.what} ${FACTS.implementation.focus} ${FACTS.implementation.full}`;

export const IMPLEMENTATION_FAQ = {
  q: 'Do you implement the changes or just give recommendations?',
  a: `On Close the Gap, I implement them. On both Close the Gap plans, I fix what AI gets wrong about your products on your site myself: the structured data, the Shopify theme, the product data and the content that answers the questions AI asks shoppers, once your team signs off. On Full, I also build new comparison, alternatives and gift pages, and test and implement conversion work on the pages AI sends shoppers to. On the AI Shelf Report + Fixes, you get a weekly fix list written so your team can apply it directly. The Full Store Audit is a list of conversion fixes, ranked by what each is worth and walked through on video.`,
};
