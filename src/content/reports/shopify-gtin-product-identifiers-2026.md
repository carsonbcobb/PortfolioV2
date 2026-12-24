---
title: "GTINs on Shopify 2026: Only 23% of Product Pages Have One"
description: "Only 23% of 516 Shopify product pages put a GTIN in structured data and 41% have a GTIN or MPN. Apparel leads at 40%. Why identifiers matter for Google and AI."
slug: "/reports/shopify-gtin-product-identifiers-2026"
h1: "GTINs on Shopify: most product pages don't tell AI which product they are"
answer: "Most Shopify product pages don't include a GTIN. In my November 2026 check of 516 Shopify product pages with Product structured data, only 23% included a GTIN and 41% had a GTIN or an MPN. Apparel led at 40%, while beauty and food trailed at 15%. Google recommends a GTIN for every product that has one, and OpenAI's product feed spec has a GTIN field, because the barcode number is how systems match the exact product across sites."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "What is a GTIN and why does it matter for AI search?"
    answer: "A GTIN is the barcode number (UPC, EAN, JAN, ISBN or ITF 14) that identifies one exact product everywhere it's sold. Google says unique product identifiers help match search queries with products, and AI shopping systems use the same number to tie your page, retailer listings and reviews to one item."
  - question: "How many Shopify stores include GTINs in their product structured data?"
    answer: "Few. In November 2026, 117 of 516 Shopify product pages with Product structured data (23%) included a GTIN in the page source. 41% included a GTIN or an MPN and 67% a SKU. Apparel was highest at 40%; beauty and food were lowest at 15%."
  - question: "Where do GTINs come from on Shopify?"
    answer: "The Barcode field on each variant. Shopify accepts GTINs of 8, 12, 13 or 14 digits there, and since API version 2026-10 a variant can hold up to 20 barcodes. Whether the number reaches your structured data depends on your theme or schema app."
  - question: "Do I need GTINs if I only sell on my own site?"
    answer: "If your products have barcodes, yes. Google Merchant Center recommends a GTIN for every product with one assigned and warns that products submitted without it may have limited visibility. Products without barcodes, like custom items, can use brand plus MPN instead."
  - question: "Does adding GTINs increase sales?"
    answer: "Google has reported gains in its own data. In 2015 Google said offers matched to its catalog got up to 40% more clicks, and a Google ads director later said a correct GTIN can raise a product's conversion rate by up to 20%. Results vary by product and channel."
  - question: "How much does a GTIN cost for a Shopify brand?"
    answer: "From GS1 US, a single GTIN costs $30 with no renewal fee, and a company prefix for 100 items costs $750 up front and $150 a year. Brands with more than about 25 variants usually save money with a prefix."
  - question: "What is the difference between a GTIN, an MPN and a SKU?"
    answer: "A GTIN is a global barcode number, an MPN is the manufacturer's part number, and a SKU is your own internal code. Only the GTIN, or brand plus MPN, identifies the product outside your store; a SKU means nothing to Google or an AI system."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026 with outside research, costs and a worked example.**

