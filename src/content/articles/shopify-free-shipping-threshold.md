---
slug: /shopify-free-shipping-threshold
status: new
cluster: conversion-problems
hub: /shopify-conversion-optimization
title_tag: "Free Shipping Threshold on Shopify: How to Set It (2026)"
meta_description: "The typical Shopify brand sets free shipping at $60, most often $50, and 2 in 3 shoppers abandon when shipping tops $10. How to set your threshold from your order data."
h1: "How to set a free shipping threshold on Shopify"
updated: 2026-12-23
author_block: true
offer:
  headline: "Is your free shipping threshold costing you orders?"
  body: "I set thresholds, bundles and cart messages from your real order data, then test them. Offers are part of every plan I run, from Fix the Leaks at $1,500 a month."
  cta_label: "See Fix the Leaks"
  cta_url: /start?offer=fix-the-leaks
related:
  - /how-to-increase-aov-shopify
  - /shopify-cart-drawer
  - /reports/cart-abandonment-statistics-2026
  - /reports/shopify-tech-stack-report-2026
  - /intelligems-vs-shoplift
faq: from_h2_questions
---

Set your free shipping threshold slightly above where your orders naturally cluster, usually 10% to 30% above your current average order value, so a typical shopper needs one more item to qualify, and check that the extra order value covers the shipping you'll absorb. Among Shopify brands, the typical threshold is $60 and the most common is $50: in my November 2026 scan of 153 brand homepages, 92 showed a threshold, and $50 was used by 22% of them. Getting it right matters because shipping cost is the top reason shoppers leave. In Baymard Institute's survey, 40% of US shoppers who abandoned an order cited extra costs, and AlixPartners' 2026 survey found two in three shoppers abandon their cart when shipping fees exceed about $10.

This page covers the method I use to set a threshold from order data, benchmarks by category, the margin math (with a worked example), where to show the threshold, how to test it, and the mistakes that make a threshold cost more than it earns.

## Key numbers at a glance

| Statistic | Figure | Source |
| --- | --- | --- |
| Typical free shipping threshold, Shopify brands | $60 | My scan of 153 homepages, Nov 2026 |
| Most common threshold | $50 (22% of stores showing one), then $75 and $100 | My scan |
| Homepages showing a threshold | 92 of 153 (60%) | My scan |
| Brand stores mentioning free shipping on the cart page | 15% of 599 | My scans, Nov 2026 |
| Shoppers who abandoned over extra costs | 40% | Baymard Institute, Oct 2026 |
| Shoppers who abandon when shipping exceeds about $10 | Two in three | AlixPartners, June 2026 |
| Consumers who say free shipping affects their purchase decisions | 94% | AlixPartners |
| Retailers requiring a minimum order for free shipping | 56% (half raised it in the past year) | AlixPartners |
| Days consumers expect free delivery to take | 2.7 on average, down from 3.5+ | AlixPartners |
| Average order value across Littledata's tracked stores | $111 (top 20%: $305+) | Shopify, citing Littledata, Dec 2026 |

## What free shipping threshold do Shopify brands use?

The line varies most by what a brand sells and how much a typical product costs.

| Category | Typical threshold | Threshold as a multiple of typical product price |
| --- | --- | --- |
| Apparel | $100 | 1.9x |
| Supplements | $75 | 1.9x |
| Home | $75 | 1.2x |
| Beauty | $60 | 1.8x |
| Pet | $50 | 2.3x |
| Food and beverage | $50 | 3.5x |
| All brands showing one | $60 (most common $50, then $75 and $100) | about 2x |

Source: my scan of 153 US Shopify brand homepages, November 2026 ([tech stack report](/reports/shopify-tech-stack-report-2026)).

The multiple column is the one to compare. A threshold around two times the typical product price means a shopper needs a second item, which is reachable. Food brands sit at 3.5 times, so a shopper needs three or four items; that works when a bundle or variety pack makes it obvious and fails when it doesn't. Home brands sit at 1.2 times because their products cost more, so most single orders already qualify.

Shopify's own examples of real thresholds show the same spread: $35 at one brand, $50 and $75 at others, and $175 for a local delivery offer ([Shopify blog](https://www.shopify.com/blog/free-shipping-and-conversion)).

