---
title: "Which Shopify Apps Does AI Recommend? (2026)"
description: "ChatGPT and Google AI Mode agreed on the top Shopify app in only 5 of 11 questions, linked the App Store in 17 of 24 answers, and ChatGPT showed 12 of 12 ads."
slug: "/reports/shopify-apps-ai-recommends-2026"
h1: "Which Shopify Apps Do ChatGPT and Google AI Mode Recommend? (2026)"
answer: "ChatGPT and Google AI Mode picked the same top Shopify app in only 5 of the 11 questions where both named one (reviews, AI visibility, loyalty, A/B testing and post purchase upsells), even though 30 of the 57 apps they named were named by both. I asked each AI 12 questions Shopify merchants ask about apps on November 24, 2026. The Shopify App Store was linked in 17 of 24 answers, ChatGPT quoted App Store ratings and review counts as reasons to choose, and every one of the 12 ChatGPT answers carried a sponsored ad, often from an app that wasn't in the answer."
datePublished: 2026-11-24
dateModified: 2026-12-23
dataFiles:
  - path: "/data/reports/shopify-apps-ai-recommends-2026/shopify_apps_ai_answers.csv"
    name: "shopify_apps_ai_answers.csv"
    description: "Every question, AI, top pick, app named, source and ad"
dataset:
  coverage: "2026-11-24"
  variables: ["Top pick", "Apps named", "Sources and links", "Sponsored placements"]
  technique: "Asking ChatGPT and Google AI Mode 12 questions Shopify merchants ask about apps and recording the top pick, every app named, source and ad"
  us: true
faq:
  - question: "Which reviews app does AI recommend for Shopify?"
    answer: "Both ChatGPT and Google AI Mode recommended Judge.me first for getting star ratings into Google, followed by Okendo, Loox and Yotpo. Reviews was one of the 5 questions out of 11 where both AIs agreed on the top pick."
  - question: "Which email and SMS app does AI recommend for a small Shopify brand?"
    answer: "They disagreed. Google AI Mode picked Omnisend and ChatGPT picked Klaviyo, though both named the same three apps (Klaviyo, Omnisend and Shopify Messaging), the only question where their shortlists matched exactly."
  - question: "Which subscription app does AI recommend for Shopify?"
    answer: "Google AI Mode recommended Appstle Subscriptions or Shopify Subscriptions to start, with Loop, Recharge and Skio for larger programs. ChatGPT gave a shortlist of Appstle, Shopify Subscriptions, Recharge and Seal without naming a single winner."
  - question: "Do ChatGPT and Google AI Mode recommend the same Shopify apps?"
    answer: "Only partly. They agreed on the top pick in 5 of 11 questions and shared 30 of the 57 apps named overall. Per question, their shortlists overlapped by 55% on average, from 100% on email and SMS to 0% on FAQ and schema apps."
  - question: "Is there a Shopify app that gets my products into ChatGPT?"
    answer: "Both AIs pointed to the official ChatGPT app by OpenAI first. Shopify's own help center says agentic storefronts are active by default for eligible stores, so many stores are already eligible without any extra app."
  - question: "Where does AI get its Shopify app recommendations?"
    answer: "Mostly from Shopify App Store listings, which made up 46 of the 101 links I recorded, plus \"best apps\" articles (many written by app companies) and Reddit threads. ChatGPT quoted App Store ratings and review counts directly."
  - question: "Are the ads in ChatGPT's app answers paid placements?"
    answer: "Yes. All 12 ChatGPT answers in my test showed one sponsored placement under the answer. OpenAI says ads are labeled, sit below the answer and don't change the answer itself, and in my test 3 of the 12 ads were for an app (Joy Loyalty) that ChatGPT didn't recommend."
---

**By Carson Cobb. Data collected November 24, 2026. Updated December 23, 2026 with new breakdowns and outside research.**

ChatGPT and Google AI Mode chose the same top Shopify app in only 5 of the 11 questions where both named a top pick. I asked each AI 12 questions merchants ask about apps on November 24, 2026, and the two shortlists overlapped far more than the winners did: 30 of the 57 apps named were named by both. The Shopify App Store was the most common source (linked in 17 of 24 answers), and every one of the 12 ChatGPT answers carried a sponsored ad.

That matters because merchants now choose software this way. In G2's August 2025 survey of more than 1,000 B2B software buyers, roughly half said they now start their buying journey in an AI chatbot instead of Google Search, and 87% said AI chatbots are changing how they research. The Shopify App Store has more than 21,000 apps, according to Shopify's own April 2026 count, so a short AI answer is doing a lot of filtering on the merchant's behalf.

