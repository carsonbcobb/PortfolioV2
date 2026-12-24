---
title: "Shopify Product Schema Completeness 2026: 94 Stores"
description: "89% of 94 Shopify stores had Product structured data, but only 62% included a rating, 46% a GTIN and 11% shipping or return details. Field by field results."
slug: "/reports/shopify-product-schema-completeness-2026"
h1: "Product and merchant schema completeness"
answer: "Shopify product schema usually covers the basics but misses the details AI shoppers ask about. In my November 2026 check of 94 Shopify stores, 89% had Product structured data, and almost all included name, price and availability, the fields Google requires. But only 62% included a rating, 46% a GTIN and 11% each shipping details or a return policy, all fields Google recommends. 28% of stores running a review app had no rating in their structured data."
datePublished: 2026-11-04
dateModified: 2026-12-23
reportStores: 94
faq:
  - question: "What share of Shopify stores have Product structured data?"
    answer: "89% of 94 stores I checked in November 2026 had Product structured data on their best selling product page. Almost all included name, price and availability. The gaps were ratings, product identifiers, shipping and returns."
  - question: "Which Product schema fields does Google require for merchant listings?"
    answer: "Google requires name, image and offers with a price and currency for merchant listings. It recommends many more, including aggregateRating, brand, GTIN, SKU, color, size, material, shippingDetails and hasMerchantReturnPolicy."
  - question: "Do Shopify stores include review ratings in their structured data?"
    answer: "Only 62% of stores with Product structured data included an aggregate rating. Among stores running a review app, 28% still had no rating in their structured data, so the stars shoppers see were not in the data machines read."
  - question: "How many Shopify stores include GTINs in structured data?"
    answer: "46% of stores with Product structured data included a GTIN in November 2026, and 25% an MPN. Google says products that have a GTIN but omit it may have limited visibility in Merchant Center."
  - question: "How many Shopify stores include shipping and return details in structured data?"
    answer: "11% each. Shipping and return policy fields were the least common in the study, even though Google recommends them and they answer questions shoppers ask AI before buying. Google also accepts store wide policies in Organization markup."
  - question: "Does schema markup help AI search?"
    answer: "Microsoft has said it does for its own models. Bing's Fabrice Canel confirmed in March 2025 that schema markup helps Microsoft's LLMs understand content, and Microsoft's 2025 guidance describes schema as code that helps search engines and AI systems understand content."
  - question: "How many Shopify stores publish the wrong brand name in schema?"
    answer: "10 of 84 stores with Product structured data (12%) published a brand that isn't the name shoppers know, such as a legal entity ending in LLC, a domain, a supplier name or a product color."
---

**By Carson Cobb. Data checked November 2026, updated December 23, 2026.**

Shopify product structured data covers what Google requires and skips most of what it recommends. In my check of 94 Shopify stores in November 2026, 89% had Product structured data on their best selling product page, and nearly all of those included a name, a price and availability. But only 62% included a star rating, 46% a GTIN barcode number and 11% each shipping details or a return policy. Google lists every one of those as a recommended field for merchant listings.

Structured data is the part of a product page written for machines: the name, price, stock status, rating and policies in a format a crawler can read without guessing. Google has used it for years. Microsoft has said it helps its AI models understand content. When an AI assistant answers "how much is it," "is it any good" or "can I return it," clean structured data is the most direct source it has.

This report shows which fields Shopify stores publish, how that compares with what Google and OpenAI ask for, why ratings and identifiers go missing, and which fixes are worth doing first.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Stores with Product structured data on the best seller | 89% (84 of 94) | 94 stores |
| Name, price and availability | 98% to 100% | 84 stores with Product data |
| Aggregate rating | 62% | 84 stores |
| GTIN | 46% | 84 stores |
| Shipping details | 11% | 84 stores |
| Return policy | 11% | 84 stores |
| Stores running a detectable review app | 79% (74 of 94) | 94 stores |
| Review app stores with no rating in their structured data | 28% | Stores with both |
| Wrong brand name in structured data | 12% (10 of 84) | 84 stores |
| Homepages with no structured data at all | 19% | 94 stores |

Source: my scan of 94 US Shopify stores, November 2026. Method at the end.

## Which Product schema fields do Shopify stores include?

