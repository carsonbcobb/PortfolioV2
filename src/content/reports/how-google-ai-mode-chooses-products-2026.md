---
title: "How Google AI Mode Chooses Products: 2026 Research"
description: "Google AI Mode built 11 of 19 shopping answers on product listings, and only 40% of sites it cited ranked on Google's first page. 7 factors behind its picks."
slug: "/reports/how-google-ai-mode-chooses-products-2026"
h1: "How Google AI Mode chooses which products to recommend"
answer: "Google AI Mode chooses products mostly from its Shopping Graph of more than 50 billion listings, not from Google rankings. In my November 2026 tests, it built 11 of 19 shopping answers around product listings, only 40% of the sites it cited ranked on Google's first page, brand stores were 37% of the sites it cited, and it quoted certifications in 25 of 48 answers."
datePublished: 2026-11-17
dateModified: 2026-12-23
faq:
  - question: "How does Google AI Mode choose products?"
    answer: "Mostly from product listings in Google's Shopping Graph, which Google says holds more than 50 billion listings. In 11 of 19 shopping questions I compared in November 2026, AI Mode built its answer around product listings with a price, rating, review count and seller, fed by Merchant Center data."
  - question: "Does ranking on Google decide AI Mode recommendations?"
    answer: "No. Only 40% of the sites AI Mode cited also ranked on Google's first page for the same question (36 of 91), and Google's number one result was cited for just 7 of 19 questions. SE Ranking's study of 10,000 keywords found only 14% of AI Mode URLs matched the organic top 10."
  - question: "Can small brands get recommended in Google AI Mode?"
    answer: "Yes. 27 of 60 product listings AI Mode showed in my test were sold by the brand's own store, and several had fewer than 100 reviews. Brand stores were 37% of the sites AI Mode cited, against 16% of Google's first page."
  - question: "What reasons does AI Mode give for its picks?"
    answer: "Ingredients, materials and certifications more than anything else. In my 48 question test, AI Mode mentioned ingredients or materials in 37 answers and certifications in 25, against 12 for ChatGPT. It named organic claims in 14 answers."
  - question: "Do star ratings matter in Google AI Mode?"
    answer: "As a minimum bar. 79 of 82 rated products on AI Mode's product cards had 4.0 stars or more, with a median of 4.6, but the highest rated product came first in only 5 of 21 answers."
  - question: "How many brands does Google AI Mode recommend per answer?"
    answer: "A median of 5, with up to 11 in one answer, across 48 shopping questions I asked in November 2026. ChatGPT named a median of 4."
  - question: "Does Google AI Mode give the same answer every time?"
    answer: "No. SE Ranking ran 10,000 keywords through AI Mode three times on one day and found only 9.2% of cited URLs matched across all three runs. That's why one check of AI Mode tells you little."
  - question: "Do I need special markup or an llms.txt file to appear in AI Mode?"
    answer: "No. Google's documentation says no new files, AI text files or special markup are needed, and that a page must be indexed and eligible for a snippet. For products, Google says Merchant Center feeds help products appear in AI responses."
---

**By Carson Cobb. Research from November 4 to 17, 2026. Updated December 23, 2026.**

Google AI Mode chooses which products to recommend mostly from Google's own product data, not from the pages that rank on Google. In my November 2026 tests, AI Mode built 11 of 19 shopping answers around product listings (price, star rating, review count and seller), and only 40% of the sites it cited ranked on Google's first page for the same question. Google says those listings come from its Shopping Graph, which holds more than 50 billion product listings, with more than 2 billion refreshed every hour ([Google](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)).