This report shows which apps each AI recommended, how often they agreed, where their recommendations came from, what the ads looked like, and what a merchant or an app maker should do about it.

## Key numbers at a glance

| Measure | Result | How I got it |
|---|---|---|
| Questions asked | 12, each to both AIs | 24 answers in total |
| Same top pick | 5 of 11 questions | 1 question had no ChatGPT top pick |
| Apps named by both AIs | 30 of 57 | Distinct apps across all answers |
| Average shortlist overlap per question | 55% | Shared apps divided by all apps named, per question, averaged |
| Answers linking the Shopify App Store | 17 of 24 | 11 of 12 Google AI Mode, 6 of 12 ChatGPT |
| App Store links among all links recorded | 46 of 101 (46%) | 26 of 64 in Google AI Mode, 20 of 37 in ChatGPT |
| Apps named per answer | 4.1 on average in both AIs | 49 app mentions per AI |
| ChatGPT answers with a sponsored ad | 12 of 12 | Logged out session |
| Answers citing Reddit | 5 of 12 Google AI Mode, 0 of 12 ChatGPT | From the links shown |

All counts come from [shopify_apps_ai_answers.csv](/data/reports/shopify-apps-ai-recommends-2026/shopify_apps_ai_answers.csv). The overlap, link and per answer figures were added in December 2026 by counting the semicolon separated lists in that file with a short Python script; the original findings below are unchanged.

## Key findings

- **Same top pick in only 5 of 11 questions.** The AIs agreed on Judge.me for reviews, the official ChatGPT app for AI visibility, Smile.io for loyalty, Intelligems for A/B testing and AfterSell for post purchase upsells. They disagreed on email and SMS (Omnisend vs Klaviyo), bundles, search and filter, upsells, back in stock alerts and FAQ apps.
- **The shortlists overlap more than the top picks.** 30 of the 57 apps named were named by both AIs. For FAQ and schema apps, they had no app in common.
- **The App Store listing is the main source.** 17 of 24 answers linked to Shopify App Store listings or categories. ChatGPT quoted App Store ratings and review counts as reasons to pick an app.
- **App makers' own "best apps" articles feed Google AI Mode.** In 7 of 12 Google AI Mode answers, at least one source was a "best apps" article published by an app company, such as Rebuy, AfterSell, Zipify and Convert.
- **Every ChatGPT answer carried an ad.** All 12 showed a sponsored placement under the answer. Joy Loyalty appeared as the ad on 3 questions and wasn't in ChatGPT's own loyalty answer. Ordergroove advertised on the subscriptions question.
- **The native Shopify option comes first more often than you'd think.** Google AI Mode recommended Shopify's own Search & Discovery app first for search and filter, and offered Shopify Subscriptions, Shopify Bundles and Shopify Messaging as starting points.

## Which Shopify apps does AI recommend first?

| Question | Google AI Mode top pick | ChatGPT top pick |
|---|---|---|
| Subscriptions | Appstle Subscriptions or Shopify Subscriptions | (no single pick; shortlist of Appstle, Shopify Subscriptions, Recharge, Seal) |
| Reviews that show stars in Google | Judge.me | Judge.me |
| Upsells to raise order value | Zipify OneClickUpsell | Kaching Bundles |
| Email and SMS for a small brand | Omnisend | Klaviyo |
| Product bundles | Kaching Bundles or Fast Bundle | Easy Bundles |
| Search and filter, a few hundred products | Shopify Search & Discovery | Boost AI Search & Filter |
| Getting products into ChatGPT | ChatGPT by OpenAI | ChatGPT by OpenAI |
| Loyalty and rewards | Smile.io | Smile.io |
| A/B testing product pages | Intelligems and Shoplift | Intelligems |
| Back in stock alerts | STOQ | AMP Back in Stock & Preorder |
| Post purchase upsells | AfterSell | AfterSell |
| FAQs and schema on product pages | Smart Product FAQ & Schema, LG FAQ Accordion, FAQ Plus | Schema Ninja |

Every answer and every app named is in [shopify_apps_ai_answers.csv](/data/reports/shopify-apps-ai-recommends-2026/shopify_apps_ai_answers.csv).

The apps named most often across all 24 answers were the upsell apps. Zipify OneClickUpsell, AfterSell and ReConvert each appeared in 4 answers, because two of my questions (upsells to raise order value, and post purchase upsells) overlap. Okendo, Rebuy and Kaching Bundles each appeared in 3.