The basics, almost always. Everything else, much less often. Among the 84 stores with Product structured data on their best selling product page:

| Field | What it tells a machine | Stores with it | Google merchant listings | OpenAI product feed |
| --- | --- | --- | --- | --- |
| Name | What the product is | 100% | Required | title, required |
| Price and availability | What it costs and whether it ships | 98% | Price required; availability recommended | price |
| Brand | Who makes it | 96% | Recommended | brand, required |
| Image | What it looks like | 92% | Required | Not compared here |
| Description | What it does | 89% | Recommended | description, required |
| SKU | The store's own product code | 86% | Recommended | item_id |
| Aggregate rating | Average stars and review count | 62% | Recommended | star_rating and review_count, optional |
| GTIN | The barcode number used across retailers | 46% | Recommended | gtin, optional |
| MPN | The manufacturer part number | 25% | Recommended | mpn, optional |
| Individual reviews | Text of specific reviews | 18% | Recommended | Not a feed field |
| Shipping details | Cost and delivery time | 11% | Recommended (offer level or store wide) | shipping, optional |
| Return policy | Return window and method | 11% | Recommended (offer level or store wide) | return fields, optional |

Sources for the last two columns: [Google merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) and [OpenAI product feed spec](https://developers.openai.com/commerce/specs/feed.md).

The pattern is clear. Shopify themes output what the theme knows: the product name, price, image, description, SKU and the vendor field as brand. Anything that comes from outside the theme (ratings from a review app, barcodes from the catalog, policies from the shipping setup) is where the data thins out. The catalog side, from barcodes to product types and images, is covered in [is your Shopify product data ready for AI shopping?](/reports/shopify-catalog-data-ai-shopping-2026)

To put the Shopify numbers in context, the HTTP Archive's 2024 Web Almanac found JSON LD on 41% of all web pages it crawled, and the Product type on just 0.77% ([HTTP Archive](https://almanac.httparchive.org/en/2024/structured-data)). Shopify stores are far ahead of the web as a whole on having Product data at all, because the themes add it. They're not ahead on completeness.

## Why are star ratings missing from Shopify structured data?

Because the stars shoppers see and the stars machines read come from different places. 74 of 94 stores (79%) were running a review app I could detect. But among stores with both a review app and Product structured data, 28% had no rating in that structured data at all. The reviews were on the page for shoppers. They weren't in the data.

There are two common causes:

1. **Ratings added by script after the page loads.** Some review apps inject their widget and rating markup with JavaScript. Google can render JavaScript, but the crawlers behind ChatGPT, Claude and Perplexity generally read the page as the server first sends it. See [AI crawler access on Shopify](/reports/ai-crawler-access-shopify).
2. **A separate, disconnected block.** Some apps add their own Product block with the rating, next to the theme's block without it. Machines then see two products, one with a price and no rating and one with a rating and no price. The [duplicate schema report](/reports/duplicate-product-schema-ai-visibility) covers that problem.

Google's rules add a third requirement: the rating must be visible on the page. Google's review snippet guidelines say marked up review content must be readily available to users on the marked up page, and that an AggregateRating needs a ratingValue plus a ratingCount or reviewCount ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)). Most review apps handle this correctly when they output the rating in the page source; the problems start when they don't output it at all.

Ratings matter because shoppers weigh them heavily. Northwestern's Spiegel Research Center found purchase likelihood for a product with five reviews is 270% greater than for a product with none ([Spiegel Research Center](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/)). An AI assistant answering "which one is best reviewed" can only use the ratings it can read. Which review apps put ratings in the data most often is covered in the [review apps report](/reports/shopify-review-apps-2026).

## Why do GTINs matter in product schema?

A GTIN is the barcode number (UPC in the US, EAN elsewhere) that identifies the same product across every retailer. 46% of stores with Product data included one, and 25% an MPN.

