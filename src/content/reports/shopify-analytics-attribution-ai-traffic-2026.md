---
title: "Can Shopify Brands See AI Traffic? 2026 Data From 609 Stores"
description: "40% of 609 Shopify brand homepages load Triple Whale, Elevar or Northbeam and 41% a session recording tool, yet AI visits with no referrer still show as direct."
slug: "/reports/shopify-analytics-attribution-ai-traffic-2026"
h1: "Can Shopify brands see their AI traffic? What 609 stores use to measure it"
answer: "Shopify brands can see only part of their AI traffic. In my November 2026 check of 609 Shopify brand homepages, 40% loaded a dedicated attribution tool (Triple Whale, Elevar or Northbeam) and 41% a session recording tool. But every store undercounts AI: visits without a referrer show up as direct, so AI referral numbers are a minimum. GA4 now has an AI Assistant channel, and Similarweb counted 770.7 million AI referral visits a month worldwide."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "How do I see ChatGPT traffic in Shopify?"
    answer: "In Shopify analytics and GA4, look at referrals from chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com and claude.ai. Links ChatGPT generates usually carry utm_source=chatgpt.com. Some AI visits arrive with no referrer and show up as direct, so treat the number as a minimum."
  - question: "Does GA4 have an AI traffic channel?"
    answer: "Yes. GA4's default channel group now includes an AI Assistant channel for visits from sources like ChatGPT, Gemini, Deepseek, Copilot and Grok. It excludes Google's AI Overviews and AI Mode, which count as Google search traffic."
  - question: "What attribution tools do Shopify brands use?"
    answer: "In November 2026, Triple Whale code was on 23% of 609 Shopify brand homepages I checked, Elevar on 19% and Northbeam on 10%. 40% loaded at least one of the three. Apparel brands used them most, at 57%."
  - question: "Is AI traffic undercounted?"
    answer: "Yes. Similarweb notes that AI visits without referrer data are recorded as direct traffic, so referral counts are a floor. In October 2026, a short lived ChatGPT bug dropped its UTM tag, and Adobe saw ChatGPT visits fall by about 31,000 a day while direct rose by about 26,000 on the same pages."
  - question: "How fast is AI traffic to Shopify stores growing?"
    answer: "Shopify said AI traffic to its merchants' stores grew 2.6 times year over year in Q3 2026, and orders from AI searches 3.3 times. Similarweb measured 770.7 million AI referral visits a month worldwide from June 2025 to May 2026, up 117.4%."
  - question: "Do session recording tools help with AI traffic?"
    answer: "They show what AI referred shoppers do after they land, which pages they skip and where they leave. 41% of the homepages I checked loaded Microsoft Clarity or Hotjar, and Clarity now groups AI traffic into its own AI Platform channel."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026 with analytics changes, outside research and a measurement plan.**

Shopify brands can see only part of their AI traffic. In my November 2026 check of 609 Shopify brand homepages, 40% loaded a dedicated attribution tool (Triple Whale, Elevar or Northbeam) and 41% loaded a session recording tool (Microsoft Clarity or Hotjar). But every store undercounts AI, whatever it runs: visits that arrive without a referrer are recorded as direct, so AI referral numbers are a minimum.

AI is now a real traffic source for Shopify brands. Shopify said AI traffic to its merchants' stores grew 2.6 times year over year in Q3 2026, orders from AI searches 3.3 times, and that AI referred shoppers converted 64% more often than organic search visitors ([PPC Land](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)). The question most brands can't answer is how much of their own traffic and revenue it is. I checked which measurement tools 609 Shopify brand homepages load, and this update adds what changed in GA4 and Clarity, how much AI traffic goes missing, and a plan to measure it properly.

## Key numbers at a glance

| Measure | Value | Source |
| --- | --- | --- |
| Homepages loading Triple Whale, Elevar or Northbeam | 40% of 609 | My scan, Nov 16 and 17, 2026 |
| Homepages loading Microsoft Clarity or Hotjar | 41% | My scan |
| Homepages loading Klaviyo | 87% | My scan |
| Homepages loading Google Tag Manager in the page source | 37% | My scan |
| AI traffic to Shopify merchants, Q3 2026 | 2.6 times year over year | Shopify via PPC Land |
| AI referral visits worldwide, monthly average | 770.7 million, up 117.4% | Similarweb, June 2025 to May 2026 |
| ChatGPT visits misfiled as direct during the October 2026 UTM bug | About 31,000 a day lost; direct up about 26,000 | Adobe data via Search Engine Roundtable |
| GA4 channel for AI traffic | AI Assistant (excludes AI Overviews and AI Mode) | Google Analytics Help |

