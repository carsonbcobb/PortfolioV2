---
title: "How to Get Shopify Products Into ChatGPT Shopping (2026)"
description: "Shopify shares products with ChatGPT through Shopify Catalog, on by default for most stores. Eligibility checks, why products go missing, how to get chosen."
slug: "/guides/shopify-products-in-chatgpt-shopping"
h1: "How to get your Shopify products into ChatGPT shopping"
answer: "To get Shopify products into ChatGPT shopping, two things have to happen. Your products have to be available to ChatGPT, which Shopify handles through Shopify Catalog in the Agentic sales channel, on by default for eligible stores that sell to the US and have their policies filled in. Then ChatGPT has to choose them: OpenAI says it picks products by relevance using structured data like price and description, and in my test it named a median of only 4 brands per shopping answer, so the outside sources it trusts and product pages that answer the shopper's question decide who makes the list."
datePublished: 2026-11-09
dateModified: 2026-12-23
faq:
  - question: "How do I connect my Shopify store to ChatGPT?"
    answer: "For most stores it's already on. Shopify shares eligible products with ChatGPT through Shopify Catalog, managed under Sales channels, then Agentic. Your store needs to sell to US customers, have its terms of service, privacy policy and return and refund policy filled in, accept Shopify's Agentic Storefronts terms, and have products that qualify for Shopify Catalog. OpenAI says Shopify merchants need no extra work beyond that."
  - question: "Do customers check out inside ChatGPT?"
    answer: "Sometimes. Shopify says shoppers using the Shop skill, the Shop App for ChatGPT or dots can check out in the chat, while other purchases go to your own online store checkout in ChatGPT's in app browser or a new tab. Either way the order runs through Shopify Checkout, so your prices, taxes, shipping, discounts and policies apply."
  - question: "Why are my Shopify products not showing in ChatGPT?"
    answer: "The common reasons are that the store doesn't sell to the US, policies are missing in Settings, Shopify Catalog access is off, the product is B2B only, the product is unlisted or missing a title, image or price, or it falls under OpenAI's prohibited products. Even eligible products only get recommended when ChatGPT finds good reasons to name them."
  - question: "Does being in Shopify Catalog mean ChatGPT will recommend my products?"
    answer: "No. Catalog makes your products available to ChatGPT. Whether they get recommended depends on how well your product data and pages answer the shopper's question and what other sources say about your brand. In my test of 48 buyer questions, ChatGPT showed a source or store link in 45 answers, mostly independent review and testing sites and publishers."
  - question: "Can I pay to have my products shown in ChatGPT shopping?"
    answer: "Not in the product results. OpenAI says product results are not ads and are not influenced by its partnerships; ads are shown separately. In my test, 65 of 71 logged out ChatGPT shopping answers showed an ad, and in 62 of those the advertiser wasn't named in the answer itself."
  - question: "Are there fees for selling on ChatGPT through Shopify?"
    answer: "Shopify says there are no ChatGPT specific fees; standard payment processing fees apply. ChatGPT orders show in your admin as ChatGPT orders with referral attribution, and you stay the merchant of record."
  - question: "Is ChatGPT traffic worth the effort for a Shopify brand?"
    answer: "Shopify reported that AI referred sessions converted 64% more often than organic search in Q3 2026 and that orders from AI searches grew 3.3x year over year. The volume is still small for most stores, so the gain comes from being one of the few brands named when a shopper is ready to buy."
---

Two separate things have to happen for a shopper to buy from you through ChatGPT. Your products have to be **available** to ChatGPT, and ChatGPT has to **choose** them. Most guides only cover the first one. It's the easy part, and for most Shopify stores it's already done.

The hard part is the shortlist. In my November 2026 test of 48 buyer questions, ChatGPT named a median of 4 brands per answer and at most 8 ([who ChatGPT recommends](/reports/who-chatgpt-recommends-2026)). Every eligible Shopify product is competing for one of those few spots, and the products that win are the ones with clear, complete data and outside sources that vouch for them.

