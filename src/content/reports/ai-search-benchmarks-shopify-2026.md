---
title: "Shopify AI Search Benchmarks 2026: 617 Brand Stores"
description: "AI search benchmarks from 617 Shopify brand stores: 1% block AI crawlers and 86% have Product schema, but only 23% have a GTIN and 11% publish return terms."
slug: "/reports/ai-search-benchmarks-shopify-2026"
h1: "Shopify AI search benchmarks 2026: how 617 brand stores compare"
answer: "In my November 2026 scan of 617 Shopify brand stores, AI crawler access was almost never the problem: only 1% fully blocked any major AI crawler and 97% served agents.md. The gaps were in product data and content. 86% of product pages had Product structured data, but only 23% had a GTIN, 23% ProductGroup variant data and 11% return or shipping terms in structured data, and only 38% of product pages said who the product is for. Pet stores were named by AI most often (24%), beauty least (3%)."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "What is a good AI search benchmark for a Shopify store?"
    answer: "Beat the typical store on the things most skip. In November 2026, 86% of Shopify brand product pages had Product structured data, but only 23% had a GTIN, 11% had return or shipping terms in structured data, 38% said who the product is for and 30% mentioned testing or certification."
  - question: "Do Shopify stores block AI crawlers?"
    answer: "Almost never. Only 1% of 617 Shopify brand stores fully blocked any major AI crawler in November 2026, and 97% served Shopify's agents.md file. Shopify's defaults leave AI search crawlers allowed."
  - question: "Which product area is most ready for AI search?"
    answer: "It depends on the measure. Apparel stores had the best structured data, averaging 57% across five data checks, supplements stores the most testing and comparison content, and pet stores published the most. Pet stores were also the most often named by AI in my tests, at 24%."
  - question: "Does better structured data mean AI recommends you more?"
    answer: "Not on its own. Apparel led on structured data but only 6% of apparel stores were named by AI, while pet stores, with middling data and the most blog content, were named 24% of the time. Data helps AI describe a product correctly; content and outside sources decide whether it gets named."
  - question: "Why do GTINs and return terms matter for AI search?"
    answer: "GTINs are how Google and other systems match the same product across sellers, and Google warns that products with an assigned GTIN submitted without one may have limited visibility. Return and shipping terms let AI quote your policy accurately. Only 23% and 11% of Shopify product pages had them."
  - question: "How do I compare my store with these benchmarks?"
    answer: "Check your homepage and a top product page's source for the items in the tables, and compare with your product area's column. The gap report on my site gives a quick first look."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026.**

Most Shopify brand stores are open to AI but thin on the data and content AI uses to choose. In my scan of 617 Shopify brand stores in November 2026, only 1% fully blocked any major AI crawler and 86% of product pages had Product structured data, but only 23% carried a GTIN, 11% put return or shipping terms in structured data and 38% of product pages said who the product is for.

This is the reference table. I scanned 617 Shopify brand stores in six product areas for everything that affects how AI finds, understands and recommends a store, then set the results side by side. Use your product area's column as the bar to beat. This update adds what each measure means, what Google, OpenAI and Shopify say about it, and a few comparisons computed from the tables.

## Key numbers at a glance

| Measure | All 617 stores | Best area | Weakest area |
| --- | --- | --- | --- |
| Any major AI crawler fully blocked | 1% | Food, home (0%) | Apparel (4%) |
| agents.md rewritten from Shopify's default | 3% | Home (8%) | Pet (0%) |
| Product structured data | 86% | Apparel (93%) | Food (80%) |
| GTIN in structured data | 23% | Apparel (40%) | Beauty, food (15%) |
| Return or shipping terms in structured data | 11% | Supplements (16%) | Food (5%) |
| ProductGroup variant data | 23% | Apparel (56%) | Beauty (6%) |
| Product page says who it's for | 38% | Home (51%) | Food (25%) |
| Product page mentions testing or certification | 30% | Supplements (58%) | Apparel (14%) |
| Named by AI in my tests | 11% | Pet (24%) | Beauty (3%) |

## Do Shopify stores let AI crawlers and agents in?

Yes. The access layer is solved for almost everyone, thanks to Shopify's defaults.

| Measure | All | Supplements | Beauty | Food and drink | Pet | Home | Apparel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Stores | 617 | 123 | 127 | 154 | 41 | 76 | 96 |
| Any major AI crawler fully blocked | 1% | 2% | 1% | 0% | 2% | 0% | 4% |
| agents.md responds | 97% | 96% | 98% | 99% | 100% | 96% | 96% |
| agents.md rewritten | 3% | 4% | 2% | 1% | 0% | 8% | 3% |
| llms.txt responds | 98% | 97% | 98% | 99% | 98% | 97% | 98% |

