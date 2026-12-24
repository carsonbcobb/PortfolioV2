---
title: "Shopify Shipping and Return Schema 2026: 89% Skip It"
description: "Only 8% of 516 Shopify product pages put shipping in structured data and 11% a return policy, yet 93% mention shipping in text. Data, Google rules, fixes."
slug: "/reports/shopify-shipping-return-policy-schema-2026"
h1: "Shipping and return policy schema: the product page data almost every Shopify store skips"
answer: "Almost every Shopify store leaves shipping and return policy schema out. In my November 2026 check of 516 Shopify product pages with Product structured data, only 43 (8%) included shippingDetails and 57 (11%) a return policy, and 89% had neither. Yet 93% of product pages mention shipping in the page text, so the information exists but isn't machine readable. Google now recommends setting both once at the store level, in Merchant Center or in Organization markup."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "How many Shopify stores have shipping and return policy structured data?"
    answer: "Very few. In November 2026, 43 of 516 Shopify product pages with Product structured data (8%) included shippingDetails, and 57 (11%) included a merchant return policy. 89% had neither, even though 93% of product pages mentioned shipping in the visible text."
  - question: "Does Shopify add shipping and return schema by default?"
    answer: "No. Shopify's structured_data Liquid filter outputs name, brand, category, description, image, URL and an offer with price, currency and availability, but no shippingDetails or return policy. Those have to come from Merchant Center settings, an app or custom theme code."
  - question: "Can I set return policy data without editing every product page?"
    answer: "Yes. Google's return policy documentation (updated September 8, 2026) recommends one store wide MerchantReturnPolicy nested in your Organization markup, and lets offers override it only where terms differ. Settings in Merchant Center or Search Console take precedence over any on page markup."
  - question: "Which wins if Merchant Center and my schema disagree?"
    answer: "Google uses the Content API for Shopping first, then Merchant Center or Search Console settings, then product level markup, then Organization level markup. If you set returns in Search Console and in markup, Google only uses the Search Console information."
  - question: "Why does return policy schema matter for AI shopping?"
    answer: "Shoppers ask about delivery and returns right before they buy, and AI shopping channels now read those terms as data. OpenAI's product feed has accepts_returns and return_deadline_in_days fields, and Shopify requires a return and refund policy for a store to be eligible for its Agentic Storefronts."
  - question: "How many shoppers abandon checkout over shipping or returns?"
    answer: "In Baymard Institute's survey of US shoppers (page dated October 28, 2026), 40% of those who abandoned did so over extra costs such as shipping, 20% because delivery was too slow and 13% because the returns policy wasn't satisfactory."
  - question: "Which Shopify product areas are most likely to have shipping and return schema?"
    answer: "Supplements, at 14% for shipping details and 16% for return policy. Food and drink and pet stores were lowest, at 3% for shipping details, with 5% and 8% for return policy."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026.**

Almost every Shopify store leaves shipping and return policy data out of its structured data. In my November 2026 check of 516 Shopify product pages with Product structured data, only 43 (8%) included shippingDetails and 57 (11%) included a return policy, and 89% had neither. Yet 93% of the product pages I loaded mention shipping in their visible text, so the information exists. It just isn't in a form a machine can read without interpreting a paragraph.

"How fast will it get here?" and "Can I send it back?" are two of the last questions a shopper asks before buying, and they're questions shoppers now ask AI assistants and Google directly. This report covers how many Shopify stores answer those questions in machine readable form, what Google, OpenAI and Shopify actually read, which source wins when they disagree, and the order I'd fix it in.

## Key numbers at a glance

| Measure | Result | Source |
| --- | --- | --- |
| Product pages with Product structured data | 516 of 598 that loaded | My scan, Nov 16 and 17, 2026 |
| Include shippingDetails | 43 (8%) | My scan |
| Include a return policy | 57 (11%) | My scan |
| Have neither | 89% | My scan |
| Mention shipping in page text | 93% | My scan, 598 pages |
| Mention returns in page text | 67% | My scan, 598 pages |
| Include a priceValidUntil date | 27% | My scan |
| Abandoned checkout over extra costs (shipping, tax, fees) | 40% of US abandoners | Baymard Institute, Oct 28, 2026 |
| Abandoned because delivery was too slow | 20% | Baymard Institute |
| Abandoned over an unsatisfying returns policy | 13% | Baymard Institute |
| Consumers who call free returns a major consideration | 82% | NRF and Happy Returns, Oct 15, 2025 |

