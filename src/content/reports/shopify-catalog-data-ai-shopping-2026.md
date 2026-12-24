---
title: "Shopify Product Data for AI Shopping 2026: 94 Stores"
description: "30% of sampled Shopify products had no barcode, and only 43% passed four basic checks for AI shopping: barcodes, product type, 3 images and a description."
slug: "/reports/shopify-catalog-data-ai-shopping-2026"
h1: "Is your Shopify product data ready for AI shopping?"
answer: "Most Shopify product data is not fully ready for AI shopping. In my November 2026 check of 94 Shopify stores, 30% of sampled products had no barcode on any variant, rising to 63% in food and beverage, and 21% had no product type. Only 43% passed four basic checks: barcodes on every variant, a product type, 3 or more images and a description of at least 150 characters. Google says accurate product matching can't be assured when a GTIN is missing, and OpenAI's ChatGPT feed spec requires a brand, title, description, image and availability for every item."
datePublished: 2026-11-06
dateModified: 2026-12-23
reportStores: 94
faq:
  - question: "Do Shopify products need barcodes (GTINs) for AI shopping?"
    answer: "They help. Google says a GTIN makes a listing easier to find and that accurate matching can't be assured when it's missing. In my November 2026 check of 94 Shopify stores, 30% of sampled products had no barcode on any variant, rising to 63% for food and beverage."
  - question: "What product data do AI shopping tools use?"
    answer: "Product title, description, price, availability, variants, images, product type, brand and identifiers like barcodes. OpenAI's product feed spec for ChatGPT lists brand, title, description, main image and availability as required, and GTIN as optional."
  - question: "How long should Shopify product descriptions be for AI?"
    answer: "Long enough to answer the questions shoppers ask about the product. The median sampled product had a 366 character description, about 60 words. 15% had under 150 characters (6% had none). OpenAI's feed spec allows descriptions up to about 5,000 characters."
  - question: "How many Shopify stores have AI ready product data?"
    answer: "Only 43% of sampled products passed four basic checks: a barcode on every variant, a product type, at least 3 images and a description of at least 150 characters."
  - question: "Which Shopify product types are most likely to be missing barcodes?"
    answer: "Food and beverage (63% of sampled products had no barcode at all) and supplements (40%). Apparel was best, with 88% of sampled products carrying a barcode on every variant."
  - question: "How do Shopify products get into ChatGPT and other AI tools?"
    answer: "Through Shopify Catalog and agentic storefronts, which Shopify announced on December 10, 2025. Shopify's help center says agentic storefronts are active by default for eligible stores and cover channels including ChatGPT, Google AI Mode and Gemini, and Microsoft Copilot."
  - question: "What image size does Google want for product images?"
    answer: "Google Merchant Center recommends around 1500 by 1500 pixels or above, and says at least 500 by 500 pixels becomes the requirement for all products from January 31, 2027."
---

**By Carson Cobb. Data checked November 5, 2026. Updated December 23, 2026 with outside research and new breakdowns.**

Most Shopify product data is not fully ready for AI shopping. In my November 2026 check of 94 US Shopify stores, 30% of sampled products had no barcode on any variant (63% in food and beverage), 21% had no product type, and only 43% passed four basic checks: a barcode on every variant, a product type, at least 3 images and a description of at least 150 characters.

AI shopping runs on product data. When ChatGPT, Gemini or Google AI Mode show a product card, compare two items or answer "does this come in a larger size?", they're reading the same fields your store publishes for every product: title, description, variants, price, images, product type and identifiers like barcodes. Google's own GTIN guidance says that "accurate matching to products can't be assured when GTIN is missing." OpenAI's product feed spec for ChatGPT lists brand, title, description, main image and availability as required for every item.

This report shows what I found field by field, which product types have the biggest gaps, what each AI and shopping system asks for, and how I'd fix it.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Sampled products with no barcode on any variant | 30% | 94 stores, one product each |
| Food and beverage products with no barcode | 63% | 16 stores |
| Sampled products with no product type | 21% | 94 stores |
| Sampled products passing all four checks | 43% | 94 stores |
| Median description length | 366 characters, about 60 words | 94 stores |
| Median images on the sampled product | 6 | 94 stores |
| Stores with more than half their catalog under 300 characters | 36% | Up to 250 products per store |
| Google's recommended product image size | About 1500 × 1500 pixels or above | Google Merchant Center |