If you are comparing the apps named here, I have deeper pages on several of these categories: [the best Shopify subscription apps](/best-shopify-subscription-apps), [upsell apps](/best-shopify-upsell-apps), [loyalty apps](/best-shopify-loyalty-apps), [search apps](/best-shopify-search-apps) and [Intelligems vs Shoplift](/intelligems-vs-shoplift).

## How often do ChatGPT and Google AI Mode agree on Shopify apps?

The two AIs agree on who belongs on the list much more than on who should win. Here is the overlap per question, counting each app once per answer. Overlap is the number of apps both named divided by the number of different apps either named.

| Question | Apps named by Google AI Mode | Apps named by ChatGPT | Named by both | Overlap | Same top pick? |
|---|---|---|---|---|---|
| Subscriptions | 5 | 4 | 3 | 50% | No single ChatGPT pick |
| Reviews | 3 | 4 | 3 | 75% | Yes |
| Upsells | 6 | 8 | 6 | 75% | No |
| Email and SMS | 3 | 3 | 3 | 100% | No |
| Bundles | 6 | 5 | 4 | 57% | No |
| Search and filter | 4 | 3 | 2 | 40% | No |
| Getting into ChatGPT | 3 | 3 | 2 | 50% | Yes |
| Loyalty | 4 | 5 | 1 | 13% | Yes |
| A/B testing | 4 | 4 | 3 | 60% | Yes |
| Back in stock alerts | 4 | 4 | 3 | 60% | No |
| Post purchase upsells | 4 | 3 | 3 | 75% | Yes |
| FAQs and schema | 3 | 3 | 0 | 0% | No |
| **Average** | **4.1** | **4.1** | **2.75** | **55%** | **5 of 11** |

Two results stand out. On email and SMS, both AIs named exactly the same three apps (Klaviyo, Omnisend and Shopify Messaging) and still picked different winners. On loyalty, they agreed on the winner (Smile.io) but shared nothing else; Google AI Mode added Joy Loyalty, Okendo and BON Loyalty, while ChatGPT added LoyaltyLion, Rivo, Yotpo and Growave.

So a merchant who asks one AI and stops there gets one plausible shortlist out of several. A merchant who asks both and keeps only the apps on both lists gets a more stable starting point, though it is still a starting point.

## Where does AI get its Shopify app recommendations?

I recorded 101 links and sources across the 24 answers (64 in Google AI Mode and 37 in ChatGPT). Two of ChatGPT's answers, on upsells and on post purchase upsells, showed no links at all. I grouped each link by type.

| Source type | Google AI Mode links | ChatGPT links | Answers citing it |
|---|---|---|---|
| Shopify App Store listings and categories | 26 | 20 | 17 of 24 |
| Blogs, "best apps" articles and app websites | 30 | 16 | 16 of 24 |
| Reddit threads | 5 | 0 | 5 of 24 |
| Shopify help and Shopify.com pages | 2 | 1 | 3 of 24 |
| OpenAI help center | 1 | 0 | 1 of 24 |
| **Total** | **64** | **37** | |

**The Shopify App Store.** Listings and category pages were linked in 17 of 24 answers. ChatGPT often repeated the rating and review count from the listing, for example "5.0/5, 6,842 reviews" for Kaching Bundles, and used them to rank its picks. In ChatGPT, App Store pages made up 20 of 37 links (54%); in Google AI Mode, 26 of 64 (41%).

**App makers' comparison articles.** Google AI Mode often cited "best apps" posts written by app companies, which naturally feature their own product. On the upsell questions, it cited articles from Rebuy, AfterSell and Zipify.

**Reddit and the Shopify Community.** Google AI Mode cited r/shopify threads on reviews, bundles, loyalty and A/B testing. ChatGPT cited none.

**App websites.** ChatGPT linked straight to app makers' own sites more often, for example judge.me, smile.io, intelligems.io and klaviyo.com.

This pattern matches outside research on how AI picks sources. Ahrefs studied 26,283 source URLs behind 750 top of funnel prompts across software, products and agencies, and found that "best X" blog lists made up 43.8% of all the page types cited. In ChatGPT's software answers, a list published by one of the recommended companies appeared in 34% of responses. On Google, 169 of 250 "best X software" style searches (67.6%) showed a list where the writer ranked itself first. App makers have learned that writing the comparison gets them into the answer, and my Shopify data shows the same thing at a smaller scale.

## Why do app makers' "best apps" lists show up in AI answers?

