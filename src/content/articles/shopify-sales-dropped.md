---
slug: /shopify-sales-dropped
status: new
cluster: conversion-problems
hub: /shopify-conversion-optimization
title_tag: "Shopify Sales Dropped Suddenly? 9 Checks, in Order (2026)"
meta_description: "Shopify sales down? Split the drop into sessions, conversion and AOV, rule out tracking and Shopify's Sept 2026 session change, then find the channel and step."
h1: "Why did my Shopify sales drop? The checks I run, in order"
updated: 2026-12-23
author_block: true
offer:
  headline: "Sales down and you can't find why?"
  body: "I find what's costing you sales and fix it on your store. Fix the Leaks covers product pages, cart, offers, mobile and speed every month, for $1,500 a month. Or start with a $300 Quick Conversion Audit, credited toward the plan."
  cta_label: "See Fix the Leaks"
  cta_url: /start?offer=fix-the-leaks
related:
  - /tools/shopify-revenue-checker
  - /shopify-cro-audit
  - /shopify-conversion-optimization
  - /reports/shopify-cro-checklist-2026
  - /reports/cart-abandonment-statistics-2026
  - /reports/shopify-analytics-attribution-ai-traffic-2026
faq: from_h2_questions
---

When Shopify sales drop suddenly, the cause is almost always one of three things: fewer visitors, fewer of those visitors buying, or measurement that changed and only makes it look like sales fell. Revenue is sessions times conversion rate times average order value, so split the drop into those three parts first, then narrow it by channel, device and funnel step, then match it to whatever changed on the store or in your marketing on the day it started.

Two measurement changes in late 2026 make the first check more important than ever. Shopify changed how it counts sessions between September 21 and 23, 2026, and filters identified bot sessions out of session reports by default, so a store's conversion rate can move even when orders don't. And since December 8, 2026, Shopify says marketing reports that combine sessions with sales can show conversion rates "lower than before December 8, 2026." Shopify's help center is explicit that "your orders, sales, and customer counts aren't affected by this update." If your conversion rate fell but orders didn't, start there.

This page walks through the checks I run on every store with an unexplained drop, in the order I run them, with the numbers to compare against and the usual causes at each step.

## Key numbers at a glance

| Fact | Number | Source |
| --- | --- | --- |
| Median Shopify store conversion rate, 2026 year to date | 1.74% | Shogun, 803 stores, January to September 2026 |
| Change in median conversion rate, Q2 to Q3 2026 | Down 4.5% (same store, directional) | Shogun |
| Monthly medians in Q3 2026 | July 1.95%, August 1.72%, September 1.76% | Shogun |
| Shopify session measurement change | September 21 to 23, 2026 | Shopify Help Center |
| Bot sessions | Filtered out of session reports by default after the rollout | Shopify Help Center |
| Google core updates in late 2026 | November 10, November 24 and December 16, 2026 start dates | Google Search Status Dashboard |
| AI referral traffic to US retail sites | Up 62% year over year in July 2026, converting 60% better than other traffic | Adobe, via Digital Commerce 360 |
| Best sellers collections with something sold out | 24% | My catalog and stock report, 606 stores |

## Why did my Shopify sales drop suddenly?

Because one of three numbers moved. Here is how to break a drop into its parts, using a store that went from $108,000 to about $80,000 in a month.

| Part | Last month | This month | Revenue effect |
| --- | --- | --- | --- |
| Sessions | 60,000 | 57,000 | (57,000 minus 60,000) x 2.0% x $90 = minus $5,400 |
| Conversion rate | 2.0% | 1.6% | 57,000 x (1.6% minus 2.0%) x $90 = minus $20,520 |
| Average order value | $90 | $88 | 57,000 x 1.6% x ($88 minus $90) = minus $1,824 |
| Revenue | $108,000 | $80,256 | Total minus $27,744 |

The three effects add up exactly to the total drop when you apply them in this order (sessions, then conversion, then order value). In this example three quarters of the loss came from conversion, so the cause is on the store or in the traffic mix, not in the amount of traffic. That one table tells you which of the checks below to spend your time on.

## Is the drop real, or did tracking break?

Check this first, because it's the cause I find most often and the cheapest to fix.

