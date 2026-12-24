---
title: "How ChatGPT Chooses Products to Recommend (2026 Research)"
description: "ChatGPT picks products from independent sources: it showed sources in 45 of 48 shopping answers and named a median of 4 brands. What decides the pick."
slug: "/reports/how-chatgpt-chooses-products-2026"
h1: "How ChatGPT chooses which products to recommend"
answer: "ChatGPT chooses products mostly from what independent sources say, matched to the shopper's situation. In my November 2026 tests, it showed sources in 45 of 48 shopping answers, led by review and testing sites and magazines, gave a specific reason for every pick and named a median of 4 brands. OpenAI says its product results draw on structured metadata from first and third party providers and rank merchants on availability, price, quality and whether they are the maker. Clean product data decides whether it gets the facts right, not whether a brand is named."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "How does ChatGPT decide which products to recommend?"
    answer: "From what other sources say, matched to the shopper's situation. In my November 2026 tests, ChatGPT showed sources in 45 of 48 shopping answers, led by review and testing sites and magazines, and gave specific reasons like materials, ingredients, testing and value for each pick."
  - question: "What does OpenAI say about how ChatGPT picks products?"
    answer: "OpenAI's shopping help page says ChatGPT surfaces products it perceives as relevant to the shopper's intent, using the query, context such as Memory, and structured metadata from first and third party providers. It says merchants are ranked on factors like availability, price, quality and whether they are the maker or primary seller, and that product results are not ads."
  - question: "Does ChatGPT recommend the same products every time?"
    answer: "The top pick is very stable. When I asked the same questions repeatedly, the brand named first came back in 98% of other runs, and the same top pick appeared in every run for 10 of 12 questions. Lower positions changed more, and rewording the question changed the list most."
  - question: "Does ChatGPT use my product page?"
    answer: "Often, for facts. 29% of answers linked straight to brands' own stores, and ChatGPT got the price right for all 20 tested products that had product structured data. But being chosen depends more on what independent sources say than on your own page."
  - question: "Does ChatGPT use Reddit to recommend products?"
    answer: "Not visibly. Reddit appeared as a visible source in just one of 48 shopping answers in my tests, and Amazon never did. Across all topics, Ahrefs' tracking had Reddit at 6.2% of ChatGPT citations in November 2026, down 32% from the prior period."
  - question: "Do Google rankings decide what ChatGPT recommends?"
    answer: "Barely. Ahrefs found only 8% of ChatGPT's in text citations ranked in Google's top 10 for the original query, across 15,000 queries. ChatGPT searches and selects sources its own way."
  - question: "Can a brand pay to be recommended by ChatGPT?"
    answer: "Not in the product results. OpenAI says product results are not ads and that ads are separate. Its shopping research feature says results are organic and based on publicly available retail sites, with an allowlisting process for merchants who want to be sure they can appear."
---

**By Carson Cobb. Research from November 4 to 17, 2026. Outside research updated December 23, 2026.**

ChatGPT mostly goes by what independent sources say about a product, matched to the situation the shopper describes. In my November 2026 tests it showed sources in 45 of 48 shopping answers, led by review and testing sites and magazines, gave a specific reason for every pick, and named a median of 4 brands per answer. OpenAI's own [shopping help page](https://help.openai.com/en/articles/11128490) says product results draw on "structured metadata from first-party and third-party providers" and that merchants are ranked "based on factors like availability, price, quality, and whether they are the maker or primary seller." Clean product data helps ChatGPT get your price and other facts right, but it didn't decide which brands got named.

OpenAI doesn't publish the full rules. But you can measure what ChatGPT does. Over two weeks I asked it 48 shopping questions across six product areas, repeated questions to see what stays the same, checked its facts against real product pages, and scanned 617 Shopify brand stores to see what the brands it names have in common. This report sets out what decides the pick, in order of how much it seems to matter, with outside research for each.

## Key numbers at a glance

| Measure | Result | Source |
| --- | --- | --- |
| Shopping answers that showed a source or store link | 45 of 48 | My test, November 2026 |
| Answers linking straight to a brand's own store | 29% | My test |
| Brands named per answer, median (maximum) | 4 (8) | My test |
| Different brands across 48 answers | 193 | My test |
| Top pick returning in repeat runs of the same question | 98% | My test, 12 questions |
| Answers that labeled picks | 44 of 48 | My test |
| Answers that asked the shopper a follow up question | 18 of 48 | My test |
| Prices correct for products with Product structured data | 20 of 20 | My test, 24 products |
| ChatGPT citations ranking in Google's top 10 | About 8% | Ahrefs, 15,000 queries |
| Share of AI referrals to top sites from ChatGPT | More than 80% | Similarweb, mid 2025 |

