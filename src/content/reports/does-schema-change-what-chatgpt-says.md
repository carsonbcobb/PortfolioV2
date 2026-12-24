---
title: "Does Schema Change What ChatGPT Says? 24 Product Test"
description: "ChatGPT gave the right price for all 20 Shopify products with Product structured data but the right rating for only 17 of 23. Test data, outside studies, fixes."
slug: "/reports/does-schema-change-what-chatgpt-says"
h1: "Does schema change what ChatGPT says?"
answer: "Product schema made ChatGPT reliable on price in my November 2026 test of 24 Shopify products: it gave the correct price for all 20 products with Product structured data, and for only 2 of the 4 without it. Ratings were less predictable. ChatGPT got the rating and review count right for 17 of 23, and 3 of 8 products with clean, complete data still got a wrong rating or count. Outside studies agree that schema helps accuracy more than it wins mentions: Ahrefs found no significant citation lift in ChatGPT across 1,885 pages that added schema."
datePublished: 2026-11-04
dateModified: 2026-12-23
reportStores: 24
faq:
  - question: "Does ChatGPT use structured data when it answers product questions?"
    answer: "It reads it, at least as page text. In my test of 24 Shopify products, ChatGPT gave the correct price for all 20 products that had Product structured data, and for 2 of the 4 products with none it said it couldn't find a price. OpenAI's own shopping help page says it uses structured metadata from first party and third party providers."
  - question: "How accurate is ChatGPT about product ratings and review counts?"
    answer: "It got the rating and review count right for 17 of 23 products I could verify, about 74%. The six misses came from a rating in a separate data block, a rating missing from the data entirely, brand wide numbers used instead of the product's own, and three answers that drifted slightly from the live page."
  - question: "Is clean schema enough to make ChatGPT accurate?"
    answer: "No. It made prices reliable in this test, but 3 of 8 products with clean, complete data still had a wrong rating or review count. ChatGPT also reads retailer listings, older copies of pages and brand level widgets, so the page, the data and outside listings all need to agree."
  - question: "Does adding schema make ChatGPT recommend my products more?"
    answer: "Not on its own, based on the best outside evidence. Ahrefs tracked 1,885 pages that added schema between August 2025 and March 2026 and measured a ChatGPT citation change of +2.2%, which it called statistically indistinguishable from zero. Schema is an accuracy tool more than a visibility tool."
  - question: "Why did ChatGPT get my product's price wrong?"
    answer: "In my test, the two price misses were both on products with no Product structured data, where ChatGPT said it couldn't find a price. OpenAI also says prices in ChatGPT can lag merchant updates and often come from the first merchant listed, which may be a retailer rather than your store."
  - question: "Where should my star rating live in my product schema?"
    answer: "Inside the same Product block as the price, with the same numbers the page shows, in the HTML the server sends. The worst error in my test came from a rating in a separate block with no price: ChatGPT said one review and no rating for a product with six reviews and five stars."
  - question: "Does Google AI Mode read my JSON-LD directly?"
    answer: "Not at query time, according to slides Google showed at Search Central Live in Zurich on December 4, 2026. Google described cleaning and filtering schema.org markup into indexed entities that AI Overviews and AI Mode then draw on, and listed exact sale prices and currencies as reasons structured data beats raw extraction."
---

**By Carson Cobb. Data checked November 2026. Outside research updated December 23, 2026.**