This guide covers both parts: the eligibility checks in your Shopify admin, the reasons products go missing, how ChatGPT actually picks products and merchants, what to fix first, and what it's worth.

## ChatGPT shopping for Shopify at a glance

| Question | Answer | Source |
| --- | --- | --- |
| How do Shopify products reach ChatGPT? | Through Shopify Catalog, managed in the Agentic sales channel | Shopify Help Center |
| Is it on by default? | Yes, for eligible stores with Catalog access on | Shopify Help Center |
| Who's eligible? | Stores that sell to US customers, with policies filled in and Catalog eligible products | Shopify Help Center |
| Do Shopify merchants need a separate product feed? | No; OpenAI says Shopify merchants are integrated through Shopify Catalog | OpenAI Help Center |
| Can shoppers buy inside ChatGPT? | Some can (Shop skill, Shop App for ChatGPT, dots); others go to your checkout | Shopify Help Center |
| Fees? | No ChatGPT specific fees; standard processing applies | Shopify Help Center |
| Are product results paid? | No; OpenAI says they're not ads | OpenAI Help Center |
| How many brands does ChatGPT name? | Median 4 per shopping answer, up to 8 | My test of 48 questions |
| How well does AI traffic convert on Shopify? | 64% more often than organic search, Q3 2026 | Shopify, via PPC Land |

## How do Shopify products get into ChatGPT?

