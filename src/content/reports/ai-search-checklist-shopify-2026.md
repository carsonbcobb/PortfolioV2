---
title: "AI Search Checklist for Shopify 2026: 31 Checks, 617 Stores"
description: "99% of 617 Shopify brand stores allow AI crawlers, but only 23% put a GTIN in product data and 11% list return terms. 31 checks with pass rates and fixes."
slug: "/reports/ai-search-checklist-shopify-2026"
h1: "The AI search checklist for Shopify, with pass rates from 617 stores"
answer: "The AI search checklist for Shopify covers access, brand data, product structured data, product page content, catalog and publishing, and measurement. In my November 2026 check of 617 Shopify brand stores, 99% allowed the major AI crawlers and 97% had agents.md, but only 3% had rewritten agents.md, 23% of product pages with Product data had a GTIN, 11% had return or shipping terms, and 38% of product pages said who the product is for. The checks with the lowest pass rates are where a store can stand out."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "What should a Shopify store check for AI search?"
    answer: "Access (AI search crawlers allowed, agent files on), brand data (Organization with a description and profiles), product structured data (one complete Product block with GTIN, variants and policies), product page content (who it's for, proof, how to use, comparisons), catalog and publishing, and measurement of AI traffic."
  - question: "What do most Shopify stores fail on AI search?"
    answer: "A rewritten agents.md (3% pass), return and shipping terms in structured data (11%), a GTIN in product structured data (23%), ProductGroup variant data (23%), and an Organization description (30% of stores with Organization data)."
  - question: "What do most Shopify stores already pass?"
    answer: "Access. 99% allow the major AI crawlers, 97% have agents.md and 86% have Product structured data on product pages, thanks largely to Shopify's defaults and modern themes."
  - question: "Do I need llms.txt for AI search?"
    answer: "No. Google says its search features, including generative AI features, don't use llms.txt and that the file neither helps nor hurts. Shopify generates one by default anyway; 98% of the stores I checked served it."
  - question: "Which robots.txt rule matters for ChatGPT?"
    answer: "The one for OAI-SearchBot. OpenAI says sites that opt out of OAI-SearchBot won't appear in ChatGPT search answers, and that changes take about 24 hours. Blocking GPTBot only affects model training."
  - question: "Should I rewrite my Shopify agents.md?"
    answer: "Usually yes, carefully. Shopify generates agents.md for every store with its protocol endpoints and policies, and a custom agents.md.liquid template replaces it, after which you maintain it yourself. Only 3% of the 617 stores I checked had replaced the default."
  - question: "What should I fix first?"
    answer: "Say who each product is for and back it with proof, then publish one clean Product block with GTIN and variants, then add return and shipping terms in Merchant Center and structured data. Those three close the biggest gaps most competitors leave open."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026.**

The AI search checklist for a Shopify store has six parts: access, brand data, product structured data, product page content, catalog and publishing, and measurement. In my check of 617 Shopify brand stores in November 2026, 99% already passed access, but only 23% of product pages with Product data had a GTIN, 11% had return or shipping terms in structured data, and 38% of product pages said who the product is for.

A checklist is only useful if you know which items actually separate you from everyone else. So next to each check is the share of 617 Shopify brand stores that pass it, what it does for AI, and what Google, OpenAI or Shopify say about it. Low pass rates are where the opportunity is.

## Key numbers at a glance

| Check | Pass rate | Why it matters |
| --- | --- | --- |
| No major AI crawler fully blocked | 99% | Required for ChatGPT search answers |
| agents.md rewritten with your own guidance | 3% | The rarest pass in the checklist |
| Organization data with a description | 30% of stores with Organization data | AI's summary of who the brand is |
| GTIN in product structured data | 23% of pages with Product data | Matches the exact product across sellers |
| Return or shipping terms in structured data | 11% of pages with Product data | Policies AI can quote correctly |
| Product page says who it's for | 38% | The answer to AI's follow up question |
| Blog post in the last 90 days | 51% of stores | Fresh content for AI to cite |

## Can AI crawlers and agents reach the store?

| Check | Pass rate | What the platform says |
| --- | --- | --- |
| No major AI crawler fully blocked in robots.txt | 99% | OpenAI: sites that opt out of OAI-SearchBot won't appear in ChatGPT search answers; changes take about 24 hours |
| agents.md responds | 97% | Shopify generates it for every store with its UCP and MCP endpoints, browsing URLs and policies |
| agents.md rewritten with your policies and product guidance | 3% | A custom agents.md.liquid replaces the managed file, and you keep it current |
| llms.txt responds | 98% | Google: its search features don't use llms.txt; it neither helps nor hurts |

