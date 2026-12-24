---
title: "Do AI Shopping Answers Show Prices? 144 Answers Checked"
description: "ChatGPT showed prices in 79% of 48 shopping answers, Google AI Mode in 63% and Gemini in 25%. Asked directly, ChatGPT and Gemini priced 22 of 24 products right."
slug: "/reports/prices-in-ai-shopping-answers-2026"
h1: "Do AI shopping answers show your price?"
answer: "Most AI shopping answers show prices, but it depends on the tool. In 48 shopping questions I asked in November 2026, ChatGPT showed at least one price in 38 answers (79%), Google AI Mode in 30 (63%) and Gemini in only 12 (25%). Asked for the price of 24 specific Shopify products, ChatGPT and Gemini were right for 22 and Google AI Mode for 19, so the price an AI quotes is usually right when the product data behind it is clean."
datePublished: 2026-11-16
dateModified: 2026-12-23
faq:
  - question: "Does ChatGPT show product prices?"
    answer: "Usually. In 48 shopping questions I asked in November 2026, ChatGPT showed at least one price in 38 answers (79%), with a median of 4 prices per answer. It was the most price heavy of the three tools I tested."
  - question: "Does Google AI Mode show prices?"
    answer: "Often. Google AI Mode showed prices in 30 of 48 answers (63%), with a median of 2 per answer, mostly on product cards drawn from Google's Shopping Graph, which Google says holds more than 50 billion product listings."
  - question: "Does Gemini show prices?"
    answer: "Rarely. Gemini showed a price in only 12 of 48 answers (25%), with a median of 0. It tended to describe products and point to stores, and when it did give a price it was often a range."
  - question: "Are the prices AI shows accurate?"
    answer: "Mostly, when you ask about one product on the brand's own site. ChatGPT and Gemini were right for 22 of 24 Shopify products and Google AI Mode for 19. Outside tests that ask for the cheapest retailer do worse: Core dna found ChatGPT wrong on 13 of 38 retailer prices in November 2026."
  - question: "Why does AI show the wrong price for my product?"
    answer: "The usual causes are a different size, pack or edition being quoted, two conflicting Product blocks on the page, a price loaded by script that crawlers miss, a Merchant Center price that doesn't match the site, and third party listings at a different price."
  - question: "How do I make sure AI shows the right price for my product?"
    answer: "Publish one clear price per variant in your product structured data in the HTML the server sends, keep Google Merchant Center in sync with your site, and remove conflicting prices from duplicate product data or old retailer listings. Then ask each AI what your product costs and compare."
  - question: "Do shoppers care whether AI shows a price?"
    answer: "Yes. In a Rithum survey of 1,046 US and UK consumers, 67% said price accuracy was the most critical factor in AI recommendations, and 58% said wrong information from an AI lowered their trust in the brand."
---

**By Carson Cobb. Data collected November 4 and 5, 2026. Updated December 23, 2026 with outside research and new breakdowns.**

Most AI shopping answers show prices, but how often depends heavily on the tool. In 48 buyer questions I asked in November 2026, ChatGPT showed at least one price in 38 answers (79%), Google AI Mode in 30 (63%) and Gemini in only 12 (25%). When I asked each tool for the price of 24 specific Shopify products, ChatGPT and Gemini were right for 22 and Google AI Mode for 19.

Price is one of the first things a shopper weighs, and AI answers increasingly put it right next to the recommendation. If the price shown is wrong, or missing while a competitor's is there, that changes the click. Shoppers say so themselves: in a survey of 1,046 US and UK consumers by Rithum, 67% named price accuracy as the most critical factor in AI driven recommendations, ahead of reviews (35%) and availability (34%) ([FashionUnited, March 2026](https://fashionunited.com/news/retail/when-ai-shares-incorrect-information-58-of-shoppers-blame-the-brand/2026032671432)).

I went back to the 48 buyer questions I asked in ChatGPT, Gemini and Google AI Mode for my [Who ChatGPT recommends](/reports/who-chatgpt-recommends-2026) research and counted how often each AI showed prices, and how. This page adds what outside tests found about price accuracy, where each tool gets its prices, and what a Shopify brand can do so the price in the answer is the real one.

## Key numbers at a glance

