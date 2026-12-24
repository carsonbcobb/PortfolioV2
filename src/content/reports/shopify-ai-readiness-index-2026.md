---
title: "Shopify AI Readiness Index 2026: 94 Stores Scored"
description: "I scored 94 Shopify stores on 11 checks AI relies on. The median store scored 70 of 100, and 89% had no shipping or return details in structured data."
slug: "/reports/shopify-ai-readiness-index-2026"
h1: "Shopify AI Readiness Index 2026"
answer: "In my November 2026 Shopify AI Readiness Index, the median of 94 US Shopify stores scored 70 out of 100 on 11 checks AI systems rely on. 25% scored 80 or higher and 11% scored under 40. The most common gaps were shipping and return details in structured data, missing at 89% of stores, then FAQ markup and breadcrumbs. By points lost, thin product descriptions cost stores the most."
datePublished: 2026-11-04
dateModified: 2026-12-23
reportStores: 94
faq:
  - question: "What is the Shopify AI Readiness Index?"
    answer: "A 100 point score built from 11 checks on how readable a Shopify store is to AI systems: crawler access, product structured data, ratings, identifiers, shipping and returns, brand identity, FAQ markup, breadcrumbs and product description depth. I scored 94 US Shopify stores in November 2026."
  - question: "What is a typical AI readiness score for a Shopify store?"
    answer: "The median store scored 70 out of 100. 25% of stores scored 80 or higher, and 11% scored under 40, usually because their product pages had no readable product data at all."
  - question: "What do most Shopify stores miss?"
    answer: "Shipping and return details in structured data (89% of stores miss them), FAQ markup (78%), breadcrumbs (63%), and a single clean Product entity, since 39% of stores either duplicate their product data or don't publish it."
  - question: "Which gap costs Shopify stores the most points?"
    answer: "Thin product descriptions. Weighting each check by its points, description depth costs the average store 5.25 of 100 points, then missing ratings (4.5) and missing shipping or return details (4.45). Crawler access costs nothing, since every store passed."
  - question: "Which Shopify categories are most ready for AI?"
    answer: "Pet brands had the highest median at 80, followed by apparel and supplements at 70. Food and beverage had the lowest median at 60, mostly on description depth, ratings and identifiers."
  - question: "Why does product data quality matter for AI shopping?"
    answer: "Because AI systems describe products from it. Shopify said on its Q1 2026 call that traffic from catalog powered AI searches converts 2x more than traffic from general AI searches, and orders from AI searches grew nearly 13 times year over year."
  - question: "Does a high score guarantee ChatGPT will recommend my brand?"
    answer: "No. Readiness makes your store easy for AI to read and describe correctly. Whether AI recommends you also depends on what other sources say about your brand, like reviews, lists and forums."
---

**By Carson Cobb. Data checked November 2026. Updated December 23, 2026 with a points lost breakdown and outside research.**

In my November 2026 Shopify AI Readiness Index, the median of 94 US Shopify stores scored 70 out of 100 on 11 checks that AI systems rely on. 25% scored 80 or higher and 11% scored under 40. The most common gap was shipping and return details in structured data, missing at 89% of stores, followed by FAQ markup (78%) and breadcrumbs (63%).

