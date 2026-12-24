---
title: "Shopify Variant Schema 2026: ProductGroup, Size, Color"
description: "23% of 516 Shopify product pages use ProductGroup structured data for variants, 56% in apparel but 6% in beauty. Only 3% state a color and 2% a size."
slug: "/reports/shopify-productgroup-variant-schema-2026"
h1: "Variant schema on Shopify: do product pages tell AI which sizes, colors and flavors exist?"
answer: "Most Shopify product pages don't tell AI which variants exist. In my November 2026 check of 516 Shopify product pages with Product structured data, 23% used ProductGroup, the variant markup Google has supported since 2024, from 56% in apparel to 6% in beauty. Only 3% stated a color and 2% a size in structured data, so a machine often has to guess whether a size or flavor exists and what it costs."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "What is ProductGroup schema?"
    answer: "ProductGroup is structured data for a product that comes in variants, like sizes, colors or flavors. It lists each variant as its own Product with its own price, stock and identifiers, uses variesBy to say which attributes change and productGroupID for the parent. Google added support for it in 2024."
  - question: "How many Shopify stores use ProductGroup schema?"
    answer: "In November 2026, 120 of 516 Shopify product pages with Product structured data (23%) used ProductGroup. Apparel was highest at 56%. Beauty was lowest at 6%."
  - question: "Which variesBy values does Google support?"
    answer: "Google's documentation lists six: color, size, suggestedAge, suggestedGender, material and pattern, written as full schema.org URLs. Flavor, scent and count aren't on the list, so those variants still need clear names and their own Product entries."
  - question: "Why does variant data matter for AI shopping?"
    answer: "Shoppers ask for a specific variant: the unscented one, the large size, the navy color. If structured data only describes the default variant, a machine has to guess whether the one they asked for exists and is in stock. Only 12% of ProductGroup pages I checked stated a color or size."
  - question: "Does Google Merchant Center require variant data?"
    answer: "Yes, for variants in the US and several other markets. Merchant Center requires item_group_id for variant products there, and color and size for products sold in multiple colors or sizes. OpenAI's product feed also uses a group ID and a variant dictionary for variants."
  - question: "How do I add ProductGroup schema to a Shopify store?"
    answer: "Many newer themes output it automatically. If yours doesn't, a developer can update the theme's structured data snippet or you can use a schema app. Each variant should carry its own price, availability, GTIN, URL and the attribute value that varies."
---

**By Carson Cobb. Data collected November 16 and 17, 2026, updated December 23, 2026.**

Most Shopify product pages don't tell machines which variants exist. In my check of 516 Shopify product pages with Product structured data in November 2026, only 23% used ProductGroup, the markup Google added support for in 2024 to describe products that come in sizes, colors and other options. Apparel led at 56%; beauty trailed at 6%. And even where ProductGroup was used, the attribute values were usually missing: only 3% of all pages stated a color and 2% a size in their structured data.

Shoppers rarely want "the product." They want the 2 pack, the medium, the fragrance free one, the chicken flavor. When they ask an AI assistant for that, it needs to know the variant exists, what it costs and whether it's in stock. Structured data can say all of that. Usually it doesn't.

This report covers how 516 Shopify product pages describe variants, what Google, Merchant Center and OpenAI ask for, why the gaps cluster in beauty and supplements, what correct markup looks like, and how to fix it.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Product pages loaded | 598 | 617 stores |
| Pages with Product structured data | 86% (516) | 598 pages |
| Pages using ProductGroup | 23% (120) | 516 pages |
| ProductGroup pages stating a color or size | 12% (15) | 120 pages |
| Pages stating a color | 3% | 516 pages |
| Pages stating a size | 2% | 516 pages |
| Pages stating a material | 1% | 516 pages |
| Pages filling the product classification field | 32% | 516 pages |
| Pages with two or more Product blocks | 21% | 598 pages |
| Pages with structured data that fails to parse | 5% | 598 pages |

Source: my check of one product page per store across 617 Shopify brand stores, November 16 and 17, 2026. Method at the end.

## What is ProductGroup schema?

ProductGroup is the schema.org type for a product that comes in variants. Instead of one Product with one price, the page describes a parent group and lists each variant as its own Product, with its own price, availability, identifiers and the attribute value that makes it different.