## How do you pick your free shipping threshold?

Use your own order data. The steps I follow:

1. **Pull 90 days of orders** from Shopify, with order subtotal (before shipping and tax) and shipping cost.
2. **Find where orders cluster.** Sort by subtotal and look for the price points where many orders bunch up, usually one item, two items, or a common bundle. Intelligems' guidance is to set the threshold "slightly above where your orders naturally cluster."
3. **Check your average order value and your most common order.** If most orders are one $35 item, a $50 threshold asks for a second item; a $100 threshold asks for three and most shoppers won't try.
4. **Set the threshold 10% to 30% above average order value**, at a point one common add on reaches.
5. **Run the margin math** (next section) to make sure the extra order value covers the shipping you'll absorb.
6. **Show it everywhere and test it** against your current threshold, measuring profit per visitor.

| Your order pattern | Where to set the threshold | Why |
| --- | --- | --- |
| Most orders are one item at $30 to $40 | $50 to $60 | A second item qualifies |
| Orders cluster at $55 to $65 | About $70 to $75 | Just above the cluster pulls shoppers up |
| One high priced hero product ($80+) | At or just below the hero price | Free shipping becomes part of the offer |
| Low priced consumables ($10 to $20) | Around a bundle or variety pack price | Gives a clear way to qualify |
| Subscription heavy | Free shipping on subscriptions, threshold on one time orders | Rewards the subscribe choice |

## How do you work out whether a threshold is profitable?

A threshold pays when the extra gross profit from larger orders, plus any lift in conversion, covers the shipping cost you now absorb. Shopify's own example shows how easily it doesn't: a store with a $40 average order, $8 average shipping cost and a 40% margin that sets a $45 threshold gets $5 more per order, which at a 40% margin is $2 of profit, covering only $2 of the $8 shipping cost.

Here is a fuller worked example for a store with 1,000 orders a month, a $48 average order, a 60% gross margin, an $8 average shipping cost, and paid shipping today below $75:

| Scenario | Orders a month | AOV | Orders shipping free | Gross profit | Shipping absorbed | Profit after shipping |
| --- | --- | --- | --- | --- | --- | --- |
| $75 threshold (today) | 1,000 | $48 | 150 | $28,800 | $1,200 | $27,600 |
| $60 threshold | 1,040 | $54 | 450 | $33,696 | $3,600 | $30,096 |
| $50 threshold | 1,060 | $52 | 600 | $33,072 | $4,800 | $28,272 |
| Free shipping on everything | 1,080 | $47 | 1,080 | $30,456 | $8,640 | $21,816 |

The math: gross profit is orders × AOV × 60%; shipping absorbed is free shipping orders × $8. The order counts, AOVs and free shipping shares in the new scenarios are assumptions to show the method; your test supplies the real ones. The table also assumes that shoppers who pay for shipping cover its cost, so only free shipping orders add cost.

In this example the $60 threshold wins, because it pulls enough orders up past a second item to cover the extra free shipping. The $50 line gives away shipping on orders that would have happened anyway, and free shipping on everything adds orders but loses $5,784 a month of profit against today. That's the pattern I see in real tests: the best threshold is usually near where orders cluster, not the lowest one.

My [free shipping calculator](/tools/free-shipping-calculator) runs this with your numbers.

## Why does free shipping matter so much?

Because surprise shipping costs are the top reason shoppers abandon carts, and consumers have come to expect free delivery.

| Finding | Figure | Source |
| --- | --- | --- |
| US shoppers who abandoned because extra costs (shipping, tax, fees) were too high | 40% | Baymard Institute, excluding "just browsing" |
| Shoppers who couldn't see or calculate the total cost up front | 12% | Baymard Institute |
| Shoppers who abandon when shipping fees exceed about $10 | Two in three | AlixPartners 2026 |
| Consumers who say free shipping affects their purchase decisions | 94% (nearly 70% "great impact") | AlixPartners 2026 |
| Consumers who expect $0 shipping as a baseline | More than 25% | AlixPartners 2026 |
| Shoppers who expected free shipping on every order | 45% | eMarketer, Aug 2025, cited by Shopify |
| US shoppers who prioritize fast, free delivery and easy returns | 93% | DHL survey of 1,000 shoppers, June 2026 |

