---
slug: /shopify-checkout-extensibility
status: new
cluster: platform
hub: /shopify-plus-worth-it
title_tag: "Shopify Checkout Extensibility: What Each Plan Can Change"
meta_description: "Basic, Grow and Advanced can only add apps to the thank you and order status pages; Plus, from $2,300 a month, unlocks the checkout steps. Dates, limits and what's worth it."
h1: "Shopify checkout extensibility: what you can change, and what's worth it"
updated: 2026-12-23
author_block: true
offer:
  headline: "Checkout completion below average?"
  body: "I find where shoppers drop between cart and payment and fix it: shipping costs, payment options, trust and checkout extensions where your plan allows. The average Shopify checkout completes 47% of the time; the top 20% reach 64%."
  cta_label: "See Boost Sales"
  cta_url: /start?offer=boost-sales
related:
  - /shopify-plus-worth-it
  - /reports/cart-abandonment-statistics-2026
  - /shopify-low-conversion-rate
  - /best-shopify-upsell-apps
faq: from_h2_questions
---

On every Shopify plan from Basic up, you can style checkout (logo, colors, fonts) and add eligible apps to the thank you and order status pages. Only Shopify Plus, which starts at $2,300 a month, can add apps and custom content to the information, shipping and payment steps and use the Checkout Branding API (Shopify Help Center and Shopify pricing, checked December 2026). Since the old checkout.liquid and script tag methods were retired (order status script tags stopped working for Plus stores on August 28, 2025 and for every other store on August 26, 2026), checkout extensibility is now the only way to customize Shopify checkout.

For most brands the practical answer is simple. The thank you page is the most underused place in Shopify checkout, and every store can use it. The steps before payment are where Plus pays off, but only if checkout completion is a measured problem that the extra control would fix. Littledata's benchmark of 530 Shopify stores puts median checkout completion at 46% and the top 20% at 66%, and the gap is usually caused by costs and delivery shown too late, which you can fix on any plan.

This page covers what each plan can change, the building blocks (UI extensions, Functions, pixels, branding), the deadlines that already passed and what broke because of them, what's worth adding to checkout, and the math on whether checkout control justifies a Plus upgrade.

## Key facts at a glance

| Item | Detail | Source |
| --- | --- | --- |
| Plans that can add apps to thank you and order status pages | Basic and higher | Shopify Help Center |
| Plans that can add apps to information, shipping and payment steps | Shopify Plus only | Shopify Help Center |
| Checkout Branding API | Shopify Plus only | Shopify Help Center |
| Shopify Plus price | From $2,300 a month, on a 1 or 3 year term | Shopify pricing |
| Order status script tags stopped working, Plus | August 28, 2025 | Shopify developer docs |
| Order status script tags stopped working, all other plans | August 26, 2026 | Shopify developer docs |
| Shopify Scripts stopped running | June 30, 2026 (editing frozen April 15, 2026) | Shopify developer changelog |
| Checkout UI extension bundle limit | 64 KB | Shopify developer docs |
| Extensions per block target location | Up to 3 | Shopify developer docs |
| Median Shopify checkout completion | 46% (top 20%: 66%, top 10%: 75%) | Littledata, 530 stores, Sep 21 to Dec 19, 2026 |

## What is Shopify checkout extensibility?

Checkout extensibility is Shopify's name for the set of tools that replaced editing checkout code directly. Before it, Plus stores customized checkout by editing a theme file called checkout.liquid, and all stores could paste tracking code into an "additional scripts" box on the order status page or install apps that injected script tags. Those methods gave full control and also let any script read and change the payment page, which created security, speed and upgrade problems.

The replacement has four parts:

| Building block | What it does | Who can use it |
| --- | --- | --- |
| Checkout and accounts editor (branding) | Logo, colors, fonts, order summary styling, through a visual editor | All plans from Basic |
| Checkout UI extensions | App content placed in checkout, such as upsells, trust badges, custom fields or surveys | Thank you and order status pages on all plans; information, shipping and payment steps on Plus only |
| Shopify Functions | Backend logic for discounts, shipping options, payment options, cart validation and bundles | Public App Store apps with Functions on any plan; custom apps with Functions only on Plus |
| Web pixels (customer events) | Tracking and analytics events in checkout, without the ability to render anything | All plans |

The Checkout Branding API, which gives developers styling control beyond what the visual editor exposes, is Plus only.

## What can each Shopify plan customize in checkout?

| Checkout area | Basic, Grow, Advanced | Plus |
| --- | --- | --- |
| Logo, colors, fonts, order summary background (editor) | Yes | Yes |
| Checkout Branding API (deeper styling) | No | Yes |
| Thank you and order status pages, app blocks | Yes | Yes |
| Information, shipping and payment steps, app blocks | No | Yes |
| Public apps using Shopify Functions (discounts, shipping and payment rules) | Yes | Yes |
| Custom apps using Shopify Functions | No | Yes |
| Web pixels for tracking | Yes | Yes |