Most Shopify product pages don't say which exact product they are. In my November 2026 check of 516 Shopify product pages with Product structured data, only 117 (23%) included a GTIN, the barcode number that identifies a product everywhere it's sold, and 41% had either a GTIN or a manufacturer part number (MPN). Google Merchant Center recommends a GTIN for every product that has one assigned and warns that products submitted without one "may have limited visibility" ([Google Merchant Center Help](https://support.google.com/merchants/answer/160161?hl=en)).

A product name is fuzzy. "Daily Greens, 30 servings" might be your product, a retailer's listing of your product, or a competitor's. A GTIN is exact. It's how Google, marketplaces and AI shopping systems know that the product on your site, the one on a retailer page and the one in a review are the same thing. OpenAI's product feed specification for ChatGPT shopping has a GTIN field of its own, and Shopify says its catalog, which powers AI shopping searches, has turned over a billion product pages into structured data.

This report covers how many Shopify brand stores publish identifiers, how that varies by product area, why identifiers matter more in 2026, what they cost, and how to fix the gap.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Product pages with a GTIN in structured data | 117 (23%) | 516 pages with Product structured data |
| Product pages with an MPN | 21% | 516 pages |
| Product pages with a GTIN or an MPN | 41% | 516 pages |
| Product pages with neither | 59% | 516 pages |
| Product pages with a SKU | 67% | 516 pages |
| Product pages with a brand | 98% | 516 pages |
| Highest GTIN rate by product area | Apparel, 40% | 86 pages |
| Lowest GTIN rate by product area | Beauty and food and drink, 15% each | 108 and 121 pages |

The 59% with neither identifier is 100% minus the 41% that had one or the other.

## How many Shopify product pages include a GTIN?

About one in four. Of 598 product pages that loaded, 516 had Product structured data, and 117 of those included a GTIN in any of the standard fields (gtin, gtin8, gtin12, gtin13 or gtin14).

Brand is nearly universal at 98%, and two thirds include a SKU. That contrast is the key finding. The basics that themes fill in automatically, like the name, brand, price and availability, are almost always there. The identifiers that depend on someone entering data, the barcode and the part number, mostly aren't.

The SKU number is misleading here. 67% sounds healthy, but a SKU is the store's own internal code. Google describes it as "the merchant specific identifier for the product" in its merchant listing documentation ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)). A SKU like "DG30" means nothing to anyone outside your store, so it can't connect your product page to a retailer listing or a review.

## Which product areas include GTINs?

| Product area | Product pages with schema | GTIN | GTIN or MPN | SKU |
| --- | --- | --- | --- | --- |
| Supplements | 106 | 25% | 47% | 71% |
| Beauty | 108 | 15% | 32% | 67% |
| Food and drink | 121 | 15% | 29% | 59% |
| Pet | 36 | 25% | 50% | 69% |
| Home | 59 | 24% | 37% | 73% |
| Apparel | 86 | 40% | 63% | 69% |
| **All** | **516** | **23%** | **41%** | **67%** |

Apparel leads, which makes sense. Apparel brands are more likely to sell through department stores and marketplaces that require barcodes on every size and color, so the numbers exist and someone has to manage them. Once a brand has a GTIN for every variant in a wholesale spreadsheet, it's a short step to the Shopify Barcode field.

Beauty and food trail at 15%, which is more surprising. Almost every beauty and packaged food product sold in a store has a barcode printed on it. The gap is data entry, not availability. These brands have the numbers on the box and in their retail paperwork; they just never made it into Shopify.

The difference between the GTIN column and the "GTIN or MPN" column is roughly the share of pages that use an MPN as their only identifier. Across all pages that's about 18 points (41% minus 23%, both rounded). In apparel and supplements it's about 22 to 23 points. Some of those are genuine part numbers. In my experience, many are the SKU copied into the MPN field. OpenAI's feed spec warns against inventing an MPN to stand in for a missing GTIN, and Google defines the MPN as the number assigned by the manufacturer, not the store.

## What is a GTIN, and how is it different from an MPN or SKU?

| Identifier | What it is | Who assigns it | Works outside your store? |
| --- | --- | --- | --- |
| GTIN (UPC, EAN, JAN, ISBN, ITF 14) | The global barcode number for one trade item | The brand owner, through GS1 | Yes |
| MPN | The manufacturer's part number | The manufacturer | Yes, when paired with brand |
| SKU | The store's internal stock code | The store | No |
| Brand | The brand name | The brand | Only in combination with GTIN or MPN |

Google lists the GTIN formats it accepts. A UPC is 12 digits (GTIN 12), used mainly in North America; an EAN is 13 digits (GTIN 13); a JAN is 8 or 13 digits; an ISBN is 13 digits for books; and an ITF 14 is 14 digits for multipacks ([Google Merchant Center Help](https://support.google.com/merchants/answer/6324461)). For private label and store brand products with no GTIN, Google says to submit the brand and MPN instead.

OpenAI's feed specification for ChatGPT shopping follows the same logic. The GTIN field takes one assigned GTIN of exactly 8, 12, 13 or 14 digits with a valid check digit, leading zeros kept, and should be left out if the product has no assigned GTIN. The MPN should be submitted with the brand, and OpenAI says not to invent an MPN to stand in for a missing GTIN ([OpenAI Commerce feed spec](https://developers.openai.com/commerce/specs/feed)).

## Why do GTINs matter more for AI search in 2026?

Because AI shopping now runs on catalogs, and catalogs are built on identifiers.

Shopify's third quarter 2026 results put this in numbers. Shopify reported that searches powered by Shopify Catalog convert at twice the rate of general AI search, that orders originating from AI searches were up 3.3 times, and that Shopify Catalog turns over a billion product pages into a structured dataset that an agent can read ([PPC Land, November 2026](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)). OpenAI's help center says ChatGPT shopping uses structured metadata from first party and third party providers, and that Shopify merchants are covered through Shopify Catalog ([OpenAI Help Center](https://help.openai.com/en/articles/11128490)).

When several sources describe the same product, something has to decide they're the same product. A GTIN does that with no guessing. Without one, a system has to match on the name, the brand, the size and the image, and any mismatch (a retailer that writes "30 ct" where you write "30 servings") can split one product into two in the system's view. The reviews on Amazon, the price at a retailer and the description on your site then don't add up to one picture.

I see the effect in AI answers. In my study of [what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026), all three engines got the rating right for only 7 of 22 products, and at least one engine was wrong for 15. Ratings come from many sources, and any system that can't match those sources to one product will mix them up. Identifiers aren't the only cause, but they're the field that ties the sources together.

## Does adding GTINs increase clicks and sales?

Google has published two figures from its own data, both for Shopping ads rather than organic or AI results.

| Claim | Number | Source and date |
| --- | --- | --- |
| Offers matched to Google's catalog get more clicks | Up to 40% more | Google Commerce blog, September 2015, Google internal data |
| A correct GTIN can raise a product's conversion rate | Up to 20% | Google ads director, quoted by GS1 UK, February 2026 |
| Products with a GTIN submitted without it | "May have limited visibility" | Google Merchant Center Help |
| Products with incorrect identifiers | "May be disapproved" | Google Merchant Center Help |

Sources: [Google Commerce blog, 2015](https://commerce.googleblog.com/2015/09/reach-more-customers-online-add-gtins.html), [GS1 UK, February 17, 2026](https://www.gs1uk.org/insights/news/Google-changes-in-March-2026-how-to-get-GTINs-and-product-IDs-right) and [Google Merchant Center Help](https://support.google.com/merchants/answer/160161?hl=en).

Read the "up to" figures for what they are: best case results from Google's own analysis, not averages, and old in the case of the 40%. GS1 UK notes that results vary. The direction is consistent, though. Google's documentation says identifiers "help match search queries with your products" and make listings "richer and easier for customers to find". The risk on the other side is concrete: wrong numbers can get products disapproved.

## How much do GTINs cost, and what's the math for a Shopify brand?

If your products already have barcodes from your manufacturer or your retail paperwork, the cost is the time to enter them. If you need new ones, GS1 US sells them directly ([GS1 US](https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode)).

| GS1 US option | Up front fee | Annual fee | Cost per item, first year |
| --- | --- | --- | --- |
| Single GTIN | $30 | $0 | $30 |
| Company prefix, 10 items | $250 | $50 | $25 |
| Company prefix, 100 items | $750 | $150 | $7.50 (if all used) |
| Company prefix, 1,000 items | $2,500 | $500 | $2.50 (if all used) |

Sources: GS1 US pricing page, checked December 23, 2026. Per item cost is the up front fee divided by item capacity, my calculation.

Every variant with its own barcode needs its own GTIN. A supplement sold in two sizes and three flavors needs six. A brand with 40 variants would pay $1,200 for single GTINs, or $750 plus $150 a year for a 100 item prefix with room to grow. Past about 25 variants, the prefix is cheaper in the first year.

Now the value side, using Google's own "up to 20%" figure as a ceiling and a much smaller number as a planning case:

| Input | Example | Notes |
| --- | --- | --- |
| Monthly revenue from Google Shopping and free listings | $15,000 | Your Merchant Center or GA4 data |
| Conversion lift if identifiers fix product matching | 3% | Planning assumption, well under Google's "up to 20%" |
| Added monthly revenue | $450 | $15,000 times 3% |
| Added yearly revenue | $5,400 | Monthly times 12 |
| First year GS1 cost for 40 variants with a 100 item prefix | $750 | Renewal $150 a year after |

The 3% lift is an assumption I chose to be conservative, not a measured result. At that level, identifiers pay back in under two months on Google channels alone, before counting any effect on AI shopping or marketplaces.

## Where do GTINs come from on Shopify?

The Barcode field on each variant. Shopify's help center says that if a product has variants, barcodes are added to each variant, that UPCs, EANs and ISBNs are types of GTIN, and that GTINs of 8, 12, 13 or 14 digits are accepted. Barcodes can be entered in the bulk editor, scanned in with a barcode scanner, or imported by CSV ([Shopify Help Center](https://help.shopify.com/en/manual/products/details/barcodes)).

Two 2026 changes matter here. First, as of Admin API version 2026-10, a variant can hold up to 20 barcodes, each with a type (UPC, EAN, ISBN, GTIN or ASIN), and the old single barcode field is deprecated, returning only the first barcode ([Shopify developer changelog, September 8, 2026](https://shopify.dev/changelog/product-variant-barcode-is-being-replaced-by-barcodes)). Apps and feeds that read only the old field may miss extra barcodes. Second, Shopify's help center says some sales channels require a GTIN before a product can be published.

Filling the field doesn't guarantee the number appears in your structured data. That depends on the theme or the schema app writing the product markup. Shopify's own Liquid structured data filter documentation shows brand, offers, name, description, category and image in its example output, with no GTIN in the example ([Shopify Liquid docs](https://shopify.dev/docs/api/liquid/filters/structured_data)). So the only reliable check is to look at a product page's source after you fill the field.

## What I see in my client work

The pattern is almost always the same. The barcodes exist in a spreadsheet, a 3PL system or an Amazon listing, and nobody ever copied them into Shopify. When I fix it, it's usually a one day job: export the products, match barcodes to variants, import, then check that the theme outputs them in the Product markup and that Merchant Center shows no identifier warnings.

The second common problem is duplicate markup. When a theme and a review app each output a Product block, one might carry the GTIN and the other not, so a system reading the page sees two versions of the product. I cover that in [duplicate product schema and AI visibility](/reports/duplicate-product-schema-ai-visibility).

Clean product data is one part of the AI search work behind my results: a young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days, and a consumer health brand went from 31% to 74% of product questions with AI referral traffic up 3.4x. Identifiers were one fix among many in those projects, not the whole story. Client work is under NDA. More on the [results page](/results).

## How do I add GTINs to my Shopify store?

1. **Find your barcodes.** Check packaging, your manufacturer, your 3PL, and any Amazon or wholesale listings. If you make the product and have none, get them from GS1.
2. **Fill the Barcode field on every variant.** Bulk edit in Shopify admin or import a CSV. One barcode per variant, not per product.
3. **Check one product page source.** Search for "gtin". If it's missing after you've filled the field, your theme or schema app isn't outputting it and needs a fix.
4. **Add MPN only where it's real.** Brand plus a true manufacturer part number is the fallback for products without a barcode. Don't copy your SKU into the MPN field.
5. **Match your feeds.** The same GTIN should appear in Google Merchant Center, on Amazon, in retailer feeds and in your structured data.
6. **Watch Merchant Center diagnostics.** Fix identifier warnings and disapprovals as they appear.
7. **Update integrations for multiple barcodes.** If an app or feed reads the old single barcode field, check it still works after API version 2026-10.

Product data that AI and Google can trust is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look. For the rest of the product markup, see [product schema completeness](/reports/shopify-product-schema-completeness-2026) and [shipping and return policy schema](/reports/shopify-shipping-return-policy-schema-2026).

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads.
- **When:** November 16 and 17, 2026.
- **Pages:** for each store, the product page of the first product in its public product feed, usually one of the most recently added. 598 pages loaded and 516 had Product structured data.
- **How:** I read the page source as the server first sends it, before JavaScript runs, and parsed every JSON LD block. A GTIN was counted from any gtin, gtin8, gtin12, gtin13 or gtin14 field. I didn't validate check digits.
- **Derived numbers:** the 59% with neither identifier and the roughly 18 point MPN only gap come from subtracting the rounded percentages above. GS1 cost per item and the worked example are my arithmetic on GS1's published prices and stated assumptions.
- **Outside research:** every outside figure was checked on its source page on December 23, 2026. Google's click and conversion figures are Google's own internal data, for Shopping ads, and are "up to" figures.
- **Limits:** one product per store. Newer products may have thinner data than best sellers, and some stores add identifiers only to some variants. A store could have barcodes in Shopify and in its Merchant Center feed without showing them in page markup; this check only sees the page.

No store or brand is named in this report.

## Sources

- [Google Merchant Center Help: about unique product identifiers](https://support.google.com/merchants/answer/160161?hl=en)
- [Google Merchant Center Help: GTIN attribute](https://support.google.com/merchants/answer/6324461)
- [Google Search Central: merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google Commerce blog: reach more customers online, add GTINs, September 2015](https://commerce.googleblog.com/2015/09/reach-more-customers-online-add-gtins.html)
- [GS1 UK: Google changes in March 2026, how to get GTINs and product IDs right](https://www.gs1uk.org/insights/news/Google-changes-in-March-2026-how-to-get-GTINs-and-product-IDs-right)
- [GS1 US: how to get a UPC barcode, pricing](https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode)
- [OpenAI: commerce product feed specification](https://developers.openai.com/commerce/specs/feed)
- [OpenAI Help Center: shopping with ChatGPT](https://help.openai.com/en/articles/11128490)
- [PPC Land: Shopify Q3 2026 results and AI referred orders](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Shopify Help Center: using barcodes for your products](https://help.shopify.com/en/manual/products/details/barcodes)
- [Shopify developer changelog: product variant barcode is being replaced by barcodes](https://shopify.dev/changelog/product-variant-barcode-is-being-replaced-by-barcodes)
- [Shopify Liquid docs: structured_data filter](https://shopify.dev/docs/api/liquid/filters/structured_data)
- [My product schema completeness report](/reports/shopify-product-schema-completeness-2026)
- [My report on what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026)
- [My report on duplicate product schema](/reports/duplicate-product-schema-ai-visibility)