Retailers are moving the other way at the same time. AlixPartners found 56% of retailers require a minimum order for free shipping and half raised it in the past year. That squeeze is why the threshold has to be set from data: too high and it drives the abandonment above; too low and it eats the margin shipping costs already pressure.

## Where should you show the free shipping threshold?

Everywhere a shopper decides, not just in the announcement bar.

| Location | What to show | Why |
| --- | --- | --- |
| Announcement bar | "Free shipping over $60" | Sets the expectation on every page |
| Product page, near the price | The threshold, plus "add one more to ship free" when relevant | Shoppers decide on the product page; Baymard's 12% couldn't see the total up front |
| Cart drawer | A progress bar: "You're $12 away from free shipping" | Turns a policy into a task; the most effective placement |
| Checkout | Shipping shows $0 when qualified | Confirms the promise |
| Shipping policy page | The same threshold, stated exactly | Matches what shoppers and AI assistants read |

The cart is where most stores fall short. In my November 2026 scans of 599 Shopify brand stores, only 15% mentioned free shipping on the cart page at all ([cart abandonment statistics](/reports/cart-abandonment-statistics-2026)). Building the progress bar is covered in [the Shopify cart drawer](/shopify-cart-drawer).

The other gap is consistency. In my check of 107 brand stores, 33 advertised a free shipping threshold in the announcement bar, but only 12 of their shipping policies stated the same threshold ([store benchmarks](/reports/shopify-store-benchmarks-2026)). When the banner says one number and checkout charges another, you've created exactly the surprise cost that drives abandonment. AI assistants read shipping policies too, so a mismatch can also mean ChatGPT quotes the wrong threshold to shoppers.

## How do you set up a free shipping threshold in Shopify?

Two ways, and they behave differently.

| Method | How | Good for | Watch out for |
| --- | --- | --- | --- |
| Shipping rate with a price condition | In shipping settings, add a free rate that applies to orders above a minimum | A permanent threshold for a market | Rates apply by shipping zone; check every zone |
| Free shipping discount | Discounts, free shipping, with "Minimum purchase amount" | Campaigns, specific markets, customer segments | Only product prices count toward the minimum; taxes are excluded; set combinations carefully |

Shopify's help center notes several details for the discount method: products count toward the minimum at their discounted price, but only from discounts that can be combined with the free shipping discount; gift cards and store credit used as payment don't affect the minimum; and you can exclude shipping rates over a set amount, so a free shipping offer doesn't cover expensive express options. If you sell subscriptions, you can limit the discount to one time purchases, subscriptions or both.

## How do you test a free shipping threshold?

Test thresholds against each other on live traffic, and judge them on profit per visitor, not conversion rate alone. A lower threshold almost always raises conversion and can still lose money.

| Metric | Why it matters |
| --- | --- |
| Conversion rate | Shows whether a threshold removes a reason to leave |
| Average order value | Shows whether shoppers add items to qualify |
| Share of orders shipping free | Drives your shipping cost |
| Gross profit per visitor after shipping | The deciding number; combines all three |

Shipping threshold tests need a tool that can show different shipping rates to different visitors. Intelligems is built for price and shipping tests; its pricing page lists a Build Your Own plan from $69 a month, and its shipping tests require Shopify Advanced or Plus according to my [A/B testing tools report](/reports/shopify-ab-testing-tools-2026). Comparison: [Intelligems vs Shoplift](/intelligems-vs-shoplift).

Give the test enough time. A threshold changes behavior at the cart, and shoppers near the line react differently from those far above it. Run full weeks, and avoid testing during a sitewide sale, when everyone's order mix shifts.

Intelligems' guidance carries one more lesson from a brand that tested thresholds of $75, $125 and $145 against $100: the highest threshold "did not perform well." Pushing the line far above where orders cluster rarely works.

## Should subscriptions and returning customers get different shipping rules?

Often, yes. Free shipping is one of the clearest rewards you can attach to subscribe and save, because a subscriber's lifetime value usually covers the shipping many times over. A common setup is free shipping on every subscription order and a threshold on one time orders, which nudges first time buyers toward subscribing without giving away shipping on small one off orders. Shopify's free shipping discount supports this directly: you can set the purchase type to one time, subscription or both.