Without a GTIN, a machine has to match your product to reviews, prices and listings elsewhere by name, which fails easily when names differ slightly. Google's Merchant Center specification says products that have a GTIN but omit it may have limited visibility, and warns that an incorrect GTIN gets a product disapproved ([Google Merchant Center](https://support.google.com/merchants/answer/7052112?hl=en)). OpenAI's feed spec requires that a GTIN, when given, be exactly 8, 12, 13 or 14 digits with a valid check digit ([OpenAI](https://developers.openai.com/commerce/specs/feed.md)).

Many direct to consumer brands never bought barcodes because they only sell on their own site. If your products have them (anything sold through retail or Amazon usually does), they belong in Shopify's barcode field, which most themes then output as the GTIN. More detail in [GTINs on Shopify](/reports/shopify-gtin-product-identifiers-2026).

## Why do shipping and return policies belong in structured data?

Because they answer the last questions before purchase, and almost nobody includes them. Only 11% of stores had shipping details and 11% a return policy in their Product structured data.

Google recommends both for merchant listings. Its documentation also recommends a store wide approach: a global shipping policy and a global return policy in Organization markup, with offer level versions only for products that need to override them ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)). That's good news for Shopify stores, because one Organization block on the homepage can cover every product. This study measured offer level fields only, so stores using the store wide approach would show as missing here; the [shipping and return policy schema report](/reports/shopify-shipping-return-policy-schema-2026) looks at both.

Shoppers care. In Baymard's survey of US online shoppers, 40% of those who abandoned an order cited extra costs, 20% slow delivery and 13% an unsatisfactory returns policy ([Baymard Institute](https://baymard.com/lists/cart-abandonment-rate)). When a shopper asks an AI assistant "does this ship fast" or "can I return it," structured policy data is the cleanest answer it can find.

## Why do brand names in schema go wrong?

10 of 84 stores (12%) published a brand name in their structured data that isn't the name shoppers know. What I found, with names removed: the company's legal entity name ending in LLC, the store's domain name, a supplier name, an abbreviation, and one store where the brand field contained a product color.

These usually come from Shopify's vendor field, which many themes output as the brand. Teams fill in the vendor for internal reasons (supplier tracking, accounting) and never look at it again. When the brand field is wrong, a machine has to choose between what the page says and what the data says. It's an easy fix that almost nobody checks. See [whether your brand name is the same everywhere AI looks](/reports/shopify-brand-name-consistency-2026) and the [product type, tags and vendor report](/reports/shopify-product-type-tags-vendor-data-2026).

## Does schema markup help AI search?

Microsoft has said so for its own systems. Bing's Fabrice Canel said at SMX Munich in March 2025 that schema markup helps Microsoft's LLMs understand content ([Search Engine Land](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455)), and Microsoft's October 2025 guidance on AI search describes schema as code that "helps search engines and AI systems understand your content," labeling it as a product, review, FAQ or event ([Microsoft Advertising](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)).

That's not the same as saying schema decides recommendations. My own test of whether changing schema changes what ChatGPT says is in [does schema change what ChatGPT says?](/reports/does-schema-change-what-chatgpt-says) The honest summary is that structured data makes your facts easier to read correctly. It doesn't make a weak product page strong, but a missing rating or a wrong brand name is a fact a machine either can't see or sees wrong.

## What else do Shopify stores mark up beyond the product page?

| Page | Structured data checked | Stores with it |
| --- | --- | --- |
| Homepage | Organization | 73% |
| Homepage | Organization with links to social profiles (sameAs) | 61% |
| Homepage | Site search action | 65% |
| Homepage | No structured data at all | 19% |
| Product page | Breadcrumbs | 37% |
| Product page | FAQ markup | 17% |
| Collection page | Collection or item list | 25% |
| FAQ page | FAQ markup | 17% |
| Blog article | Article or BlogPosting | 57% |
| About page | About page markup | 2% |

The homepage Organization block is how a brand tells machines "this site, these social profiles and this logo are the same company," and it's where Google recommends putting store wide shipping and return policies. 39% of stores don't make the social profile connection, and 19% have no homepage structured data at all. See the [Organization schema report](/reports/shopify-organization-schema-2026).

## Which schema fixes should a Shopify store do first?

Rank them by how often they're missing and how hard they are to fix.