Google announced support in February 2024, adding the ProductGroup type with three properties (hasVariant, variesBy and productGroupID), an isVariantOf property for variants, and validation in Search Console and the Rich Results Test ([Search Engine Land](https://searchengineland.com/google-adds-support-for-product-variants-and-clarifies-return-fees-437701); [Google Search Central blog](https://developers.google.com/search/blog/2024/02/product-variants?hl=en)). Google said at the time that variants "must be grouped together under one 'parent' product."

| Property | What it does | Google's rule |
| --- | --- | --- |
| hasVariant | Lists each variant Product under the group | Or each variant can point back with isVariantOf |
| productGroupID | The parent ID, sometimes called the parent SKU | Required on the group or on each variant via inProductGroupWithID; must match if both |
| variesBy | Names the attributes that change between variants | Full schema.org URLs from a supported list |
| Variant sku or gtin | Unique ID for each variant | Each variant needs one |
| Variant offers | Price and availability per variant | Each variant needs regular Product markup with required properties |
| Variant URL | Lets each variant be preselected | Each variant must be reachable by its own URL showing the right image, price and stock |

Source: [Google Search Central, product variant structured data](https://developers.google.com/search/docs/appearance/structured-data/product-variants), last updated September 2026.

Google supports six variesBy values: color, size, suggestedAge, suggestedGender, material and pattern. Flavor, scent, count and strength aren't on the list. That doesn't mean those variants can't be described. Each still gets its own Product entry with a clear name, price and identifier. It does mean beauty, food and supplement brands can't lean on variesBy alone, and need clear variant names to carry the attribute.

## How many Shopify stores use ProductGroup schema?

23% of product pages with Product structured data. The spread by category is wide.

| Product area | Product pages with schema | ProductGroup | Color or size stated |
| --- | --- | --- | --- |
| Supplements | 106 | 20% | 1% |
| Beauty | 108 | 6% | 1% |
| Food and drink | 121 | 19% | 1% |
| Pet | 36 | 31% | 3% |
| Home | 59 | 17% | 5% |
| Apparel | 86 | 56% | 13% |
| **All** | **516** | **23%** | **3%** |

Apparel accounts for a large share of ProductGroup use. At 56% of 86 pages it's roughly 48 of the 120 ProductGroup pages, about 40%, from a category that's only 17% of the pages with schema. That's estimated from the rounded percentages in the table, so treat it as approximate.

The likely reason is that the themes and apps popular with clothing brands handle size and color variants carefully, because apparel lives or dies on them. Google's Merchant Center reinforces it: color and size are required for apparel in the US and several other markets, and for any product sold in multiple colors or sizes ([Google Merchant Center](https://support.google.com/merchants/answer/7052112?hl=en)).

## Why is ProductGroup without attribute values half a job?

Because it tells a machine there are four variants, but not that they're four sizes. Of the 120 pages using ProductGroup, only 15 (12%) stated a color or size in the product data. The rest listed variants with prices and stock, but no attribute value a machine could match to "the large one" or "the navy one."

| What the markup says | What a machine can answer |
| --- | --- |
| One Product, default variant only | "It costs $29 and is in stock" (for one variant) |
| ProductGroup with variants, no attributes | "There are 4 versions at different prices" |
| ProductGroup with variants named clearly | "There's an 8 oz and a 16 oz" (from the names) |
| ProductGroup with variants, variesBy and attribute values | "The 16 oz is $42 and in stock; the navy medium is sold out" |

Only the last row answers the question a shopper actually asks. And the variant name is the fallback that matters most for categories outside Google's six attributes. A variant named "Option 2" in Shopify becomes "Option 2" in the structured data. A variant named "Unscented, 8 oz" carries its meaning wherever it goes.

## Why do beauty and supplement stores have the biggest variant gaps?

Beauty (6% ProductGroup) and supplements (20%) are where the gap hurts most. Shade, scent, strength, flavor and count are exactly what shoppers specify in AI questions, such as "fragrance free," "90 capsules" or "a shade for olive skin." These stores are the least likely to describe variants at all, and their most important attributes (scent, flavor, count) aren't in Google's supported variesBy list.

There's a second reason. Many beauty and supplement brands list variants as separate products ("Serum 30 ml" and "Serum 50 ml" as two listings) rather than as variants of one product. That isn't wrong, but it means there's no group to describe unless the store links them. Shopify's catalog for AI shopping lets stores group separate products that are variants of the same product into one listing ([Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products)), which is one way to close that gap on the feed side.

## What do Google Merchant Center and OpenAI ask for on variants?

Feeds describe variants with a group ID plus per variant attributes, the same idea as ProductGroup.

| Requirement | Google Merchant Center | OpenAI product feed |
| --- | --- | --- |
| Group identifier | item_group_id, required for variants in the US, UK, Germany, France, Japan and Brazil; max 50 characters | item_group_id (alias of group_id), conditionally required for variants |
| Variant attributes | color, size and others; required when sold in multiple colors or sizes | variant_dict, an object of attribute keys and values |
| Variant flag | Not a separate field | listing_has_variations, true on every variant row |
| Per variant ID | Each variant is its own item | Each variant is its own item_id |

Sources: [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112?hl=en), [OpenAI product feed spec](https://developers.openai.com/commerce/specs/feed.md).

The practical point is consistency. If your Merchant Center feed groups four sizes under one item_group_id but your page markup describes one product with one price, Google and any AI reading both get two different pictures. The page and the feed should describe the same variants with the same prices and stock.

## What does correct ProductGroup markup look like?

A simplified example for a product in two sizes. Real markup also carries images, brand, description and ratings.

```json
{
  "@context": "https://schema.org",
  "@type": "ProductGroup",
  "name": "Unscented Body Lotion",
  "productGroupID": "LOTION01",
  "variesBy": ["https://schema.org/size"],
  "hasVariant": [
    {
      "@type": "Product",
      "name": "Unscented Body Lotion, 8 oz",
      "sku": "LOTION01S",
      "gtin": "012345678905",
      "size": "8 oz",
      "url": "https://example.com/products/lotion?variant=1",
      "offers": { "@type": "Offer", "price": "18.00", "priceCurrency": "USD", "availability": "https://schema.org/InStock" }
    },
    {
      "@type": "Product",
      "name": "Unscented Body Lotion, 16 oz",
      "sku": "LOTION01L",
      "gtin": "012345678912",
      "size": "16 oz",
      "url": "https://example.com/products/lotion?variant=2",
      "offers": { "@type": "Offer", "price": "29.00", "priceCurrency": "USD", "availability": "https://schema.org/OutOfStock" }
    }
  ]
}
```

The product, SKUs and GTINs are placeholders. Notice what each variant carries: its own name with the attribute in it, its own ID, the attribute value, a URL that preselects it and an offer with its own price and stock. On Shopify, variant URLs with a variant parameter already exist, which fits Google's single page approach, where the whole group has one canonical URL.

## Single page or multi page variants: which does Shopify use?

Google's documentation describes two setups and treats them differently ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/product-variants)).

| Setup | How variants work | Markup rule |
| --- | --- | --- |
| Single page | Variants are selected on one page without a reload, usually through a URL parameter | One canonical URL for the whole ProductGroup, set with the url property on the group |
| Multi page | Each variant has its own page | No single canonical URL; each page carries complete markup for its own variant, and the ProductGroup is repeated on each page |

A standard Shopify product is a single page setup: one product URL, with each variant reachable by adding a variant parameter. That's the simpler case, and it's what the example above follows. Stores that split variants into separate products (common in beauty and supplements, as noted above) are effectively multi page, and need each page to describe its own variant fully while pointing to the same group.

## Where does each variant field come from in Shopify?

Every value in variant markup should come from a field the store already maintains, so it stays correct when prices and stock change. This is the mapping I use.

| Markup field | Shopify source | Common problem |
| --- | --- | --- |
| Variant name | Product title plus option values | Option values like "Default" or "Option 2" |
| sku | Variant SKU | Blank, or the same SKU on every variant |
| gtin | Variant barcode | Blank, or an internal code that isn't a real GTIN |
| size, color, material | Option values, or category metafields | Option named "Style" holding sizes |
| url | Product URL with the variant parameter | Every variant pointing to the default |
| offers price | Variant price | Theme outputs only the default variant's price |
| offers availability | Variant inventory | Out of stock variants marked InStock |
| productGroupID | Product ID or a parent SKU | Missing, so variants can't be grouped |

The last two rows matter most for AI shopping. A variant marked in stock when it isn't sends a shopper to a dead end, and an AI that repeats that stock status gets the answer wrong. In my [catalog and stock report](/reports/shopify-catalog-and-stock-report-2026), sold out products were common even in prominent places on the site, so stock accuracy in the markup isn't a small detail.

## How do other structured data problems affect variants?

Variant markup sits on top of the rest of the page's structured data, so the problems in the wider picture affect it too.

| Item | Share of 598 product pages |
| --- | --- |
| Product structured data present | 86% |
| Breadcrumbs | 37% |
| FAQ structured data | 9% |
| Two or more Product blocks | 21% |
| Structured data that fails to parse | 5% |

21% of pages had two or more Product blocks, usually the theme's and an app's. If one block is a ProductGroup with variants and another is a single Product with the default price, a machine sees conflicting answers. 5% of pages had structured data that fails to parse, which means none of it is read. The [duplicate product schema report](/reports/duplicate-product-schema-ai-visibility) covers the first problem and the [structured data gaps report](/reports/shopify-structured-data-gaps-2026) the second.

## What should I do about variant schema on my store?

1. **Check whether your theme outputs ProductGroup.** Search a product page source for "ProductGroup" and "hasVariant".
2. **Make each variant complete.** Its own price, availability, GTIN, URL and the attribute value (size, color, flavor, scent, count).
3. **Name the attribute.** variesBy should list size, color or the supported attribute that changes.
4. **Use clear variant names in Shopify.** "Unscented, 8 oz" beats "Option 2". The structured data copies what you type.
5. **Match your feed.** The item_group_id and variant attributes in Merchant Center should describe the same variants as the page.
6. **Keep one Product or ProductGroup block.** Remove app or theme duplicates.
7. **Validate after every theme update.** Run a variant product through Google's Rich Results Test.

How the same variants look to shoppers (buttons or dropdowns) is covered in [variant pickers: buttons or dropdowns](/reports/shopify-variant-picker-buttons-vs-dropdowns-2026). Baymard finds 57% of leading ecommerce sites don't use buttons for size selection ([Baymard](https://baymard.com/blog/current-state-ecommerce-product-page-ux)).

## What I see in my work

I write variant schema by hand on Shopify stores, variant by variant, usually from metafields and metaobjects so it stays correct as the catalog changes. The pattern in this data is what I see most: the theme outputs a single Product for the default variant, the variant names are whatever was typed at launch, and nobody has compared the page markup with the Merchant Center feed.

Getting variants right is part of most of the 50+ AI search projects I've done, because so many shopper questions name a specific size, scent or flavor. A consumer health brand went from recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x, after work that included complete product and variant data. Client work is under NDA; more on the [results page](/results).

Variant and product data is part of [Close the Gap](/close-the-gap) and my [Shopify structured data](/shopify-structured-data) work. The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads.
- **When:** November 16 and 17, 2026.
- **Pages:** the first product in each store's public product feed, usually one of the most recently added. 598 loaded and 516 had Product structured data.
- **How:** page source as first sent by the server, before JavaScript runs. All JSON LD blocks parsed; the first Product or ProductGroup was used for field checks.
- **Limits:** one product per store, and some sampled products only have one variant, so ProductGroup isn't needed on every page. Among products that really have variants, adoption is likely higher than 23%. Markup added by JavaScript after load isn't counted. The apparel share of ProductGroup pages is estimated from rounded percentages. Google's and OpenAI's requirements are from their published documentation as of December 2026.
- **Outside sources:** every outside figure was checked against the cited source on December 23, 2026.

No store or brand is named in this report.

## Sources

- [Google Search Central: product variant structured data](https://developers.google.com/search/docs/appearance/structured-data/product-variants)
- [Google Search Central blog: adding structured data support for product variants, February 2024](https://developers.google.com/search/blog/2024/02/product-variants?hl=en)
- [Search Engine Land: Google adds support for product variants](https://searchengineland.com/google-adds-support-for-product-variants-and-clarifies-return-fees-437701)
- [Google Merchant Center Help: product data specification](https://support.google.com/merchants/answer/7052112?hl=en)
- [OpenAI: product feed schema for ChatGPT commerce](https://developers.openai.com/commerce/specs/feed.md)
- [Shopify Help Center: Shopify Catalog and product discovery for agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products)
- [Baymard Institute: current state of ecommerce product page UX](https://baymard.com/blog/current-state-ecommerce-product-page-ux)
- [My product schema completeness report](/reports/shopify-product-schema-completeness-2026)
- [My duplicate product schema report](/reports/duplicate-product-schema-ai-visibility)
- [My variant picker report](/reports/shopify-variant-picker-buttons-vs-dropdowns-2026)