A "best apps for X" article matches the merchant's question almost word for word, names several options with a short reason for each, and is easy for an AI to summarize. That is exactly the shape of the answer the AI is trying to write.

The problem for a merchant is that the writer often has a product in the list. In my 12 Google AI Mode answers, 7 cited at least one "best apps" article from an app company. Those articles are not useless, and many are fair, but the merchant should know that a ranking that puts the publisher's own app near the top is a sales page in comparison form.

| Signal the AI picks up | Who controls it | How reliable it is for a merchant |
|---|---|---|
| App Store rating and review count | Merchants who review, encouraged by the app maker | Good for spotting broken apps; weak for comparing two well rated apps |
| "Best apps" articles | Often the app maker or an affiliate | Useful shortlist; ranking order is often self serving |
| Reddit threads | Individual merchants | Real experience, small and uneven samples |
| App maker's own site | The app maker | Feature list only |
| Shopify help docs | Shopify | Reliable on what native apps do, silent on third party apps |

## What about the ads in ChatGPT's answers?

All 12 ChatGPT answers showed one sponsored placement. Most were from software companies selling to Shopify merchants.

| Question | Sponsored placement |
|---|---|
| Subscriptions | Ordergroove |
| Reviews | DataFeedWatch |
| Upsells | Joy Loyalty & Rewards |
| Email and SMS | Flodesk |
| Bundles | Riverflow (product photo AI) |
| Search and filter | ReadyCloud analytics |
| Getting into ChatGPT | Go Fish Digital |
| Loyalty | Joy Loyalty & Rewards |
| A/B testing | GetResponse |
| Back in stock alerts | Seguno |
| Post purchase upsells | Joy Loyalty & Rewards |
| FAQs and schema | SpangleAI |

Ten different advertisers filled the 12 slots. Only one ad (Joy Loyalty on the loyalty question) was for the same kind of app the merchant asked about, and even there ChatGPT's own answer didn't include it. Most ads were adjacent: a photo tool on the bundles question, an analytics tool on the search question, a loyalty app on two upsell questions.

OpenAI announced its advertising approach on January 16, 2026. It said ads would be tested in the Free and Go tiers, placed at the bottom of answers, always separate and clearly labeled, and that "Ads do not influence the answers ChatGPT gives you." Plus, Pro, Business and Enterprise subscriptions don't include ads. That first test was described for logged in adults in the US; in my November test, run logged out, every answer still carried a placement, so ads may differ for signed in users. I cover the wider ad picture in [ChatGPT ads in shopping answers](/reports/chatgpt-ads-shopping-answers-2026).

For a merchant, the practical point is simple. The ad sits right under an answer that already looks like advice. If the advertiser isn't in the answer, treat the ad as an ad.

## Does AI favor Shopify's own native apps?

Google AI Mode often did. It recommended Shopify Search & Discovery first for search and filter, offered Shopify Subscriptions as a starting point for subscriptions, mentioned Shopify Bundles for bundles, and named Shopify Messaging for email and SMS. ChatGPT named Shopify Subscriptions, Shopify Messaging and Search & Discovery too, but put a third party app first in each case where it chose a winner.

That fits how both AIs answer: they try to give a low cost, low risk default, then name upgrades for bigger stores. For a store with a few hundred products, starting with the native search app is reasonable advice. For a store running a large subscription program or heavy merchandising, the native option is usually where you start, not where you end.

The question on getting products into ChatGPT is a good example. Both AIs pointed to the official ChatGPT app by OpenAI first, and ChatGPT added that Shopify's product discovery integration is already on for eligible stores. Shopify's help center confirms that agentic storefronts are "active by default for eligible stores," that every AI channel requires products to be eligible for Shopify Catalog, and that stores must complete their terms of service, privacy policy and return and refund policy. Many stores reading "you need an app for that" already have the basic connection. What the AI says about the products is a separate problem, which I cover in [how to get Shopify products into ChatGPT shopping](/guides/shopify-products-in-chatgpt-shopping).

## Why are more merchants asking AI which app to install?

Because the App Store is too big to browse. Shopify said in April 2026 that more than 21,000 apps were live in the store. A merchant on the Shopify developer forum, citing letsmetrix data, counted 30,649 apps from 18,763 vendors in October 2026, after about 1,600 were added in a single month. The two numbers measure differently (live apps versus all tracked listings), but both say the same thing: no merchant can compare every option in a category by hand.