## What does OpenAI say about how ChatGPT picks products?

More than most people realize. OpenAI's help article on shopping in ChatGPT lays out the inputs and the ranking factors.

| What OpenAI says | Quote or summary |
| --- | --- |
| When products appear | ChatGPT "may select or surface one or more products" when it perceives them as relevant to the shopper's intent |
| Context used | The query plus context "such as Memory or Custom instructions" |
| Data used | "Structured metadata from first-party and third-party providers (e.g., price, product description)" |
| Reviews | Summaries "based on reviews from public websites"; "Reviews and ratings are not verified by OpenAI" |
| Labels | Labels like "Budget-friendly" are "not guarantees or verified statements" |
| Merchant ranking | "Availability, price, quality, and whether they are the maker or primary seller" |
| Ads | "Product results are not ads"; ads are separate |
| How merchants get in | Shopify products through Shopify Catalog; other merchants can apply for direct feed access |
| Prices | Usually from the first merchant listed, which "may not be the lowest available price" |

OpenAI's [shopping research announcement](https://openai.com/index/chatgpt-shopping-research) from November 2025 adds that the feature asks clarifying questions, reviews quality sources and avoids "low-quality or spammy sites," that "Results are organic and based on publicly available retail sites," and that merchants can follow an allowlisting process to make sure they appear.

Two of those points matter a lot for a Shopify brand. "Whether they are the maker or primary seller" is a direct advantage for a brand selling from its own store. And Shopify Catalog integration means your Shopify product data is already one of the inputs.

## 1. What independent sources say

ChatGPT showed a source or store link in 45 of 48 answers. Review and testing sites appeared in 35% of answers, magazines and publishers in 33%, and medical, veterinary and research sources in 29%, mostly in pet, supplements and beauty. Reddit was a visible source once. Amazon never was. ([Sources ChatGPT cites](/reports/sources-chatgpt-cites-2026))

That's why the Shopify brands it named looked like brands reviewers write about. In my scan, they published far more (a median of 142 blog articles against 66) and their product pages backed claims with testing and comparisons. ([What AI named brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026))

Outside research on ChatGPT's sources points the same way.