OpenAI says only OAI-SearchBot's robots.txt setting decides whether a site can appear in ChatGPT search answers, and GPTBot, its training crawler, is independent of it ([OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)). Shopify's default robots.txt has no AI rules, so the search crawlers are allowed unless a store changes it. The stores that do block mostly block training crawlers; details are in my [AI crawler access report](/reports/ai-crawler-access-shopify).

The llms.txt line is near universal because Shopify generates the file, not because brands chose it. Google says its search features, including its generative AI features, don't use llms.txt, and that creating one neither helps nor hurts ([Google, optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). The agents.md file is the one with room to stand out: 97% have it and 3% wrote anything of their own.

## How do Shopify homepages compare?

| Measure | All | Supplements | Beauty | Food and drink | Pet | Home | Apparel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Organization structured data | 75% | 79% | 71% | 69% | 80% | 77% | 82% |
| No structured data at all | 19% | 16% | 25% | 25% | 10% | 16% | 13% |
| Exactly one H1 | 54% | 55% | 53% | 59% | 61% | 52% | 47% |
| Hreflang | 21% | 26% | 18% | 10% | 17% | 25% | 35% |
| Median HTML size | 604 KB | 567 KB | 647 KB | 454 KB | 574 KB | 701 KB | 762 KB |

Organization data tells AI who the brand is: its name, logo, description and official profiles. One in five homepages has no structured data at all, which leaves AI to infer the brand's identity from page text and outside sources. Heavy pages matter too. AI crawlers that don't run JavaScript read only the HTML the server sends, so a 762 KB median apparel homepage gives them a lot of markup to wade through ([Vercel, The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler)).

## How complete is product page data on Shopify?

| Measure | All | Supplements | Beauty | Food and drink | Pet | Home | Apparel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Product structured data | 86% | 91% | 86% | 80% | 88% | 82% | 93% |
| Two or more Product blocks | 21% | 26% | 18% | 19% | 20% | 10% | 32% |
| GTIN in structured data | 23% | 25% | 15% | 15% | 25% | 24% | 40% |
| Return or shipping terms in structured data | 11% | 16% | 10% | 5% | 8% | 15% | 14% |
| ProductGroup variant data | 23% | 20% | 6% | 19% | 31% | 17% | 56% |
| Says who it's for | 38% | 44% | 34% | 25% | 39% | 51% | 43% |
| Mentions testing or certification | 30% | 58% | 30% | 24% | 27% | 22% | 14% |
| Compares options | 25% | 35% | 19% | 19% | 32% | 32% | 24% |
| Video | 24% | 27% | 27% | 13% | 20% | 36% | 25% |

Shares for GTIN, policies and ProductGroup are of product pages with Product structured data. Others are of all product pages that loaded.

### What each data field does for AI

| Field | What it does | What the platforms say | Pass rate |
| --- | --- | --- | --- |
| GTIN | Identifies the exact product across every seller | Google recommends a valid GTIN for each product that has one and says one submitted without it "may have limited visibility"; each color or size needs its own | 23% |
| ProductGroup | Tells machines that sizes, colors and flavors are one product with variants | Supported by Google for product variants since 2024 | 23% |
| Return and shipping terms | Let AI quote your policy accurately | Google shows return policies alongside products and in knowledge panels; Merchant Center settings override markup | 11% |
| One Product block | Avoids conflicting facts on the same page | Duplicates usually come from review apps | 79% have only one |

