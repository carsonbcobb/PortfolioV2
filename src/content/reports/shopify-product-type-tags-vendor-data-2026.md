---
title: "Shopify Product Type, Tags and Vendor 2026: 600 Catalogs"
description: "8% of Shopify brand stores leave product type empty on every product, 11% use no tags and half use more than one vendor name. The catalog fields AI reads."
slug: "/reports/shopify-product-type-tags-vendor-data-2026"
h1: "Product type, tags and vendor: the Shopify catalog fields AI shopping tools read first"
answer: "Shopify product type, tags and vendor are catalog fields AI shopping tools can read before any product page. In my November 2026 check of 600 Shopify brand catalogs, the median store filled product type on 94% of products, but 8% left it empty everywhere. 11% used no tags, half used more than one vendor name, and the median store's typical title was 26 characters, against the 150 characters Google Merchant Center and OpenAI's feed spec allow."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "Does product type matter on Shopify?"
    answer: "Yes. Product type tells machines what a product is in one or two words. In November 2026, the median store filled it on 94% of products, but 8% of stores left it empty on every product, so a machine has to guess the type from the title."
  - question: "What is the difference between product type and product category on Shopify?"
    answer: "Product category comes from Shopify's Standard Product Taxonomy and drives tax rates, category attributes and channels like Google and Facebook. Product type is a custom label you define. Each product can have one of each."
  - question: "How many tags do Shopify products have?"
    answer: "The median product in a typical Shopify brand store had 5 tags. 11% of stores used no tags on their products at all, and 15% used 15 or more per product."
  - question: "What does the vendor field do on Shopify?"
    answer: "It's the brand name attached to each product, and many themes output it as the brand in structured data. Half of the stores I checked used more than one vendor name. In a store that only sells its own brand, that can mean the same brand spelled different ways."
  - question: "How long are Shopify product titles?"
    answer: "The median store's typical product title was 26 characters. 17% of stores had typical titles under 20 characters, often just the product name with no type, size or flavor. Google Merchant Center and OpenAI's feed spec both allow up to about 150."
  - question: "Which Shopify catalog fields does AI shopping use?"
    answer: "Shopify says its catalog lists products with title, description, options, images and price by default, and lets stores map metafields and tag prefixes. Google and OpenAI feeds both require a title, description and brand and accept a product category."
---

**By Carson Cobb. Data collected November 16 and 17, 2026, updated December 23, 2026.**

Before any AI reads your product page, it can read your catalog. In my check of 600 Shopify brand catalogs in November 2026, the median store filled in product type on 94% of its products, but 8% of stores left it empty on every product. 11% used no tags at all, and half used more than one vendor name, which in a single brand store often means the same brand spelled two ways. The median store's typical product title was 26 characters long, while Google Merchant Center and OpenAI's product feed spec both make room for about 150.

These fields matter because they're short, structured and read first. Shopify's public product feed, its catalog for AI shopping, Google Shopping and every sales channel start from the same few: title, product type, vendor, tags and category. They're also the fields most often left as defaults.

This report covers how 600 stores fill them, what Shopify, Google and OpenAI each do with them, the difference between product type and Shopify's standard category, and a practical cleanup order.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Median store's share of products with a product type | 94% | 600 stores |
| Stores with no product type on any product | 8% (45) | 600 stores |
| Stores with a product type on at least half their products | 81% (483) | 600 stores |
| Median tags per product | 5 | 600 stores |
| Stores with no tags | 11% (68) | 600 stores |
| Stores with 15 or more tags per product | 15% (88) | 600 stores |
| Stores using more than one vendor name | 50% (303) | 600 stores |
| Median typical title length | 26 characters | 600 stores |
| Stores with typical titles under 20 characters | 17% | 600 stores |
| Stores writing most titles in all capitals | 3% | 600 stores |

Source: my scan of up to 250 products per store from the public product feeds of 600 Shopify brand stores, November 16 and 17, 2026. The "at least half" and "more than one vendor" rows are sums of the bands in the tables below.

## Which catalog fields do Google, OpenAI and Shopify read?

All three start from the same core: a title, a description, a brand and some form of category. Here is what each publishes about the fields this report measures.