| Number | What it measures | Source and date |
|---|---|---|
| More than 21,000 | Apps live in the Shopify App Store | Shopify, April 28, 2026 |
| 30,649 apps from 18,763 vendors | Listings tracked by letsmetrix | Shopify developer community post, October 5, 2026 |
| About 1,600 | Apps added in one month | Same post |
| Roughly half | B2B software buyers who now start in an AI chatbot instead of Google | G2 survey of 1,000+ buyers, August 2025 |
| 87% | Buyers saying AI chatbots are changing how they research | Same G2 survey |
| 29% | Decision makers who start research in tools like ChatGPT more often than Google | G2 survey of 1,169 decision makers, April 2025 |

G2's surveys are about B2B software in general, not Shopify apps specifically. I include them because a Shopify app is a small B2B software purchase, and G2 found AI chat had become the top source buyers use to build a software shortlist, ahead of review websites and vendor websites.

## What is an app recommendation worth? A worked example

An AI's top pick can be right for an average store and wrong for yours. Here is a simple way to see what a wrong pick costs, using a post purchase upsell app as the example. The acceptance rate and offer price below are assumptions for illustration, not benchmarks.

| Input | Value |
|---|---|
| Orders a month | 600 |
| Share of buyers who accept a post purchase offer (assumed) | 4% |
| Average accepted offer (assumed) | $22 |
| Added revenue a month | 600 × 4% × $22 = $528 |
| Added revenue a year | $6,336 |

Now suppose the AI's top pick doesn't support the offer type your store needs (for example, adding a subscription product after checkout), and a different app would let you offer it. If the better fitting offer lifts acceptance from 4% to 6%, that is another $264 a month, or $3,168 a year, from the same orders. The difference between two apps that both look well rated is often bigger than the app's monthly fee. That is why I'd treat any AI pick as a shortlist and test the finalists on your own store, the same way you'd test a product page change. My [conversion revenue calculator](/tools/conversion-revenue-calculator) runs the same math for other changes.

## How should a merchant use AI to choose a Shopify app?

Use AI to build a shortlist, not to make the decision. The two AIs agreed on the top pick less than half the time, and both lean on ratings and articles that app makers influence. Here is the checklist I use before installing anything on a store I run.

| Check | Why it matters | How to check |
|---|---|---|
| Ask both ChatGPT and Google AI Mode | Their shortlists overlapped by 55% on average | Keep apps that appear on both lists |
| Read the App Store listing yourself | Ratings were the most quoted reason in ChatGPT | Sort reviews by newest and look for recent problems |
| Check what code and data the app adds | Review and FAQ apps often add their own structured data | View the page source or use Google's Rich Results Test after install |
| Price it at your order volume | Many apps charge by orders, subscribers or revenue | Use your last 90 days of orders, not today's |
| Confirm it works with your stack | Subscriptions, email, reviews and upsells interact | Ask the app's support about your exact apps |
| Measure it | A good app on the wrong store does nothing | Compare conversion and order value before and after, or A/B test |

On structured data specifically: in my research, [29% of the Shopify stores I checked publish duplicate product data](/reports/duplicate-product-schema-ai-visibility), usually from a review app. If you add an FAQ or schema app, check that it doesn't add a second Product block. That is also why the FAQ and schema question, where the AIs shared no apps at all, is the one I'd trust least.

## What should a Shopify app maker do about AI recommendations?

1. **Your App Store listing is your AI landing page.** It was the most linked source, at 46 of 101 links. Keep the description specific about who the app is for and what it does, and keep reviews coming.
2. **Ratings travel.** ChatGPT quoted rating and review counts by number. A listing with few reviews loses to one with thousands.
3. **Comparison articles get cited.** Google AI Mode used app makers' "best apps" posts as sources, and Ahrefs found "best X" lists were 43.8% of the pages AI cited across its prompts. A fair comparison that answers the merchant's question gets used; an obvious self ranking risks losing trust with the merchant who clicks through.
4. **Show up for the native option.** When Shopify has its own app for the job, AI often recommends it first. Explain clearly when a merchant has outgrown it.
5. **Earn the Built for Shopify badge if you can.** Shopify's October 2025 changelog says Built for Shopify apps get "preferential positioning on some category pages" plus ranking boosts and a search filter, and App Store search increasingly uses data on how merchants interact with results, which reduces the effect of keyword stuffing. Better App Store placement feeds the listing pages AI reads.
6. **Be present where merchants talk.** Reddit threads appeared in 5 of 12 Google AI Mode answers. You can't buy those, but you can answer questions honestly in them.

## What I see in my work