| Measure | ChatGPT | Gemini | Google AI Mode | Source |
| --- | --- | --- | --- | --- |
| Answers showing at least one price | 38 of 48 (79%) | 12 of 48 (25%) | 30 of 48 (63%) | My test, Nov 4 and 5, 2026 |
| Median prices per answer | 4 | 0 | 2 | My test |
| Right price, 24 Shopify products asked directly | 22 of 24 (92%) | 22 of 24 (92%) | 19 of 24 (79%) | My [accuracy test](/reports/what-ai-gets-wrong-about-products-2026) |
| Right price, products with Product structured data | 20 of 20 | not tested | not tested | My [schema test](/reports/does-schema-change-what-chatgpt-says) |
| Wrong retailer price when asked for the cheapest store | 13 of 38 | not tested | not tested | Core dna via CMSWire, Nov 2026 |
| Lowest price and retailer both right | 8 of 25 products | not tested | not tested | Which?, Oct 2026 |

The two outside tests asked a harder question than mine. They asked where a product is cheapest across all retailers, which makes the AI compare live prices across many sites. My accuracy test asked what a product costs on the brand's own Shopify store. That difference explains most of the gap between a 92% hit rate and a one in three error rate, and it is useful for a brand to know: the more an answer depends on third party listings, the more likely the price drifts.

## How often does each AI show prices in shopping answers?

| | ChatGPT | Gemini | Google AI Mode |
| --- | --- | --- | --- |
| Answers showing at least one price | 38 of 48 (79%) | 12 of 48 (25%) | 30 of 48 (63%) |
| Answers with no price at all | 10 of 48 (21%) | 36 of 48 (75%) | 18 of 48 (38%) |
| Median prices per answer | 4 | 0 | 2 |
| Answers with a price range ("$20 to $40") | 11 (23% of 48) | 8 (17% of 48) | 4 (8% of 48) |
| Answers with a unit price (per serving, per ounce, per month) | 6 (13% of 48) | 7 (15% of 48) | 7 (15% of 48) |

The "no price" row and the percentages in brackets are computed directly from the counts in the original table (for example, 48 minus 38 is 10 ChatGPT answers with no price). Across all three tools, 80 of 144 answers (56%) showed at least one price.

The three tools work differently. ChatGPT puts a price under each pick, often with the retailer it found. AI Mode's prices come mostly from its product cards, drawn from Google's shopping data. Gemini describes products and links out, and gives a price range when it gives one at all. Among Gemini's 12 priced answers, 8 included a range, so two thirds of the time Gemini prices anything, it hedges.

Ranges matter for a brand because they blur the comparison. "$20 to $40" places you in a bracket with every competitor in that bracket. A single, specific price that matches your product page is easier for a shopper to act on and easier to check when they land.

## Where does each AI get the prices it shows?

The source of the price explains both how often it appears and how often it's wrong.

| Tool | Main price source | What that means for a Shopify brand |
| --- | --- | --- |
| ChatGPT | Merchant product feeds through OpenAI's Agentic Commerce Protocol, Shopify Catalog, and pages it reads on the web | Your own product data is in play by default on Shopify, but third party pages can still supply the number |
| Google AI Mode | Google's Shopping Graph, fed by Merchant Center and crawled pages | Your Merchant Center price and your structured data need to match exactly |
| Gemini | Google's index and shopping data, described in prose more often than shown on cards | A price appears less often, so your page copy and reviews carry more of the answer |