| Shopify field | Google Merchant Center | OpenAI product feed | Shopify Catalog (agentic storefronts) |
| --- | --- | --- | --- |
| Title | title, required, max 150 characters | title, required, aim for at most 150 | Listed by default |
| Vendor | brand, required for new products, max 70 characters | brand, required | Not listed as a separate field |
| Product type | product_type, optional, max 750 characters | product_category, optional, path separated by ">" | Not listed as a separate field |
| Product category (standard taxonomy) | google_product_category, optional; Google assigns one by default | product_category | Not listed as a separate field |
| Tags | No direct field | No direct field | Tag prefixes can be mapped to catalog data |

Sources: [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112?hl=en), [OpenAI product feed spec](https://developers.openai.com/commerce/specs/feed.md), [Shopify Help Center on Shopify Catalog](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products).

Shopify says its catalog lists products by default with title, description, options, images and price, plus shipping prices and availability, and that stores with custom data can map metafields, metaobjects, tag prefixes and title delimiters on the channel mapping page. It recommends "complete and well structured product information" for AI discovery ([Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products)). Shopify has said this catalog turns more than 1 billion product pages into a structured dataset, and that searches running on it convert at twice the rate of general AI search ([PPC Land](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)).

The practical reading: titles and vendors are used everywhere, so they must be right. Product type and category are the cleanest signal of what a product is. Tags are internal unless you deliberately map them.

## How many Shopify stores fill in product type?

Most, on most products. But a meaningful minority leaves it empty.

| Share of products with a product type | Stores | Share of 600 |
| --- | --- | --- |
| None | 45 | 8% |
| 1% to 49% | 72 | 12% |
| 50% to 99% | 285 | 48% |
| All | 198 | 33% |

Only a third of stores fill product type on every product. The 45 stores with no product type at all leave a machine to work out what each product is from the title alone, and with a median title of 26 characters, that's often a guess. A product titled "Morning" could be a coffee, a supplement, a candle or a t shirt.

The 12% filling it on fewer than half their products usually have a history: a type was used at launch, then newer products were added without one, or a migration from another platform dropped the field.

## What's the difference between product type and product category?

Shopify now has two fields that sound alike. Shopify's help center says they "aren't the same thing" ([Shopify Help Center](https://help.shopify.com/en/manual/products/details/product-type)).

| | Product category | Product type |
| --- | --- | --- |
| Where it comes from | Shopify's Standard Product Taxonomy, a predefined list | Your own custom label |
| How many per product | One | One |
| What it drives | Tax rates, category attributes (such as size, color, fabric), channels like Google and Facebook | Your own collections, admin filtering, reports |
| Suggested automatically | Yes, Shopify suggests one from the name, description and images | No |
| Shopify's advice | Use it; it's recognized throughout the admin | Use only when no standard category fits |

Sources: [Shopify Help Center on product types](https://help.shopify.com/en/manual/products/details/product-type) and [on the Standard Product Taxonomy](https://help.shopify.com/en/manual/products/details/product-category).

Shopify's taxonomy is open source under an MIT license and spans more than 25 verticals ([Shopify on GitHub](https://github.com/Shopify/product-taxonomy)). Its category attributes (Shopify calls them category metafields) let you set structured values such as size, neckline, fabric and color, which can power storefront filters and, in Shopify's words, help products get discovered on the site, on marketplaces and in search engines ([Shopify Help Center](https://help.shopify.com/en/manual/products/details/product-category)).

My scan measured the product type field in the public product feed, not the standard category, so a store with an empty product type may still have categories set. But product type is the field that shows up in the public feed and in many themes and apps, and it's the one most stores are actively using. The best setup is both: the standard category for channels and attributes, and a plain product type in shopper words.

## How many tags do Shopify products have?

The median product had 5 tags. 11% of stores used none, and 15% used 15 or more per product.

| Tag profile | Stores | Share of 600 | What it usually means |
| --- | --- | --- | --- |
| No tags | 68 | 11% | Collections built by hand, or a very small catalog |
| Around 5 per product (median) | | | Tags for collections and filters |
| 15 or more per product | 88 | 15% | Tags used for apps, campaigns, filters and internal notes all at once |

Tags aren't a field Google or OpenAI read directly, and Shopify's catalog only uses them if you map tag prefixes. Their value is internal: they build automated collections, drive filters and feed apps. The risk is at the high end. A product with 30 tags like "bf2025", "sale_exclude", "rebuy_hide" and "new" carries no useful meaning for a shopper and can leak into places it shouldn't, such as filters or search.

The better pattern is to use tags for real attributes only, with a consistent prefix, like "scent:unscented" or "skin:sensitive", and move true product attributes into category metafields where Shopify supports them.

## Why do so many Shopify stores have more than one vendor name?

| Distinct vendor names in the catalog | Stores | Share of 600 |
| --- | --- | --- |
| One | 297 | 50% |
| Two | 138 | 23% |
| Three or more | 165 | 28% |

Half the stores used two or more vendor names. Some of that is legitimate. Stores that sell other brands' products, or that list gift cards, accessories or partner products, will have several. But in a store that only sells its own brand, two vendor names usually means "Brand" on some products, "Brand Inc." or "brand" on others, or the old company name from before a rebrand.

Vendor is the quiet field. Many themes output it as the brand in Product structured data, and Google's Merchant Center treats brand as required for new products, with a 70 character limit and a warning not to use placeholders ([Google Merchant Center](https://support.google.com/merchants/answer/7052112?hl=en)). OpenAI's feed spec requires a brand on every product ([OpenAI](https://developers.openai.com/commerce/specs/feed.md)). If half your catalog says one name and half says another, you're telling every system you're two companies. In my [product schema completeness report](/reports/shopify-product-schema-completeness-2026), 12% of stores published a brand name in structured data that wasn't the name shoppers know, mostly traced back to this field. The wider version is in [brand name consistency](/reports/shopify-brand-name-consistency-2026).

## How long should a Shopify product title be?

Long enough to say what the product is. The median store's typical title was 26 characters, and 17% of stores were under 20. 3% wrote most titles in all capitals.

Google and OpenAI both allow about 150 characters, but neither wants keyword stuffing. Microsoft's guidance for AI search warns against vague language and recommends specific, measurable facts ([Microsoft Advertising](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)). For a title, that means the product name plus the product type, and the one attribute that separates it from its siblings.

| Title | Characters | What a machine learns |
| --- | --- | --- |
| "Morning" | 7 | Nothing about the product |
| "Morning Greens" | 14 | Probably a greens product |
| "Morning Greens Powder" | 21 | A greens powder |
| "Morning Greens Powder, Berry, 30 Servings" | 41 | Type, flavor and size |

The examples are illustrations, not titles from the data. The fourth version is still well under any limit, and it lets a shopper or an AI match the product to "berry greens powder" without reading the page. More on titles in [how to name products for Google and AI](/reports/naming-products-for-google-and-ai).

## What do good values look like in each product area?

The right values are the words a shopper would type, kept consistent across the catalog. Here is a starting point for each of the six product areas in this study.

| Product area | Product type examples | Useful tag prefixes | Attributes worth filling |
| --- | --- | --- | --- |
| Supplements | Magnesium Supplement, Protein Powder, Greens Powder | form:, goal:, diet: | Form, count, servings, flavor |
| Beauty | Face Moisturizer, Vitamin C Serum, Shampoo | skin:, hair:, concern: | Skin or hair type, key ingredient, scent, size |
| Food and drink | Nut Butter, Coffee Beans, Protein Bar | diet:, flavor:, allergen: | Flavor, size, diet labels |
| Pet | Dog Chew, Cat Food, Dog Shampoo | pet:, size:, age: | Pet type, size or weight range, life stage, protein |
| Home | Sheet Set, Candle, Throw Blanket | material:, room:, size: | Size, material, color |
| Apparel | T Shirt, Leggings, Rain Jacket | fit:, fabric:, activity: | Size, color, fabric, fit, gender, age group |

Two rules keep this clean. First, product type should be a noun phrase a shopper would recognize, singular, without the brand name in it. Second, the same attribute should live in one place. If scent is a variant option, a category attribute and a tag, it will drift out of sync. Pick the structured home (variant option or category attribute) and use tags only where nothing structured exists. For apparel, Google's Merchant Center makes color, gender and age group required for apparel listings in the US and several other major markets, and size required for clothing and shoes ([Google Merchant Center](https://support.google.com/merchants/answer/7052112?hl=en)), so those attributes are worth filling first.

## What does cleaning up these fields take?

For a typical 150 product catalog, most of this is a few hours in Shopify's bulk editor.

| Task | Typical effort | Impact |
| --- | --- | --- |
| Pick one vendor spelling and bulk edit | Under an hour | Consistent brand in structured data and feeds |
| Set the standard product category on every product | 1 to 3 hours with Shopify's suggestions | Correct channels, tax and category attributes |
| Fill product type in shopper words | 1 to 2 hours | Clear type signal in the public feed |
| Add type and key attribute to short titles | 2 to 4 hours for best sellers | Matchable titles everywhere |
| Prune tags and add prefixes for real attributes | 2 to 6 hours | Cleaner filters and mappable attributes |
| Fill category attributes (size, color, material, scent) | Varies with catalog | Filters and structured attributes for AI |

Effort estimates come from my own work on catalogs of this size; your catalog may be faster or slower.

## What should I do with my own catalog?

1. **Fill product type on every product.** Plain words a shopper would use: "Protein Powder", "Dog Chew", "Linen Sheet Set".
2. **Set the standard product category too.** Accept Shopify's suggestion where it's right, fix it where it isn't.
3. **Pick one vendor spelling.** Bulk edit the vendor field so every product you make says the same brand name.
4. **Use tags for real attributes.** Scent, skin type, diet, material, size range. Delete tags nobody filters by.
5. **Put the type in the title when the name doesn't say it.** "Morning" tells nobody anything. "Morning Greens Powder" does.
6. **Check what your feed sends.** Look at your Google Merchant Center product data and your public product feed for a few products, and confirm the brand, type and title read the way a shopper would expect.

## What I see in my work

I've worked inside Shopify catalogs for seven years, and the vendor field is the one I fix on almost every store. It's rarely wrong on purpose. Someone imported products from a spreadsheet, or a supplier's name stuck from the first order, and nobody has looked since. The same goes for product type: set carefully at launch, forgotten for every product added after.

Clean catalog data is unglamorous and it's the base of every AI search project I've done, more than 50 of them. A young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days, and catalog cleanup was the first step. Client work is under NDA; more on the [results page](/results).

Catalog data is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads. 600 had a readable public product feed.
- **When:** November 16 and 17, 2026.
- **How:** up to 250 products per store from the public product feed. For each store I measured the share of products with a product type, the median tag count, the number of distinct vendor names, the median title length and the share of titles in all capitals.
- **Limits:** the public product feed shows product type, vendor and tags but not Shopify's standard product category or category metafields, so stores using those well may look emptier here than they are. Some stores legitimately sell other brands, so more than one vendor name isn't always a mistake. Up to 250 products per store means very large catalogs are sampled, not complete. The Google, OpenAI and Shopify columns describe their published documentation, not how each system weighs a field.
- **Outside sources:** every outside figure was checked against the cited source on December 23, 2026.

No store or brand is named in this report.

## Sources

- [Shopify Help Center: product types](https://help.shopify.com/en/manual/products/details/product-type)
- [Shopify Help Center: Shopify's Standard Product Taxonomy and category metafields](https://help.shopify.com/en/manual/products/details/product-category)
- [Shopify on GitHub: open source product taxonomy](https://github.com/Shopify/product-taxonomy)
- [Shopify Help Center: Shopify Catalog and product discovery for agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products)
- [Google Merchant Center Help: product data specification](https://support.google.com/merchants/answer/7052112?hl=en)
- [OpenAI: product feed schema for ChatGPT commerce](https://developers.openai.com/commerce/specs/feed.md)
- [PPC Land: Shopify Q3 2026 results and Shopify Catalog](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Microsoft Advertising: optimizing your content for inclusion in AI search answers](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)
- [My product schema completeness report](/reports/shopify-product-schema-completeness-2026)
- [My brand name consistency report](/reports/shopify-brand-name-consistency-2026)
- [My report on naming products for Google and AI](/reports/naming-products-for-google-and-ai)
