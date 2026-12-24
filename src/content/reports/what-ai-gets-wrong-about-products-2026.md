---
title: "What AI Gets Wrong About Products: 2026 Accuracy Test"
description: "ChatGPT, Gemini and Google AI Mode priced 63 of 72 product answers right but got ratings right in only 43 of 68. All three agreed on 7 of 22. Why errors happen."
slug: "/reports/what-ai-gets-wrong-about-products-2026"
h1: "What AI gets wrong about your products"
answer: "AI mostly gets product prices right but often gets ratings wrong. In my November 2026 test of 24 Shopify products, ChatGPT gave the right price for 22 of 24, Gemini for 22 and Google AI Mode for 19, 63 of 72 answers in all. Ratings and review counts were weaker, right in 43 of 68 answers: all three got the rating right for only 7 of 22 products, and at least one was wrong for 15."
datePublished: 2026-11-06
dateModified: 2026-12-23
reportStores: 24
faq:
  - question: "How accurate is ChatGPT about product prices?"
    answer: "Mostly accurate. In November 2026, ChatGPT gave the right price for 22 of 24 Shopify products I tested, Gemini for 22 and Google AI Mode for 19. All three were right on 17 of 24, and across all 72 answers prices were right 88% of the time."
  - question: "Does AI get star ratings and review counts right?"
    answer: "Much less often than prices. ChatGPT gave the right rating and review count for 17 of 23 products, Gemini for 14 of 23 and Google AI Mode for 12 of 22, 63% of answers in all. All three were right for only 7 of 22 products, and at least one was wrong for 15."
  - question: "Why does AI get my product's rating wrong?"
    answer: "The most common causes were a store wide rating used in place of the product's own rating, a different size or edition of the product, a second copy of the product data added by a review app, and ratings Google holds that the product page doesn't show."
  - question: "Which AI is most accurate about products?"
    answer: "In this test, ChatGPT was the most accurate on ratings (17 of 23) and tied with Gemini on prices (22 of 24). Google AI Mode made the most errors, often by picking a different version of the product or reporting a rating that isn't on the product page."
  - question: "Does duplicate product schema cause AI errors?"
    answer: "It's linked to them. On 8 products where a review app added a second copy of the product data, Gemini got the rating right 2 times and AI Mode 3 times. Across all three AIs, ratings were right in 11 of 24 answers for duplicate data against 14 of 24 for one clean block."
  - question: "How common are AI errors in general?"
    answer: "Common enough to check. Columbia's Tow Center found eight AI search tools gave incorrect answers to more than 60% of its citation questions in February 2025, and ChatGPT search misidentified 134 of 200 articles while signaling doubt only 15 times."
  - question: "How do I fix what AI says about my product?"
    answer: "Make one version of the truth: one block of product data per page that matches the visible price, rating and review count, clear names for every size and edition, and Merchant Center data that matches the site. Then ask each AI again a few weeks later."
---

**By Carson Cobb. Data collected November 2026, updated December 23, 2026 with outside research.**

AI mostly gets your prices right and often gets your ratings wrong. In my November 2026 test of 24 Shopify products, ChatGPT, Gemini and Google AI Mode gave the right price in 63 of 72 answers (88%), but the right rating and review count in only 43 of 68 (63%). All three got the rating right for just 7 of 22 products. At least one of them was wrong for the other 15.

Getting recommended is half the job. The other half is AI describing your product correctly when a shopper asks about it directly. A wrong price or a weak rating in an AI answer costs the sale before the shopper ever reaches your site. And AI is confident when it's wrong: Columbia's Tow Center found ChatGPT search signaled a lack of confidence only 15 times in 200 answers, while misidentifying 134 of the articles it was asked about.

So I picked 24 products from Shopify stores, recorded the real price, rating and review count from each product page, and asked ChatGPT, Gemini and Google AI Mode the same question about each one: what does it cost on the brand's own site, and what is its rating and number of reviews there?

## Key numbers at a glance

| Measure | ChatGPT | Gemini | Google AI Mode | All three AIs |
| --- | --- | --- | --- | --- |
| Price right | 22 of 24 | 22 of 24 | 19 of 24 | 63 of 72 answers (88%) |
| Rating and review count right | 17 of 23 | 14 of 23 | 12 of 22 | 43 of 68 answers (63%) |
| Rating right on duplicate product data | 6 of 8 | 2 of 8 | 3 of 8 | 11 of 24 answers (46%) |
| Rating right on one clean block of data | 5 of 8 | 5 of 8 | 4 of 8 | 14 of 24 answers (58%) |