Sources: Shopify Help Center, checkout customization, and Shopify developer documentation for Functions and checkout UI extensions, checked December 23, 2026.

Shopify's pricing page summarizes it the same way: checkout customization is "Full" on Plus and "Limited" on Basic, Grow and Advanced. Shopify's plan prices with monthly billing are $39 for Basic, $105 for Grow and $399 for Advanced (or $29, $79 and $299 a month billed yearly), and Plus starts at $2,300 a month.

Note the Functions row. A lot of what stores used to need Plus for (hiding a shipping method, reordering payment options, tiered discounts) can now be done on any plan with a public app built on Functions. The plan line that still matters is what shoppers see in the steps before payment.

## What changed with the checkout.liquid and script tag deadlines?

Three deadlines closed the old way of customizing checkout. If your store had old code in any of these places and nobody replaced it, it stopped working on the date shown.

| Date | What happened | What replaced it |
| --- | --- | --- |
| February 1, 2025 | Apps could no longer create script tags scoped to the order status page | Customer account UI extensions and web pixels |
| August 28, 2025 | Script tags on the order status page stopped working for Plus stores | Same |
| April 15, 2026 | Shopify Scripts could no longer be edited or published | Shopify Functions |
| June 30, 2026 | All Shopify Scripts stopped running | Shopify Functions |
| August 26, 2026 | Script tags on the order status page stopped working for all other stores | Customer account UI extensions and web pixels |
| March 1, 2027 | Script tags with an "all" display scope stop running on storefronts | Code moved into the theme or an updated app, and web pixels for tracking |

Sources: Shopify developer docs on order status script tag deprecation and the Shopify developer changelog (April 9, 2026).

The August 26, 2026 date is the one that caught most non Plus brands. Conversion tracking that lived in "additional scripts" (ad platform purchase tags, affiliate pixels, post purchase surveys pasted in as code) went quiet on that day unless it had been moved to web pixels or an app with a proper extension. Shopify's developer docs are explicit that after a store's date passes, "any script-tag customization on that page stops working for that store."

If your ad platforms show a drop in reported purchases starting in late August 2026 while Shopify orders held steady, this is the first thing to check. Shopify also flags apps that still rely on script tags without extensions or pixels as "Requires update by app developer" in the customizations report.

## How do checkout UI extensions work, and what are their limits?

Checkout UI extensions are small app components that Shopify renders inside checkout. They are deliberately limited, which is the point.

| Limit | What Shopify's docs say | What it means for a brand |
| --- | --- | --- |
| Sandbox | Extensions "run in an isolated sandbox, separate from the checkout page and other UI extensions" | An app can't read or alter the card form or other apps |
| No page access | They "don't have access to sensitive payment information or the checkout page itself" and run in a Web Worker without access to the DOM | No arbitrary scripts, no layout hacks |
| Components | Limited to the UI components and APIs Shopify exposes | Extensions look native and consistent, but can't do anything Shopify hasn't built a component for |
| Bundle size | Compiled bundle can't exceed 64 KB | Extensions stay light, which protects checkout speed |
| Placement | Up to three extensions per block target location | Prevents a checkout from filling up with stacked widgets |
| Rate limits | An extension that makes too many changes can be blocked from further changes in that session | Badly built upsell apps can't thrash the cart |

Source: Shopify developer documentation, checkout UI extensions.

For a merchant, these limits are mostly good news. In the checkout.liquid era, I regularly found payment pages slowed by tracking scripts and broken by a theme update. Extensions can't do that. The cost is flexibility: if you want something Shopify hasn't built a component for, you can't build it in checkout, on any plan.

## What are Shopify Functions, and do I need Plus for them?

Functions are server side logic that runs inside Shopify's checkout, replacing the Ruby based Shopify Scripts that were Plus only. Shopify's Functions documentation lists APIs for cart and checkout validation, cart transform (bundles), delivery customization, discounts, fulfillment constraints, order routing and payment customization.

| Function API | Example use | Plan |
| --- | --- | --- |
| Discount | Tiered discounts, buy X get Y, volume pricing | Any plan via public app; custom app needs Plus |
| Delivery customization | Hide express shipping for PO boxes, rename or reorder rates | Same |
| Payment customization | Hide cash on delivery above a value, reorder payment methods | Same |
| Cart and checkout validation | Block orders over a quantity limit, enforce minimums | Same |
| Cart transform | Expand a bundle into components for inventory | Same |
| Fulfillment constraints and order routing | Ship certain items together, route to a location | Same |

