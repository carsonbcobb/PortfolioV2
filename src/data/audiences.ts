// Who each report and guide is for, and where it sends the reader. Every article (reports, guides and the article
// style pages) maps to one group here. The group fills in the two service blocks (ServiceBlock.astro), the one
// in body link the build adds (rehypeContextLink in astro.config.mjs) and the "Research behind this" list on each
// product area page. A new report needs one line in ARTICLE_GROUPS; the build fails when an article is missing.
// No imports: astro.config.mjs reads this file too.

export type GroupKey = 'korean' | 'international' | 'beauty' | 'food' | 'pet' | 'supplements' | 'apparel' | 'activewear' | 'ai' | 'conversion' | 'subscriptions';

export interface Group {
  /** [AUDIENCE] in the copy */
  audience: string;
  /** [DESTINATION]: the page the blocks and the in body link send the reader to */
  destination: string;
  /** Which copy the blocks use */
  kind: 'ai' | 'cro' | 'subscriptions';
  /** The words the in body link goes on, tried in order: the first pattern found in the copy gets the link,
   *  on its first match. Later patterns are fallbacks for articles that never use the first. */
  match: RegExp[];
}

export const GROUPS: Record<GroupKey, Group> = {
  korean: {
    audience: 'Korean skincare brands',
    destination: '/korean-skincare-brands',
    kind: 'ai',
    match: [/\b(Korean skincare brands?|Korean brands?|Korean skincare|K-beauty)\b/i, /\bKorean\b/],
  },
  international: {
    audience: 'international brands selling in the US',
    destination: '/ai-search-international-brands',
    kind: 'ai',
    match: [/\b(international brands?|brands? selling (in|into) the US|US shoppers)\b/i, /\b(Japanese|Australian|international)\b/i],
  },
  beauty: {
    audience: 'beauty and skincare brands',
    destination: '/beauty-skincare-brands',
    kind: 'ai',
    match: [/\b(beauty and skincare brands|beauty brands|skincare brands|beauty and skincare|skincare)\b/i, /\b(beauty|cosmetics)\b/i],
  },
  food: {
    audience: 'food and beverage brands',
    destination: '/food-beverage-brands',
    kind: 'ai',
    match: [/\b(food and (drink|beverage) brands|food and drink|food and beverage|food brands|drink brands)\b/i, /\b(food|drinks?|snacks?|coffee)\b/i],
  },
  pet: {
    audience: 'pet brands',
    destination: '/pet-brands',
    kind: 'ai',
    match: [/\b(pet brands|pet products|pet food|pet stores)\b/i, /\b(pets?|dogs?|cats?)\b/i],
  },
  supplements: {
    audience: 'supplement brands',
    destination: '/supplement-brands',
    kind: 'ai',
    match: [/\b(supplement brands|supplement stores|supplements)\b/i],
  },
  apparel: {
    audience: 'apparel brands',
    destination: '/apparel-brands',
    kind: 'ai',
    match: [/\b(apparel brands|apparel stores|apparel)\b/i, /\b(clothing|clothes)\b/i],
  },
  activewear: {
    audience: 'activewear brands',
    destination: '/activewear-brands',
    kind: 'ai',
    match: [/\b(activewear brands?|activewear)\b/i],
  },
  ai: {
    audience: 'Shopify brands',
    destination: '/ai-search',
    kind: 'ai',
    match: [
      /\b(AI search|recommended by (AI|ChatGPT)|AI recommends?|AI shopping|AI answers?)\b/i,
      /\b(AI assistants?|AI agents?|AI crawlers?|AI tools?)\b/i,
      /\b(Google AI Mode|ChatGPT|Gemini)\b/,
    ],
  },
  conversion: {
    audience: 'Shopify brands',
    destination: '/shopify-conversion-optimization',
    kind: 'cro',
    match: [
      /\b(conversion rates?|conversion|convert)\b/i,
      /\b(checkout|add to cart|abandon(ed|ment)?)\b/i,
      /\b(product pages?|sales|sale)\b/i,
    ],
  },
  subscriptions: {
    audience: 'Shopify brands with subscriptions',
    destination: '/shopify-subscriptions',
    kind: 'subscriptions',
    match: [/\b(subscription programs?|subscribe and save|subscriptions?)\b/i],
  },
};