## The short version

- **30% of sampled products had no barcode on any variant.** In food and beverage it was 63%.
- **21% of sampled products had no product type.** 6% of stores had no product types anywhere in their catalog.
- **Descriptions were short.** The median sampled product had 366 characters, about 60 words. 15% had under 150 characters. 6% had none.
- **Images were the strongest field.** The median sampled product had 6 images, and only 12% had fewer than 3.
- **Only 43% passed four basic checks:** barcodes on every variant, a product type, 3 or more images and a description of at least 150 characters.

## How do Shopify products get to AI shopping tools?

Shopify now sends product data to AI tools directly. It announced agentic storefronts on December 10, 2025, naming ChatGPT, Perplexity and Microsoft Copilot, with others to follow. Shopify said Shopify Catalog, after a one time setup, would "syndicate and surface your products to AI chats everywhere," and that it structures product data for AI by inferring categories, extracting attributes, merging variants and grouping identical items. Shopify's help center now lists ChatGPT, Google AI Mode and Gemini, Microsoft Copilot and Meta as channels, says agentic storefronts are "active by default for eligible stores," and says every AI channel requires products to be eligible for Shopify Catalog.

Google's AI Mode also draws on Google's own shopping data, which comes from Merchant Center feeds and the web. Either way, what AI knows about your product starts with what your store publishes. Shopify Catalog can infer some things, but it can't invent a barcode you never entered or a fact your description never states.

## What did the sampled product on each store have?

| Check | Stores passing |
| --- | --- |
| SKU on every variant | 93% |
| Product type set | 79% |
| 3 or more images | 88% |
| Description of 150 characters or more | 85% |
| Barcode on every variant | 63% |
| All four of barcode, type, images and description | 43% |

**Barcodes were the most common gap.** A barcode, usually a UPC or EAN, is the field Google uses to recognize that your product is the same product a retailer or review site is talking about. Without it, your listing is harder to match to reviews and comparisons. Google Merchant Center's GTIN page says products with missing or incorrect GTINs "may have limited visibility," and that if a product has a GTIN assigned and it isn't submitted, "the product could be disapproved." It also says that including a GTIN "can increase the performance of the product."

Among sampled products with more than one variant, 69% had a barcode on every variant, 16% on none, and the rest on some. Partial coverage matters because shoppers often ask about a specific size or flavor, and that's the variant AI needs to identify.

The four checks fail for different reasons. SKUs are almost universal (93%) because inventory and fulfillment need them. Barcodes, product types and long descriptions don't break anything inside the store when they're missing, so they get skipped. The fields a store needs to operate are filled in; the fields an outside system needs to understand the product are not.

## Which product types are missing barcodes?

| Product type | Stores | Every variant has a barcode | No barcode at all |
| --- | --- | --- | --- |
| Apparel | 16 | 88% | 6% |
| Beauty and skincare | 16 | 81% | 19% |
| Pet | 15 | 67% | 20% |
| Home | 16 | 63% | 31% |
| Supplements | 15 | 40% | 40% |
| Food and beverage | 16 | 38% | 63% |

Apparel and beauty brands usually sell through retailers that require barcodes, so the data is already there. Food and supplement brands, many of them direct to consumer first, were the most likely to skip it, even though food and supplements are where shoppers ask AI the most specific questions: ingredients, sugar, testing, dosage.

There is a fair exception. Google's GTIN page says some products don't have a GTIN assigned and don't need one, which covers custom, handmade and some small batch goods. A food brand selling only from its own site may never have registered barcodes. But if a product is also sold in a retailer or on Amazon, it almost certainly has one, and leaving it off the Shopify product means the store's own listing is the one that can't be matched.

## What does each system ask for?