Sources: [Google Merchant Center, unique product identifiers](https://support.google.com/merchants/answer/160161/about-unique-product-identifiers); [Google, merchant return policy structured data](https://developers.google.com/search/docs/appearance/structured-data/return-policy).

Shopify's own data shows why this matters for sales, not just for search. It reported that AI searches powered by its structured Catalog data convert at twice the rate of general AI search ([PPC Land on Shopify Q3 2026](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)), and in Q2 2026 that shoppers from structured Catalog data converted 2 times better than those from AI sessions relying on scraped or third party feeds ([Shopify](https://www.shopify.com/enterprise/blog/ai-search-category-behavior)). Clean product data is a conversion lever, not only a visibility one.

## How do catalogs and publishing compare?

| Measure | All | Supplements | Beauty | Food and drink | Pet | Home | Apparel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Median description words | 61 | 57 | 64 | 61 | 76 | 69 | 54 |
| Median blog articles | 72 | 132 | 48 | 53 | 142 | 100 | 31 |
| Posted in the last 90 days (stores with a blog) | 61% | 67% | 61% | 56% | 68% | 66% | 52% |
| Named by AI in my tests | 11% | 11% | 3% | 12% | 24% | 16% | 6% |

A median product description of 61 words is short for answering a shopper's questions. Most of what AI needs (who it's for, how it compares, what it's made of, what proof backs it) doesn't fit in two short paragraphs.

## Does better data mean more AI recommendations?

Not on its own, and the six areas show it clearly. I averaged each area's pass rates on the five structured data checks (Organization data, Product data, GTIN, return or shipping terms, ProductGroup) and on the three content checks (says who it's for, testing or certification, compares options), then set them beside the share of stores AI named.

| Area | Average of five data checks | Average of three content checks | Median blog articles | Named by AI |
| --- | --- | --- | --- | --- |
| Pet | 46% | 33% | 142 | 24% |
| Home | 43% | 35% | 100 | 16% |
| Food and drink | 38% | 23% | 53 | 12% |
| Supplements | 46% | 46% | 132 | 11% |
| Apparel | 57% | 27% | 31 | 6% |
| Beauty | 38% | 28% | 48 | 3% |
| All stores | 44% | 31% | 72 | 11% |

Computed from the tables above as simple averages of the listed percentages, rounded to whole numbers.

Apparel had the best data and the second lowest naming rate. Pet and home, with the most published content, were named most. With six areas this is a pattern, not proof, but it matches what Google says about its AI features: structured data isn't required for them and there's no special AI markup, while content that answers real questions and earns outside references is what its systems surface. My research on [what AI named Shopify brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026) and [the sources ChatGPT cites](/reports/sources-chatgpt-cites-2026) points the same way: outside sources decide whether a brand is named, and the brand's own data decides how accurately it's described.

## What is each product area's weak spot?

Every area has a strength and a gap. This table reads both straight from the benchmarks above, with the first fix I'd make for a store in that area.

| Area | Strongest measure versus all stores | Biggest gap versus all stores | First fix |
| --- | --- | --- | --- |
| Supplements | Testing or certification mentioned (58% against 30%) | ProductGroup variants (20% against 23%) and proof that never reaches structured data | Put the certifications and test results into the product data and the first screen of the page |
| Beauty | Explains how to use it (51% against 31%, from the beauty report) | ProductGroup variants (6% against 23%) and GTIN (15% against 23%) | Shades as variants, each with a GTIN, and "who it's for" in text |
| Food and drink | Median homepage size, the lightest (454 KB) | Return or shipping terms in data (5% against 11%) and says who it's for (25% against 38%) | Shipping terms in Merchant Center and data; who each product suits (diet, use, occasion) |
| Pet | Most blog articles (median 142) and most often named (24%) | agents.md rewritten (0%) and return or shipping terms (8%) | Rewrite agents.md with sizing by weight and breed, and add policy data |
| Home | Says who it's for (51% against 38%) and video (36%) | Product structured data below average (82% against 86%), though duplicates are rarest (10%) | Make sure every product page outputs one complete Product block |
| Apparel | GTIN (40%), ProductGroup (56%), Product data (93%) | Median blog articles (31 against 72), AI crawler blocks (4%), one H1 (47%) | Fit and durability content, and check no AI search crawler is blocked |

The supplements row shows a store type with strong proof on its pages that rarely makes it into the places AI and Google read first. The pet row shows the opposite: lots of content and the highest naming rate, with the technical policy and agent data left at defaults.

### Which gaps are rarest to close?

Ranking the product page measures by pass rate across all 617 stores shows where a store can most easily stand out:

| Measure | Pass rate, all stores | What passing signals to AI |
| --- | --- | --- |
| agents.md rewritten | 3% | The brand gives agents real policies and guidance |
| Return or shipping terms in structured data | 11% | Policies AI can quote without guessing |
| GTIN in structured data | 23% | The exact product, matchable across sellers |
| ProductGroup variant data | 23% | Which sizes, colors or flavors exist |
| Compares options | 25% | Which product fits which shopper |
| Mentions testing or certification | 30% | Proof AI can repeat |
| Says who it's for | 38% | A match for the shopper's follow up question |

Every row in this table is something fewer than two in five Shopify brand stores do.