/** Article slug (no leading slash) to its group. More specific wins: Korean skincare over beauty, beauty over AI search. */
export const ARTICLE_GROUPS: Record<string, GroupKey> = {
  // Korean skincare
  'reports/korean-skincare-ai-recommendations-us-2026': 'korean',
  // International brands selling in the US
  'reports/japanese-skincare-ai-recommendations-us-2026': 'international',
  'reports/australian-skincare-ai-recommendations-us-2026': 'international',
  'reports/which-agency-ai-recommends-international-brands-us-2026': 'international',
  // Product areas
  'reports/ai-search-beauty-brands-2026': 'beauty',
  'reports/ai-search-haircare-brands-2026': 'beauty',
  'reports/ai-search-food-beverage-brands-2026': 'food',
  'reports/ai-search-pet-brands-2026': 'pet',
  'reports/ai-search-supplement-brands-2026': 'supplements',
  'reports/ai-search-apparel-brands-2026': 'apparel',
  'reports/ai-search-activewear-brands-2026': 'activewear',
  // Subscriptions
  'reports/ai-subscription-prices-shopify-2026': 'subscriptions',
  'reports/shopify-subscription-benchmarks-2026': 'subscriptions',
  'reports/shopify-subscription-apps-ai-recommends-2026': 'subscriptions',
  'reports/shopify-subscription-app-pricing-2026': 'subscriptions',
  'state-of-shopify-subscriptions-2026': 'subscriptions',
  'recharge-vs-skio-vs-loop': 'subscriptions',
  'recharge-skio-acquisition': 'subscriptions',
  // Conversion: store benchmarks
  'reports/black-friday-discount-report-2026': 'conversion',
  'reports/holiday-readiness-report-2026': 'conversion',
  'reports/most-popular-shopify-themes-2026': 'conversion',
  'reports/shopify-ab-testing-tools-2026': 'conversion',
  'reports/shopify-about-pages-founder-2026': 'conversion',
  'reports/shopify-accessibility-overlays-2026': 'conversion',
  'reports/shopify-accessibility-statistics-2026': 'conversion',
  'reports/shopify-analytics-attribution-ai-traffic-2026': 'conversion',
  'reports/shopify-bnpl-loyalty-apps-2026': 'conversion',
  'reports/shopify-catalog-and-stock-report-2026': 'conversion',
  'reports/shopify-collection-filters-sorting-2026': 'conversion',
  'reports/shopify-cro-checklist-2026': 'conversion',
  'reports/shopify-homepage-page-weight-scripts-2026': 'conversion',
  'reports/shopify-image-loading-speed-2026': 'conversion',
  'reports/shopify-product-description-length-format-2026': 'conversion',
  'reports/shopify-product-page-benchmarks-2026': 'conversion',
  'reports/shopify-product-page-buy-box-2026': 'conversion',
  'reports/shopify-site-search-typos-2026': 'conversion',
  'reports/shopify-store-benchmarks-2026': 'conversion',
  'reports/shopify-store-pages-benchmarks-2026': 'conversion',
  'reports/shopify-tech-stack-report-2026': 'conversion',
  'reports/shopify-variant-picker-buttons-vs-dropdowns-2026': 'conversion',
  // AI search, general
  'reports/chatgpt-ads-shopping-answers-2026': 'ai',
  'reports/agentic-commerce-statistics-2026': 'ai',
  'reports/ai-crawler-access-shopify': 'ai',
  'reports/ai-referral-traffic-statistics-2026': 'ai',
  'reports/ai-search-benchmarks-shopify-2026': 'ai',
  'reports/ai-search-checklist-shopify-2026': 'ai',
  'reports/ai-search-ecommerce-whats-real': 'ai',
  'reports/ai-search-home-brands-2026': 'ai',
  'reports/ai-search-jewelry-brands-2026': 'ai',
  'reports/ai-search-baby-brands-2026': 'ai',
  'reports/ai-search-statistics-2026': 'ai',
  'reports/black-friday-ai-deals-2026': 'ai',
  'reports/chatgpt-follow-up-questions-shoppers-2026': 'ai',
  'reports/chatgpt-gemini-ai-mode-brand-overlap-2026': 'ai',
  'reports/chatgpt-shopping-statistics-2026': 'ai',
  'reports/chatgpt-vs-google-ai-mode-shopping-2026': 'ai',
  'reports/do-product-pages-answer-ai-shopper-questions': 'ai',
  'reports/does-ai-recommend-products-or-brands-2026': 'ai',
  'reports/does-llms-txt-do-anything': 'ai',
  'reports/does-schema-change-what-chatgpt-says': 'ai',
  'reports/duplicate-product-schema-ai-visibility': 'ai',
  'reports/geo-vs-seo-ecommerce-2026': 'ai',
  'reports/google-ai-mode-statistics-2026': 'ai',
  'reports/google-rankings-vs-ai-mode-2026': 'ai',
  'reports/how-ai-labels-products-best-for-2026': 'ai',
  'reports/how-chatgpt-chooses-products-2026': 'ai',
  'reports/how-gemini-chooses-products-2026': 'ai',
  'reports/how-google-ai-mode-chooses-products-2026': 'ai',
  'reports/how-many-brands-ai-recommends-2026': 'ai',
  'reports/how-often-ai-recommendations-change': 'ai',
  'reports/how-question-wording-changes-ai-recommendations': 'ai',
  'reports/ai-recommendations-repeat-reword-constraint-2026': 'ai',
  'reports/how-to-get-shopify-products-recommended-by-chatgpt': 'ai',
  'reports/naming-products-for-google-and-ai': 'ai',
  'reports/prices-in-ai-shopping-answers-2026': 'ai',
  'reports/shopify-agentic-commerce-readiness-2026': 'ai',
  'reports/shopify-agents-md-ai-agents-2026': 'ai',
  'reports/shopify-ai-readiness-index-2026': 'ai',
  'reports/shopify-apps-ai-recommends-2026': 'ai',
  'reports/shopify-blog-content-ai-search-2026': 'ai',
  'reports/shopify-brand-name-consistency-2026': 'ai',
  'reports/shopify-catalog-data-ai-shopping-2026': 'ai',
  'reports/shopify-comparison-pages-2026': 'ai',
  'reports/shopify-faq-pages-ai-search-2026': 'ai',
  'reports/shopify-gtin-product-identifiers-2026': 'ai',
  'reports/shopify-homepage-seo-basics-2026': 'ai',
  'reports/shopify-image-alt-text-2026': 'ai',
  'reports/shopify-international-hreflang-2026': 'ai',
  'reports/shopify-off-site-signals-2026': 'ai',
  'reports/shopify-organization-schema-2026': 'ai',
  'reports/shopify-product-data-depth-2026': 'ai',
  'reports/shopify-product-meta-descriptions-2026': 'ai',
  'reports/shopify-product-schema-completeness-2026': 'ai',
  'reports/shopify-product-type-tags-vendor-data-2026': 'ai',
  'reports/shopify-productgroup-variant-schema-2026': 'ai',
  'reports/shopify-review-apps-2026': 'ai',
  'reports/shopify-shipping-return-policy-schema-2026': 'ai',
  'reports/shopify-structured-data-gaps-2026': 'ai',
  'reports/sources-chatgpt-cites-2026': 'ai',
  'reports/star-ratings-reviews-ai-answers': 'ai',
  'reports/what-ai-gets-wrong-about-products-2026': 'ai',
  'reports/what-ai-named-shopify-brands-have-in-common-2026': 'ai',
  'reports/where-ai-sends-shoppers-2026': 'ai',
  'reports/who-ai-recommends-ai-search-agencies-shopify-2026': 'ai',
  'reports/who-chatgpt-recommends-2026': 'ai',
  'reports/why-ai-recommends-products-reasons-2026': 'ai',
  'guides/ai-search-optimization-cost-shopify': 'ai',
  'guides/hire-ai-search-specialist-shopify': 'ai',
  'guides/shopify-products-in-chatgpt-shopping': 'ai',
  'guides/why-chatgpt-recommends-my-competitor': 'ai',
  'agency-vs-fractional-head-of-ecommerce': 'ai',
};