The same logic applies to loyalty members or high value segments. Shopify lets a free shipping discount target specific customers, customer segments or markets, so a lower threshold for repeat buyers is a setting rather than a development project. Test it the same way, on profit per visitor.

## What are the most common free shipping threshold mistakes?

| Mistake | What happens | Fix |
| --- | --- | --- |
| Threshold far above typical order | Shoppers give up instead of adding items | Set it 10% to 30% above AOV, near the cluster |
| Threshold below the typical order | You pay shipping on orders you'd have gotten anyway | Raise it to just above the cluster |
| No progress message in the cart | Shoppers don't know how close they are | "You're $X away" in the cart drawer |
| Banner and policy disagree | Surprise costs at checkout | One number, everywhere |
| No easy item to qualify | Shoppers can't find something at the gap price | Add a low priced add on or sample near the gap |
| Judging by conversion alone | A threshold that lifts conversion but loses profit looks like a win | Measure profit per visitor |
| Never revisiting it | Costs and order mix drift | Recheck every quarter and after carrier rate changes |

## What I see on Shopify stores

The most common pattern I find is a threshold set years ago and never checked, often copied from a competitor, with nothing in the cart telling shoppers how close they are. The fix is usually simple: move the threshold to just above where orders cluster, add a progress bar and a low priced item that closes the gap, and make the banner, product page, cart and policy say the same number. Then test it.

Offers like thresholds and bundles are some of the fastest wins in my work, because they change every order. On one skincare client, a sample month of my work lifted AOV from $58 to $64 while conversion rose from 2.1% to 3.2%, and across the subscription programs I've worked on, AOV rose 18% on average. Across my client work, rebuilt pages average a 2.1x conversion lift, and a subscription brand went from 3.8% to 5.3% conversion with no extra ad spend. Client work is under NDA; more on the [results page](/results). For more ways to raise order value, see [how to increase AOV on Shopify](/how-to-increase-aov-shopify).

## Methodology and limits

My threshold figures come from automated scans of 153 US Shopify brand homepages in November 2026: dollar amounts in homepage text that mention free shipping, such as announcement bars or cart messages, excluding international offers. A store may state a different threshold elsewhere, and some thresholds vary by market, so these are what a US visitor sees on the homepage. The cart page and policy comparisons come from my scans of 599 and 107 brand stores in November 2026, with client stores excluded. Outside figures were read on December 23, 2026: Baymard's survey describes what US shoppers say about abandoned orders; AlixPartners' press release does not give respondent counts; the eMarketer figure is cited through Shopify's article; Littledata's AOV figure is cited through Shopify. The profit table uses assumed order counts and order values to show the method; only a test on your store can supply the real numbers.

## Sources

- [Baymard Institute: cart abandonment rate statistics, updated October 28, 2026](https://baymard.com/lists/cart-abandonment-rate)
- [AlixPartners: 2026 home delivery survey, June 23, 2026](https://www.alixpartners.com/newsroom/press-release-alixpartners-2026-home-delivery-survey/)
- [Shopify: free shipping and conversion, with the threshold margin example](https://www.shopify.com/blog/free-shipping-and-conversion)
- [Shopify: ecommerce benchmarks, citing Littledata, December 8, 2026](https://www.shopify.com/blog/ecommerce-benchmarks)
- [Shopify Help Center: free shipping discounts](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping)
- [Intelligems: what should my free shipping threshold be](https://intelligems.io/resources/blog/what-should-my-free-shipping-threshold-be)
- [Intelligems: pricing](https://intelligems.io/pricing)
- [DHL: US shoppers survey, June 25, 2026](https://www.dhl.com/us-en/home/press/press-archive/2026/u-s-shoppers-speed-trust-and-transparency-now-decide-online-purchase.html)
- [My Shopify tech stack report, 153 homepages](/reports/shopify-tech-stack-report-2026)
- [My cart abandonment statistics, with my scans of 599 stores](/reports/cart-abandonment-statistics-2026)
- [My Shopify store benchmarks, 107 stores](/reports/shopify-store-benchmarks-2026)
- [My Shopify A/B testing tools report](/reports/shopify-ab-testing-tools-2026)