## How do I benchmark my own store?

| Step | Where to look | Pass if |
| --- | --- | --- |
| 1. Crawler access | yourstore.com/robots.txt | OAI-SearchBot isn't disallowed |
| 2. agents.md | yourstore.com/agents.md | It contains your real policies and product guidance, not only the default |
| 3. Organization data | Homepage source, search "Organization" | Present, with a description and sameAs profile links |
| 4. Product data | A top product page's source, search "Product" | One block, with price, availability, GTIN and return or shipping terms |
| 5. Variants | Same source | ProductGroup with each variant's size, color or flavor |
| 6. Content | The product page as a shopper sees it | Says who it's for, what proof backs it, how it compares |
| 7. AI answers | ChatGPT, Gemini and Google AI Mode | Named for several real buyer questions in all three, across more than one run |

Compare each result with your product area's column. Anything below the "All" figure is a gap most competitors have closed; anything below 25% that you pass is an advantage most competitors lack.

## What is closing these gaps worth?

A worked example for a store with assumed numbers. AI referred shoppers converted 64% better than organic search on Shopify in Q3 2026, and AI traffic to Shopify stores grew 2.6 times year over year (Shopify via PPC Land).

| Input | Value |
| --- | --- |
| Monthly sessions | 40,000 (assumption) |
| AI referred share today | 1% = 400 sessions (assumption) |
| Organic conversion rate | 1.8% (assumption) |
| AI referred conversion rate | 2.95% (1.8% x 1.64) |
| Average order value | $70 (assumption) |
| AI referred revenue today | About $826 a month |
| At 2.6 times the AI traffic a year from now | About $2,150 a month |

The number grows only for stores AI names. The benchmarks above show where most stores are thin, and those gaps are the cheapest way to separate from competitors who look the same on access.

## What I see in my own work

The pattern in this table is the one I see in client stores: the technical layer is usually fine, and the gap is content and proof. A consumer health brand I work with went from being recommended on 31% of product questions to 74%, with AI referral traffic up 3.4 times, after its product facts were stated plainly enough for AI to match them to specific questions. A young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days. In my AI search projects (more than 50 so far) I work in the same order: fix the data so AI describes the product correctly, then build the content and outside mentions that get it named.

Each area's report goes deeper: [supplements](/reports/ai-search-supplement-brands-2026), [beauty](/reports/ai-search-beauty-brands-2026), [food and drink](/reports/ai-search-food-beverage-brands-2026), [pet](/reports/ai-search-pet-brands-2026), [home](/reports/ai-search-home-brands-2026), [apparel](/reports/ai-search-apparel-brands-2026). The same items as a pass or fail list are in [the AI search checklist for Shopify](/reports/ai-search-checklist-shopify-2026).

Benchmarking your store against these numbers is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas, my full dataset of 620 minus client stores and one store that blocked automated reads.
- **When:** November 16 and 17, 2026. AI mentions come from 48 shopping questions asked in ChatGPT, Gemini and Google AI Mode, November 4 to 11, 2026.
- **How:** robots.txt, agent files, homepage source, the public product feed and the page source of the first product in each feed, read before JavaScript runs. Content checks are keyword based and show whether a topic is mentioned, not how well.
- **Limits:** one product page per store, usually a recent product. "Named by AI" depends on which questions were asked, so an unnamed store may simply not fit them. Area averages are unweighted means of percentages and show correlation, not cause.
- **Outside guidance** from OpenAI, Google and Shopify is quoted from the linked pages, checked December 23, 2026.
- **The worked example** uses assumptions and Shopify's published ratios; it isn't a forecast.

No store or brand is named in this report.

## Sources

- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Google Search Central: Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google Merchant Center: About unique product identifiers](https://support.google.com/merchants/answer/160161/about-unique-product-identifiers)
- [Google Search Central: Merchant return policy structured data](https://developers.google.com/search/docs/appearance/structured-data/return-policy)
- [Vercel: The rise of the AI crawler, December 2024](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- [PPC Land: Shopify Q3 2026 results](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Shopify: AI and organic search are doing different jobs (Q2 2026 data)](https://www.shopify.com/enterprise/blog/ai-search-category-behavior)
- [My report: AI crawler access on Shopify](/reports/ai-crawler-access-shopify)
- [My report: the AI search checklist for Shopify](/reports/ai-search-checklist-shopify-2026)
- [My report: what AI named Shopify brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026)
- [My report: the sources ChatGPT cites](/reports/sources-chatgpt-cites-2026)