## How many Shopify stores have shipping and return policy schema?

Very few. Of 516 product pages that had Product structured data, 8% described shipping and 11% described returns. The gap between what the page says to a person and what it says to a machine is the main finding of this report.

| Product area | Product pages with schema | Shipping details | Return policy | Shipping mentioned in page text | Returns mentioned in page text |
| --- | --- | --- | --- | --- | --- |
| Supplements | 106 | 14% | 16% | 94% | 67% |
| Beauty | 108 | 8% | 9% | 97% | 78% |
| Food and drink | 121 | 3% | 5% | 86% | 40% |
| Pet | 36 | 3% | 8% | 93% | 49% |
| Home | 59 | 10% | 15% | 96% | 79% |
| Apparel | 86 | 9% | 14% | 97% | 96% |
| **All** | **516** | **8%** | **11%** | **93%** | **67%** |

Page text shares are of all 598 product pages that loaded.

### Where the gap between text and data is widest

Subtracting the structured data share from the page text share in the table above shows how much information each product area already publishes for people but hides from machines. These are percentage point differences computed from the rows above, not new measurements.

| Product area | Shipping: text minus schema | Returns: text minus schema |
| --- | --- | --- |
| Supplements | 80 points | 51 points |
| Beauty | 89 points | 69 points |
| Food and drink | 83 points | 35 points |
| Pet | 90 points | 41 points |
| Home | 86 points | 64 points |
| Apparel | 88 points | 82 points |
| All | 85 points | 56 points |

Apparel is the clearest case. 96% of apparel product pages talk about returns, because fit is the main risk in buying clothes online, but only 14% put a return policy in their structured data. Food and drink has the smallest returns gap only because fewer food pages mention returns at all (40%), which fits the fact that most food brands don't accept returns on perishable goods.

### Shipping and returns usually arrive together

One detail in the totals is worth noting. 89% of pages had neither field, which leaves about 11% with at least one, and 11% had a return policy. So nearly every page that described shipping also described returns. That pattern points to a single cause. When a store has this data, it usually comes from one app, one theme customization or one developer who added both at once, not from the store gradually filling fields in. Stores either have a deliberate setup for it or have nothing.

## What is shipping and return policy schema?

It's the part of a page's structured data (usually JSON LD in the page source) that states delivery cost, delivery time and return terms as fields instead of sentences. Schema.org defines a MerchantReturnPolicy type with properties such as merchantReturnDays, returnFees, returnMethod, returnPolicyCategory, refundType, restockingFee and a seasonal override. Shipping is described with OfferShippingDetails on an offer, or with ShippingService at the store level.

Here is how the questions shoppers ask map onto the fields Google and OpenAI read.

| What the shopper asks | Schema.org field (Google) | OpenAI product feed field |
| --- | --- | --- |
| How much is shipping? | shippingRate in shippingDetails or shippingConditions | shipping_price (blank means unknown, not free) |
| When will it arrive? | transitTime and handlingTime | No delivery estimate field |
| Do you ship to my country? | shippingDestination, doesNotShip | shipping (country, region, service class, price) |
| Can I return it? | returnPolicyCategory | accepts_returns |
| How long do I have? | merchantReturnDays | return_deadline_in_days |
| Who pays for return shipping? | returnFees, returnShippingFeesAmount | Not a separate field |
| Where are the full terms? | merchantReturnLink | return_policy (a URL) |
| Is there a holiday extension? | returnPolicySeasonalOverride | Not a separate field |

Two details in OpenAI's feed specification stand out. A missing shipping price is treated as unknown, not as free. And a return policy URL on its own does not set accepts_returns. In both systems, a vague policy page is not the same as a clear answer, and an agent that can't find the clear answer has to say it doesn't know or go elsewhere.

## Why do shipping and return details decide sales?

Because they're the two risks a shopper is weighing at the moment of purchase: what it will really cost and what happens if it's wrong.