| Field | Google Merchant Center | OpenAI product feed (ChatGPT) | Where it lives on Shopify |
| --- | --- | --- | --- |
| Brand | Required for products with a clear brand | Required, "as shown on the product page" | Vendor field |
| Title | Required | Required, aim for at most 150 characters | Product title |
| Description | Required | Required, factual, plain text, aim for at most 5,000 characters | Description field |
| GTIN (barcode) | Recommended for all products with a manufacturer GTIN | Optional, exactly 8, 12, 13 or 14 digits with a valid check digit | Barcode field on each variant |
| Main image | Required; at least 500 × 500 pixels from January 31, 2027, around 1500 × 1500 recommended | Required, a direct image URL showing this variant | Product and variant images |
| Additional images | Optional | Optional | Product media |
| Availability | Required | Required; empty or unrecognized values reject the row | Inventory settings |
| Category | Google product category | Optional category path | Product category and product type |

Two things stand out. First, every system treats the description as required, and OpenAI's spec allows up to about 5,000 characters, which is more than ten times the median Shopify description I measured. Second, OpenAI's spec says to "preserve leading zeros" in GTINs and to omit the field if no GTIN is assigned, so a made up or truncated barcode is worse than none.

## Are Shopify product descriptions long enough?

| Description length on the sampled product | Stores |
| --- | --- |
| None | 6% |
| 1 to 149 characters | 9% |
| 150 to 1,000 characters | 67% |
| Over 1,000 characters | 18% |

The first two rows add up to the 15% of sampled products under 150 characters. The median sampled description was 366 characters. Across each store's catalog, the median store's typical product had 395 characters, and the median store had 28% of its products under 300 characters. For 36% of stores, more than half the catalog was under 300 characters.

A few sentences can't answer the questions people now type into AI. In my research, the questions that change AI recommendations most are long and specific: who it's for, what it's made of, how it fits, what it's tested for. See [how question wording changes AI recommendations](/reports/how-question-wording-changes-ai-recommendations). A description is where the answers to those questions live in your product data.

| Question a shopper asks AI | Field that should answer it | Covered by a 60 word description? |
| --- | --- | --- |
| "Is this good for sensitive skin?" | Description, ingredients | Sometimes |
| "What size should I get if I'm usually between sizes?" | Description, size guide | Rarely |
| "How much sugar is in it?" | Description, nutrition facts | Rarely |
| "Is it third party tested?" | Description | Rarely |
| "What's in the box?" | Description | Sometimes |
| "Does it come in a bigger size?" | Variants | Yes, if variants are set up |

One caution: some stores put most of their product content in theme sections or apps instead of the description field. Those sections may show on the page, but they don't travel with your product data into feeds and catalogs. If AI tools read your catalog instead of your page, that content isn't there. My report on [product data depth and answer first content](/reports/product-data-depth-answer-first-content) goes further on this.

## How complete are product types and images across the catalog?

| Across up to 250 products per store | Median store |
| --- | --- |
| Products with a product type | 94% |
| Products with 3 or more images | 86% |
| Products with tags | 99% |

Half the stores (49%) set a product type on at least 95% of their products. 6% set none at all. Product type is a simple field, but it's one of the ways your catalog tells an AI what a product is before it reads the description.

Images were the strongest part of most catalogs. AI product cards lead with an image, so this is good news, but 6% of sampled products had only one image. Baymard Institute's product page research found that 42% of users try to judge a product's size from its images and that 37% of sites don't provide images showing the product in scale. Google Merchant Center asks for a clean, unobstructed view of the product, filling about 75% to 90% of the image, with no promotional overlays.

## How long does it take to fix? A worked example

Take a store at the typical size in my data, about 60 products with an average of 3 variants each. The time per item is my own working estimate, not a benchmark.

| Task | Items | Time each (estimate) | Total |
| --- | --- | --- | --- |
| Add barcodes to every variant | 180 variants | 30 seconds | 1.5 hours |
| Set a product type on every product | 60 products | 15 seconds | 15 minutes |
| Expand the 10 best sellers' descriptions to answer real questions | 10 products | 30 minutes | 5 hours |
| Add a third image to products with fewer than 3 | About 7 products (12%) | 15 minutes | 1.75 hours |
| Check the feed in Merchant Center for the best sellers | 10 products | 5 minutes | 50 minutes |