AI assistants are becoming a real way shoppers find products. On its Q1 2026 earnings call, Shopify said AI driven traffic to its stores had grown 8 times year over year and orders from AI powered searches nearly 13 times, and that "traffic from catalog-powered AI searches convert 2x more than traffic from general AI searches" ([Shopify Q1 2026 call transcript, The Motley Fool](https://www.fool.com/earnings/call-transcripts/2026/05/05/shopify-shop-q1-2026-earnings-transcript)). That last line is the case for this index in one sentence: when AI works from good product data, it sells better.

Getting recommended depends on two things: whether AI can read and trust your own site, and what the rest of the internet says about you. This index measures the first part, the part you control completely.

## Key numbers at a glance

| Measure | Value | Source |
| --- | --- | --- |
| Median score, 94 US Shopify stores | 70 of 100 | My index, Nov 2026 |
| Stores scoring 80 or higher | 23 (25%) | My index |
| Stores scoring under 40 | 10 (11%) | My index |
| Stores scoring 60 or higher | 69 (73%) | Computed from my index |
| Average score implied by the pass rates | About 64 | Computed from my index |
| Stores missing shipping or return details in structured data | 89% | My index |
| Check costing the most points on average | Description depth, 5.25 points | Computed from my index |
| Highest median by category | Pet, 80 | My index |
| AI powered search orders on Shopify, Q1 2026 | Nearly 13 times year over year | Shopify Q1 2026 call |

## How is the Shopify AI Readiness Index scored?

| Check | What it means | Points | Stores passing |
| --- | --- | --- | --- |
| Search crawler access | ChatGPT's search crawler is not blocked | 10 | 100% |
| Product data without scripts | Product structured data is in the page the server sends | 15 | 86% |
| Core product fields | Name, image, description, brand, price and availability | 10 | 74% |
| Description depth | The typical product has at least 300 characters of description | 15 | 65% |
| One product entity | Exactly one Product block, no duplicates | 10 | 61% |
| Brand identity | Homepage Organization data linked to social profiles | 10 | 61% |
| Identifiers | GTIN or manufacturer part number | 5 | 55% |
| Rating | Aggregate rating in the structured data | 10 | 55% |
| Breadcrumbs | Breadcrumb data on the product page | 5 | 37% |
| FAQ markup | FAQ structured data on the product page or FAQ page | 5 | 22% |
| Shipping or returns | Shipping or return policy in the structured data | 5 | 11% |

Weights reflect how directly each check affects what an AI system can say about a product. llms.txt is deliberately left out. Almost every store has one, and [there's no evidence it changes anything](/reports/does-llms-txt-do-anything).

Each check maps to a published standard or crawler rule:

| Check | Why it's in the index | Outside reference |
| --- | --- | --- |
| Search crawler access | OpenAI says OAI-SearchBot is what surfaces sites in ChatGPT search; opting out removes a site from search answers | OpenAI crawler documentation |
| Product data without scripts | Google says Googlebot reads prices in the HTML the server returns; JavaScript loaded prices can cause mismatches | Google Merchant Center Help |
| Core fields, rating, identifiers, shipping and returns | Google's merchant listing documentation lists them as required or recommended | Google Search Central |
| Brand identity | Google recommends Organization markup on the homepage or one page describing the business, with sameAs profiles | Google Search Central |
| Breadcrumbs | Google uses breadcrumb markup "to categorize the information from the page in search results" | Google Search Central |
| FAQ markup | Google limited FAQ rich results in 2023 and stopped showing them on May 7, 2026; the questions and answers on the page still feed AI answers | Search Engine Roundtable, PPC Land |

Sources: [OpenAI](https://developers.openai.com/api/docs/bots), [Google Merchant Center Help](https://support.google.com/merchants/answer/12159029?hl=en), [Google merchant listings](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing), [Google Organization](https://developers.google.com/search/docs/data-types/logo), [Google breadcrumbs](https://developers.google.com/search/docs/data-types/breadcrumbs), [Search Engine Roundtable](https://www.seroundtable.com/google-faq-howto-rich-results-less-35845.html).

## How did Shopify stores score?

| Score | Stores | Share | What it usually looks like |
| --- | --- | --- | --- |
| 80 to 100 | 23 | 25% | Clean product data, ratings, brand identity. Missing one or two details. |
| 60 to 79 | 46 | 49% | Solid basics, but duplicates, missing ratings or thin descriptions. |
| 40 to 59 | 15 | 16% | Several gaps, often duplicate product data and no identifiers. |
| Under 40 | 10 | 11% | No readable product data on the product page. |

Together, 69 of 94 stores (73%) scored 60 or higher. The bottom group is where the biggest wins are. Most of those stores sell good products with real reviews, but their product pages give a machine nothing structured to read. Some rely on microdata from an older theme, some lost their structured data in a theme customization, and some load everything with scripts.

In November 2026 I repeated the scan on 617 Shopify brand stores. The results are in the [Shopify AI search benchmarks](/reports/ai-search-benchmarks-shopify-2026) and the [AI search checklist for Shopify](/reports/ai-search-checklist-shopify-2026).

## Which gaps cost Shopify stores the most points?

The pass rates tell you how common each gap is. Weighting them by points tells you which gaps matter most to the score. This table is new in this update: for each check, the points multiplied by the share of stores failing it.

| Check | Points | Share failing | Average points lost per store |
| --- | --- | --- | --- |
| Description depth | 15 | 35% | 5.25 |
| Rating | 10 | 45% | 4.50 |
| Shipping or returns | 5 | 89% | 4.45 |
| One product entity | 10 | 39% | 3.90 |
| Brand identity | 10 | 39% | 3.90 |
| FAQ markup | 5 | 78% | 3.90 |
| Breadcrumbs | 5 | 63% | 3.15 |
| Core product fields | 10 | 26% | 2.60 |
| Identifiers | 5 | 45% | 2.25 |
| Product data without scripts | 15 | 14% | 2.10 |
| Search crawler access | 10 | 0% | 0.00 |
| Total | 100 | | 36.0 |

The losses add to 36 points, which implies an average score of about 64, below the median of 70 because the bottom group drags the average down. The ranking shifts the priorities. Shipping and returns is the most common gap, but thin descriptions and missing ratings cost more, because they carry more weight and because they decide what an AI can say about quality and fit.

## Which Shopify categories are most ready for AI?

| Category | Stores | Median score | Lowest | Highest | Spread |
| --- | --- | --- | --- | --- | --- |
| Pet | 15 | 80 | 25 | 90 | 65 |
| Apparel | 16 | 70 | 10 | 90 | 80 |
| Supplements | 15 | 70 | 45 | 95 | 50 |
| Home | 16 | 68 | 25 | 85 | 60 |
| Beauty and skincare | 16 | 65 | 10 | 95 | 85 |
| Food and beverage | 16 | 60 | 25 | 80 | 55 |

The spread column (highest minus lowest) is new in this update. Pet brands score well because their product pages tend to be detailed and most run review apps that publish ratings. Food and beverage brands score lowest, mostly on description depth, ratings and identifiers. Apparel and beauty have the widest spread, 80 and 85 points, with some of the best and worst stores in the study. Supplements had the highest floor: no supplements store scored under 45.

## What do most Shopify stores miss?

1. **No shipping or return details in the data (89% of stores).** These answer "how fast" and "can I return it," which are among the last questions before a purchase. Google's merchant listing documentation recommends `shippingDetails` and `hasMerchantReturnPolicy` on every offer.
2. **No FAQ markup (78%).** Most stores have written FAQs. Few label them for machines. Google stopped showing FAQ rich results for most sites in August 2023, so this matters less for Google's results page than for giving machines clean question and answer pairs.
3. **No breadcrumbs (63%).** Breadcrumbs tell a machine where a product sits in the catalog.
4. **Duplicate or missing product data (39%).** Either two or three Product blocks that compete, or none at all. See the [duplicate schema report](/reports/duplicate-product-schema-ai-visibility).
5. **No rating in the data (45%).** Often the store has reviews, but the stars only exist for shoppers. See the [schema completeness report](/reports/shopify-product-schema-completeness-2026).

The catalog behind the structured data matters too. Barcodes, product types, images and descriptions are covered in [Is your Shopify product data ready for AI shopping?](/reports/shopify-catalog-data-ai-shopping-2026)

## How do I score my own Shopify store?

You can run all 11 checks yourself in under an hour. Use your best selling product page, and check the HTML the server sends, not only what you see after the page loads.

| Check | How to test it | Pass if |
| --- | --- | --- |
| Search crawler access | Open yourstore.com/robots.txt | No Disallow rule for OAI-SearchBot and no blanket block |
| Product data without scripts | View the page source (not the inspector) and search for "Product" in a JSON-LD script | A Product block is there before any script runs |
| Core product fields | Paste the URL into Google's Rich Results Test | Name, image, description, brand, price and availability all present |
| Description depth | Count the characters in a few typical product descriptions | Most are 300 characters or more |
| One product entity | Rich Results Test, count Product items | Exactly one |
| Brand identity | Rich Results Test on the homepage | Organization data with sameAs links to your profiles |
| Identifiers | Look in the Product block | A gtin or mpn value |
| Rating | Look in the Product block | aggregateRating with a value and count |
| Breadcrumbs | Rich Results Test | A BreadcrumbList with at least two items |
| FAQ markup | Rich Results Test on the product or FAQ page | FAQPage data present |
| Shipping or returns | Look in the Offer | shippingDetails or hasMerchantReturnPolicy |

Add the points for each pass. If you land under 40, the product data is the first job; nothing else on the list helps much until a machine can read the product at all. If you land between 60 and 79, the usual quick wins are a single Product block with the rating merged in, and the shipping and return details.

## Does structured data actually change what AI says?

For facts, yes; for recommendations, it's one input among many. In my own test, ChatGPT gave the correct price for all 20 products that had Product structured data, and couldn't find a price for 2 of the 4 products without it ([does schema change what ChatGPT says](/reports/does-schema-change-what-chatgpt-says)). Ratings were less predictable even with clean data.

Microsoft has said publicly that schema markup helps its language models understand content: Search Engine Land reported in March 2025 that Fabrice Canel of Bing confirmed it on stage at SMX Munich ([Search Engine Land](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455)). McKinsey's 2026 agentic commerce research adds the commercial side: AI searches tied to a retailer's catalog convert at "roughly twice the rate" of searches relying on scraped or outdated information ([McKinsey](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/who-wins-when-ai-does-the-shopping-new-evidence-on-agentic-commerce)).

What readiness can't do is make AI prefer you. That comes from what others say: reviews, roundups, forums and press. The index measures whether AI can describe you correctly once it's considering you.

## What is moving from 60 to 90 worth?

A worked example with stated assumptions:

| Line | Assumption | Value |
| --- | --- | --- |
| Monthly sessions from AI assistants | Assumed | 2,000 |
| Conversion rate with thin or broken product data | Assumed | 1.5% |
| Orders a month | 2,000 × 1.5% | 30 |
| Conversion with complete product data | Assumed 2.25%, a 50% lift and well short of the 2x Shopify and McKinsey describe | 45 |
| Extra orders a month | 45 minus 30 | 15 |
| Extra revenue a year at a $70 order value | 15 × $70 × 12 | $12,600 |

The 2x figures from Shopify and McKinsey compare catalog powered with general or scraped AI searches, not one store before and after, so I've used a smaller lift on purpose. The bigger effect over time is on how often AI mentions a brand at all: a consumer health brand I worked with went from being recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x, once its product data and pages answered what buyers asked.

## What I see in my work

The stores that score under 40 almost never know it. Their product pages look fine to a shopper, so nobody checks what the page says to a machine. The most common causes I find are an old theme's microdata that never got replaced, a theme customization that dropped the JSON block, and a page builder that renders product details with scripts.

The fixes are usually theme work, not content work, and they apply to every product at once because one template renders them all. That's why moving a store from the bottom group to the middle is often the cheapest AI search work I do, and why I start there before writing anything new.

## What to do with this

1. **Score your own store against the 11 checks.** Most can be checked in a few minutes with Google's Rich Results Test and your robots.txt.
2. **Fix duplicates and missing ratings first.** They affect what AI says about price and quality, which are the facts shoppers ask about most.
3. **Lengthen thin descriptions.** Description depth costs the most points on average; aim for the fit, use and materials questions buyers actually ask.
4. **Add the details next.** Shipping, returns, breadcrumbs and FAQ markup are small changes with no design work.
5. **Then work on what others say about you.** Readiness gets your own site right. The [ChatGPT recommendations report](/reports/who-chatgpt-recommends-2026) shows which outside sources decide who gets named.

## Methodology and limits

- **Stores:** 94 US Shopify stores priced in US dollars, 15 or 16 each in apparel, beauty and skincare, food and beverage, home, pet and supplements. Drawn from the 606 store dataset behind my other reports, with two stores removed because they didn't fit their category.
- **Pages:** one best selling product page per store, plus the homepage, one collection, the FAQ page, the blog index, one article and the about page, checked in November 2026 in a desktop browser.
- **Product data:** JSON-LD structured data read after the page finished loading, and again from the HTML the server returned, to separate data that needs scripts. A field counts if any block included it with a value.
- **Description depth:** the median text length of each store's product descriptions, from up to 250 products per store.
- **Crawler access:** each store's robots.txt checked for rules affecting OAI-SearchBot and for blanket blocks. Firewall and bot protection were not tested.
- **Scoring:** points as listed above, total 100. Each check is pass or fail.
- **New in this update:** the points lost table multiplies each check's points by the share of stores failing it; the implied average of about 64 is 100 minus the total. The 60 or higher count adds the top two bands (23 plus 46). The category spread is highest minus lowest. Outside figures are quoted as published.
- **Limits:** one product page per store; a store can pass on its best seller and fail elsewhere. The weights are my judgment. The worked example uses assumptions.

No store is named in this report. Want your store's score? [Get your gap report](/ai-visibility-check).

## Sources

- [The Motley Fool: Shopify Q1 2026 earnings call transcript](https://www.fool.com/earnings/call-transcripts/2026/05/05/shopify-shop-q1-2026-earnings-transcript)
- [PYMNTS: AI drove orders on Shopify up 13 times in Q1](https://www.pymnts.com/earnings/2026/ai-drove-orders-shopify-up-13-times-q1)
- [McKinsey: Who wins when AI does the shopping?, October 2026](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/who-wins-when-ai-does-the-shopping-new-evidence-on-agentic-commerce)
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Google Search Central: Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google Search Central: Organization structured data](https://developers.google.com/search/docs/data-types/logo)
- [Google Search Central: Breadcrumb structured data](https://developers.google.com/search/docs/data-types/breadcrumbs)
- [Google Merchant Center Help: Mismatched product price](https://support.google.com/merchants/answer/12159029?hl=en)
- [Search Engine Roundtable: Google limits FAQ rich results, August 2023](https://www.seroundtable.com/google-faq-howto-rich-results-less-35845.html)
- [PPC Land: Google kills FAQ rich results, May 10, 2026](https://ppc.land/google-kills-faq-rich-results-what-seos-saw-coming-since-2019/)
- [Search Engine Land: Microsoft Bing and Copilot use schema for its LLMs, March 2025](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455)
- [My report: Shopify AI search benchmarks, 617 stores](/reports/ai-search-benchmarks-shopify-2026)
- [My report: Does schema change what ChatGPT says?](/reports/does-schema-change-what-chatgpt-says)
- [My report: Shopify product schema completeness](/reports/shopify-product-schema-completeness-2026)