## Which measurement tools do Shopify brands load?

| Tool | What it does | Homepages | Share of 609 |
| --- | --- | --- | --- |
| Klaviyo | Email and SMS, with on site tracking | 532 | 87% |
| Google Tag Manager | Loads other tags | 228 | 37% |
| Microsoft Clarity | Session recordings and heatmaps | 188 | 31% |
| Triple Whale | Attribution and reporting | 140 | 23% |
| Elevar | Server side tracking | 116 | 19% |
| Hotjar | Session recordings and heatmaps | 114 | 19% |
| Northbeam | Attribution | 59 | 10% |

Shopify's own analytics and the Google and Meta sales channels load through Shopify's pixel system, which doesn't appear in the page source, so they aren't in this table.

Clarity outnumbers Hotjar 188 to 114 on these stores, and Triple Whale is the most common attribution tool at 140 homepages, more than Elevar and Northbeam's 116 and 59. Those comparisons are new in this update and come straight from the counts above.

## Which product areas measure most?

| Product area | Homepages | Attribution tool | Session recording |
| --- | --- | --- | --- |
| Supplements | 121 | 45% | 39% |
| Beauty | 127 | 38% | 41% |
| Food and drink | 153 | 27% | 35% |
| Pet | 41 | 46% | 41% |
| Home | 75 | 41% | 51% |
| Apparel | 92 | 57% | 48% |

Apparel brands invest most in attribution (57%), about twice the share of food and drink brands (27%). Home brands lead on session recording (51%). Food and drink trails on both, the same pattern I found for A/B testing tools, where food and drink was also least likely to test ([A/B testing tools report](/reports/shopify-ab-testing-tools-2026)).

## What does each tool actually see of AI traffic?

| Layer | Example tools | Sees AI referrals with a referrer or UTM | Sees AI visits with no referrer | What it's good for |
| --- | --- | --- | --- | --- |
| Shopify analytics | Built in | Yes, by referrer | No, shows as direct | Orders and sessions by source |
| Web analytics | GA4 | Yes, in the AI Assistant channel | No, shows as direct | Channel trends, landing pages |
| Attribution | Triple Whale, Northbeam | Yes, if the referrer or UTM survives | No, unless a survey fills it in | Blending ad spend, orders and touchpoints |
| Server side tracking | Elevar | Improves data reaching ad platforms and GA4 | No | Fewer lost events from blockers |
| Session recording | Clarity, Hotjar | Yes; Clarity has AI Platform channels | No | What AI referred shoppers do on the page |
| Post purchase survey | Survey apps | Yes | Yes, if the shopper says so | The only layer that recovers "I asked ChatGPT" |
| Email and SMS | Klaviyo | Not as a source | No | Revenue from owned channels |

The pattern in that table is the point of this report. Every software layer depends on the referrer or a UTM tag. When those are missing, only asking the customer recovers the source.

## Does GA4 show AI traffic now?

Yes. GA4's default channel group now includes an AI Assistant channel, described as "the channel by which users arrive at your site from sources like ChatGPT, Gemini, Deepseek, Copilot, or Grok" ([Google Analytics Help](https://support.google.com/analytics/answer/9756891?hl=en)). It explicitly excludes Google's AI Overviews and AI Mode, which arrive as Google search traffic and can't be separated in GA4.

GA4's Direct channel, by the same document, is for users who arrive "via a saved link or by entering your URL." In practice it also collects visits where the referrer was lost, which is where uncounted AI traffic lands.