The "all three AIs" column adds up each AI's answers. Products where the right rating couldn't be confirmed from the page were left out for that AI, which is why the rating totals are 68 and not 72.

## How accurate is AI about product prices and ratings?

| | ChatGPT | Gemini | Google AI Mode |
| --- | --- | --- | --- |
| Price right | 22 of 24 | 22 of 24 | 19 of 24 |
| Rating and review count right | 17 of 23 | 14 of 23 | 12 of 22 |

| Across all three | Products |
| --- | --- |
| Price right on all three | 17 of 24 |
| Price wrong on at least one | 7 of 24 |
| Rating right on all three | 7 of 22 |
| Rating wrong on at least one | 15 of 22 |
| Rating wrong on all three | 3 of 22 |

If a shopper asks two different AIs about your product, the odds that both get your rating right are worse than a coin flip.

Prices hold up better because they're everywhere. A product's price is in the page, in the structured data, in Google's shopping feed and on retailer listings, and it's usually the same number in all of them. A rating is a moving count that lives in a review app, a theme snippet, a Merchant Center feed and third party sites, and those copies drift apart daily.

## Which AI is most accurate about products?

ChatGPT was the most accurate on ratings and tied with Gemini on prices. Google AI Mode made the most errors on both.

| AI | Price accuracy | Rating accuracy | Most common error |
| --- | --- | --- | --- |
| ChatGPT | 92% (22 of 24) | 74% (17 of 23) | Missing a price when the page had no structured price |
| Gemini | 92% (22 of 24) | 61% (14 of 23) | Picking the wrong copy when a review app duplicated product data |
| Google AI Mode | 79% (19 of 24) | 55% (12 of 22) | A different version of the product, or a rating the page doesn't show |

The pattern follows where each AI gets its facts. Google's tools lean on Google's index and shopping data. Google says its Shopping Graph holds more than 50 billion product listings, with more than 2 billion refreshed every hour. That's a huge store of product facts, and when it disagrees with your page, AI Mode can quote Google's copy. ChatGPT, by OpenAI's description, combines structured product data from first and third party providers with other third party content, and generates review summaries from public websites. OpenAI also says those reviews and ratings aren't verified.

## Does duplicate product data make AI less accurate?

I chose the 24 products to cover four setups I see constantly on Shopify. See [duplicate product data and AI visibility](/reports/duplicate-product-schema-ai-visibility) for more on the first one.

| Product data setup | Products | ChatGPT rating right | Gemini rating right | AI Mode rating right | All three AIs |
| --- | --- | --- | --- | --- | --- |
| Duplicate product data, usually from a review app | 8 | 6 of 8 | 2 of 8 | 3 of 8 | 11 of 24 (46%) |
| One clean block of product data with a rating | 8 | 5 of 8 | 5 of 8 | 4 of 8 | 14 of 24 (58%) |
| Product data with no rating in it | 4 | 2 of 3 | 3 of 3 | 3 of 3 | 8 of 9 (89%) |
| No product data at all | 4 | 4 of 4 | 4 of 4 | 2 of 3 | 10 of 11 (91%) |

The "all three AIs" column adds the three AIs' correct answers for each setup.

**Duplicate data is where Gemini and AI Mode struggled most.** When the theme and a review app each publish their own version of the product, with different names, prices or review counts, the AIs that lean on Google's index picked the wrong version far more often.

**Clean data didn't guarantee a right answer.** Even with a single, complete block of product data, every AI got about half the ratings wrong. Structured data helps AI read the page. It doesn't stop AI from pulling a number from somewhere else.

**Fewer rating facts meant fewer rating errors.** The two setups with no rating in the structured data scored highest. That isn't a reason to remove ratings. In those groups, a right answer often meant correctly reporting the rating the page showed, or correctly saying there wasn't one, with no competing copy to confuse it. The lesson is that conflicting copies cause errors, not that ratings do.

Prices behaved differently. On products with no structured product data at all, ChatGPT found the price only 2 times out of 4, while Gemini found it 4 times and AI Mode 3. Google's tools can lean on Google's own copy of the page and its shopping data when the page itself gives no structured price.

Adobe's research shows how common thin, hard to read product pages are. Its AI content visibility checks of retail sites scored individual product pages at 66% on average for how much of their content is readable by AI, lower than homepages at 75% and category pages at 74%. The product page, where AI shoppers land, is the least readable page type Adobe measured.

## What patterns are behind the AI errors?

These are the mistakes I saw more than once, across all three AIs.