1. **Compare orders, not just conversion rate.** Use Shopify's own sales report for the same days against the previous period and the same period last year. Orders and sales are the hard numbers.
2. **Compare Shopify orders to GA4 purchases and ad platform purchases.** If Shopify orders are steady but GA4 or Meta shows a drop, tracking broke, not sales. That's common after a theme change, a new consent banner, a checkout update or a pixel migration.
3. **Check consent.** When shoppers decline analytics cookies, GA4 can only estimate their behavior through behavioral modeling, and only if the property qualifies. Google's documentation says modeling needs at least 1,000 events a day with analytics storage denied for at least 7 days, and at least 1,000 daily users who consented on at least 7 of the previous 28 days. Below that, "events from users who decline consent aren't reported." A new or stricter cookie banner can make GA4 numbers fall overnight while real orders hold.

| What you see | What it usually means |
| --- | --- |
| Shopify orders steady, GA4 purchases down | GA4 tag, consent or checkout tracking broke |
| Shopify orders steady, Meta purchases down | Pixel or Conversions API broke, or attribution settings changed |
| Shopify orders down, GA4 down by the same share | The drop is real |
| Shopify conversion rate down, Shopify orders steady | Session counting changed; see the next section |

## Did Shopify change how it counts sessions?

Yes, in 2026, and this explains many "the conversion rate fell in the fall" conversations. Shopify's help center describes a session measurement update rolled out between September 21 and 23, 2026.

| What changed | Effect on your reports |
| --- | --- |
| Sessions now end after 30 minutes of inactivity instead of at midnight UTC | Fewer split sessions, so session counts can fall |
| Some sessions with no pageview now count (for example, a shopper going straight to checkout from a cart link) | Session counts can rise |
| A bounce is now a session with one tracked action and no cart or checkout activity | Bounce rate can change with no change in behavior |
| Identified bot sessions are filtered out of session reports by default | Session counts fall and conversion rates rise |
| From December 8, 2026, session data includes sessions without detected browser activity (from September 21 onward); marketing reports that combine sessions with sales include them | Conversion rates in those marketing reports can be lower than before December 8 |

Shopify's bot filtering page gives a simple example of why this matters: 1,000 sessions converting at 3.5% overall turned out to be 750 human sessions at 4% and 250 bot sessions at 2%. Bot filtering applies only to data from October 7, 2025 onward, so comparisons that cross that date or the September 2026 rollout mix two ways of counting.

The fix is to compare orders and revenue, which Shopify says aren't affected, and to compare conversion rate only across periods measured the same way.

## Is it a traffic problem or a conversion problem?

Once you know the drop is real, use the breakdown table above.

- **Sessions down, conversion steady:** a traffic problem. Go to the channel check.
- **Sessions steady, conversion down:** something on the store is stopping buyers, or the traffic mix changed. Go to the device and funnel checks.
- **Both down:** usually lower quality traffic, such as a paid campaign going broad, or a strong source (email, a partner, organic) sending less.
- **Orders steady, AOV down:** a discount, a lost bundle or upsell, a changed free shipping threshold, or a best selling high price product out of stock.

Also compare against the market. Shogun's same store data shows the median Shopify conversion rate falling 4.5% from Q2 to Q3 2026, with monthly medians of 1.95% in July, 1.72% in August and 1.76% in September. Autos and vehicles fell 33.6% and business and industrial fell 25.1% quarter over quarter, while beauty and personal care rose 4.5% and health and wellness rose 3.7%. A 5% dip in late summer may be the market. A 25% drop in a week is not.

## Which channel dropped?

Break sessions and revenue down by channel: paid social, paid search, organic search, email and SMS, direct, referral, and AI assistants such as ChatGPT, Gemini and Perplexity. A drop isolated to one channel points straight at that channel.

| Channel that dropped | Where to look |
| --- | --- |
| Paid social | Ad account changes, creative fatigue, budget shifts, rising costs, a pixel or Conversions API break |
| Paid search | Budget caps, Shopping feed disapprovals, product IDs changed after an import |
| Organic search | Google ranking updates, pages removed or redirected, a theme change that altered titles or noindex tags |
| Email and SMS | Deliverability, a flow that stopped sending after an app change, smaller sends |
| Referral | A partner, affiliate or press link stopped sending visitors |
| Direct | Often mixed with untracked sources, including some AI assistant visits |
| AI assistants | A competitor now being recommended instead of you |

On organic search, check the dates against Google's own record. Google's Search Status Dashboard lists a November 2026 core update starting November 10, a December 2026 core update starting November 24, a December 2026 spam update starting December 8, and a January 2027 core update starting December 16. If organic clicks in Search Console fell in the days after one of those, the drop may be a ranking change rather than anything you did on the store.

## Which device dropped?