| Study | Finding |
| --- | --- |
| [Ahrefs, most cited domains in ChatGPT, November 2026](https://ahrefs.com/blog/most-cited-domains-in-chatgpt/) | Wikipedia 10.1%, Reddit 6.2% (down 32%), Consumer Reports 4.4%, Walmart 4.1%, PubMed 3.7% of mentions, all topics |
| [Ahrefs, best lists, December 2025](https://ahrefs.com/blog/best-lists-research/) | "Best X" lists were 43.8% of source pages across 750 prompts |
| [Evertune via Search Engine Land, May 2026](https://searchengineland.com/ai-search-loves-listicles-what-25000-urls-reveal-about-citations-477682) | 63% of citations across six AI tools pointed to listicles |
| [Ahrefs, AI search overlap, 2025](https://ahrefs.com/blog/ai-search-overlap/) | 8% of ChatGPT's in text citations ranked in Google's top 10 for the original query |

Consumer Reports in the top three and PubMed in the top five fit my finding that testing sites and research sources lead shopping answers. The low overlap with Google's top 10 means ranking on Google doesn't carry over: ChatGPT finds and weighs sources its own way.

## 2. Specific, checkable reasons

Every pick came with a reason. Value, materials and ingredients came up most, in 29 to 37 answers. Testing and editor reviews were a reason in 24 of 48 ChatGPT answers. Vague claims, like "premium quality," didn't get repeated. ([Why AI recommends products](/reports/why-ai-recommends-products-reasons-2026))

That matches the strongest academic work on the subject. The Princeton led [GEO paper](https://arxiv.org/abs/2311.09735), accepted to KDD 2024, tested nine ways of rewriting source pages across a benchmark of 10,000 queries. Adding statistics, quotations and citations raised a source's visibility in AI answers, by up to about 40% for the best methods. Keyword stuffing didn't help. A product page that states "third party tested for heavy metals" gives the model something to repeat. "Clean, premium formula" doesn't.

## 3. The shopper's situation

ChatGPT labeled picks in 44 of 48 answers, and 45% of its labels named a specific need, like "best for sensitive skin." In 18 of 48 answers it asked a follow up question about the shopper first: skin type, budget, a dog's weight, a child's age. ([Best for labels](/reports/how-ai-labels-products-best-for-2026), [follow up questions](/reports/chatgpt-follow-up-questions-shoppers-2026))

OpenAI says ChatGPT also uses context such as Memory and custom instructions. Two shoppers asking the same question can get different picks because ChatGPT knows different things about them. For a brand, that means the most valuable thing on a product page is a plain statement of who the product is for, because that's what gets matched to the shopper.

## 4. A short, stable list

ChatGPT named a median of 4 brands per answer and never more than 8. The first pick came back in 98% of repeat runs. But the lists barely repeat across questions: 193 different brands across 48 answers. Wording changes the list far more than asking again does. ([How many brands](/reports/how-many-brands-ai-recommends-2026), [how often picks change](/reports/how-often-ai-recommendations-change))

| Position in the answer | How stable it is |
| --- | --- |
| First pick | Came back in 98% of repeat runs |
| Same top pick in every run | 10 of 12 questions |
| Fifth place or lower | Came back in only 56% of repeat runs |
| Reworded question | Changed the list most |

The pattern makes sense. The first pick is usually the brand that most sources agree on, so it comes back every time. The lower slots are where the model fills in with brands that fit part of the question, and those change with small differences in what it finds on each run. A smaller brand's realistic entry point is those lower slots, and then a "best for" label that moves it into the shopper's consideration.

This is why one test of one question tells you almost nothing about a brand's visibility. The fair measure is how often you're named across many real buyer questions, asked more than once.

## 5. Clean product data, for getting the facts right

Structured data didn't decide who got named. Named and unnamed brands had Product structured data at the same rate. But it decided whether ChatGPT got the facts right: prices were right for all 20 products with product structured data, and ratings were often wrong, especially where a review app added a second copy of the product data. ([What AI gets wrong](/reports/what-ai-gets-wrong-about-products-2026), [does schema change what ChatGPT says](/reports/does-schema-change-what-chatgpt-says))

Outside evidence agrees. [Ahrefs tracked 1,885 pages](https://ahrefs.com/blog/schema-ai-citations/) that added schema and found ChatGPT citations changed by +2.2%, "statistically indistinguishable from zero." A test [reported by Search Engine Roundtable](https://www.seroundtable.com/chatgpt-perplexity-structured-data-text-40862.html) found ChatGPT read an address placed only in invalid JSON-LD, which suggests it treats markup as text on the page. Clean markup makes your facts easy to read. It doesn't make you the pick.

## How much do these factors matter, side by side?

| Factor | Evidence it decides the pick | Evidence it decides accuracy | What to work on |
| --- | --- | --- | --- |
| Independent sources | Strong: 45 of 48 answers showed sources, led by testing and review sites | Some | Earn coverage on review, testing and expert sites |
| Specific reasons | Strong: every pick came with one; vague claims weren't repeated | Some | Put checkable claims on the product page: test results, materials, certifications |
| The shopper's situation | Strong: 45% of labels named a need; 18 of 48 answers asked a follow up | Little | Say exactly who each product is for |
| Maker or primary seller | Stated by OpenAI as a merchant ranking factor | Some | Sell from your own store; keep your catalog synced |
| Structured data | Weak: same rate for named and unnamed brands | Strong for prices | One Product block, GTINs, policies |

## How is ChatGPT different from Gemini and Google AI Mode?

I asked the same 48 questions in all three. ChatGPT gives the shortest list, shows prices most often and cites certifications least.

| Measure | ChatGPT | Gemini | Google AI Mode |
| --- | --- | --- | --- |
| Brands per answer, median | 4 | 5 | 5 |
| Most brands in one answer | 8 | 12 | 11 |
| Different brands across 48 answers | 193 | 254 | 230 |
| Answers showing prices | 38 | 12 | 30 |
| Answers citing certifications | 12 | 23 | 25 |
| Correct price, specific product | 22 of 24 | 22 of 24 | 19 of 24 |
| Correct rating, specific product | 17 of 23 | 14 of 23 | 12 of 22 |

Sources: [how Gemini chooses products](/reports/how-gemini-chooses-products-2026), [brand overlap across the three](/reports/chatgpt-gemini-ai-mode-brand-overlap-2026).

The three also disagree on who to name. For a typical question, only 2 brands were named by all three. A brand that only checks ChatGPT can miss that it's absent from Gemini, which reaches shoppers inside Google's apps and Android, or from AI Mode, which builds many shopping answers from Google's product listings. The factors in this report apply to all three, but in different measure: ChatGPT leans hardest on independent sources and the shopper's situation, AI Mode on product data, and Gemini on certifications and longer lists.

## What is a ChatGPT recommendation worth?

ChatGPT is where most AI shopping traffic comes from. Similarweb's analysis found ChatGPT drove more than 80% of AI referrals to the top 1,000 global sites ([Similarweb](https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/)). And the visits convert: Shopify said AI referred shoppers converted 64% more often than organic search shoppers in Q3 2026 ([PPC Land](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)), and Adobe measured AI traffic converting 72% better than non AI traffic on Cyber Monday 2026 ([Adobe](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record)).

Here's illustrative math. Every input is an assumption.

| Input | Value | Note |
| --- | --- | --- |
| Monthly ChatGPT conversations in your category that could name your product | 20,000 | Assumption |
| Share that name you, before | 10% | Assumption |
| Share that name you, after the work in this report | 30% | Assumption |
| Extra answers naming you | 4,000 | 20,000 × (30% − 10%) |
| Click rate when named | 5% | Assumption |
| Extra visits | 200 | 4,000 × 5% |
| Conversion rate | 3.3% | 2.0% site rate × 1.64, using Shopify's figure |
| Extra orders at a $65 average | about 6.6, worth about $429 a month | 200 × 3.3% × $65 |

Clicks understate the value, because many shoppers read the answer and buy later through search, a retailer or your store directly.

## What I see in client work

The brands that ChatGPT recommends in my client work have the same profile this research found: outside coverage that describes them specifically, product pages with checkable claims, and a clear answer to "who is this for." A young wellness brand I worked with went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days. A consumer health brand went from recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x. In both, I tested the same set of buyer questions in ChatGPT, Gemini and Google AI Mode before and after, more than once each, because the engines don't agree and one run can mislead. Across 50+ AI search projects, that testing discipline is what separates real change from noise.

## What should a brand do?

My guide to [getting Shopify products recommended by ChatGPT](/reports/how-to-get-shopify-products-recommended-by-chatgpt) turns this into steps. The short version:

1. **Earn coverage** on the review, testing and expert sites in your category.
2. **Put checkable claims on the product page:** test results, materials, certifications, amounts.
3. **Say exactly who each product is for,** in the first lines of the page.
4. **Make sure ChatGPT can read your catalog** through Shopify Catalog, and keep prices and stock current.
5. **Clean up product data** so the facts are right when you are named: one Product block, ratings inside it, GTINs.
6. **Test many question variations,** not one, and repeat them.

Finding where ChatGPT names you and why is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Questions:** 48 shopping questions across supplements, beauty, food and drink, pet, home and apparel, asked in ChatGPT in November 2026, plus 55 repeat runs of 12 questions and reworded versions.
- **Fact checks:** ChatGPT's stated prices and ratings compared with 24 product pages.
- **Stores:** 617 Shopify brand stores scanned November 16 and 17, 2026, comparing brands ChatGPT named with brands it didn't.
- **Outside research:** OpenAI, Ahrefs, Evertune, Similarweb, Shopify and Adobe figures are quoted from the linked pages as they read on December 23, 2026. Ahrefs' domain table is updated automatically each month and covers all topics, not only shopping.
- **Limits:** this measures what ChatGPT does, not its internal rules, which OpenAI doesn't fully publish and can change. One account and one location; answers vary by Memory, location and model version. The worked example uses assumptions labeled as such.

No store or brand is named in this report.

## Sources

- [OpenAI Help Center: shopping in ChatGPT](https://help.openai.com/en/articles/11128490)
- [OpenAI: introducing shopping research in ChatGPT, November 24, 2025](https://openai.com/index/chatgpt-shopping-research)
- [Ahrefs: most cited domains in ChatGPT, updated November 2026](https://ahrefs.com/blog/most-cited-domains-in-chatgpt/)
- [Ahrefs: best lists and ChatGPT visibility, December 2025](https://ahrefs.com/blog/best-lists-research/)
- [Ahrefs: only 12% of AI cited URLs rank in Google's top 10](https://ahrefs.com/blog/ai-search-overlap/)
- [Ahrefs: schema and AI citations, May 2026](https://ahrefs.com/blog/schema-ai-citations/)
- [Search Engine Land: Evertune study of 25,000 cited URLs, May 2026](https://searchengineland.com/ai-search-loves-listicles-what-25000-urls-reveal-about-citations-477682)
- [Search Engine Roundtable: ChatGPT treats structured data as text, February 2026](https://www.seroundtable.com/chatgpt-perplexity-structured-data-text-40862.html)
- [Aggarwal et al., GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735)
- [Similarweb: AI referral traffic by industry, September 2026](https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/)
- [PPC Land: Shopify Q3 2026 and AI referred orders](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Adobe: Cyber Monday 2026 results](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record)
- [My report: sources ChatGPT cites](/reports/sources-chatgpt-cites-2026)
- [My report: how often AI recommendations change](/reports/how-often-ai-recommendations-change)
- [My report: what AI named Shopify brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026)