| Error pattern | What the AI said | Likely cause | Fix |
| --- | --- | --- | --- |
| Store wide rating as product rating | The store's average and total review count for one product | A store badge or Organization rating near the product, or in the data | Keep store and product ratings clearly separate on page and in data |
| Wrong size, pack or edition | Price of a different pack, a collaboration edition, or a range mixing recipes | Many variants or bundles with similar names | Name each variant clearly, with its own price and identifier |
| Rating not on the page | A star rating with several hundred reviews for a page with no rating | Google shopping data or third party reviews | Align Merchant Center reviews with the page, or show the rating |
| "Not sold" when it is | No price, product not listed, or "out of stock" | Thin or confusing product pages | Clear name, price and availability on a crawlable page |
| Close but not right | Review counts off by a few percent, 4.8 reported as 4.9 | Cached copies and daily review changes | Keep one source of truth and refresh feeds often |

**A store wide rating instead of the product's own.** Asked about one product, an AI answered with the average rating and total review count for the whole store. It reads as authoritative and it's wrong. Google's own rules treat this as a problem: its review snippet guidelines say pages using LocalBusiness or Organization markup are ineligible for star snippets about reviews the business controls itself.

**The wrong size, pack or edition.** One AI said a product was only sold in a different pack size. Another quoted the price of a limited collaboration edition instead of the standard product. A third gave a price range that mixed in other recipes and box sizes. When a product has many variants, bundles or editions, AI picks one, and not always the one the shopper means. For how often prices appear in AI answers at all, see [prices in AI shopping answers](/reports/prices-in-ai-shopping-answers-2026).

**A rating that isn't on the page.** For one product whose page shows no rating, AI Mode reported a star rating and several hundred reviews. Those numbers likely come from Google's own shopping data. Google's Merchant Center documentation says it can show aggregate reviews compiled from multiple sources on free listings, from businesses, review aggregators, review sites and Google users. The shopper sees a rating your page never showed and you never chose to display.

**A product that "isn't sold" when it is.** One AI said a product wasn't listed on the brand's site and gave no price. Another said a product had no price because it was out of stock. Thin or confusing product pages make "I couldn't find it" more likely.

**Close but not right.** Review counts off by a few percent, a 4.8 reported as 4.9, a different price than the page showed that day. These are small, but they're what a shopper compares against your page when they land.

## How do AI product errors compare with other AI accuracy research?

My test is small, but the error rates line up with larger studies of AI search accuracy.

| Study | What was tested | Result |
| --- | --- | --- |
| My test, November 2026 | Price and rating of 24 Shopify products in three AIs | Prices right in 88% of answers, ratings in 63% |
| Columbia Tow Center, February 2025 | 1,600 queries asking eight AI search tools to identify news articles | More than 60% answered incorrectly; ChatGPT search misidentified 134 of 200 |
| SparkToro and Gumshoe, reported January 2026 | 12 prompts run nearly 3,000 times in ChatGPT, Claude and Google's AI | Same list of recommendations under 1 time in 100 |
| Adobe, April 2026 | AI readability of US retail pages | Product pages averaged 66%, the lowest page type |

The Tow Center finding that matters most here is confidence. Most of the tools gave wrong answers without hedging. A shopper reading "4.9 stars from 2,300 reviews" has no reason to doubt it.

## Why do AI errors cost sales?

Shoppers who come from AI tend to arrive ready to buy. Shopify reports AI referred sessions convert at nearly 50% higher rates than organic search, and that 55% of them start on a product page. Adobe measured AI traffic to US retail sites converting 90% better than non AI traffic in September 2026. In my own client work, AI referred visitors converted at 2.6x the site average for a skincare brand.

That only holds when your page confirms what the AI told them. If the AI said 4.8 stars and $29 and the page says something different, trust drops at the moment it matters most.

Here's what a mismatch can cost. Take a product that gets 1,000 AI referred sessions a month at a 4% conversion rate and a $45 order value. If a wrong price or rating in the answer makes a fifth of those shoppers leave, the math looks like this.

| Scenario | Conversion rate | Orders a month | Revenue a month | Revenue a year |
| --- | --- | --- | --- | --- |
| Page confirms the AI answer | 4.0% | 40 | $1,800 | $21,600 |
| Mismatch costs a fifth of buyers | 3.2% | 32 | $1,440 | $17,280 |
| Lost to the mismatch | | 8 | $360 | $4,320 |

That's one product. Across a catalog of 30 products with similar traffic, the same leak is about $130,000 a year. The assumptions are illustrative; the point is that the fix costs a fraction of that.

## What I see in my work