Microsoft Clarity added its own AI Platform and Paid AI Platform channels for "organic visits from AI chat tools" and "ad-driven visits within AI experiences" ([Microsoft Clarity](https://clarity.microsoft.com/blog/ai-traffic-converts-at-3x-the-rate-of-other-channels-study/)). With 31% of the stores in my scan already loading Clarity, many brands have an AI view available without buying anything.

## Why is AI traffic undercounted?

Similarweb measured AI referrals worldwide at 770.7 million visits a month on average between June 2025 and May 2026, up 117.4% year over year, and notes that "visits arriving without referrer data land in direct traffic, so these figures are a floor, not a ceiling" ([Similarweb](https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/)).

The clearest evidence of how much goes missing came by accident. In October 2026, ChatGPT briefly stopped adding `utm_source=chatgpt.com` to its links. Comparing about 500 pages for October 9 to 13 against the week before, Adobe's Cedric Huesler found ChatGPT visits down about 31,000 a day while direct rose about 26,000 a day on the same pages. ChatGPT confirmed it was a bug and restored the tag on October 15 ([Search Engine Roundtable](https://www.seroundtable.com/utm-parameters-missing-chatgpt-42299.html?utm_src=newsraid.com)). For about a week, most of ChatGPT's traffic to those pages looked like direct.

| Way AI traffic gets lost | What happens | Where it shows up instead |
| --- | --- | --- |
| No referrer from an app | Mobile apps often don't pass a referrer | Direct |
| Missing or stripped UTM tag | As in the October 2026 bug | Direct |
| Copied link | Shopper copies the URL from the answer into a browser | Direct |
| Answer, then search | Shopper reads the AI answer, then searches the brand name | Branded organic or paid search |
| Answer, then type the URL | Shopper remembers the brand and types the domain | Direct |
| Google AI Mode and AI Overviews | Clicks come from Google | Google organic in GA4 |
| Answer, then buy elsewhere | Shopper buys on Amazon or at a retailer | Not on your site at all |

The "answer, then search" path matters most. In my experience working with brands, shoppers research in AI and then buy wherever they feel comfortable. The AI answer did the persuading, and branded search or direct gets the credit.

## How much AI traffic might a store be missing?

A worked example with stated assumptions, using the October bug as a rough guide to the size of the gap.

| Line | Assumption | Value |
| --- | --- | --- |
| AI referred sessions visible in analytics each month | Assumed | 1,000 |
| Extra AI driven sessions recorded as direct | Assumed 50% of visible, a conservative reading of the October 2026 bug data | 500 |
| AI driven sessions that start with a branded search | Assumed 30% of visible | 300 |
| Likely total AI influenced sessions | 1,000 + 500 + 300 | 1,800 |
| Conversion rate on AI influenced sessions | Assumed 3% | 54 orders |
| Orders credited to AI in analytics | 1,000 × 3% | 30 |
| Orders that AI influenced but analytics credited elsewhere | 54 minus 30 | 24 |

The assumptions are deliberately round. The lesson is that the AI line in a report can understate AI's role by close to half, so budget decisions based on that line alone will underinvest in it. A post purchase survey is the cheapest way to check your own ratio.

## How do I set up AI traffic tracking on a Shopify store?

This is the setup I use. None of it needs new software beyond a survey app.

| Step | Where | What to do | What it gives you |
| --- | --- | --- | --- |
| 1 | GA4 | Open the traffic acquisition report by default channel group and find AI Assistant | Sessions, conversions and revenue from ChatGPT, Gemini, Copilot and similar |
| 2 | GA4 | Add landing page as a secondary dimension on the AI Assistant row | Which pages AI sends shoppers to |
| 3 | Shopify analytics | Build a sessions report filtered to the AI referrer domains | A second count to compare with GA4 |
| 4 | Clarity, if installed | Filter recordings to the AI Platform channel | What AI referred shoppers do after landing |
| 5 | Post purchase survey | Add "Where did you first hear about us?" with an AI tools option | The share of buyers AI influenced, including those credited to direct and search |
| 6 | Monthly review | Chart AI Assistant, direct and branded search together | Whether the hidden part of AI traffic is growing |

The two counts in steps 1 and 3 will rarely match. GA4 loses sessions to consent banners and ad blockers, and Shopify counts sessions its own way. Use one as the trend line and keep it consistent rather than trying to reconcile them.

## How should I word the post purchase survey question?

The survey is the only layer that recovers AI influence when the referrer is gone, so the wording matters.

| Choice | Recommendation | Why |
| --- | --- | --- |
| Question | "Where did you first hear about us?" | "First" captures discovery, which is where AI does most of its work |
| AI option wording | "ChatGPT or another AI assistant" | Shoppers don't all know the product names; one clear option avoids splitting the answer |
| Search option | Keep "Google search" separate from AI | Lets you see the AI answer, then search path in follow up questions |
| Other options | Instagram, TikTok, friend or family, podcast, email, other | Covers the usual channels without a long list |
| Placement | Thank you page or order status page | Highest response rate, while the purchase is fresh |
| Follow up | If they pick AI, ask which product question they asked | Tells you which buyer questions to win |

Read the results as a share of surveyed orders, then compare it with the AI Assistant share in GA4. The gap between the two is your best local estimate of how much AI influence the software misses.

## Is AI traffic worth measuring separately?

Yes, because it behaves differently. Shopify's Q3 2026 numbers say AI referred shoppers converted 64% more often than organic search visitors. In Microsoft Clarity's study of 1,277 publisher and news domains, AI referrals were "less than 1% of overall traffic," but converted to sign ups at 1.66% against 0.15% for search, and to subscriptions at 1.34% against 0.55% for search. Those are publisher sites, not stores, but the direction is the same. For a skincare brand I work with, AI referred visitors converted at 2.6x the site average.

A channel that is small, growing fast and converting well is exactly the kind that disappears inside "direct" unless someone tracks it deliberately.

## What does attribution software cost?

Most attribution tools don't publish prices. Triple Whale's pricing page lists a free plan (capped at 10 users with 12 months of data retention, first and last click attribution) and paid plans priced by a brand's annual GMV, sold as 12 month subscriptions ([Triple Whale](https://triplewhale.com/pricing)). Clarity, which many brands already load, adds AI channel grouping at no cost. For a brand starting out, the order I suggest is GA4's AI Assistant channel and a post purchase survey first, then paid attribution once ad spend justifies it.

## What I see in my work

When a brand tells me AI is a tiny share of their traffic, the first thing I check is the direct channel and branded search over the same months. A steady rise in both, with no campaign or press behind it, is usually AI working in the background. The post purchase survey then confirms it: once "ChatGPT or another AI tool" is an answer option, it starts showing up.

I also watch recordings of AI referred sessions. These shoppers land deep, often on a product page, already knowing what they want. If the page leads with a discount banner instead of confirming what the AI said, they leave. That's a conversion problem the analytics will never label as one.

## What to do with this

1. **Turn on the AI views you already have.** GA4's AI Assistant channel, and Clarity's AI Platform channel if you load Clarity.
2. **Build an AI referrals view in Shopify.** Filter referrers for chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com and claude.ai.
3. **Watch branded search and direct together.** A rise in both with no campaign behind it is often AI.
4. **Add one post purchase survey question.** "Where did you first hear about us?" with ChatGPT and other AI tools as options.
5. **Watch recordings of AI referred sessions.** See whether the landing page confirms what the answer promised.
6. **Report AI as a range, not a number.** The visible referrals are the floor; the survey and direct trends give the likely ceiling.

For the wider numbers, see [AI referral traffic statistics](/reports/ai-referral-traffic-statistics-2026) and the [Shopify tech stack report](/reports/shopify-tech-stack-report-2026). Measuring and growing AI traffic is part of [Close the Gap](/close-the-gap), and the [AI Shelf Report](/ai-shelf-report) tracks where a brand ranks in ChatGPT, Gemini and Google AI Mode against its competitors. The [gap report](/ai-visibility-check) is a quick first look.

For the steps in Shopify Analytics, see [how to track ChatGPT and AI traffic in Shopify](https://ghostrevenue.co/guides/shopify-ai-traffic-tracking/).

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads. 609 homepages were readable.
- **When:** November 16 and 17, 2026.
- **How:** tool code detected from known script and code patterns in each homepage's source.
- **New in this update:** the tool comparisons are read directly from the counts above. GA4, Clarity, Similarweb, Shopify, Triple Whale and the October 2026 UTM figures are quoted as their publishers reported them. The worked example uses assumptions, not measured data.
- **Limits:** tools loaded through Shopify's pixel system, a tag manager, or app embeds after load can be missed. Code on the page doesn't prove the tool is used well. My scan can't see whether a store has turned on GA4's AI Assistant channel or runs a post purchase survey.

No store or brand is named in this report.

## Sources

- [PPC Land: Shopify Q3 2026 results, AI traffic and AI referred orders](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [Similarweb: AI referral traffic by industry](https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/)
- [Google Analytics Help: Traffic source dimensions and default channel group](https://support.google.com/analytics/answer/9756891?hl=en)
- [Microsoft Clarity: AI traffic converts at 3x the rate of other channels](https://clarity.microsoft.com/blog/ai-traffic-converts-at-3x-the-rate-of-other-channels-study/)
- [Search Engine Roundtable: ChatGPT UTM parameters missing, October 2026](https://www.seroundtable.com/utm-parameters-missing-chatgpt-42299.html?utm_src=newsraid.com)
- [Triple Whale: Pricing](https://triplewhale.com/pricing)
- [My report: AI referral traffic statistics 2026](/reports/ai-referral-traffic-statistics-2026)
- [My report: Shopify tech stack report](/reports/shopify-tech-stack-report-2026)
- [My report: Shopify A/B testing tools](/reports/shopify-ab-testing-tools-2026)