I've run conversion and growth work for Shopify brands for seven years, and I've worked on more than 50 AI search projects. Two patterns from that work line up with this data.

First, the sources that shape an AI answer about apps are the same kinds of sources that shape an AI answer about products: listings with clear structured facts, comparison pages that answer the exact question, and third party discussion. Brands that only optimize their own site miss most of what the AI reads. My report on [which sources ChatGPT cites](/reports/sources-chatgpt-cites-2026) shows this for products.

Second, the apps a store installs change what AI can read about the store. Review apps, FAQ apps and schema apps all write data into the page. When two of them disagree about the same product, I've seen AI answers pick up the wrong price or rating. Choosing apps is partly a data decision now, not only a feature decision.

## Methodology and limits

- **Questions:** 12 questions written the way Shopify merchants ask about apps (for example, "Which search and filter app is best for a Shopify store with a few hundred products?"). Full list in [shopify_apps_ai_answers.csv](/data/reports/shopify-apps-ai-recommends-2026/shopify_apps_ai_answers.csv).
- **AIs:** Google AI Mode (US and English settings, signed in to a Google account) and ChatGPT (logged out, default model). Each question asked once per AI. 24 answers in total.
- **Date:** November 24, 2026.
- **What I recorded:** the top pick (when the AI named one), every app named, the links and sources shown, and any sponsored placement.
- **Matching:** apps were matched by name across the two AIs. Shopify's own apps (Search & Discovery, Subscriptions, Bundles, Messaging) count as apps.
- **December 2026 additions:** the per question overlap, the apps per answer and the link type counts were computed from the CSV. Each answer's "apps_named" and "sources_and_links" fields were split on semicolons; app names were lowercased with punctuation removed before matching; links containing apps.shopify.com were counted as App Store links, links containing reddit as Reddit, and Shopify help or shopify.com pages as Shopify pages. A strict name match across the whole file gives 58 distinct apps rather than 57, because one bundle answer lists "Appstle" without the product name; I keep the original count of 57.
- **Limits:** one snapshot, one wording per topic, one run per AI. App recommendations change with wording, store size and budget, and both AIs asked follow up questions to narrow their picks. Google AI Mode was signed in and ChatGPT was logged out, so personalization differed. I did not test Gemini, Perplexity or Copilot for this report. The outside studies I cite (G2, Ahrefs) cover B2B software and general prompts, not Shopify apps specifically, so they are context, not a direct comparison.

## Data

- [shopify_apps_ai_answers.csv](/data/reports/shopify-apps-ai-recommends-2026/shopify_apps_ai_answers.csv): every question, AI, top pick, app named, source and ad

## Sources

- [Shopify: the billion dollar app ecosystem (more than 21,000 apps), April 28, 2026](https://www.shopify.com/news/billion-dollar-ecosystem)
- [Shopify developer community: the App Store added around 1,600 apps in a single month (30,649 apps, 18,763 vendors), October 5, 2026](https://community.shopify.dev/t/the-shopify-app-store-just-added-around-1-600-apps-in-a-single-month/38298)
- [Shopify Help Center: agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify.dev changelog: Built for Shopify apps get priority visibility across the App Store, October 30, 2025](https://shopify.dev/changelog/built-for-shopify-apps-get-priority-visibility-across-the-shopify-app-store)
- [Shopify.dev changelog: increasing search relevance with behavioral data in the App Store](https://shopify.dev/changelog/increasing-search-relevance-with-behavioral-data-in-the-shopify-app-store)
- [OpenAI: our approach to advertising and expanding access, January 16, 2026](https://openai.com/index/our-approach-to-advertising-and-expanding-access/)
- [Ahrefs: do self promotional "best" lists boost ChatGPT visibility? Study of 26,283 source URLs, December 2025](https://ahrefs.com/blog/best-lists-research/)
- [G2: how AI chat is rewriting B2B software buying, October 6, 2025](https://learn.g2.com/ai-search-surging-for-b2b-buyers)
- [G2: buyer behavior in 2025, survey of 1,169 decision makers, May 14, 2025](https://company.g2.com/news/buyer-behavior-in-2025)
- [My report: ChatGPT ads in shopping answers](/reports/chatgpt-ads-shopping-answers-2026)
- [My report: which subscription apps AI recommends](/reports/shopify-subscription-apps-ai-recommends-2026)
- [My report: duplicate product schema and AI visibility](/reports/duplicate-product-schema-ai-visibility)
- [My report: sources ChatGPT cites](/reports/sources-chatgpt-cites-2026)