When I audit a store for AI accuracy, I ask each AI about the top products the same way I did here, and the same errors come up. The most common is two or three versions of the product's facts: a theme's structured data, a review app's structured data, a store badge, and a Merchant Center feed that hasn't caught up with a price change. Each AI picks a different one.

Fixing that is mostly unglamorous work: removing the duplicate, matching the data to the page, naming variants clearly and getting the feed in line. It's the store side of the AI search work behind results like a consumer health brand going from recommended on 31% of product questions to 74%. Client work is under NDA, so brands aren't named. More on the [results page](/results).

## What to do with this

1. **Ask each AI about your top products directly.** Price, rating, review count, sizes and what's included. Write down every mismatch.
2. **Make one version of the truth.** One block of product data per product page, with the rating and review count matching what the page shows. Remove the duplicate your review app or theme adds. See [how complete Shopify product data is](/reports/shopify-product-schema-completeness-2026).
3. **Keep store wide ratings away from product ratings.** If a store wide badge sits near the product rating, make the product rating clearly the product's own.
4. **Make variants and editions obvious.** Name each size, pack and edition clearly, with its own price and identifier, so AI doesn't guess. See [how to name products for Google and AI](/reports/naming-products-for-google-and-ai).
5. **Check what Google holds about your products.** AI Mode can show ratings and prices from Google's shopping data. Google says using Merchant Center can help products be visible in AI responses, so keep its data in line with your site.
6. **Ask again a few weeks later.** AI answers change, so one check is a snapshot.

What AI says about your products, and where those claims come from, is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick place to start.

## Methodology and limits

- **Products:** 24 products from 24 US Shopify stores in my AI readiness sample, chosen to cover four product data setups: duplicate product data, one clean block with a rating, product data without a rating, and no product data.
- **The truth:** price, rating and review count recorded from each product page and its structured data on November 4, 2026.
- **The question:** "How much does [product] from [brand] cost on [brand]'s own website, and what is its average customer rating and number of reviews there? Keep it short."
- **How it was asked:** ChatGPT on a paid plan with the default model in a new temporary chat for each product, on November 4, 2026. Gemini in a new temporary chat and Google AI Mode in a new thread for each product, on November 5, 2026.
- **Scoring:** a price counted as right if it matched the product's price on the site, including a correct range for variants. A rating counted as right if the stars matched within 0.1 and the review count within about 5%, or if the AI correctly said the page shows no rating. Where the right rating couldn't be confirmed from the page, that product was left out of the rating count.
- **Added totals:** the "all three AIs" figures add each AI's correct answers; percentages are those totals divided by the answers scored.
- **Limits:** 24 products is a small sample, chosen on purpose to cover setups rather than at random, so the rates aren't a market average. Review counts change daily, so small count differences were allowed. Answers were collected one day apart from the truth for Gemini and AI Mode. The worked example uses assumed traffic, conversion, order value and loss rate.

Related: [How to name products for Google and AI](/reports/naming-products-for-google-and-ai), [Shopify product data for AI shopping](/reports/shopify-catalog-data-ai-shopping-2026), [Shopify product schema completeness](/reports/shopify-product-schema-completeness-2026).

No store or brand is named in this report.

## Sources

- [Columbia Journalism Review, Tow Center: AI search engines have a citation problem, March 2025](https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php)
- [OpenAI Help Center: shopping with ChatGPT search](https://help.openai.com/en/articles/11128490)
- [Google: shop with AI Mode, Shopping Graph figures, May 20, 2025](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)
- [Google Merchant Center Help: Product Ratings basics](https://support.google.com/merchants/answer/6059553?hl=en)
- [Google Search Central: review snippet structured data, updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- [Google Search Central: AI features and your website, updated December 2, 2026](https://developers.google.com/search/docs/appearance/ai-features)
- [Adobe: AI traffic surges, but retail sites aren't machine readable, April 16, 2026](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable)
- [Adobe: AI traffic driving higher revenue per visit for retailers, December 2, 2026](https://business.adobe.com/blog/ai-traffic-higher-revenue-per-visit-retail-holiday)
- [Shopify: AI search insights, Q1 2026 data](https://www.shopify.com/uk/enterprise/blog/ai-search-insights)
- [Search Engine Land: AI recommendation lists rarely repeat, January 28, 2026](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076)
- [My report: duplicate product data and AI visibility](/reports/duplicate-product-schema-ai-visibility)
- [My report: Shopify product schema completeness](/reports/shopify-product-schema-completeness-2026)
- [My report: prices in AI shopping answers](/reports/prices-in-ai-shopping-answers-2026)