That matters because AI Mode is no longer a side experiment. Google said in May 2026 that AI Mode had passed 1 billion monthly active users globally, and that the average AI Mode search is three times longer than a traditional search ([Search Engine Journal](https://searchenginejournal.com/google-shares-first-ai-mode-usage-data/)). A shopper who asks AI Mode a long, specific question gets a short list of products, and a brand that isn't on it never gets the click. On its November 2026 earnings call, Google's chief executive said the company is "building one seamless experience across AI Overviews, AI Mode, and Traditional Search" ([Search Engine Journal](https://www.searchenginejournal.com/googles-q3-2026-earnings-call-search-ai-are-merging-into-one-unified-product/595484/)), so the way AI Mode picks products is becoming the way Google search picks products.

This report puts my own tests of AI Mode next to Google's documentation and the largest outside studies of how AI Mode cites sources. It covers what decides its picks, how it differs from ChatGPT, what it gets wrong, and what a Shopify brand should fix first.

## Key numbers at a glance

| Finding | Figure | Source |
| --- | --- | --- |
| AI Mode shopping answers built around product listings | 11 of 19 | My side by side test, November 14, 2026 |
| Sites AI Mode cited that ranked on Google's first page | 40% (36 of 91) | Same |
| Questions where Google's number one result was cited | 7 of 19 | Same |
| Brand stores' share of sites cited, AI Mode vs Google page one | 37% vs 16% | Same |
| Product listings sold by the brand's own store | 27 of 60 | Same |
| Answers citing certifications, AI Mode vs ChatGPT | 25 vs 12 of 48 | My 48 question test, November 2026 |
| Brands named per answer, median | 5 (up to 11) | Same |
| Rated product cards at 4.0 stars or higher | 79 of 82 | Same |
| Product listings in Google's Shopping Graph | More than 50 billion | Google, May 2025 |
| Listings refreshed every hour | More than 2 billion | Google, May 2025 |
| AI Mode monthly active users, global | Over 1 billion | Google via Search Engine Journal, May 2026 |
| AI Mode URLs that match the organic top 10 | 14% | SE Ranking, 10,000 keywords, 2025 |

## How does Google AI Mode choose products?

Google AI Mode chooses products in two layers. First, it decides what kind of answer the question needs. Then it fills that answer from Google's product data and from web pages found through many smaller searches.

**Layer one: the answer type.** For 11 of my 19 side by side questions, AI Mode answered with a set of product listings. Each listing had a product name, a price, a star rating with a review count, and a seller. For the other 8, it wrote an article style answer that cited review sites, expert pages and brand pages. The product type decided which one I got. Skincare and apparel questions got product listings every time. Supplement questions never did.

**Layer two: the sources.** Google describes how AI Mode finds information with a technique it calls query fan out, which its documentation defines as "a set of concurrent, related queries generated by the model" ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). For shopping, Google's own example shows a question about a trip to Portland in May turning into several searches at once, which then surface waterproof bags with easy access pockets ([Google](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)). So a single shopper question is really a bundle of narrower searches, and each one can pull in a page or a product that never ranks for the original phrase.

| Product type in my test | Questions | Answers built from product listings | Google's top result cited in AI Mode |
| --- | --- | --- | --- |
| Supplements | 4 | 0 | 2 |
| Skincare | 4 | 4 | 1 |
| Pet | 4 | 2 | 2 |
| Food and drink | 4 | 2 | 1 |
| Apparel | 3 | 3 | 1 |
| Total | 19 | 11 | 7 |

Source: my side by side test of Google search and AI Mode, November 14, 2026 ([full results](/reports/google-rankings-vs-ai-mode-2026)).

My reading of the supplement result is that Google treats health questions more cautiously. Instead of a shopping grid, it gave an answer built from reviews, testing pages and expert sources. For a supplement brand, that means outside coverage and clearly sourced claims carry more weight than the product feed. For skincare and apparel brands, the feed is the front door.

## Does AI Mode use product listings or articles?

Product listings, for most product questions. Google's Shopping Graph is the data set behind them, and Google says it covers listings "from global retailers to local shops," each with details like reviews, prices, color options and availability ([Google](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)). Shopify's own guide to Google AI shopping says the same data flows from Merchant Center into the Shopping Graph, that missing fields may cause a product to be deprioritized or excluded, and that identifiers like GTINs and MPNs help Google understand what a product is ([Shopify](https://www.shopify.com/blog/google-ai-shopping)).

Across the 11 answers built from listings, I recorded 60 product listings.

| Product listing detail | Result |
| --- | --- |
| Product listings shown across 11 answers | 60 |
| Sold by the brand's own store | 27 of 60 (45%) |
| Sold by a retailer or marketplace | 33 of 60 (55%) |
| Showing a star rating and review count | 57 of 60 |

Source: my side by side test, November 14, 2026.

Several of these answers cited few web pages or none. One cited none at all. For those questions, a ranking article had no role in the answer. Whether a product appeared depended on whether it sat in Google's product data with a price, a rating and attributes that matched the question.

Google has started to show merchants this directly. In May 2026 it announced a Merchant Center report called AI performance insights, which shows how products appear in AI Mode, AI Overviews and the Gemini app, and includes an "attribute completeness score" that flags products missing popular attributes like color, style and material ([PPC Land](https://ppc.land/googles-new-merchant-center-report-tracks-your-brand-in-ai-mode/)). Google building a completeness score into the report tells you how much weight it puts on attributes.

## Does ranking on Google's first page matter for AI Mode?

Less than most brands assume. Only 40% of the sites AI Mode cited ranked on Google's first page for the same question (36 of 91). Google's number one result was cited for 7 of 19 questions, and for 4 of 19 questions AI Mode cited no site from Google's first page at all.

The large outside studies point the same way, and some find even less overlap.

| Study | Sample | Overlap with Google's organic top 10 |
| --- | --- | --- |
| My side by side test, November 2026 | 19 shopping questions, 91 cited sites | 40% of cited sites (domain level) |
| SE Ranking, AI Mode research, 2025 | 10,000 US keywords | 14% of URLs, 21.9% of domains |
| Ahrefs, AI Overview citations, March 2026 | 863,000 keyword results, about 4 million cited URLs | 38% of AI Overview citations |
| Ahrefs, AI assistants vs Google, August 2025 | 15,000 long tail prompts | About 12% of citations across ChatGPT, Gemini, Copilot and Perplexity |

Sources: [SE Ranking](https://seranking.com/blog/ai-mode-research/), [Ahrefs AI Overview study](https://ahrefs.com/blog/ai-overview-citations-top-10/), [Ahrefs AI search overlap study](https://ahrefs.com/blog/ai-search-overlap/).

Two details in these studies are worth knowing. SE Ranking found that 17.9% of AI Mode queries had no URL overlap with the organic top 10 at all. And Ahrefs found that the share of AI Overview citations coming from top 10 pages fell from about 76% in its July 2025 study to 38% in its March 2026 update, which suggests Google's AI features are drifting further from the classic rankings over time, not closer.

My numbers come out higher than SE Ranking's because I compared domains, not exact URLs, and because shopping questions send AI Mode to brand stores and big publishers that also tend to rank. The direction is the same in every study. Ranking helps, since 4 in 10 cited sites did rank. But 6 in 10 sites AI Mode leaned on weren't on Google's first page for that question.

## Does AI Mode favor brand stores?

Yes, much more than Google's first page does. Brand stores were 16% of Google's first page results in my test but 37% of the sites AI Mode cited.

| Type of site | Share of Google's first page | Share of AI Mode citations |
| --- | --- | --- |
| Publishers and expert sites | 47% | 38% |
| Brand stores | 16% | 37% |
| Retailers and marketplaces | 17% | 16% |
| Forums, social and video | 20% | 8% |

Source: my side by side test, November 14, 2026.

Reddit shows the gap best. It appeared on Google's first page for 17 of 19 questions and was the top Google result for 11 of them, yet AI Mode cited it in only 4 answers.

A larger test I ran on 72 buyer questions found the same lean. On short questions, 39% of AI Mode's links went to brand websites and 6% to retailers, and Amazon appeared in only 5 of 48 answers. On long, specific questions, brand websites got 49% of links. When AI Mode named a brand, it linked to that brand's own site 42% of the time, and 47% of the time for growing Shopify brands ([where AI sends shoppers](/reports/where-ai-sends-shoppers-2026)).

Small brands get in. Among the 60 listings, I saw a tallow cream with 59 reviews, a fresh dog food bundle with 23 reviews and a pair of leggings with 20 reviews, all sold from the brand's own store. A brand doesn't need thousands of reviews to appear in a listing. It needs complete product data that matches the question.

## What reasons and claims does AI Mode repeat?

Product facts, and certifications in particular. Across my 48 question test, AI Mode leaned on what a product is made of and what it's certified as far more than ChatGPT did.

| Reason mentioned in the answer | Google AI Mode | ChatGPT | Gemini |
| --- | --- | --- | --- |
| Ingredients or materials | 37 | 29 | 36 |
| Price or value | 31 | 34 | 32 |
| Durability or performance | 25 | 21 | 22 |
| Certifications | 25 | 12 | 23 |
| Testing or editor reviews | 22 | 24 | 18 |
| Customer reviews or ratings | 20 | 14 | 7 |
| Brand reputation or history | 18 | 10 | 17 |
| Vets, dermatologists or doctors | 16 | 9 | 14 |

Out of 48 answers each. Source: [why AI recommends products](/reports/why-ai-recommends-products-reasons-2026), November 2026.

Organic was the claim AI Mode repeated most (14 answers), then vegan (9) and clinically studied (8). Vague claims like "premium quality" never appeared as a reason in any answer from any of the three engines.

AI Mode also sorts its picks for specific shoppers. 51% of its "best for" labels named a specific need, like "best for heavy pullers," against 45% for ChatGPT ([best for labels](/reports/how-ai-labels-products-best-for-2026)). That fits Google's own data: it reported that decision questions starting with "which" rose 40% in AI Mode ([Search Engine Journal](https://searchenginejournal.com/google-shares-first-ai-mode-usage-data/)). Shoppers ask which product fits them, and AI Mode answers with a product matched to a need.

## Do star ratings decide the order in AI Mode?

They decide who gets shown, not who comes first. 23 of my 48 AI Mode answers had product cards, 115 cards in total, and 71% of them showed a star rating.

| Rating on AI Mode product cards | Result |
| --- | --- |
| Cards showing a star rating | 82 of 115 (71%) |
| Median rating shown | 4.6 |
| Rated 4.5 or higher | 57 of 82 (70%) |
| Rated 4.0 to 4.4 | 22 of 82 (27%) |
| Rated below 4.0 | 3 of 82 (4%) |
| Answers where the first card was the highest rated | 5 of 21 |

Source: [star ratings and reviews in AI answers](/reports/star-ratings-reviews-ai-answers), November 2026.

So ratings act as a minimum bar. Below 4.0, a product was rarely shown. Above it, other things decided the order, most likely how well the product's attributes matched the question. AI Mode also mentioned reviews or ratings in its text more than the other engines: 26 of 48 answers, against 15 for ChatGPT and 10 for Gemini.

## How many brands does AI Mode name, and does it agree with ChatGPT?

AI Mode named a median of 5 brands per answer, with up to 11 in one answer, against a median of 4 for ChatGPT ([how many brands](/reports/how-many-brands-ai-recommends-2026)). It also cast a wider net. 36% of the brands AI Mode named were named by neither ChatGPT nor Gemini for the same question, against 21% for ChatGPT ([brand overlap](/reports/chatgpt-gemini-ai-mode-brand-overlap-2026)).

| Measure, 48 shopping questions | Google AI Mode | ChatGPT |
| --- | --- | --- |
| Brands per answer, median | 5 | 4 |
| Answers showing prices | 30 of 48 (63%) | 38 of 48 (79%) |
| Answers with "best for" labels | 29 of 48 | 44 of 48 |
| Answers asking about the shopper | 6 of 48 | 18 of 48 |
| Answers citing certifications | 25 | 12 |
| Brands no other engine named | 36% | 21% |

Source: [ChatGPT vs Google AI Mode for shopping](/reports/chatgpt-vs-google-ai-mode-shopping-2026), November 2026.

For a typical question, only 2 brands were named by AI Mode, ChatGPT and Gemini alike. Being in one engine's answer says little about the others, which is why I never test AI Mode alone.

AI Mode also changes between runs. SE Ranking ran 10,000 keywords through AI Mode three times on the same day and found that only 9.2% of exact URLs matched across all three runs, and 21.2% of keywords had no URL in common across the three ([SE Ranking](https://seranking.com/blog/ai-mode-research/)). The most cited domains stayed fairly stable. In practice, the big, well documented sources keep their place and the rest of the list moves. More on that in [how often AI recommendations change](/reports/how-often-ai-recommendations-change).

## Does AI Mode get product facts right?

Mostly on price, often not on ratings. I asked AI Mode, ChatGPT and Gemini for the price and rating of 24 specific Shopify products and checked each answer against the product page.

| Accuracy check | Google AI Mode | ChatGPT | Gemini |
| --- | --- | --- | --- |
| Price right | 19 of 24 | 22 of 24 | 22 of 24 |
| Rating and review count right | 12 of 22 | 17 of 23 | 14 of 23 |
| Rating right on products with duplicate product data | 3 of 8 | 6 of 8 | 2 of 8 |

Source: [what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026), November 2026.

AI Mode made the most errors of the three. The pattern was consistent: it picked a different version of the product (another size or edition), or it reported a rating that wasn't on the product page at all, most likely from Google's own shopping data. It struggled most where a review app added a second copy of the product data next to the theme's, so the page told Google two different stories about the same product.

## What is a recommendation in AI Mode worth to a Shopify store?

Here is the math for a typical store. It uses Littledata's benchmark of 530 Shopify stores for September 21 to December 19, 2026, where the median conversion rate is 1.5% ([Littledata](https://www.littledata.io/average/ecommerce-conversion-rate-(all-devices))) and the median order value is $107 ([Littledata](https://www.littledata.io/average/average-order-value-(all-devices))), and the AI referral result from my own client work, where AI referred visitors converted at 2.6 times the site average for a skincare brand.

| Scenario | Monthly visits from AI answers | Conversion rate | Orders a month | Revenue a month |
| --- | --- | --- | --- | --- |
| Site average traffic | 1,000 | 1.5% | 15 | $1,605 |
| AI referred traffic at 2.6x | 1,000 | 3.9% | 39 | $4,173 |
| AI referred traffic, 3,000 visits | 3,000 | 3.9% | 117 | $12,519 |

The middle row is the point. The same 1,000 visits are worth about 2.6 times as much when they come from an AI answer that already matched the product to the shopper's need. Shoppers arrive with the question half answered, so the product page only has to confirm it. That's also why the product page matters after the recommendation: if the page contradicts what AI Mode said (a different price, a missing size, no rating), the advantage disappears. My [conversion revenue calculator](/tools/conversion-revenue-calculator) runs the same math with your own numbers.

## What should a Shopify brand fix first for AI Mode?

Work from the product data outward. In my scan of 617 Shopify brand stores, the gaps were in exactly the fields AI Mode's product listings depend on ([agentic commerce readiness](/reports/shopify-agentic-commerce-readiness-2026)).

| What decides AI Mode's pick | Where Shopify stores stand | What to work on |
| --- | --- | --- |
| Product listings from the Shopping Graph | 23% put a GTIN in product structured data | A complete Merchant Center feed: GTINs, product type, variants, shipping and returns |
| Matching attributes to the question | 23% mark up variants with ProductGroup | Fill every attribute shoppers filter by: size, material, skin type, flavor, who it's for |
| Shipping and return terms | 11% put them in structured data | Add return and shipping policies to Merchant Center and to the page |
| One version of the truth | 21% of product pages have a second Product block | One Product block, ratings in structured data, feed and page agreeing |
| Brand store citations | Brand stores were 37% of AI Mode citations | Product pages that state who it's for, the certification and the key spec in plain words |
| Not Google rank | 40% of citations ranked on page one | Track AI Mode with real buyer questions, separately from rankings |

Here is the order I'd work in:

1. **Connect the feed properly.** Use the Google and YouTube app in Shopify so products sync to Merchant Center, then fix every disapproval and every price mismatch. Shopify's guide notes that disapproved listings may not appear in AI powered results ([Shopify](https://www.shopify.com/blog/google-ai-shopping)).
2. **Fill the attributes shoppers ask about.** If shoppers ask for "leggings for squats that aren't see through," the fabric weight and opacity need to be in the data, not only in a product photo.
3. **Get identifiers right.** GTINs on every variant where you have them. Never invent one.
4. **Make reviews reach Google.** 57 of 60 listings showed a star rating. Use your review app's Google integration and Product review structured data, and remove any duplicate Product block the app adds.
5. **State certifications and tests in plain text.** "USDA Organic. Third party tested by NSF." AI Mode quoted certifications in 25 of 48 answers.
6. **Answer the specific need on the product page.** AI Mode labeled 51% of its picks for a specific need. Say who the product is for in the first lines.

Google's documentation is clear that none of this requires special AI files. It says you don't need "new machine readable files, AI text files, markup, or Markdown" to appear in its AI features, that a page must be indexed and eligible for a snippet, and that Merchant Center feeds help products appear in AI responses ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). The work is ordinary product data, done completely. More detail is in my [AI search checklist for Shopify](/reports/ai-search-checklist-shopify-2026) and the guide to [Shopify structured data](/shopify-structured-data).

## What I see in client work

The stores I work on that show up well in AI Mode share one trait: their product data says the same thing everywhere. The feed, the product page, the structured data and the review app agree on the name, the price, the rating and the variants. When those disagree, AI Mode picks one, and it's often the wrong one.

The other pattern is that the winning product pages answer the shopper's question in plain words near the top. A consumer health brand I worked with went from being recommended on 31% of its product questions to 74%, with AI referral traffic up 3.4 times. Most of that work was making the facts AI engines look for easy to find and consistent, not writing more content. Across more than 50 AI search projects, the brands that move fastest are the ones whose product data was already close and just needed to be completed and cleaned up.

## Methodology and limits

**My AI Mode tests.** 48 short buyer questions across six product areas (supplements, beauty and skincare, food and beverage, pet, home and apparel), asked in Google AI Mode on November 5, 2026 in a new thread for each question, signed in with no apps connected, and in ChatGPT and Gemini between November 4 and 11, 2026. Reasons, claims, labels and ratings were counted with keyword rules and checked by hand.

**Side by side test.** 19 buyer questions across five product types, run in Google search and AI Mode on November 14, 2026 from one US English session. I recorded the organic results on Google's first page (8 to 10 per question, not counting ads or other features) and every outside site linked in the AI Mode answer, and compared them at the domain level. A planned set of home product questions wasn't completed because Google limited the session after 38 searches.

**Fact checks.** AI Mode's stated prices and ratings for 24 products compared with each product page.

**Outside research.** Google's figures come from its own blog and documentation. SE Ranking and Ahrefs measured different things from my test (exact URLs, AI Overviews, other assistants), so their overlap figures aren't directly comparable with mine. They are shown to give the direction and scale, not to be averaged.

**Limits.** This measures what AI Mode did, not Google's internal ranking rules, which aren't public and change often. AI Mode answers vary between runs and by location, so treat my counts as a snapshot. The revenue table is an illustration built from one client result and a public benchmark, not a forecast for any store. No store or brand is named in this report.

Finding where AI Mode names you, and fixing the product data behind it, is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

## Sources

- [Search Engine Journal: Google shares first AI Mode usage data, May 20, 2026](https://searchenginejournal.com/google-shares-first-ai-mode-usage-data/)
- [Google: Shop with AI Mode, Shopping Graph and query fan out, May 20, 2025](https://blog.google/products/shopping/google-shopping-ai-mode-virtual-try-on-update/)
- [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Shopify: Google AI shopping guide, April 2, 2026](https://www.shopify.com/blog/google-ai-shopping)
- [PPC Land: Merchant Center AI performance insights report, June 6, 2026](https://ppc.land/googles-new-merchant-center-report-tracks-your-brand-in-ai-mode/)
- [SE Ranking: AI Mode research, 10,000 keywords, August 2025](https://seranking.com/blog/ai-mode-research/)
- [Ahrefs: 38% of AI Overview citations come from the top 10, March 2026](https://ahrefs.com/blog/ai-overview-citations-top-10/)
- [Ahrefs: only 12% of AI cited URLs rank in Google's top 10, August 2025](https://ahrefs.com/blog/ai-search-overlap/)
- [Search Engine Journal: Google's Q3 2026 earnings call, November 3, 2026](https://www.searchenginejournal.com/googles-q3-2026-earnings-call-search-ai-are-merging-into-one-unified-product/595484/)
- [Littledata: Shopify conversion rate benchmark, 530 stores, Sep 21 to Dec 19, 2026](https://www.littledata.io/average/ecommerce-conversion-rate-(all-devices))
- [Littledata: Shopify average order value benchmark, same period](https://www.littledata.io/average/average-order-value-(all-devices))
- [My report: Google rankings vs AI Mode](/reports/google-rankings-vs-ai-mode-2026)
- [My report: why AI recommends products](/reports/why-ai-recommends-products-reasons-2026)
- [My report: star ratings and reviews in AI answers](/reports/star-ratings-reviews-ai-answers)
- [My report: what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026)
- [My report: where AI sends shoppers](/reports/where-ai-sends-shoppers-2026)
- [My report: Shopify agentic commerce readiness](/reports/shopify-agentic-commerce-readiness-2026)