Sources: [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots); [Shopify, agents.md.liquid](https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid); [Google, optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

Access is the one part almost every Shopify store passes by default. The exception worth a look is agents.md. Shopify's default file tells an agent how to shop the store, but not what makes the products worth buying, which sizes fit whom, or how returns work in practice. By default, llms.txt and llms-full.txt mirror agents.md, so one rewrite covers all three. Details in [agents.md on Shopify](/reports/shopify-agents-md-ai-agents-2026).

## Does the homepage tell AI who the brand is?

| Check | Pass rate |
| --- | --- |
| Organization structured data | 75% |
| Organization data with a description | 30% of those with Organization data |
| Organization data with sameAs profile links | 79% of those with Organization data |
| Exactly one H1 | 54% |
| Meta description under 160 characters | 52% |

Google says Organization data helps it tell an organization apart from others with similar names, and recommends name, url, logo, sameAs profile links, a detailed description, address and contactPoint, placed on the homepage or an About page. For merchants it feeds the merchant knowledge panel and brand profile, including return policy and contact details ([Google, Organization structured data](https://developers.google.com/search/docs/data-types/logo)).

The weak point is the description. Most stores with Organization data link their social profiles (79%), but only 30% describe the brand. That sentence is the closest thing a store has to telling AI, in its own words, what it sells and for whom. More in [Organization schema on Shopify](/reports/shopify-organization-schema-2026).

## Is the product page's structured data complete?

| Check | Pass rate | What it does |
| --- | --- | --- |
| Product structured data | 86% | The machine readable product facts |
| Only one Product block | 79% | No conflicting facts on the page |
| Structured data parses without errors | 95% | Machines can read it at all |
| Price and availability | 96% and 97% of pages with Product data | The basics AI quotes |
| GTIN | 23% of pages with Product data | Identifies the exact product |
| Variant data with ProductGroup | 23% of pages with Product data | Which sizes, colors or flavors exist |
| Return or shipping terms | 11% of pages with Product data | Policies without guessing |

Google recommends a valid GTIN for each product that has one, says each color or size variant needs its own, and warns that a product with an assigned GTIN submitted without one "may have limited visibility" ([Google Merchant Center, unique product identifiers](https://support.google.com/merchants/answer/160161/about-unique-product-identifiers)). For returns, Google shows return policies alongside products and in knowledge panels, and settings in Merchant Center or Search Console take precedence over markup, so the policy needs to be right in both places ([Google, merchant return policy structured data](https://developers.google.com/search/docs/appearance/structured-data/return-policy)).

One more check that doesn't show in the table: whether the Product block is in the HTML the server sends. The crawlers from OpenAI, Anthropic and Perplexity don't run JavaScript ([Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler)), and in my 94 store check 11% of stores had product data that only appeared after scripts ran ([AI crawler access](/reports/ai-crawler-access-shopify)).

## Does the product page answer a shopper's questions?

| Check | Pass rate | The question it answers |
| --- | --- | --- |
| Mentions shipping | 93% | When will it arrive, what does it cost? |
| Has FAQ content | 83% | The common objections |
| Says what it's made of | 75% | Ingredients, materials |
| Mentions returns | 67% | What if it doesn't work? |
| Says who it's for | 38% | Is this right for me? |
| Explains how to use it | 31% | How do I get the result? |
| Mentions testing or certification | 30% | Why should I believe the claims? |
| Compares options | 25% | Which one should I pick? |

The bottom four rows are the questions AI asks on the shopper's behalf. In my 48 question test, ChatGPT asked a follow up or offered to narrow its pick in 18 answers (38%), usually about skin type, budget, a pet's size or a child's age ([follow up questions](/reports/chatgpt-follow-up-questions-shoppers-2026)). OpenAI's shopping research reads product pages directly for price, availability, reviews and specs, and asks shoppers clarifying questions about budget, who the item is for and which features matter ([OpenAI](https://openai.com/index/chatgpt-shopping-research)). A page that says who the product is for is the page that survives the narrowing.

## Is the catalog clean and the content current?

| Check | Pass rate |
| --- | --- |
| Product type on every product | 33% of stores |
| Alt text on every sampled product image | 25% of stores |
| Blog post in the last 90 days | 51% of stores |

Product type is how a store's own catalog says what each item is. Two thirds of stores leave it blank on at least one product, which also weakens collection filters and the data Shopify passes to its Catalog. Shopify reported that AI searches powered by its structured Catalog data convert at twice the rate of general AI search ([PPC Land on Shopify Q3 2026](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)), which makes catalog hygiene a sales issue.

## Can you see your AI traffic?

This part isn't scanned, because it lives inside analytics, but it belongs on the checklist.

| Check | How to pass |
| --- | --- |
| AI referrals tracked as their own channel | A custom GA4 channel group for ChatGPT, Gemini, Perplexity, Copilot and Claude, placed above Referral |
| Branded search and direct watched beside it | Hidden AI influence lands in both |
| Post purchase survey includes an AI option | "ChatGPT or another AI tool" as a choice |
| Landing pages reviewed for AI sessions | Most should be product pages, and those pages should convert |

Setup steps are in [can Shopify brands see their AI traffic](/reports/shopify-analytics-attribution-ai-traffic-2026).

## Which checks actually separate the brands AI names?

Not the technical ones. In my November 2026 tests, 65 of the 617 Shopify brands were named by ChatGPT, Gemini or Google AI Mode, and I compared them with the 552 that weren't ([what AI named brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026)).

| Check | Named brands | Brands not named |
| --- | --- | --- |
| Product structured data | 87% | 86% |
| Median blog articles | 142 | 66 |
| Blog post in the last 90 days | 65% | 50% |
| Product pages mention testing or certification | 40% | 29% |

Product structured data was almost identical in both groups. The gaps were in publishing and proof. That's why the fix order above starts with content: the structured data checks make AI describe a store correctly, and the content checks are the ones that line up with being named.

## What should I fix first?

Skip what you already pass. Here is the order I'd use for most stores, with the share of stores that already pass each item.

| Priority | Fix | Stores that pass today | Effort |
| --- | --- | --- | --- |
| 1 | Say who each product is for, and back it with proof | 38% and 30% | Copy on top products first |
| 2 | One clean Product block with GTIN and variants | 79%, 23% and 23% | Theme and app changes |
| 3 | Return and shipping terms in Merchant Center and structured data | 11% | Settings plus a small theme change |
| 4 | Rewrite agents.md | 3% | One template |
| 5 | Describe the brand in Organization data | 30% | One template |
| 6 | Measure AI traffic | Not scanned | Analytics setup |

Links for each: [what AI named brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026), [GTINs](/reports/shopify-gtin-product-identifiers-2026), [variants](/reports/shopify-productgroup-variant-schema-2026), [review apps](/reports/shopify-review-apps-2026), [policy schema](/reports/shopify-shipping-return-policy-schema-2026), [agentic commerce readiness](/reports/shopify-agentic-commerce-readiness-2026).

Content comes first because it's what gets a store named. Data comes second because it's what makes AI describe the store correctly once it is named. The order matters less than the principle: work on the checks with low pass rates, because that's where you separate from competitors who look identical on access.

## What does a passing product block look like?

Here is a trimmed example of one Product block that passes every structured data check above: one product, a GTIN, variants grouped under ProductGroup, price and availability, and return and shipping terms. Shopify themes and apps output some of this by default; the GTIN, the variant grouping and the policies are the parts most stores are missing.

```json
{
  "@context": "https://schema.org",
  "@type": "ProductGroup",
  "name": "Daily Greens Powder",
  "brand": { "@type": "Brand", "name": "Example Brand" },
  "description": "Unflavored greens powder for adults who want a daily serving of vegetables without the taste. Third party tested for heavy metals.",
  "productGroupID": "DGP",
  "variesBy": ["https://schema.org/size"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "DGP-30",
      "gtin13": "0000000000000",
      "size": "30 servings",
      "offers": {
        "@type": "Offer",
        "price": "39.00",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "hasMerchantReturnPolicy": {
          "@type": "MerchantReturnPolicy",
          "applicableCountry": "US",
          "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
          "merchantReturnDays": 30
        },
        "shippingDetails": {
          "@type": "OfferShippingDetails",
          "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "US" },
          "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "USD" }
        }
      }
    }
  ]
}
```

The GTIN shown is a placeholder; use the real barcode number from the packaging, and never an internal SKU, as Google's identifier guidance says. Google lists applicableCountry and returnPolicyCategory, plus merchantReturnDays for a finite return window, as one valid set of required return policy properties. The description line is doing content work inside the data: it says who the product is for and names the proof, which is exactly what 62% of product pages leave out.

## How often should a store rerun the checklist?

Three things change a store's results without anyone deciding to change them, so the checklist is worth running more than once.

| What changes | How it breaks a check | When to recheck |
| --- | --- | --- |
| Theme updates | A new theme version can drop or duplicate the Product block, or remove a custom agents.md template | After every theme update |
| App installs and removals | Review, subscription and SEO apps often add their own Product data or inject it with scripts | After any app change on product pages |
| Platform defaults | Shopify has added agents.md, llms.txt and its agent banner in robots.txt by default; a custom template you add replaces the managed version | Quarterly, and after Shopify announces agent features |
| New products | New products launch without GTINs, product types or "who it's for" copy | With every launch |

The AI answers themselves change too. In 55 runs of 12 buyer questions in November 2026, the brand ChatGPT named first came back in 98% of the other runs of the same question, but brands in fifth place or lower came back in only 56% ([how often AI recommendations change](/reports/how-often-ai-recommendations-change)). A single check of ChatGPT, Gemini and Google AI Mode is a snapshot, especially for a brand near the bottom of a list. Run several real buyer questions in all three, more than once, before concluding where a store stands.

## What is the checklist worth to a store?

A worked example with assumptions you can replace. AI referred shoppers converted 64% better than organic search on Shopify in Q3 2026, and AI traffic to Shopify stores grew 2.6 times year over year (Shopify via PPC Land).

| Input | Value |
| --- | --- |
| Monthly sessions | 50,000 (assumption) |
| AI referred share once named for more questions | 2% = 1,000 sessions (assumption) |
| Organic conversion rate | 1.5% (assumption) |
| AI referred conversion | 2.46% (1.5% x 1.64) |
| Average order value | $80 (assumption) |
| Monthly revenue from AI referred sessions | About $1,970 |
| The same sessions converting at the organic rate | About $1,200 |

The content fixes on this list also lift conversion for every other visitor, which is usually worth more than the AI traffic itself.

## What I see in my own work

The 617 store numbers show most stores passing the access section and failing the content and data checks with the lowest pass rates. When those gaps close, both sides move. A consumer health brand went from being recommended on 31% of product questions to 74%, with AI referral traffic up 3.4 times, and on the conversion side, rebuilt pages across my client work average a 2.1x lift. I do the implementation myself, from theme changes to product copy.

Running this checklist on your store, and fixing what matters, is [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look. The conversion side of the same work is in [the Shopify CRO checklist](/reports/shopify-cro-checklist-2026), and the same results by product area are in [Shopify AI search benchmarks](/reports/ai-search-benchmarks-shopify-2026).

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads.
- **When:** November 16 and 17, 2026.
- **How:** robots.txt, agent files, homepage source, the public product feed, and the page source of the first product in each feed, read before JavaScript runs. Content checks are keyword based and show whether a topic is mentioned, not how well.
- **Limits:** one product page per store, usually a recent product. Passing a check doesn't guarantee AI will recommend a store; the checks show what's in place, not outcomes.
- **Platform guidance** from OpenAI, Google and Shopify is quoted from the linked pages, checked December 23, 2026.
- **The worked example** uses assumptions and Shopify's published ratios; it isn't a forecast.

No store or brand is named in this report.

## Sources

- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [OpenAI: Introducing shopping research in ChatGPT, November 24, 2025](https://openai.com/index/chatgpt-shopping-research)
- [Shopify: agents.md.liquid template](https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid)
- [Google Search Central: Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google Search Central: Organization structured data](https://developers.google.com/search/docs/data-types/logo)
- [Google Merchant Center: About unique product identifiers](https://support.google.com/merchants/answer/160161/about-unique-product-identifiers)
- [Google Search Central: Merchant return policy structured data](https://developers.google.com/search/docs/appearance/structured-data/return-policy)
- [Vercel: The rise of the AI crawler, December 2024](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- [PPC Land: Shopify Q3 2026 results](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [My report: Shopify AI search benchmarks, 617 stores](/reports/ai-search-benchmarks-shopify-2026)
- [My report: agents.md on Shopify](/reports/shopify-agents-md-ai-agents-2026)
- [My report: AI crawler access on Shopify](/reports/ai-crawler-access-shopify)