Baymard Institute's checkout research puts the documented average cart abandonment rate at 70.22% across 50 studies. Among US shoppers who abandoned for a reason other than just browsing, the reasons tied to shipping and returns are among the largest.

| Reason for abandoning checkout (US shoppers, excluding just browsing) | Share |
| --- | --- |
| Extra costs too high (shipping, tax, fees) | 40% |
| Delivery was too slow | 20% |
| Returns policy wasn't satisfactory | 13% |
| Couldn't see or calculate total order cost up front | 12% |

Source: Baymard Institute, cart abandonment rate statistics, page dated October 28, 2026. Shoppers could give more than one reason.

Returns carry the same weight on the retailer side. The National Retail Federation and Happy Returns estimated that consumers would return $849.9 billion of merchandise in 2025, 15.8% of annual sales, with online returns at an estimated 19.3% of online sales. 82% of consumers said free returns are a major consideration when they buy, up from 76%, and about 71% said a poor returns experience makes them less likely to shop with that retailer again.

So a return policy is both a reason to buy and a cost to manage. The structured data doesn't change the policy. It makes sure the policy you already have is counted when a shopper, Google or an AI assistant compares you with the next store.

## Why does it matter for AI shopping and Google results?

AI is becoming a real sales channel for Shopify brands. In its Q3 2026 results, Shopify said AI traffic to merchant storefronts grew 2.6 times year over year and orders from AI searches grew 3.3 times, from a base it described as small, according to PPC Land's report on the results (November 3, 2026). Shopify's president said the volume is still small but adoption is growing.

Three systems now read shipping and return terms as data.

| System | What it reads | What it says about policies |
| --- | --- | --- |
| Google merchant listings | Product markup, Organization markup, Merchant Center | Shipping and return details are recommended Offer properties and can appear with price and availability in results |
| OpenAI product feed | Feed fields from the merchant or platform | accepts_returns, return_deadline_in_days, return_policy, shipping_price, all optional |
| Shopify Agentic Storefronts and Catalog | Shopify admin settings and product data | A return and refund policy is required for eligibility; shipping rates are set in Shopify admin |

Shopify's own guide to agentic commerce (November 30, 2026) tells merchants to make return policies clear to AI agents, including who pays return shipping and how customers request a return. It also notes that Google AI Mode and Gemini require automatic product and shipping information syncing to stay on.

An agent comparing two stores on "arrives by Friday, free returns" can read that from structured fields with certainty. From product page text it has to interpret, and from a policy page linked in the footer it may not look at all. My [AI shopping and checkout readiness report](/reports/shopify-agentic-commerce-readiness-2026) covers the rest of what agents check.

## Which does Google use first, Merchant Center or schema?

Google's documentation for both return policies and shipping policies (both last updated September 8, 2026) lists the same order, from strongest to weakest.

| Priority | Source Google reads | What this means for a Shopify store |
| --- | --- | --- |
| 1 | Content API for Shopping settings | Usually set by a feed app or the Google and YouTube channel |
| 2 | Settings in Merchant Center or Search Console | The simplest place to set store wide terms |
| 3 | Product level markup (shippingDetails, hasMerchantReturnPolicy on the Offer) | Use only where a product's terms differ |
| 4 | Organization level markup (hasShippingService, hasMerchantReturnPolicy) | One block on your policy page or sitewide |

Google states that if you provide return policy markup and also settings in Search Console, it uses only the Search Console information. Its merchant listing documentation recommends a global return policy and a global shipping policy under Organization markup, with offer level policies reserved for products that override the global terms. Offer level policies also support only a subset of the properties available at the Organization level.

This is the reason my scan undercounts what some stores have done. A store that set returns only in Merchant Center or only in Organization markup wouldn't show up in a product page count. It also means product level markup isn't the first fix for most stores. Setting terms once at the top of that list covers Google. Adding them to the page covers every other reader that only sees the page.

### When several shipping rules apply

Google's shipping policy page also explains how it picks among several matching rules. When more than one shipping condition applies, it shows the lowest cost for that situation, and if costs tie, the fastest option. So a store with a free shipping threshold should describe the threshold as an orderValue condition. Otherwise Google may show a flat rate that's higher than what a shopper actually pays.