| Fix | Stores missing it | Effort | Why it matters |
| --- | --- | --- | --- |
| Rating in the Product block | 38% | Low to medium: review app setting or theme snippet | Stars in search and in AI answers |
| Correct brand name | 12% wrong | Low: bulk edit vendor | Brand identity across every system |
| GTIN | 54% | Low if barcodes exist; otherwise buy them | Matching across retailers and reviews |
| Store wide shipping and return policy | 89% lack offer level data | Medium: one Organization block | Answers the last questions before purchase |
| One Product block, not two | See duplicate schema report | Medium: remove app or theme duplicate | Avoids conflicting prices and ratings |
| Variants with their own price and stock | See variant schema report | Medium to high: theme work | Size, color and flavor questions |

"Stores missing it" is 100% minus the share with the field among the 84 stores with Product data. Variant data is covered in [variant schema on Shopify](/reports/shopify-productgroup-variant-schema-2026).

### A five minute check on your own store

1. Open your best selling product page and view the page source.
2. Search for "aggregateRating". It should appear once, inside your Product block.
3. Search for "gtin". If your products have barcodes, it should be there.
4. Search for "brand" and read the value. Is it your brand name exactly as shoppers know it?
5. Run the page through Google's Rich Results Test and confirm one Product with a rating, no errors.

## What I see in my work

Structured data has been part of my Shopify work for years, and I write and fix it myself, product by product. Most stores I open have exactly the profile in this data: the theme's Product block is fine, the rating lives in a review widget that machines can't read, the vendor field says something odd, and nobody has thought about shipping or return data.

Fixing those is rarely the whole job, but it's part of every AI search project I've done, more than 50 of them. A consumer health brand went from recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x, and accurate structured product data was part of that work. Client work is under NDA; more on the [results page](/results).

Filling these fields from your catalog, variant by variant, is part of my [Shopify structured data](/shopify-structured-data) work.

## Methodology and limits

- **Stores:** 94 US Shopify stores across apparel, beauty and skincare, food and beverage, home, pet and supplements, 15 or 16 per category, drawn from the same dataset as my other reports.
- **Pages:** for each store, one best selling product page, the homepage, one collection, the FAQ page if one exists, the blog index and one article, and the about page. Checked in November 2026.
- **Product fields:** read from all Product and ProductGroup JSON LD blocks on the product page after it finished loading, including offers and variants. A field counts if any block on the page included it with a value. Empty values don't count.
- **Review apps:** detected from the scripts and resources each product page loaded.
- **Brand mismatch:** the brand field compared with the store's own name, by hand. Retailers that sell other brands were not counted as mismatches.
- **Limits:** 94 stores is a modest sample, so each share has a margin of several points. One product page per store. Shipping and return policies were checked at the offer level on the product page; store wide policies in Organization markup elsewhere on the site weren't counted toward those two rows. A field being present doesn't mean its value is correct. The Google and OpenAI columns describe their published documentation, not how either system weighs each field.
- **Outside sources:** every outside figure was checked against the cited source on December 23, 2026.

Related: [how to name products for Google and AI](/reports/naming-products-for-google-and-ai), [structured data gaps](/reports/shopify-structured-data-gaps-2026), [what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026).

No store is named in this report. [Get your gap report](/ai-visibility-check) to see what AI reads from your product pages.

## Sources

- [Google Search Central: merchant listing (Product, Offer) structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google Search Central: review snippet (Review, AggregateRating) structured data](https://developers.google.com/search/docs/advanced/structured-data/review-snippet)
- [Google Merchant Center Help: product data specification](https://support.google.com/merchants/answer/7052112?hl=en)
- [OpenAI: product feed schema for ChatGPT commerce](https://developers.openai.com/commerce/specs/feed.md)
- [HTTP Archive: Web Almanac 2024, structured data chapter](https://almanac.httparchive.org/en/2024/structured-data)
- [Search Engine Land: Microsoft Bing and Copilot use schema for their LLMs, March 2025](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455)
- [Microsoft Advertising: optimizing your content for inclusion in AI search answers, October 2025](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)
- [Spiegel Research Center, Northwestern University: how online reviews influence sales](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/)
- [Baymard Institute: cart abandonment rate statistics, October 2026](https://baymard.com/lists/cart-abandonment-rate)
- [My duplicate product schema report](/reports/duplicate-product-schema-ai-visibility)
- [My GTINs on Shopify report](/reports/shopify-gtin-product-identifiers-2026)
- [My shipping and return policy schema report](/reports/shopify-shipping-return-policy-schema-2026)