Split conversion rate by mobile and desktop. A drop on mobile only almost always means something broke or got slower on mobile: a popup covering the add to cart button, a new app slowing the page, a sticky bar hiding the button, a checkout button that stopped working in one browser, or a variant picker that broke on small screens.

This check matters because most sessions are on phones. Shopify, citing Contentsquare's 2026 benchmark, says mobile made up 70% of all ecommerce traffic, with desktop converting at 3.4% against 2% on mobile, so a mobile problem shows up as a store wide drop. A useful rule: if mobile conversion was within about a third of desktop before the drop and is now far further below, look at what changed on mobile.

## Which step of the funnel dropped?

Look at the drop between each step: sessions to add to cart, add to cart to checkout, checkout to purchase. Compare each step to its own history and to the benchmarks.

| Where the drop is | Usual causes |
| --- | --- |
| Fewer add to carts | Price change, a best seller out of stock, broken variant picker, slower product page, reviews disappeared, the subscribe option vanished after an app update |
| Carts not reaching checkout | Cart drawer bug, discount code field broken, shipping cost shown too high, a new upsell covering the checkout button |
| Checkouts not completing | Payment method missing or failing, shipping rate change, address validation errors, a checkout extension bug, a fraud filter set too strict |

Stock is a bigger cause than most brands expect. In my November 2026 check of 606 Shopify stores, 77% had at least one product fully sold out, 34% had 10% or more of their catalog sold out, and 24% of best sellers collections had something sold out ([catalog and stock report](/reports/shopify-catalog-and-stock-report-2026)). When the best seller's most popular variant goes out of stock, add to cart rate falls on the page that gets the most traffic.

At checkout, Baymard Institute's October 2026 research is the best guide to causes. Excluding shoppers who were just browsing, 40% of US shoppers who abandoned checkout said extra costs were too high, 20% said delivery was too slow and 19% didn't trust the site with their card details. A shipping rate change or a new fee shows up in that first group fast. More detail in my [cart abandonment statistics](/reports/cart-abandonment-statistics-2026).

## What changed, and when?

Find the exact day the drop started. Then list everything that changed in the week before it.

| Change log item | Where to find it |
| --- | --- |
| Theme publishes and edits | Online Store, Themes, and the theme's version history |
| App installs, uninstalls and updates | Apps list and app emails; app updates often ship without notice |
| Price, discount and free shipping threshold changes | Products and Discounts; Shipping settings |
| Shipping rates and carriers | Shipping and delivery settings |
| Payment methods and fraud settings | Payments settings |
| Popups, banners, consent tools | The apps that run them |
| Ad campaign changes | Ad platform change history |
| Email and SMS sends | Email platform |
| Inventory | Products sold out on or near the date |

The cause is usually on that list. If you don't keep a change log, start one today. It turns the next drop into a ten minute fix instead of a week of guessing.

## Is the cause outside the store?

If nothing changed on the store, look outside it: seasonality, a competitor's sale, rising ad costs, a Google ranking update, or AI assistants recommending a competitor instead of you.

AI is now a channel big enough to move sales. Adobe reported that AI referral traffic to US retail sites rose 62% year over year in July 2026 and is up 1,219% since October 2024, that AI visits converted 60% better than other traffic, and that AI referred shoppers generated 53% more revenue per visit. Shoppers who get a recommendation from ChatGPT or Google's AI Mode often go straight to the recommended brand, and some of those visits arrive with no referrer and show up as direct. In my November 2026 check of 609 Shopify brand homepages, 40% loaded a dedicated attribution tool, but every store undercounts AI for that reason ([analytics and AI traffic report](/reports/shopify-analytics-attribution-ai-traffic-2026)). If a competitor started being recommended for your category's main questions, you won't see it in your own analytics. More: [why ChatGPT recommends my competitor](/guides/why-chatgpt-recommends-my-competitor).

## What are the most common causes of a sudden Shopify sales drop?

From the stores I've worked on, in rough order of how often I find them:

1. Tracking or measurement changed (a theme, consent, checkout or pixel change, or Shopify's own session update), so sales only look lower.
2. A new or updated app slowed the store or covered the buy button on mobile.
3. A best seller or its most popular variant went out of stock.
4. A price, discount, shipping rate or free shipping threshold changed.
5. Paid traffic changed: new targeting, a paused campaign or rising costs.
6. A checkout or payment problem, often on one device or browser.
7. A ranking loss in Google or a recommendation loss in AI search.

| Cause | First check | Typical time to confirm |
| --- | --- | --- |
| Tracking or measurement | Shopify orders vs GA4 and ad platform purchases | Minutes |
| App or theme change | Change log against the drop date, mobile test on a real phone | An hour |
| Stock | Best sellers and top variants availability | Minutes |
| Price or shipping change | Discounts and shipping settings history | Minutes |
| Paid traffic | Ad platform change history and spend by campaign | An hour |
| Checkout or payment | Test orders on every payment method and device | An hour |
| Search or AI visibility | Search Console clicks by page; asking ChatGPT, Gemini and Google AI Mode the questions your buyers ask | A day |

## What is a drop worth fixing quickly?

Every day a leak stays open costs money. On the example store above, the conversion part of the drop was $20,520 a month, about $680 a day. If a broken variant picker on mobile is the cause and it takes two weeks to find, that's about $9,500 gone that a same day check would have saved. That's the case for watching conversion by device weekly instead of revenue monthly.

## How do I stop it happening again?

Keep a change log, test every theme publish and app update on a real phone before it goes live, and watch conversion rate by device and add to cart rate every week, not just revenue. Compare conversion only across periods measured the same way, and always check orders alongside it.

My [Shopify revenue checker](/tools/shopify-revenue-checker) gives a quick read on where a store is leaking. My [Ghost Revenue](https://ghostrevenue.co/app/) app checks your store every 6 hours, runs emergency checks when something breaks, and ranks fixes with the exact steps and copy. For a full review of the store, see [what a Shopify CRO audit covers](/shopify-cro-audit), and for benchmarks to compare against, [Shopify conversion rate benchmarks](/shopify-conversion-rate-benchmarks).

## What I see in my work

Most of my client work starts with a drop someone can't explain. I've done conversion and growth work for Shopify brands for seven years, and I do the implementation myself, so I usually find the cause by working through the store rather than the dashboards. The pattern is that the cause is small and specific (a sold out variant, an app update, a popup on mobile) and the dashboards make it look big and vague.

On one store rebuild, mobile load time went from 7.9 to 2.1 seconds, conversion rose 24% and the work paid for itself in 6 weeks.

Once the leak is closed, the bigger opportunity is usually the one that was there before the drop. A subscription brand I work with went from 3.8% to 5.3% conversion with no extra ad spend, and an ongoing client went from 1.2% to 3.8%. Rebuilt pages across my client work average a 2.1x conversion lift.

## Methodology and limits

The diagnostic order on this page is the one I use in my own work. The benchmark and trend figures come from Shogun's 2026 conversion rate benchmark (803 active Shopify stores; the quarter over quarter change uses a smaller same store group and Shogun calls it directional) and Shopify's article on mobile and desktop conversion rates, which cites Contentsquare. Shopify's measurement changes come from its help center pages on session measurement and bot filtering; Shopify doesn't publish how large the effect is on a typical store, so I can't give one. Google update dates come from Google's Search Status Dashboard. Adobe's AI traffic figures are reported by Digital Commerce 360 and cover large US retail sites, not Shopify brands specifically. My own store figures come from automated checks of Shopify brand stores in November 2026, with client stores excluded. The revenue breakdown example uses round numbers to show the method.

## Sources

- [Shopify Help Center: changes to sessions and conversion rate in Shopify Analytics](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/session-measurement-update?ref=conversion.club)
- [Shopify Help Center: bot filtering in analytics and reports](https://help.shopify.com/en/manual/intro-to-shopify/bots/bot-filtering)
- [Google Analytics Help: behavioral modeling for consent mode](https://support.google.com/analytics/answer/11161109?hl=en)
- [Shogun: ecommerce conversion rate benchmark report, 2026](https://getshogun.com/benchmarks/ecommerce-conversion-rate)
- [Google Search Status Dashboard: ranking updates](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [Digital Commerce 360: Adobe AI referral traffic data, July 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)
- [Shopify: mobile vs desktop conversion rates (citing Contentsquare)](https://www.shopify.com/blog/mobile-vs-desktop-conversion-rates)
- [Baymard Institute: cart abandonment rate statistics](https://baymard.com/lists/cart-abandonment-rate?cId=cj)
- [My Shopify catalog and stock report, 606 stores](/reports/shopify-catalog-and-stock-report-2026)
- [My Shopify analytics and AI traffic attribution report, 609 stores](/reports/shopify-analytics-attribution-ai-traffic-2026)
- [My Shopify CRO checklist, 599 stores](/reports/shopify-cro-checklist-2026)
- [My cart abandonment statistics](/reports/cart-abandonment-statistics-2026)