That is about 9 hours of work for a typical catalog, most of it on descriptions. Barcodes are the fastest win: if they exist on your packaging or in your retailer paperwork, adding them through a bulk CSV edit takes far less time than the table assumes.

## What to do with this

1. **Add barcodes to every variant that has one.** If your products have UPCs, put them in the barcode field for every size and flavor, not just the default variant. Keep leading zeros.
2. **Set a product type on every product.** Use plain names a shopper would use.
3. **Move key product facts into the description.** Who it's for, what it's made of, sizing and fit, ingredients, testing and what's in the box. Content that only lives in theme sections or apps doesn't travel to feeds.
4. **Give every product at least 3 images,** including one that shows scale or the product in use.
5. **Check your feed, not just your page.** Look at what Google Merchant Center and your Shopify catalog actually contain for your best sellers.
6. **Check your agentic storefront settings.** In Shopify admin under Sales channels, Agentic, see which AI channels your products are eligible for.

Product data and feed findings for Google and ChatGPT are part of [Close the Gap](/close-the-gap). For a quick read on one page, get your [gap report](/ai-visibility-check). Filling these gaps from metafields, variant by variant, is part of my [Shopify structured data](/shopify-structured-data) work.

## What I see in my work

Across more than 50 AI search projects, the product data problems I find most are the quiet ones: a barcode on the default variant only, a description that was written for a launch and never updated, a product type left as whatever the importer set. When I fix them, the change shows up in what AI says about the product, not just in feeds. A consumer health brand I worked with went from recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x, and complete, specific product data was part of that work.

## Methodology and limits

- **Stores:** the 94 US Shopify stores in my [AI Readiness Index](/reports/shopify-ai-readiness-index-2026), across apparel, beauty and skincare, food and beverage, home, pet and supplements.
- **Sampled product:** one product page per store. Data came from that product's public Shopify product data: variants, barcodes, SKUs, product type, images and description.
- **Catalog:** up to the first 250 products from each store's public product listing, excluding gift cards. 29% of stores had 250 or more products, so for those stores this is a sample of the catalog.
- **Barcode:** a barcode field with at least 8 characters.
- **Description length:** visible text characters in the product description field, after removing formatting.
- **Date:** checked November 5, 2026.
- **Limits:** one product per store for the product level checks. Barcodes only apply to products that have one, so some products without a barcode, like custom or handmade goods, may be correct. I didn't validate barcode check digits or read Merchant Center feeds directly.
- **December 2026 additions:** the "1 to 149 characters" row is the 15% under 150 minus the 6% with none. The worked example uses my own time estimates and an assumed 3 variants per product. The field comparison table is built from Google's and OpenAI's published specs as read on December 23, 2026.

Related: [How to name products for Google and AI](/reports/naming-products-for-google-and-ai), [What AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026), [Shopify product schema completeness](/reports/shopify-product-schema-completeness-2026), [Shopify GTIN and product identifiers](/reports/shopify-gtin-product-identifiers-2026).

No store or brand is named in this report.

## Sources

- [Shopify: Winter '26 Edition, agentic storefronts, December 10, 2025](https://www.shopify.com/news/winter-26-edition-agentic-storefronts)
- [Shopify Help Center: agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Google Merchant Center Help: GTIN attribute](https://support.google.com/merchants/answer/6324461?hl=en)
- [Google Merchant Center Help: image link attribute](https://support.google.com/merchants/answer/6324350?hl=en)
- [OpenAI: product feed schema for ChatGPT commerce](https://developers.openai.com/commerce/specs/file-upload/products)
- [Baymard Institute: current state of ecommerce product page UX, updated March 18, 2026](https://baymard.com/blog/current-state-ecommerce-product-page-ux)
- [My report: Shopify AI Readiness Index](/reports/shopify-ai-readiness-index-2026)
- [My report: how question wording changes AI recommendations](/reports/how-question-wording-changes-ai-recommendations)
- [My report: Shopify GTIN and product identifiers](/reports/shopify-gtin-product-identifiers-2026)