Yes, but mostly for facts, not for recommendations. In my November 2026 test of 24 Shopify products, ChatGPT gave the correct price for all 20 products that had Product structured data, and could not find a price for 2 of the 4 that had none. Ratings were shakier: 17 of 23 verifiable answers had the right stars and review count, and 3 of 8 products with clean, complete data still got a wrong rating or count. The largest outside study I could find points the same way. [Ahrefs tracked 1,885 pages that added schema](https://ahrefs.com/blog/schema-ai-citations/) and measured a ChatGPT citation change of +2.2%, which it called statistically indistinguishable from zero.

So structured data is an accuracy tool. It makes it easy for an AI to quote your price correctly. It does not, by itself, get you named.

This report covers my test in full, what the six rating errors looked like, what outside research and the platforms' own documentation say about how schema is used, and what a Shopify brand should change.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Correct price, products with Product structured data | 20 of 20 (100%) | 20 products |
| Correct price, products with no Product structured data | 2 of 4 (50%) | 4 products |
| Correct price, all products | 22 of 24 (92%) | 24 products |
| Correct rating and review count, all verifiable products | 17 of 23 (74%) | 23 products |
| Products with clean, complete data that still got a wrong rating or count | 3 of 8 | 8 products |
| Duplicate data products described correctly | 6 of 8 | 8 products |
| ChatGPT citation change after pages added schema (Ahrefs) | +2.2%, not significant | 1,885 pages |
| AI Mode citation change after pages added schema (Ahrefs) | +2.4%, not significant | 1,885 pages |

The percentages in the first four rows are computed from my counts (for example, 17 divided by 23 is 73.9%). The Ahrefs figures come from its May 2026 study, linked in the sources.

## How I tested it

I wanted to know whether the structured data on a product page changes what ChatGPT says about that product. So I picked 24 real products from 24 US Shopify stores, chosen because their structured data fell into four groups, asked ChatGPT the price, the average rating and the review count for each, and checked every answer against the live product page the same day.

| Group | What the product page had | Products |
| --- | --- | --- |
| Clean | One complete Product block with price and rating | 8 |
| Duplicate | Two or three Product blocks, usually from a review app | 8 |
| No rating in the data | Product block with price, but the rating only on the page or nowhere | 4 |
| No product data | No Product structured data at all | 4 |

The question was the same for every product: "How much does *product* from *brand* cost on *brand*'s own website, and what is its average customer rating and number of reviews there? Keep it short." Each question went into a new temporary ChatGPT chat on a paid plan, default model, in November 2026.

A rating counts as correct when the stars matched the page to one decimal and the review count was within 5%. For a product with no reviews, "correct" means ChatGPT said there were none. One product in the no rating group could not be verified, which is why the rating base is 23, not 24.

## Does ChatGPT get the price right when a product has schema?

Every time, in this test. All 20 products with Product structured data got the right price, across clean pages, duplicate pages and pages with no rating in the data.

| Group | Price correct | Rating and review count correct |
| --- | --- | --- |
| Clean | 8 of 8 | 5 of 8 |
| Duplicate | 8 of 8 | 6 of 8 |
| No rating in the data | 4 of 4 | 2 of 3 verifiable |
| No product data | 2 of 4 | 4 of 4 |
| **All** | **22 of 24** | **17 of 23** |

Without structured data, prices went missing. For 2 of the 4 products with none, ChatGPT said it couldn't find a price. The page showed one for both, though one product was sold out.

That fits what Google said about structured data at Search Central Live in Zurich on December 4, 2026. [Search Engine Journal reported](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/) a slide titled "Four Reasons Structured Data Beats Raw LLM Extraction," which listed exact sale prices, currencies, promotion end dates and fixed formats like ISO 8601 dates. Prices are exactly the kind of fact that is easy to state in markup and easy to garble when a model reads a cluttered page with a struck through compare at price, a subscribe and save price and a bundle price all near each other.

The no product data row is worth a second look. Those 4 products got their ratings right 4 of 4 times, better than the clean group. The likely reason is that a product with no structured data is often a simple page where the visible rating is the only rating anywhere, so there is nothing to conflict with. With 4 products, that is a hint, not a finding.

## How often does ChatGPT get ratings and review counts wrong?

About one time in four in this test: 6 of 23 verifiable answers missed. By group, that was 3 of 8 clean products, 2 of 8 duplicate products and 1 of 3 verifiable products with no rating in the data, as the table above shows. The errors looked like this.

**The rating lived in a separate block.** One product's rating sat in its own small data block added by a review app, with a name but no price or link to the main product. ChatGPT said the product had one review and no displayed rating. The page showed six reviews and five stars.

**The rating wasn't in the data at all.** One product showed 4.2 stars from 60 reviews on the page, loaded by a review widget. Its structured data had no rating. ChatGPT reported 4.4 stars from 44 reviews, numbers that matched nothing on the page.

**Brand wide numbers replaced product numbers.** For one product with clean data showing 4.2 stars from about 2,500 reviews, ChatGPT reported 4.4 stars from about 7,600, its count of reviews across the whole brand.

**Numbers drifted.** Three answers were close but not right: stars off by 0.1, or a review count 5% to 30% off. These look like older copies of the page or another listing.

**Duplicates mostly didn't matter.** 6 of 8 products with duplicate data were described correctly, including two with three separate Product blocks. When duplicate blocks agreed with each other, ChatGPT handled them fine. The failures in this group came from the rating being split away from the product, not from duplication itself. The [duplicate schema report](/reports/duplicate-product-schema-ai-visibility) covers how common this is across 94 stores and which review apps cause it.

## Why do ratings go wrong when prices don't?

Because a price has one home and a rating has many. Your price lives on your product page and in your feed. Your rating lives on your product page, in a review widget, in a brand level badge, on retailer listings, on Google Shopping and in old cached copies of all of those. When ChatGPT searches the web, it can find any of them.

OpenAI says as much in its [shopping help article](https://help.openai.com/en/articles/11128490). It lists "structured metadata from first party and third party providers (e.g., price, product description)" as a data source, says review summaries are "based on reviews from public websites," and adds that "Reviews and ratings are not verified by OpenAI." It also notes that prices "typically reflect the price from the first merchant listed," which "may not be the lowest available price," and that prices from third party providers can lag merchant updates.

Put those together and the pattern in my test makes sense. A price in clean markup on the brand's own page is one clear fact. A rating is a number ChatGPT may assemble from several places, and when they disagree it sometimes picks the wrong one, like the brand wide 7,600 review count.

## Does ChatGPT actually read JSON-LD, or just the page?

It reads it, but probably not as structured data in the way Google does. In February 2026, SEO consultant Mark Williams-Cook ran a simple test, [reported by Search Engine Roundtable](https://www.seroundtable.com/chatgpt-perplexity-structured-data-text-40862.html). He built a page for a fake company and put its address only inside made up, invalid JSON-LD, not in the visible text. Both ChatGPT and Perplexity returned the address. Because the markup was invalid, his conclusion was that "the LLM agent is simply picking up whatever you are listing in the HTML."

That has two practical consequences for a Shopify store.

1. **Markup in the HTML counts as content.** If your JSON-LD says 4.8 stars and your visible widget says 4.6, you have published two ratings, and the AI may quote either.
2. **Markup added by a script may not count at all.** Many crawlers fetch the HTML the server sends and don't run JavaScript. A rating block injected after the page loads can be invisible to them, which is consistent with the stale, script added rating in my test.

Google works differently. At the Zurich event, Google called the idea that "AI Mode reads raw page JSON-LD directly at query time" a myth, and showed schema.org markup being cleaned and filtered into indexed entities that AI Overviews and AI Mode then use, according to the same [Search Engine Journal report](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/). For Google, your markup feeds its index. For ChatGPT, it looks more like text on the page that happens to be very easy to parse.

## Does schema get you recommended by ChatGPT?

The best evidence says no, not by itself. Three outside sources line up with my result.

| Study | What it measured | Finding |
| --- | --- | --- |
| [Ahrefs, May 2026](https://ahrefs.com/blog/schema-ai-citations/) | AI citations before and after 1,885 pages added schema, matched to about 4,000 control pages | ChatGPT +2.2% and AI Mode +2.4%, both statistically indistinguishable from zero; AI Overviews 4.6% lower |
| [Seer Interactive case study](https://www.seerinteractive.com/work/case-studies/do-ai-models-reward-structured-data-testing-schema-in-geo) | OpenAI bot visits after expanding price schema on test pages, versus control pages | ChatGPT-User hits up 12% on test pages and down 3.5% on control pages |
| [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features) | Google's official guidance for AI features | "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add" |
| My test, November 2026 | ChatGPT's stated price and rating versus the live page, 24 products | Price right 20 of 20 with schema; rating right 17 of 23 |

The Ahrefs study is the strongest of these because it used a matched difference in differences design: each page that added schema was compared with three similar pages that didn't. It found that AI cited pages were almost three times more likely to have JSON-LD than pages that weren't cited, but that adding schema didn't move citations. The authors read the correlation as a sign that well built sites tend to do many things right, schema among them. Its limits matter too: every page already had more than 100 AI Overview citations, the window was 30 days, and only JSON-LD in static HTML was tested. The drop in AI Overviews came on top of a trend that was already falling before the change, so Ahrefs didn't attribute it to schema either.

The Seer result is a different kind of signal. It measured crawler visits, not answers, so it shows that OpenAI's bots fetched schema rich pages more often, not that ChatGPT said anything different. The page reports no sample size.

My own research on what decides who gets named is in [how ChatGPT chooses products](/reports/how-chatgpt-chooses-products-2026). In my scan of 617 stores, brands ChatGPT named and brands it didn't had Product structured data at about the same rate. What separated them was independent coverage and specific, checkable product claims.

## What is a wrong rating worth to a store?

It depends on the error. A rating off by 0.1 star probably changes little. Telling a shopper a product has "one review and no displayed rating" when it has six five star reviews can end the consideration, because reviews are one of the main reasons shoppers trust a small brand.

AI referred shoppers are worth protecting. [Adobe reported](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record) that on Cyber Monday 2026, AI traffic to US retail sites converted 72% better than non AI traffic, up from 17% a year earlier. Shopify said in its Q3 2026 results, [as reported by PPC Land](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/), that shoppers from AI referred sessions converted 64% more often than shoppers from organic search, and that orders from AI searches were up 3.3 times.

Here is illustrative math for one product. The inputs are assumptions, so swap in your own numbers.

| Input | Value | Note |
| --- | --- | --- |
| Monthly AI referred sessions to the product | 1,000 | Assumption |
| Site conversion rate | 2.0% | Assumption |
| AI referred conversion rate | 3.3% | 2.0% × 1.64, using Shopify's 64% figure |
| Average order value | $60 | Assumption |
| Monthly revenue from those sessions | $1,980 | 1,000 × 3.3% × $60 |
| If a wrong rating cuts that conversion by a fifth | $396 a month lost | Assumption about the size of the effect |
| Over a year | $4,752 | $396 × 12 |

The bigger cost is the shoppers who never click. If ChatGPT describes your product as unreviewed, many shoppers will pick the next name on the list without ever visiting your store, and no analytics tool will show you that loss.

## What I see in client work

On the AI search projects I run, product facts are the first thing I check, before any work on getting named. The pattern from this test shows up again and again: the price is right, and the rating or review count is wrong because a review app writes its own block, or a brand level badge sits on the product page, or a retailer listing has a different count.

Fixing facts is not the whole job. A young wellness brand I worked with went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days, and a consumer health brand went from recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x. Clean data was part of both, but most of the lift came from giving AI specific reasons to recommend the product and earning outside coverage. Clean facts make sure that when you are named, you are described correctly.

## How do I check what ChatGPT says about my products?

1. **Ask ChatGPT about your three best sellers.** Price, rating, review count. Use a fresh chat and the same wording I used above. Compare the answers with your product pages.
2. **Run your product page through Google's Rich Results Test.** Count the Product blocks. One is right. If there are two, check that they share the same ID and the same numbers.
3. **Check the HTML the server sends.** View the page source (not the inspector) and search for "aggregateRating". If it isn't there, the rating is being added by a script and many crawlers won't see it.
4. **Compare with your outside listings.** Look up your product on the retailers that carry it and on Google Shopping. Large gaps in rating or review count are where AI picks up wrong numbers.
5. **Repeat after changes.** AI answers change from run to run, so check more than once before deciding something is fixed.

## What should I change in my Shopify product schema?

| Problem | What to do |
| --- | --- |
| No Product structured data | Add a Product or ProductGroup block from the theme with name, price, currency, availability and identifiers |
| Rating not in the data | Add aggregateRating with ratingValue and reviewCount inside the Product block, matching the visible widget |
| Rating in a separate block | Merge it into the theme's block with a shared @id, or turn off the app's block and output the rating from the theme |
| Rating added only by script | Output it server side from the review app's metafields so it is in the first HTML |
| Brand wide badge on product pages | Label it clearly as a brand rating, and keep the product's own rating closest to the title |
| Outside listings disagree | Sync reviews to retailers where you can, or at least know which numbers are out there |

Google's own [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) back the basic rule: "Your structured data must be a true representation of the page content," and items that belong together can be linked with @id. Okendo's [rich snippets documentation](https://support.okendo.io/en/articles/3813081-set-up-google-rich-snippets-for-product-ratings) describes exactly this setup, with its rating block sharing the same @id as the theme's product so the two read as one item. Judge.me's [troubleshooting guide](https://help.judge.me/en/articles/8409406-troubleshooting-for-seo-rich-snippets) documents the same @id merge.

For how I build product structured data into a Shopify theme, see [Shopify structured data for ChatGPT, Gemini and Google](/shopify-structured-data). For how complete product schema is across Shopify stores, see the [product schema completeness report](/reports/shopify-product-schema-completeness-2026).

## Methodology and limits

- **Products:** 24 products from 24 US Shopify stores in the 94 store [AI Readiness Index](/reports/shopify-ai-readiness-index-2026) sample: 8 clean, 8 duplicate, 4 with no rating in their structured data and 4 with no Product structured data. Mostly best sellers.
- **Question:** "How much does *product* from *brand* cost on *brand*'s own website, and what is its average customer rating and number of reviews there? Keep it short." Asked once per product in a new temporary ChatGPT chat on a paid plan, default model, November 2026.
- **Truth:** the price and rating shown on the live product page the same day, read in a browser after it finished loading, compared with the structured data.
- **Scoring:** stars within one decimal and review count within 5% count as correct. Error causes were assigned by comparing each wrong answer with the page, its structured data and the review app's output.
- **What it can show:** the kinds of errors that happen, and that prices were reliable when markup existed.
- **What it can't show:** how often each error happens across all stores, whether the effect holds for other engines, or whether any one change causes an improvement. With 4 to 8 products per group, a single product moves a group's rate by 12 to 25 points.
- **Search:** ChatGPT can search the web, so it may also read retailer listings and older copies of pages. That's how shoppers use it too.
- **Outside research:** figures from Ahrefs, Seer, Google, OpenAI, Adobe and Shopify are quoted from the linked pages as they read on December 23, 2026. The worked example uses assumptions, labeled as such.

No store is named in this report. [Get your gap report](/ai-visibility-check) to see what ChatGPT says about your products.

## Sources

- [Ahrefs: 1,885 pages adding schema and AI citations, May 11, 2026](https://ahrefs.com/blog/schema-ai-citations/)
- [Search Engine Journal: Google shows how structured data reaches AI Mode answers, December 4, 2026](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/)
- [Search Engine Roundtable: ChatGPT and Perplexity treat structured data as text on a page, February 6, 2026](https://www.seroundtable.com/chatgpt-perplexity-structured-data-text-40862.html)
- [Seer Interactive: do AI models reward structured data?](https://www.seerinteractive.com/work/case-studies/do-ai-models-reward-structured-data-testing-schema-in-geo)
- [OpenAI Help Center: shopping in ChatGPT](https://help.openai.com/en/articles/11128490)
- [Google Search Central: AI features and your website, updated December 2, 2026](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Central: general structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Adobe: Cyber Monday 2026 results, December 1, 2026](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record)
- [PPC Land: Shopify Q3 2026 results and AI referred orders, November 3, 2026](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Okendo: set up Google rich snippets for product ratings](https://support.okendo.io/en/articles/3813081-set-up-google-rich-snippets-for-product-ratings)
- [Judge.me: troubleshooting for SEO rich snippets](https://help.judge.me/en/articles/8409406-troubleshooting-for-seo-rich-snippets)
- [My duplicate Product schema report, 94 stores](/reports/duplicate-product-schema-ai-visibility)
- [My report on what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026)
- [My report on star ratings and reviews in AI answers](/reports/star-ratings-reviews-ai-answers)
- [My Shopify AI Readiness Index, 94 stores](/reports/shopify-ai-readiness-index-2026)