/** Where a group's patterns land on a weak word, the exact words to put the in body link on instead. */
export const LINK_PHRASE: Record<string, string> = {
  'reports/shopify-analytics-attribution-ai-traffic-2026': 'traffic and revenue',
  'reports/shopify-site-search-typos-2026': 'a ready buyer',
  'reports/shopify-apps-ai-recommends-2026': 'AI often recommends',
  'reports/ai-recommendations-repeat-reword-constraint-2026': 'get a product recommended',
};

export const isArticle = (slug: string) => slug.replace(/^\//, '') in ARTICLE_GROUPS;

/** The article's group. Throws for an unmapped article, so a new report can't ship without its line above. */
export function groupOf(slug: string) {
  const key = ARTICLE_GROUPS[slug.replace(/^\//, '')];
  if (!key) throw new Error(`/${slug} has no group: add it to ARTICLE_GROUPS in src/data/audiences.ts`);
  return { key, ...GROUPS[key] };
}

/** The articles that send readers to a page, for its "Research behind this" list */
export const articlesFor = (destination: string) =>
  Object.entries(ARTICLE_GROUPS)
    .filter(([, key]) => GROUPS[key].destination === destination)
    .map(([slug]) => slug);

const PLANS = { label: 'See plans', href: '/pricing' };
// The general AI search group's link goes to the plans; the product area groups keep their own page.
const workWith = (g: Group) =>
  g.destination === '/ai-search' ? PLANS : { label: `See how I work with ${g.audience}`, href: g.destination };

/** Block A: the short line near the top. */
export function blockA(key: GroupKey) {
  const g = GROUPS[key];
  if (key === 'korean')
    return {
      text: "I'm Carson Cobb. I help Korean skincare brands get recommended by ChatGPT, Gemini and Google AI Mode when US shoppers ask, and win those sales on their own store instead of on a retailer's.",
      link: { label: 'See how I work with Korean skincare brands', href: g.destination },
    };
  if (g.kind === 'cro')
    return {
      text: "I'm Carson Cobb. I find and fix what stops Shopify shoppers from buying, and I get brands recommended by ChatGPT, Gemini and Google AI Mode.",
      link: { label: 'See how I work', href: g.destination },
    };
  if (g.kind === 'subscriptions')
    return {
      text: "I'm Carson Cobb. I've run subscription programs and migrations for Shopify brands on Recharge, Stay.ai and others, and I focus on getting more shoppers to subscribe and stay.",
      link: { label: 'See how I work', href: g.destination },
    };
  return {
    text: `I'm Carson Cobb. I help ${g.audience} turn more of their visitors into buyers, and get their products recommended by ChatGPT, Gemini and Google AI Mode.`,
    link: workWith(g),
  };
}

/** Block B: the landing section that ends the article. */
export function blockB(key: GroupKey) {
  const g = GROUPS[key];
  if (g.kind !== 'ai')
    return {
      title: 'Want more of your shoppers to buy?',
      body: 'This research comes from the same work I do every month for the Shopify brands I work with: finding what stops shoppers from buying, fixing it on the site myself, and testing what lifts conversion. I also make sure your products get recommended by ChatGPT, Gemini and Google AI Mode, since those shoppers convert well above the rest.',
      primary: PLANS,
      secondary: { label: 'See how I work', href: g.destination },
    };
  return {
    title: 'Want to be the brand AI recommends, and the store that gets the sale?',
    body:
      key === 'korean'
        ? "This research comes from the same testing I run every week for the brands I work with. When US shoppers ask AI which Korean skincare to buy, a few brands take almost every answer, and most of the product links send shoppers to retailers instead of the brand's own store. I work on both: getting your brand named, and getting that sale on your site."
        : 'This research comes from the same testing I run every week for the brands I work with. I check what ChatGPT, Gemini and Google AI Mode recommend when real shoppers ask about what you sell, fix what they get wrong about your products, and make sure the shoppers they send buy on your site.',
    primary: PLANS,
    secondary: g.destination === '/ai-search' ? { label: 'See how I do AI search', href: g.destination } : workWith(g),
  };
}