**ChatGPT.** In March 2026 OpenAI said merchants share product feeds and promotions through its Agentic Commerce Protocol "so their catalogs are fully represented in ChatGPT," and that Shopify product data is already integrated through Shopify Catalog, with "no additional work" required from individual merchants ([OpenAI, March 24, 2026](https://openai.com/index/powering-product-discovery-in-chatgpt/)). OpenAI's feed specification requires a regular `price` in the format `79.99 USD`, allows an optional `sale_price` that must be strictly lower than `price`, and tells merchants to update the feed "when a sale starts or ends" ([OpenAI product feed spec](https://developers.openai.com/commerce/product-feeds/spec)). The spec has no unit price field, which fits what I saw: ChatGPT gave unit prices in only 6 of 48 answers.

**Google AI Mode.** Google says its Shopping Graph has "more than 50 billion product listings," and that "every hour more than 2 billion of those product listings are refreshed on Google" ([Google, May 20, 2025](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)). That freshness is why AI Mode's prices sit on product cards rather than in the prose. It also means the Merchant Center price is the one most likely to show. Google crawls landing pages and compares them with the submitted price; a mismatch can get the product disapproved and "may lead to an account suspension" ([Google Merchant Center Help](https://support.google.com/merchants/answer/12159029?hl=en)).

**Gemini.** Gemini runs on the same Google data but, in my answers, chose to describe and link rather than quote. With a median of 0 prices per answer, the price is often not part of what a Gemini user sees before clicking.

## How accurate are the prices AI shows?

From two earlier tests of my own:

| Test | Result |
| --- | --- |
| Price of 24 specific Shopify products, asked directly | ChatGPT 22 of 24, Gemini 22 of 24, AI Mode 19 of 24 right |
| Price right on all three tools | 17 of 24 products |
| Price wrong on at least one tool | 7 of 24 products |
| ChatGPT price for 20 products with product structured data | 20 of 20 right |
| ChatGPT price for 4 products without it | couldn't find a price for 2 |

Sources: [what AI gets wrong about your products](/reports/what-ai-gets-wrong-about-products-2026) and [does schema change what ChatGPT says](/reports/does-schema-change-what-chatgpt-says).

Pooled across the three tools, that is 63 right prices out of 72 checks (88%), computed as 22 plus 22 plus 19 over 3 times 24. Price was the most reliable fact AI reported, far more reliable than ratings: all three tools got the rating right for only 7 of 22 products in the same test.

Outside tests that ask about the cheapest retailer show more error:

| Outside test | What was asked | Result |
| --- | --- | --- |
| Core dna, Nov 4, 2026 (20 products, 40 ChatGPT answers) | Cheapest place to buy a product in the US | Price wrong 13 times out of 38 checkable recommendations; 7 too low, 2 too high, 4 a marketplace seller's price shown as the store's own |
| Which?, Oct 2026 (25 products, ChatGPT) | Lowest price and retailer | Right for only 8 products; at least one problem in 68% of cases |
| Rithum survey (1,046 US and UK consumers) | What shoppers want AI to improve | 44% said AI tools still need to improve accuracy of core product details, especially pricing and stock |

Sources: [CMSWire on Core dna's test](https://www.cmswire.com/the-wire/chatgpt-misquoted-a-third-of-us-retailer-prices-ahead-of-black-friday-core-dna-finds/), [Which?](https://www.which.co.uk/news/article/can-you-get-a-good-deal-in-the-sales-using-ai-aJecz4r1AkR4), [FashionUnited](https://fashionunited.com/news/retail/when-ai-shares-incorrect-information-58-of-shoppers-blame-the-brand/2026032671432).

Two details from those tests matter for brands. Core dna found that 6 of the 13 errors started on the retailers' own websites, and that price trackers and deal articles supplied half of all the prices ChatGPT quoted. Which? found ChatGPT quoting a six month low as a current price. In both cases, the AI repeated a number it found somewhere. The fix is making sure the number it finds is yours, current, and the same everywhere.

## Why might the price AI shows not be yours?

The price errors I saw came mostly from products with many variants, packs or editions, where the AI quoted a different size or a limited edition instead of the standard product, and from pages where the theme and a review app each published their own version of the product. Here are the causes I've seen and the outside evidence for each.

| Cause | What happens | Evidence |
| --- | --- | --- |
| Many sizes, packs or editions | AI quotes a different variant than the shopper means | My accuracy test: wrong pack size, a limited edition price, a range mixing recipes |
| Duplicate Product blocks | Two blocks give two prices for one product | My [duplicate data check](/reports/duplicate-product-schema-ai-visibility): 3 of 27 duplicates had conflicting values, one with different prices |
| Price loaded by script | Crawlers read the HTML the server sends, not what scripts add later | Google says prices loaded by JavaScript after load can trigger mismatch errors |
| Merchant Center out of sync | AI Mode cards show the feed price, not the page price | Google: mismatches are "critical errors that can lead to account suspension" |
| Third party listings | Roundups, deal pages and marketplaces carry a different price | Core dna: trackers and deal articles supplied half of ChatGPT's prices |
| Sale dates set wrong | An old or future sale price shows as current | Google: "Any mismatch in date... will show an incorrect price" |

Google's own help pages are specific about the script problem. Googlebot reads prices in the HTML returned by the server, and prices loaded by JavaScript after the page loads can trigger errors ([Google Merchant Center Help](https://support.google.com/merchants/answer/12159029?hl=en)). If a store turns on automatic item updates, Google will change the Merchant Center price to match the landing page and its structured data ([Google Merchant Center Help](https://support.google.com/merchants/answer/14916353?hl=en)). That helps the feed, but it still assumes the page itself is right.

ChatGPT reads your product page, but also the review sites, roundups and retailer listings it finds. If those carry a different price than your store, the answer can too.

## What does your structured data need to say about price?

Google's merchant listing documentation sets the rules most AI tools end up relying on ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)):

| Property | Google's rule | Common Shopify mistake |
| --- | --- | --- |
| `price` and `priceCurrency` | Required; price must be greater than zero | A bundle or gift card at 0.00 in the theme's Product block |
| `price` vs `priceSpecification` | If both are present, Google uses `offers.price` and ignores `priceSpecification` | Apps adding a second price in `priceSpecification` that never gets used |
| Strikethrough price | Mark the regular price with `priceType` StrikethroughPrice; don't mark the active price | "Compare at" price published as the active price |
| `priceValidUntil` | Recommended; a listing "may not display" if the date is in the past | Hardcoded dates in old themes, like the last day of a past year |
| Unit price | Put the active price in a `UnitPriceSpecification` with `referenceQuantity` | No unit price at all, even for products sold by weight or volume |

On Shopify, unit pricing is available in the product admin: you enter the total measure and a base measure, and Online Store 2.0 themes display it automatically ([Shopify Help Center](https://help.shopify.com/en/manual/products/details/product-pricing/unit-pricing)). Few brands outside the EU fill it in. That's a missed chance for anything sold by weight, volume or count, because unit prices showed up in 6 to 7 of 48 answers per tool in my test. When an AI compares cost per serving, the brand that publishes it is the one that gets compared on its own numbers.

## What is a wrong or missing price worth?

Here's a worked example with stated assumptions, so you can swap in your own numbers.

| Line | Assumption | Value |
| --- | --- | --- |
| Shoppers a month who see your product in an AI answer and consider it | Assumed | 2,000 |
| Share who would click through and buy if the answer is right | Assumed 2% | 40 orders |
| Average order value | Assumed | $60 |
| Revenue from those answers when the price is right | 40 × $60 | $2,400 a month |
| Share of answers with a wrong price | Assumed 1 in 8, between ChatGPT's 2 misses in 24 and AI Mode's 5 | 250 shoppers |
| Shoppers in those answers who abandon outright | 16%, the abandon rate in Rithum's survey | 40 shoppers |
| Orders lost if 2% of them would have bought | 40 × 2% | about 1 order |

On paper that's small. The real cost is in two places the table doesn't show. First, a price quoted too low sets a reference point; when the shopper lands and sees a higher number, the product page has to overcome a feeling of being misled, and in Rithum's survey 58% said their trust in a brand dropped after an AI gave wrong information. Second, a missing price in an answer where competitors are priced means the shopper compares the competitors to each other and skips you. In Gemini, that happened in 36 of 48 answers.

A brand with 20,000 AI influenced shoppers a month would see ten times these numbers. The math is meant to show where the risk sits, not to predict your loss.

## Do shoppers use AI to compare prices?

Increasingly, yes, and price is one of the main jobs they give it.

| Finding | Number | Source |
| --- | --- | --- |
| Shoppers who want AI help with deals and price monitoring | 56% | Adobe, 1,000 US consumers |
| Shoppers who cite comparing products quickly as a top benefit | 54% | Adobe |
| Shoppers who cite saving money as a top AI shopping benefit | 35% | Adobe |
| UK consumers who said they'd use AI to find the best deals on specific items | 29% | Which?, 1,078 panel members, Sept 2026 |
| Lower income households (under $30,000) mainly using AI to find the best price | 43% | Rithum survey |
| AI shoppers who said they had to double check all AI information | 54% | Gartner, 846 US consumers, Nov to Dec 2025 |

Sources: [Adobe](https://business.adobe.com/blog/the-ai-shopping-gap), [Which?](https://www.which.co.uk/news/article/can-you-get-a-good-deal-in-the-sales-using-ai-aJecz4r1AkR4), [FashionUnited](https://fashionunited.com/news/retail/when-ai-shares-incorrect-information-58-of-shoppers-blame-the-brand/2026032671432), [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-27-gartner-survey-finds-consumers-want-ai-shopping-help-but-not-ai-purchase-decisions).

Gartner's finding is the one I'd underline. More than half of early AI shoppers double check what the AI told them, and the place they double check is the product page. If the page and the answer agree, the shopper keeps moving. If they don't, the page has to win back trust it shouldn't have lost.

## What I see in my work

When I check a brand's top products across ChatGPT, Gemini and Google AI Mode, the price is usually right for a simple product with one size. The mistakes cluster around the same few setups: subscribe and save pricing where the subscription price gets quoted as the one time price, multipacks where the per unit and pack prices get mixed, and review apps that publish a second Product block. Fixing the product data on a handful of best sellers usually clears most of it, because the same theme template produces the same mistake on every product.

The other thing I see is brands with no unit price competing in categories where shoppers compare per serving. The AI does the division itself, sometimes on the wrong pack size. Publishing the number on the page, in plain words and in the data, takes that guess away.

## What to do with this

1. **Publish one clear price in your product structured data.** Every product page, current price, correct currency, availability, in the HTML the server sends. See [product schema completeness](/reports/shopify-product-schema-completeness-2026).
2. **Remove duplicate product data.** Review apps and themes that each add their own product markup can show two different prices. See [duplicate product data](/reports/duplicate-product-schema-ai-visibility).
3. **Keep Merchant Center in sync with your site.** Same price, same sale dates, same time zone. Consider automatic item updates as a safety net, not the fix.
4. **Name variants clearly.** Each size, pack and edition with its own price, so AI doesn't pick the wrong one.
5. **Watch your retailer listings.** Check the price on Amazon and other retailers that carry you, since AI may show that one.
6. **Show unit price where it helps you.** If you're cheaper per serving or per use, say so on the page in a way AI can quote, and fill in Shopify's unit price fields.
7. **Check the answer.** Ask each AI "how much does [your product] cost" in a natural way, more than once, and compare with your page.

Prices, product data and what AI says about your products are part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Answers:** the 48 short buyer questions from [Who ChatGPT recommends](/reports/who-chatgpt-recommends-2026), 8 in each of six product areas, asked in ChatGPT on November 4, 2026 and in Gemini and Google AI Mode on November 5, 2026, each in a fresh session.
- **Prices:** dollar amounts in the answer text, including product cards for AI Mode. A range counted when two dollar amounts were joined ("$20 to $40"). Unit prices counted when a price was given per serving, ounce, pound, month or similar.
- **New breakdowns (December 23, 2026):** the "no price" counts, the shares in brackets and the pooled figures (80 of 144 answers priced, 63 of 72 prices right) are arithmetic on the counts above. No answers were re-collected.
- **Accuracy:** from my earlier accuracy and structured data tests, linked above. Those asked about one product on the brand's own site, which is easier than asking for the cheapest retailer, the question used in the Core dna and Which? tests.
- **Outside research:** figures from Core dna, Which?, Rithum, Adobe and Gartner are quoted as their publishers reported them and use different methods, countries and dates. They aren't directly comparable to my counts.
- **Limits:** prices on product cards can vary with the shopper's location and signed in state. The main count records whether prices appear, not whether each one was correct. 48 questions per tool is a snapshot; answers change from day to day.

No store or brand is named in this report.

## Sources

- [OpenAI: Powering product discovery in ChatGPT, March 24, 2026](https://openai.com/index/powering-product-discovery-in-chatgpt/)
- [OpenAI: Product feed specification](https://developers.openai.com/commerce/product-feeds/spec)
- [Google: Shop with AI Mode (Shopping Graph size and refresh), May 20, 2025](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)
- [Google Search Central: Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google Merchant Center Help: How to fix mismatched product price](https://support.google.com/merchants/answer/12159029?hl=en)
- [Google Merchant Center Help: Automatic updates for mismatched price](https://support.google.com/merchants/answer/14916353?hl=en)
- [Shopify Help Center: Displaying unit prices](https://help.shopify.com/en/manual/products/details/product-pricing/unit-pricing)
- [CMSWire: ChatGPT misquoted a third of US retailer prices, Core dna, November 2026](https://www.cmswire.com/the-wire/chatgpt-misquoted-a-third-of-us-retailer-prices-ahead-of-black-friday-core-dna-finds/)
- [Which?: Can you get a good deal in the sales using AI?, October 2026](https://www.which.co.uk/news/article/can-you-get-a-good-deal-in-the-sales-using-ai-aJecz4r1AkR4)
- [FashionUnited: When AI shares incorrect information, 58% of shoppers blame the brand (Rithum survey), March 2026](https://fashionunited.com/news/retail/when-ai-shares-incorrect-information-58-of-shoppers-blame-the-brand/2026032671432)
- [Adobe: The AI shopping gap](https://business.adobe.com/blog/the-ai-shopping-gap)
- [Gartner: Consumers want AI shopping help, but not AI purchase decisions, May 27, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-27-gartner-survey-finds-consumers-want-ai-shopping-help-but-not-ai-purchase-decisions)
- [My report: What AI gets wrong about your products](/reports/what-ai-gets-wrong-about-products-2026)
- [My report: Does schema change what ChatGPT says?](/reports/does-schema-change-what-chatgpt-says)
- [My report: Duplicate product schema and AI visibility](/reports/duplicate-product-schema-ai-visibility)
- [My report: Shopify product schema completeness](/reports/shopify-product-schema-completeness-2026)
- [My report: Who ChatGPT recommends](/reports/who-chatgpt-recommends-2026)