## Does Shopify add shipping and return schema by default?

No. Shopify's structured_data Liquid filter, which many current themes use to print Product data, outputs a Product or ProductGroup with brand, category, description, image, name, URL and an offer with availability, price, currency and URL. The filter's documentation shows no shippingDetails and no return policy in its output.

That matches what I see in the data. The fields a theme can fill from the product itself are nearly universal. The fields that depend on store policies, which live in Shopify admin settings rather than on the product, are missing unless someone adds them. My [product schema completeness study](/reports/shopify-product-schema-completeness-2026) found the same thing from a different angle: shipping and return details were tied for the least common fields, at 11% each of 94 stores.

| Field | Where the theme gets it | How often it's present |
| --- | --- | --- |
| Name, price, availability | The product record | Almost always |
| Brand | Vendor field | Usually |
| Rating | A review app, if it injects it | Often missing |
| Shipping details | Shipping settings, not on the product | 8% of pages in this report |
| Return policy | Policy settings, not on the product | 11% of pages in this report |

## What should the markup look like?

For most Shopify brands, one store wide return policy and one shipping policy, nested in Organization markup, covers the catalog. Here's a minimal Organization level example for a US store with a 30 day window, free returns by mail and a free shipping threshold.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#org",
  "name": "Example Brand",
  "url": "https://example.com",
  "hasMerchantReturnPolicy": {
    "@type": "MerchantReturnPolicy",
    "@id": "https://example.com/#returns",
    "applicableCountry": "US",
    "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
    "merchantReturnDays": 30,
    "returnMethod": "https://schema.org/ReturnByMail",
    "returnFees": "https://schema.org/FreeReturn",
    "merchantReturnLink": "https://example.com/policies/refund-policy"
  }
}
```

On a product whose offer follows the store policy, the offer can point to that block by its @id instead of repeating it, which Google's merchant listing documentation allows. Only products with different terms, like final sale items or oversized goods with freight shipping, need their own offer level policy.

Shipping works the same way with hasShippingService and shippingConditions. The only required property in Google's shipping policy markup is shippingConditions, and Google recommends adding handlingTime and transitTime so the estimate separates processing from delivery.

## How much could missing delivery and return answers cost?

The structured data alone doesn't win a sale. What it does is make sure the answers a shopper needs are present wherever they look. The cost of a missing answer shows up as abandonment, so here's the math on a realistic store.

Take a store with 40,000 sessions a month, 3,000 started checkouts and 2,100 abandoned checkouts (a 70% rate, close to Baymard's 70.22% average). If those shoppers abandoned for the same reasons as Baymard's US sample, and remembering that shoppers can give more than one reason:

| Reason | Baymard share | Abandoned checkouts a month | Orders back if 1 in 10 is recovered | Revenue at a $75 order value |
| --- | --- | --- | --- | --- |
| Delivery too slow | 20% | 420 | 42 | $3,150 |
| Returns policy not satisfactory | 13% | 273 | 27 | $2,025 |
| Couldn't see total cost up front | 12% | 252 | 25 | $1,875 |

These rows overlap, so they shouldn't be added together as a total. Each one is an estimate of what a clearer answer to one question is worth on its own, and at a 1 in 10 recovery rate the returns question alone is worth about $24,000 a year on this store. The fix for all three is the same kind of work: state the delivery window, the return terms and the full cost where the shopper decides, and make the same facts machine readable so Google and AI assistants repeat them correctly.

## What should a Shopify store do first?

Work from the top of Google's priority list down, then make the page match.

| Step | Where | Why it comes in this order |
| --- | --- | --- |
| 1. Set shipping and returns in Merchant Center | Google Merchant Center | Covers the whole catalog in Google and outranks any markup |
| 2. Complete the return and refund policy in Shopify admin | Settings, Policies | Required for Shopify Agentic Storefronts; feeds the policy page |
| 3. Add MerchantReturnPolicy and ShippingService to Organization markup | Theme layout or policy page | Gives every non Google reader one machine readable source |
| 4. Add offer level shippingDetails or return policy only where terms differ | Product template | Final sale, oversized or made to order products |
| 5. State a delivery window and return terms near the buy button | Product page | The page text is what shoppers and many AI readers see |
| 6. Keep every source identical | Policy page, product text, Merchant Center, markup | Conflicting numbers are worse than missing ones |

Step six is where I find the most problems. A banner promises free returns, the policy page says the shopper pays return shipping, and Merchant Center says 30 days while the policy says 14. My [store benchmarks report](/reports/shopify-store-benchmarks-2026#return-policies) found that 24 of 101 readable return policies never state a window in days at all, and that only 52% of shipping policies give a delivery range ([shipping policies](/reports/shopify-store-benchmarks-2026#shipping-policies)). Structured data can't fix a policy that doesn't state a number. Write the number first.

## What I see in client work

When I review a store's product pages for conversion, the delivery and returns answer is one of the first things I look for near the buy button, because it removes the last reason to wait. In my broader scan of about 600 Shopify brand stores, only 11% showed a delivery estimate on the product page and 34% stated a guarantee or free returns near the buy button ([buy box study](/reports/shopify-product-page-buy-box-2026)). Structured data is the same answer, written for machines.

The pattern I see is consistent. Stores that already answer these questions clearly for people usually need an hour or two of work to make them machine readable. Stores that don't answer them for people have a bigger problem than schema, and fixing the copy comes first. The best results in my work come from fixing the shopper's last questions, not from adding fields for their own sake. Rebuilt pages across my client work average a 2.1x conversion lift.

Making your policies readable to AI and clear to shoppers is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look at where your store stands.

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads.
- **When:** November 16 and 17, 2026.
- **Pages:** the product page of the first product in each store's public product feed, usually one of the most recently added. 598 loaded and 516 had Product structured data.
- **How:** page source as first sent by the server, before JavaScript runs. Shipping counted from shippingDetails on the offer. Returns counted from hasMerchantReturnPolicy on the offer or product. Page text mentions are keyword checks for "shipping" and "return".
- **Derived figures:** the text minus schema table subtracts the structured data share from the page text share in the same row. The worked example uses stated assumptions (40,000 sessions, 3,000 checkouts, $75 order value, 1 in 10 recovered) applied to Baymard's published shares.
- **What it can't show:** a store wide policy set only in Merchant Center or only in Organization markup wasn't counted, so the true share of stores giving Google these terms is higher than 8% and 11%. Structured data added by JavaScript after the page loads was also not counted. Keyword checks for "shipping" and "return" count a mention, not a useful answer; a footer link that says "Shipping" counts. One product per store may not represent every template a store uses.
- **Outside data:** Baymard's shares come from US shoppers and can overlap. NRF's return figures are estimates for all US retail, not Shopify stores.

No store or brand is named in this report.

## Sources

- [Google Search Central: return policy (MerchantReturnPolicy) structured data, updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/return-policy)
- [Google Search Central: shipping policy (ShippingService) structured data, updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/shipping-policy)
- [Google Search Central: merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Schema.org: MerchantReturnPolicy](https://schema.org/MerchantReturnPolicy)
- [OpenAI: commerce product feed specification](https://developers.openai.com/commerce/specs/feed)
- [Shopify: how agentic commerce works, November 30, 2026](https://www.shopify.com/blog/how-agentic-commerce-works)
- [Shopify developer docs: structured_data Liquid filter](https://shopify.dev/docs/api/liquid/filters/structured_data)
- [Baymard Institute: cart abandonment rate statistics, October 28, 2026](https://baymard.com/lists/cart-abandonment-rate)
- [NRF: consumers expected to return nearly $850 billion in merchandise in 2025, October 15, 2025](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025)
- [PPC Land: Shopify Q3 2026 results and AI referred orders, November 3, 2026](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [My Shopify product schema completeness study](/reports/shopify-product-schema-completeness-2026)
- [My Shopify store benchmarks: shipping and return policies](/reports/shopify-store-benchmarks-2026)
- [My product page buy box study](/reports/shopify-product-page-buy-box-2026)
- [My Shopify agentic commerce readiness report](/reports/shopify-agentic-commerce-readiness-2026)