Shopify shares product data with ChatGPT through Shopify Catalog, managed in the **Agentic** sales channel. Shopify announced in March 2026 that "millions of merchants" could sell to ChatGPT users this way, with ChatGPT orders carrying referral attribution and the brand staying the merchant of record ([Shopify, agentic commerce momentum](https://shopify.com/news/agentic-commerce-momentum)). The same announcement named Microsoft Copilot, Google's AI Mode and the Gemini app as other places Catalog products can appear.

OpenAI's own help center confirms the route from its side: Shopify merchants are integrated through Shopify Catalog and need no extra work, while merchants on other platforms can apply to send OpenAI a direct product feed ([OpenAI, shopping with ChatGPT](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt)).

## How do I check my store is eligible?

Work through these in your Shopify admin. It takes about 15 minutes.

| Check | Where | What Shopify requires |
| --- | --- | --- |
| Catalog access is on | Sales channels, then Agentic, then ChatGPT | Shopify Catalog access turned on |
| Policies are complete | Settings, then Policies | Terms of service, privacy policy, and return and refund policy all filled in |
| You sell to the US | Settings, then Markets | The store must sell to customers in the United States; the business can be based anywhere |
| Terms accepted | Agentic channel | Shopify Agentic Storefronts Supplemental Terms of Service |
| Products qualify | Products | Eligible for Shopify Catalog; listed; not B2B only; not on OpenAI's prohibited list |
| Legal disclosures placed early | Product descriptions | Any relevant legal disclosures within the first 6,000 characters of the description |

Source: [Shopify Help Center, selling on ChatGPT](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt?utm_source=openai).

Agentic checkout is also on by default for eligible stores, but Shopify says it starts off if Catalog access is off, if "Automatically enable new channels" is off, or if the store is on the Agentic plan. If you ever turn Catalog access off, Shopify notes that data sharing can take up to 7 days to stop.

## Why are my products not showing in ChatGPT?

| Reason | How to tell | Fix |
| --- | --- | --- |
| Store doesn't sell to the US | No US market in Settings | Add the United States as a market |
| A required policy is missing | Blank policy in Settings, then Policies | Fill in all three |
| Catalog access is off | Agentic channel settings | Turn it on |
| Product is B2B only | Product sold only through a B2B catalog | Make a direct to consumer version available |
| Product is unlisted or hidden | Product status or search engine visibility | List it and allow it in search |
| Missing title, image or price | Product editor | Add at least one image and a price above zero |
| Prohibited category | OpenAI's prohibited products and services | These won't appear in ChatGPT discovery |
| Price or stock mismatch | Catalog price differs from the live page | Fix the source of the mismatch (often an app or a duplicate product) |

Sources: [Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt?utm_source=openai) and [OpenAI Help Center](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt).

The mismatch row causes more trouble than it looks. In my test of subscribe and save prices, every ChatGPT pricing miss traced back to how the store was set up: a duplicate product page with a different price, a first order discount that lived only in a plan name, or prices split across variant names ([AI subscription prices](/reports/ai-subscription-prices-shopify-2026)).

## Do shoppers check out inside ChatGPT?

Some do now. Shopify says shoppers using the Shop skill, the Shop App for ChatGPT or dots can check out in the chat; in dots they pay with Shop Pay or set spending permissions. Purchases not completed in the chat go to your online store checkout, in ChatGPT's in app browser or a new tab on the web ([Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt?utm_source=openai)). OpenAI describes an Instant Checkout option for some eligible products and merchants.

| Detail | What Shopify says |
| --- | --- |
| Where the order is processed | Shopify Checkout, so your prices, taxes, shipping, discounts and policies apply |
| How orders appear in admin | As ChatGPT orders (dots orders aren't labeled separately) |
| Fees | No ChatGPT specific fees; standard payment processing fees |
| Fulfillment and returns | Your normal process |
| Reporting | ChatGPT Business Hub insights show how often ChatGPT mentions the business and visits from ChatGPT, once there's enough activity |

Even with in chat checkout, many shoppers still click through to your product page before buying, so the page still has to sell.

## How does ChatGPT choose which products to show?

OpenAI publishes the outline. It says ChatGPT includes a product when it judges it relevant to the shopper's intent, using the question and context such as Memory and custom instructions, structured metadata from first and third party providers (such as price and description), and its safety standards and product policies. Not every matching product is shown. When a shopper clicks a product, merchants offering it are ranked by availability, price, quality, and whether the merchant is the maker or primary seller ([OpenAI Help Center](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt)).

Three things from that list are in your control.

| Factor OpenAI names | What it means for a Shopify brand |
| --- | --- |
| Relevance to the shopper's intent | Your product page and data must state who the product is for, what it does and how it differs, in plain words |
| Structured metadata such as price and description | Complete product fields, barcodes, product type and clean structured data |
| Merchant ranking by availability, price, quality and being the maker | Sell your own product on your own store at a clear price, in stock, with no conflicting duplicates |

The outside sources matter as much as your own data. In my test of 48 buyer questions, ChatGPT showed a source or store link in 45 answers: independent review and testing sites in 35% of answers, magazines and publishers in 33%, links to brands' own stores in 29%, and medical, veterinary or research sources in 29% ([sources ChatGPT cites](/reports/sources-chatgpt-cites-2026)). Brands those sources mention get named.

Smaller brands can win. In the same test, 27 of 48 answers named at least one growing Shopify brand from my dataset, and 14 of 44 top picks (32%) were one of them ([who ChatGPT recommends](/reports/who-chatgpt-recommends-2026)).

## Can I pay to show up in ChatGPT shopping?

Not in the product results. OpenAI says product results are not ads and are not influenced by its partnerships, and that ads are separate ([OpenAI Help Center](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt)).

Ads do appear next to the answers, though. In my test of 71 logged out ChatGPT answers to shopping and Shopify questions on November 30 and December 1, 2026, 65 (92%) showed an ad, and in 62 of those 65 the advertiser wasn't named anywhere in the answer itself ([ChatGPT ads in shopping answers](/reports/chatgpt-ads-shopping-answers-2026)). An ad can put you next to the answer; it doesn't put you in it.

## What product data does ChatGPT need?

OpenAI's product feed specification, written for merchants who send feeds directly, is the clearest public statement of what ChatGPT's shopping system wants to know about a product. Shopify Catalog sends this for you, built from your product data, so the gaps in your Shopify product data become gaps in what ChatGPT receives.

| Field in OpenAI's feed spec | Required? | Where it comes from in Shopify |
| --- | --- | --- |
| Title (aim for 150 characters or fewer) | Required | Product title |
| Description (aim for 5,000 characters or fewer) | Required | Product description |
| Brand | Required | Vendor field |
| Image | Required | Product media |
| Price | Required | Variant price |
| Availability | Required | Inventory |
| URL, seller name, item ID | Required | Store and product |
| GTIN (barcode) | Optional; omit if none is assigned | Variant barcode field |
| MPN | Optional; submit with brand, don't invent one | Metafield or SKU, depending on setup |
| Review count and star rating | Optional | Your review app |
| Shipping price, returns accepted, return window, return policy URL | Optional | Shipping settings and policies |

Source: [OpenAI commerce product feed spec](https://developers.openai.com/commerce/specs/feed). The spec also says raw review text and Q and A lists are outside the feed, which is why product pages that answer questions in their own words still matter.

How Shopify stores measure up on these fields, from my November 2026 checks:

| Product data gap | Share | Source |
| --- | --- | --- |
| Sampled products with no barcode on any variant | 30% (63% in food and beverage) | [Catalog data study](/reports/shopify-catalog-data-ai-shopping-2026), 94 stores |
| Sampled products with no product type | 21% | Same study |
| Products passing four basic checks (barcodes, type, 3+ images, 150+ character description) | 43% | Same study |
| Product pages with a GTIN in structured data | 23% | [GTIN study](/reports/shopify-gtin-product-identifiers-2026), 516 pages |
| Median typical product description | 61 words | [Description study](/reports/shopify-product-description-length-format-2026), 600 stores |

The barcode gap is the easiest win. A GTIN is how systems match your exact product across your store, retailers and review sites. Without one, a review that praises your product on a testing site may never get connected to your listing.

## Does the same setup cover Gemini, Copilot and Google AI Mode?

Partly. Shopify Catalog is the same pipe for several AI channels. Shopify's March 2026 announcement said thousands of merchants already sold in Microsoft Copilot and that select brands sold in AI Mode and the Gemini app, with checkout built on the Universal Commerce Protocol that Shopify co developed with Google ([Shopify](https://shopify.com/news/agentic-commerce-momentum)). Google began switching on AI Mode checkout for Shopify merchants on September 18, 2026, with an opt out, according to [PPC Land's report on Shopify's Q3 results](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/).

The choosing part differs by tool. When I asked ChatGPT, Gemini and Google AI Mode the same 48 buyer questions, only 23% of the brands named came from all three ([brand overlap study](/reports/chatgpt-gemini-ai-mode-brand-overlap-2026)). So the data fixes below help everywhere, but you need to check each AI separately to know where you're actually named.

## What should I fix first?

| Order | Task | Time | Why |
| --- | --- | --- | --- |
| 1 | Confirm eligibility in the Agentic channel and your policies | 15 minutes | Nothing else matters if you're not in Catalog |
| 2 | Fill barcodes and product types on your best sellers | An afternoon | Lets ChatGPT match your product to reviews and retailers |
| 3 | Rewrite your top 10 product pages to answer real buyer questions | A week or two | Relevance to intent is the first factor OpenAI names |
| 4 | Fix duplicate or detached rating data from your review app | A day with a developer | Conflicting data is a common cause of [wrong ratings in AI answers](/reports/what-ai-gets-wrong-about-products-2026) |
| 5 | Remove duplicate products and plan names that hide prices | A day | Price mismatches cause wrong answers |
| 6 | Track 20 to 40 buyer questions across ChatGPT, Gemini and Google AI Mode | Ongoing | Shows where you're missing and who's named instead |
| 7 | Go after the sources that keep naming your competitors | Ongoing | Outside sources decide much of the shortlist |

For step 3, write for the question a real shopper asks, not for a keyword. "What's a good fragrance free moisturizer for sensitive skin under $40" needs a page that says fragrance free, sensitive skin and the price in plain words. My guide to [Shopify structured data](/shopify-structured-data) covers step 4.

## Is ChatGPT shopping traffic worth it?

The volume is still small for most stores, but it converts well and is growing fast.

| Finding | Figure | Source |
| --- | --- | --- |
| AI referred sessions converting vs organic search on Shopify, Q3 2026 | 64% more often | Shopify Q3 2026 results, via PPC Land |
| Orders from AI searches on Shopify, year over year | 3.3x | Same |
| AI traffic to Shopify storefronts, year over year | 2.6x | Same |
| AI referred retail visits converting vs other traffic, July 2026 | 60% better | Adobe, via Digital Commerce 360 |
| Share of all website visits from AI, November 2026 | 1.18% | SE Ranking, 101,574 sites |
| ChatGPT's share of AI referral traffic | 95.66% | SE Ranking |

Sources: [PPC Land on Shopify's Q3 2026 results](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/), [Digital Commerce 360 on Adobe](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/), [SE Ranking](https://seranking.com/blog/ai-traffic-research-study/?re=true).

Here's what it means for a store with 50,000 sessions a month.

| Input | Value |
| --- | --- |
| Sessions a month | 50,000 |
| ChatGPT sessions at about 1.1% (1.18% AI share, 95.66% from ChatGPT) | About 564 |
| Store conversion rate | 1.6% |
| ChatGPT conversion rate at 1.6 times the store rate | 2.6% |
| Orders from ChatGPT a month | About 14 |
| At a $75 average order | About $1,080 a month |
| If being named more often triples ChatGPT sessions | About $3,250 a month |

The averages understate what's at stake in categories where shoppers ask AI before buying. Being named is close to all or nothing: if ChatGPT names four brands and you're not one of them, you get none of that intent, and a competitor gets all of it. For a skincare brand I worked with, AI referred visitors converted at 2.6x the site average. A young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days.

## How I checked this

Every eligibility rule, checkout detail and fee on this page comes from Shopify's Help Center page on selling on ChatGPT and OpenAI's help and developer documentation, opened December 23, 2026. Both companies update these pages often, so recheck the Agentic channel in your own admin. OpenAI's main shopping help article failed to load under one address during my check, so I used the version of the same article that did load. The traffic and conversion figures are third party and averaged across many stores; Shopify didn't disclose the base behind its 3.3x growth, and SE Ranking's AI share covers websites of every kind, not only stores.

My own figures come from published tests linked where they're used: 48 buyer questions asked of ChatGPT in November 2026, 71 logged out ChatGPT answers checked for ads, and product data checks across 94 to 600 Shopify stores. The worked example uses those averages with stated inputs and isn't a forecast for any store.

## Sources

- [Shopify Help Center: selling on ChatGPT](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt?utm_source=openai)
- [Shopify: agentic commerce momentum, March 24, 2026](https://shopify.com/news/agentic-commerce-momentum)
- [OpenAI Help Center: shopping with ChatGPT](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt)
- [OpenAI: commerce product feed specification](https://developers.openai.com/commerce/specs/feed)
- [PPC Land: Shopify Q3 2026 results, AI referred orders up 3.3x](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Digital Commerce 360: Adobe AI referral traffic data, July 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)
- [SE Ranking: AI traffic research study, November 2026](https://seranking.com/blog/ai-traffic-research-study/?re=true)
- [My study: who ChatGPT recommends](/reports/who-chatgpt-recommends-2026)
- [My study: sources ChatGPT cites](/reports/sources-chatgpt-cites-2026)
- [My study: ChatGPT ads in shopping answers](/reports/chatgpt-ads-shopping-answers-2026)
- [My study: Shopify catalog data for AI shopping](/reports/shopify-catalog-data-ai-shopping-2026)
- [My study: what AI gets wrong about products](/reports/what-ai-gets-wrong-about-products-2026)
- [My ChatGPT shopping statistics](/reports/chatgpt-shopping-statistics-2026)