Shopify's rule, in its own words: "Only stores on a Shopify Plus plan can use custom apps that contain Shopify Function APIs." Public apps from the Shopify App Store that use Functions work on any plan. Functions also run under strict limits, including 11 million instructions for carts up to 200 line items and a 256 KiB compiled binary, so they execute fast at checkout.

For most brands, the takeaway is that discount and shipping logic is no longer a reason to upgrade. A public app built on Functions does it on Grow or Advanced.

## What's worth adding to Shopify checkout?

Every addition to checkout competes with the one thing the page exists to do, which is take payment. My test for any extension is whether it answers a question that would otherwise stop the order, or earns revenue after the order is placed.

**On every plan (thank you and order status pages):**

| Addition | Why it earns its place |
| --- | --- |
| Post purchase one click offer | The order is already placed, so an offer can't cost the sale; apps like AfterSell, Zipify OCU and Rebuy do this |
| One question attribution survey ("How did you hear about us?") | Catches word of mouth, podcasts and AI assistant referrals that analytics misattributes |
| Delivery timeline and support links on the order status page | Cuts "where is my order" tickets |
| Referral or subscription prompt | The buyer is at peak trust right after paying |

**On Plus (information, shipping and payment steps):**

| Addition | Why it earns its place |
| --- | --- |
| Trust content near the payment step: guarantee, returns window, secure payment line | 19% of shoppers who abandon say they didn't trust the site with card details (Baymard) |
| Delivery date estimate next to shipping options | 20% abandon over slow delivery (Baymard) |
| One small add on, kept to a single item | Raises AOV at the moment of highest intent, if it doesn't slow checkout |
| Custom fields operations need (gift message, delivery notes) | Replaces email back and forth after the order |

What I don't add: carousels of products, countdown timers, popups, anything that asks the shopper to make a new decision before paying.

The attribution survey deserves a specific mention. Shoppers who found a brand through ChatGPT or Google AI Mode often arrive later by typing the URL or searching the brand name, so analytics credits direct or branded search. A thank you page question is one of the few places that shows up. My [AI referral traffic statistics](/reports/ai-referral-traffic-statistics-2026) and [analytics attribution report](/reports/shopify-analytics-attribution-ai-traffic-2026) cover why.

## What actually hurts checkout completion?

Mostly things extensions can't fix. Baymard Institute's survey of US shoppers who abandoned an order (updated October 28, 2026) lists the reasons, excluding those just browsing:

| Reason | Share | Fixable without Plus? |
| --- | --- | --- |
| Extra costs too high (shipping, tax, fees) | 40% | Yes: show shipping cost or the free shipping threshold on the product page and in the cart |
| Delivery was too slow | 20% | Yes: show delivery estimates before checkout; Plus can also show them in checkout |
| Didn't trust the site with card details | 19% | Mostly: trust content on product and cart; Plus adds it at payment |
| Site wanted an account | 18% | Yes: guest checkout and Shop Pay are standard |
| Checkout too long or complicated | 17% | Yes: Shopify's checkout is already short; remove extra fields and apps |
| Website errors or crashes | 17% | Yes: remove broken scripts and test on phones |
| Returns policy not satisfactory | 13% | Yes: state it before checkout |
| Couldn't see total cost up front | 12% | Yes: subtotal plus shipping in the cart |
| Card declined | 10% | Partly: offer more payment methods |
| Not enough payment methods | 9% | Yes: wallets and installments are available on all plans |

Baymard estimates the average large ecommerce site could raise its conversion rate by 35.26% through better checkout design, and that the average US checkout shows 23.48 form elements when 12 to 14 would do. Shopify's checkout already sits near the short end of that range, which is why the biggest wins on Shopify usually come from what happens before checkout loads.

Shopify's own claims about its checkout point the same way. Its enterprise checkout page says Shopify's checkout outperforms competitors by an average of 15% and up to 36%, and that Shop Pay can lift conversion by as much as 50% compared to guest checkout. Those figures come from a study Shopify commissioned from an unnamed consulting firm, so treat them as Shopify's claims. But the practical point holds: the checkout itself is rarely the weakest step on a Shopify store. The cart, the shipping price and the product page usually are.

## Is checkout extensibility a reason to upgrade to Shopify Plus?

Only when the math works. Plus starts at $2,300 a month against $399 for Advanced on monthly billing, so the upgrade costs at least $1,901 a month more, or $22,812 a year, before any change in transaction fees. Here's what checkout changes would have to earn to cover that, at a $90 average order value:

| Monthly checkouts started | Completion rate today | Completion lift needed to cover $1,901 a month | Extra orders a month needed |
| --- | --- | --- | --- |
| 1,000 | 46% | 2.1 points | 21.1 |
| 3,000 | 46% | 0.7 points | 21.1 |
| 10,000 | 46% | 0.2 points | 21.1 |

The math: $1,901 divided by $90 is about 21.1 extra orders a month. Divide by checkouts started to get the completion lift needed. This uses revenue, not profit; at a 40% contribution margin you'd need about 2.5 times as many extra orders (about 53) to break even on profit.

At 1,000 checkouts a month, checkout extensions alone would need to lift completion by over two points just to cover the revenue gap, and more than five points to cover it on margin. That's a lot to ask of a trust badge and an add on. At 10,000 checkouts a month, the bar is low, and Plus usually earns its fee on other features anyway, such as high volume checkout and scheduled launches and discounts. For the full decision, see [is Shopify Plus worth it](/shopify-plus-worth-it).

## How do I check what my checkout is costing me?

Before spending on extensions or upgrades, find where shoppers actually leave. In Shopify Analytics, the conversion funnel shows sessions, added to cart, reached checkout and completed checkout.

| Your numbers | Likely problem | Where to fix it |
| --- | --- | --- |
| Checkout completion under about 22% (Littledata's bottom 20%) | Something is broken or shockingly expensive at checkout | Test checkout on a phone; check shipping rates and payment methods |
| Checkout completion 22% to 46% | Costs or delivery revealed too late, or trust gaps | Cart and product page messaging; shipping threshold |
| Checkout completion 46% to 66% | Normal; gains are smaller here | Express payment, trust content, Plus extensions if you're on Plus |
| Checkout completion above 66% | Top 20% | Focus upstream: add to cart rate and AOV |

Then compare the checkout numbers your ad platforms report with Shopify's orders. A sudden gap that started on August 26, 2026 points to tracking lost in the script tag sunset, not to a checkout problem.

## What I see on Shopify stores

When I take on a store, I check the path from cart to purchase on a real phone before anything else. The fixes are almost always upstream of checkout: shipping costs shown early, a free shipping threshold that matches the banner, express payment buttons visible in the cart, and a guarantee near the button. In my November 2026 scans of 599 Shopify brand stores, only 11% showed a delivery estimate on the product page and only 15% mentioned free shipping on the cart page ([cart abandonment statistics](/reports/cart-abandonment-statistics-2026)). Those are the gaps that make shoppers leave at checkout, and none of them need Plus.

The second thing I check is tracking. After the August 2026 sunset I've seen stores where purchase events stopped reaching ad platforms, so the ad algorithms were optimizing on partial data. Moving those tags to web pixels is quick work that protects every dollar of ad spend.

Across my client work, rebuilt pages average a 2.1x conversion lift, and a subscription brand I work with went from 3.8% to 5.3% conversion with no extra ad spend. Client work is under NDA; more on the [results page](/results).

## Methodology and limits

Plan capabilities and dates come from Shopify's Help Center, developer documentation and developer changelog, read on December 22 and 23, 2026. Shopify changes checkout features often, so check the linked pages before you plan work. Prices are from Shopify's pricing pages in December 2026 and exclude transaction fees and apps. Checkout completion benchmarks are Littledata's medians and percentiles for 530 Shopify stores over 90 days (September 21 to December 19, 2026). Baymard's reasons come from its survey of US online shoppers, so they reflect what shoppers say rather than tracked behavior. Shopify's checkout and Shop Pay conversion figures come from a study Shopify commissioned without a public methodology. The Plus break even table uses round numbers to show the method; your AOV, margin and traffic decide the real answer. My store percentages come from automated scans in November 2026, with client stores excluded.

## Sources

- [Shopify Help Center: checkout extensibility and checkout customization by plan](https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility)
- [Shopify developer docs: order status script tag deprecation dates](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status)
- [Shopify developer changelog: Shopify Scripts will be deprecated on June 30, 2026](https://shopify.dev/changelog/shopify-scripts-will-be-deprecated-on-june-30-2026)
- [Shopify developer docs: Shopify Functions](https://shopify.dev/docs/api/functions)
- [Shopify developer docs: checkout UI extensions](https://shopify.dev/docs/api/checkout-ui-extensions)
- [Shopify: pricing](https://www.shopify.com/pricing)
- [Shopify: Plus pricing](https://www.shopify.com/plus/pricing)
- [Shopify: enterprise checkout and Shop Pay conversion claims](https://www.shopify.com/enterprise/shopify-checkout)
- [Littledata: checkout completion and cart abandonment benchmarks, 530 Shopify stores](https://www.littledata.io/average/add-to-cart-rate-(all-devices))
- [Baymard Institute: cart abandonment rate statistics, updated October 28, 2026](https://baymard.com/lists/cart-abandonment-rate)
- [My cart abandonment statistics page](/reports/cart-abandonment-statistics-2026)
- [My AI referral traffic statistics](/reports/ai-referral-traffic-statistics-2026)
- [My Shopify analytics and AI traffic attribution report](/reports/shopify-analytics-attribution-ai-traffic-2026)
- [Is Shopify Plus worth it](/shopify-plus-worth-it)
