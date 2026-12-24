---
slug: /shopify-cart-drawer
status: new
cluster: conversion-problems
hub: /shopify-conversion-optimization
title_tag: "Shopify Cart Drawer: What Converts, With Data (2026)"
meta_description: "Only 15% of 599 Shopify brand stores mention free shipping in the cart. What a converting cart drawer shows, what to cut, app costs from $29.99, and the math."
h1: "The Shopify cart drawer: what converts and what gets in the way"
updated: 2026-12-23
author_block: true
offer:
  headline: "Cart drawer full of offers, checkouts flat?"
  body: "I rebuild the cart so it moves people to checkout: clear totals, a free shipping bar, one useful add on and express payment. Cart and checkout fixes are part of Fix the Leaks, from $1,500 a month."
  cta_label: "See Fix the Leaks"
  cta_url: /start?offer=fix-the-leaks
related:
  - /shopify-free-shipping-threshold
  - /how-to-increase-aov-shopify
  - /best-shopify-upsell-apps
  - /reports/cart-abandonment-statistics-2026
faq: from_h2_questions
---

A Shopify cart drawer converts best when it does four jobs and nothing that fights them: it confirms what was just added, shows the real total (with shipping or the distance to free shipping), offers one relevant add on, and keeps the checkout and express payment buttons within reach of a thumb. The stakes are large because the cart is where most sessions die. Littledata's 90 day benchmark of 530 Shopify stores (September 21 to December 19, 2026) puts the median cart abandonment rate at 79%, and Baymard Institute's average across 50 studies is 70.22%, with extra costs the top reason shoppers give (40%).

Most stores underuse the drawer. In my November 2026 scans of 599 Shopify brand stores, only 15% mentioned free shipping on the cart page and only 23% suggested products when the cart was empty ([cart abandonment statistics](/reports/cart-abandonment-statistics-2026)).

This page covers what to put in a drawer and why, the research behind each element, when a cart page beats a drawer, the apps that build one and what they cost, how to keep the drawer from slowing the store down, and the math on what a better drawer is worth at your traffic.

## Key numbers at a glance

| Metric | Figure | Source |
| --- | --- | --- |
| Median Shopify cart abandonment (sessions that added to cart and didn't buy) | 79% | Littledata, 530 stores, Sep 21 to Dec 19, 2026 |
| Best 20% of Shopify stores, cart abandonment | 63% | Littledata |
| Median Shopify add to cart rate | 7.0% | Littledata |
| Median Shopify checkout completion | 46% (top 20%: 66%) | Littledata |
| Average documented cart abandonment, all ecommerce | 70.22% | Baymard Institute, 50 studies, updated Oct 28, 2026 |
| US shoppers who abandoned over extra costs | 40% | Baymard Institute |
| Shoppers who couldn't see the total cost up front | 12% | Baymard Institute |
| Shop Pay conversion lift vs guest checkout, as claimed by Shopify | Up to 50% | Shopify, citing an April 2023 consulting study |
| Shopify brand stores mentioning free shipping on the cart page | 15% of 599 | My scans, November 2026 |
| Shopify brand stores suggesting products in an empty cart | 23% of 599 | My scans, November 2026 |

The gap between the median store (79% abandonment) and the best 20% (63%) is the opportunity. Out of every 100 sessions that add to cart, a median store turns 21 into orders and a top store turns 37 into orders. Not all of that gap lives in the drawer, but the drawer is the first screen every one of those shoppers sees after they decide they want something.

## What should a Shopify cart drawer include?

Seven elements, in roughly this order from top to bottom. Each one answers a question the shopper has at that moment, and each one maps to a reason shoppers give for leaving.

| Element | What it answers | Evidence behind it |
| --- | --- | --- |
| Confirmation of the item, variant, price and quantity | "Did it add the right thing?" | Nielsen Norman Group recommends showing image, name, price, quantity and selected options, in feedback that doesn't disappear on its own |
| Free shipping progress ("You're $12 away from free shipping") | "Will shipping cost me more?" | Extra costs are the top abandonment reason at 40% (Baymard) |
| Subtotal, with shipping stated or the threshold met | "What will I actually pay?" | 12% abandoned because they couldn't see or calculate the total up front (Baymard) |
| One add on that completes the order | "Do I need anything else for this to work?" | Raises order value without a decision overload; see the upsell section below |
| A guarantee or returns line near the button | "What if it doesn't work for me?" | 13% abandoned over an unsatisfactory returns policy; 19% didn't trust the site with card details (Baymard) |
| Checkout button plus express payment buttons | "How fast can I finish?" | 18% left because the site wanted an account; 17% because checkout was too long (Baymard) |
| A useful empty state | "Now what?" | Shopify's own theme settings let the drawer show a featured collection when empty; only 23% of brand stores I scanned do anything similar |

Two details matter more than they look. First, the confirmation has to stay put. Nielsen Norman Group's research on cart feedback warns against "disappearing overlays that quickly fade from view" and recommends feedback that does not disappear on its own. A drawer that slides open and stays open until the shopper closes it meets that standard; a toast that vanishes after three seconds does not.

Second, the order of the elements matters on a phone. On a 390 pixel wide screen, a drawer can show the item, a progress bar and maybe one add on before the fold. If the checkout button sits below three carousels, a shopper has to scroll past offers to pay you. Pin the subtotal and checkout button to the bottom of the drawer so they are always visible.

## Should I use a cart drawer or a cart page?

Shopify's theme settings offer three cart styles: "a drawer, a page, or a pop-up notification." Shopify's help center puts the tradeoff plainly: to keep the customer on the product page, use the drawer or the pop up notification; to send them to the cart, use the page.

| Cart style | Best for | Weak spots | What to measure |
| --- | --- | --- | --- |
| Drawer (slides in from the side) | Stores where shoppers often buy two or more items, stores with a free shipping threshold above the typical item price, bundles and refills | Gets crowded fast when apps inject widgets; can slow interaction on mobile | Checkout starts per add to cart, items per order |
| Cart page (full page) | High priced or considered products, carts with many line items, B2B or wholesale order forms | Takes shoppers off the page they were browsing; one extra page load | Cart page exit rate, checkout starts |
| Pop up notification (small confirmation) | Single product stores and stores where most orders are one item | Easy to miss; little room for shipping progress or trust lines | Checkout starts per add to cart |
| Skip the cart (dynamic checkout buttons on the product page) | One product orders on mobile | Bypasses bundles, free shipping progress and subscription offers that live in the cart | Conversion rate and AOV together |

Nielsen Norman Group's guidance lines up with this. It recommends an interstitial or page style confirmation for sites where users buy only one or two items per session, and nonmodal overlays that don't block the page for sites where shoppers keep browsing.

In my client work, the drawer wins for most DTC brands I see (supplements, skincare, food, pet), because those stores make money on second items: a refill, a travel size, a second flavor. Single hero product stores and stores selling furniture or other big ticket items often do better with a lighter confirmation and a straight path to checkout. If you can't tell which group you're in, test it; keep the version with the higher checkout start rate per add to cart, and check that AOV didn't fall.

## Why do shoppers abandon in the cart, and what can the drawer fix?

Baymard Institute asks US online shoppers who abandoned an order in the past three months why they left. Excluding the 42% who were just browsing, these are the reasons, and the drawer can address most of them before checkout even loads.

| Reason for abandoning (Baymard, US shoppers) | Share | What the drawer can do |
| --- | --- | --- |
| Extra costs too high (shipping, tax, fees) | 40% | Show shipping cost or the free shipping threshold and progress |
| Delivery was too slow | 20% | Add an estimated delivery date or "ships today if ordered by 2pm" line |
| Didn't trust the site with card details | 19% | Recognizable payment buttons, reviews count, secure checkout line |
| Site wanted an account | 18% | Express checkout buttons; never ask for login in the cart |
| Checkout too long or complicated | 17% | One clear checkout button; express pay for returning Shop Pay users |
| Site had errors or crashed | 17% | Fewer apps injecting scripts; test on real phones after every app change |
| Returns policy not satisfactory | 13% | One line with your returns window next to the button |
| Couldn't see or calculate total cost up front | 12% | Subtotal plus shipping status at all times |
| Card declined | 10% | Offer more than one payment method |
| Not enough payment methods | 9% | Shop Pay, PayPal, Apple Pay and installments shown before checkout |

Source: Baymard Institute, cart abandonment rate statistics, updated October 28, 2026.

Baymard also estimates that the average large ecommerce site can gain a 35.26% increase in conversion rate through better checkout design alone. Most of the reasons above get a first answer in the drawer, which is why I treat the drawer as the first screen of checkout, not the last screen of browsing.

## How many upsells should a cart drawer have?

One, sometimes two. The drawer's job is to move a shopper who already decided toward paying. Every extra widget is a new decision, a new image to load and a new chance for the checkout button to slide below the fold.

What works is an add on that completes the order rather than a second shopping trip:

- A refill, travel size or sample of what's already in the cart.
- An accessory the product needs (a case, a scoop, a filter).
- The item that closes the gap to free shipping, priced near that gap.

What usually hurts:

- Three or four "you may also like" carousels stacked above the checkout button.
- Recommendations of products from a different category than the cart.
- Upsells priced far above the cart's value.

Nielsen Norman Group flags a related problem: upsell promotions shown near cart feedback can be mistaken for cart contents. If a shopper has to work out which products they actually added, you've made the drawer harder to use.

The math on a single good add on is simple. Suppose 1,000 shoppers open the drawer each month, 8% add a $15 refill, and the add on doesn't change how many check out. That's 80 extra items and $1,200 more revenue a month, or $14,400 a year, from one well chosen product. If a carousel of six products pushes checkout starts down by even two points, it can cost more than it earns. That's why upsell changes need to be measured on revenue per session, not on how many upsell clicks they get. More on upsell tools in [Rebuy vs AfterSell vs Zipify](/rebuy-vs-aftersell-vs-zipify) and the [best Shopify upsell apps](/best-shopify-upsell-apps).

## Should the cart drawer have a discount code field?

Usually not as an open text box. Baymard's guideline on promotional fields says they "are distracting and encourage some users to leave the checkout process to hunt for coupons off-site." Nielsen Norman Group's research on applying discounts found the same behavior: an open coupon field signals that a deal exists, and users without one often leave to search for it or abandon.

Shopify checkout already has a discount field, so the drawer doesn't need one. If you run promotions, follow NN/g's recommendations:

| Situation | What to show in the drawer |
| --- | --- |
| No active promotion | No coupon field at all; let checkout handle codes |
| Sitewide sale running | Apply it automatically and show the savings on the line item |
| Email signup code (for example 10% off) | Apply through the link in the email so the shopper never types it |
| Influencer or affiliate codes | A small "Have a code?" text link, not an open field |

The coupon hunt also leaks margin. A shopper who leaves to search often lands on a coupon site and comes back with a code meant for someone else.

## Should express checkout buttons go in the cart drawer?

For most Shopify stores, yes, below the main checkout button. Shopify says Shop Pay can lift conversion by as much as 50% compared to guest checkout, outperforms other accelerated checkouts by at least 10%, and that its presence alone can increase lower funnel conversion by 5%. Shopify's enterprise checkout page also describes Shop Pay as a 4x faster checkout than guest checkout.

Read those numbers with care. They come from a study Shopify commissioned from an unnamed "Big Three" consulting firm, completed in April 2023, and Shopify publishes no methodology beyond that. "Up to 50%" is a ceiling, not an average. What the claims do support is the direction: returning Shop Pay users skip typing an address and card, which removes two of Baymard's top reasons for leaving (forced accounts and long checkouts).

The tradeoff to watch is on the product page, not in the drawer. In my November 2026 scan of 596 product pages, 43% showed dynamic checkout buttons like Shop Pay or Buy it now next to add to cart ([product page buy box study](/reports/shopify-product-page-buy-box-2026)). Those buttons skip the cart, which means they also skip free shipping progress, bundles and subscription offers. Putting express buttons in the drawer gets most of the speed without giving up the cart.

## How should the free shipping progress bar work?

The progress bar is the single highest value element in most drawers because it answers the number one reason for abandoning (extra costs) and gives the shopper a reason to add one more item. Three rules:

1. **Show the remaining amount, not just the threshold.** "You're $12 away from free shipping" is a task. "Free shipping over $60" is a policy.
2. **Make the threshold reachable with one more item.** If your typical product costs $30 and the threshold is $100, most shoppers need two or three more items and give up. In my scan of 153 Shopify homepages, 92 showed a free shipping threshold, the typical one was $60, about 2 times the typical product price, and $50 was the most common single threshold ([tech stack report](/reports/shopify-tech-stack-report-2026)).
3. **Match the banner, the drawer and the policy.** In my check of 107 brand stores, 33 advertised a free shipping threshold in the announcement bar but only 12 of their shipping policies stated the same threshold ([store benchmarks](/reports/shopify-store-benchmarks-2026)). If the drawer says $50 and checkout charges shipping at $55, you've created the surprise cost the bar was meant to prevent.

Setting the number itself is a margin decision. The full method, with the math on shipping cost, AOV and the order mix, is in [how to set a Shopify free shipping threshold](/shopify-free-shipping-threshold), and the [free shipping calculator](/tools/free-shipping-calculator) runs it for your store.

## Which apps build a Shopify cart drawer, and what do they cost?

Most current Shopify themes include a drawer, including Shopify's own free themes, so start there. An app makes sense when you need tiered rewards, rules based add ons or A/B testing inside the cart.

| Option | Price (USD, checked December 2026) | Cart features | Rating on Shopify App Store |
| --- | --- | --- | --- |
| Theme's built in drawer | Included with the theme | Drawer, page or pop up; featured collection when empty; cart note | n/a |
| UpCart | $29.99 a month up to 200 orders, $34.99 for 201 to 500, $54.99 for 501 to 1,000 | Slide cart, free shipping bar, upsells, add ons, rewards, custom HTML and CSS | 4.8 from 974 reviews |
| Rebuy, Cart and Merchandise plan | From $45 a month, scales with orders | Smart Cart with tiered progress bar, upsell and cross sell widgets, bundles | 4.8 from 861 reviews |
| AfterSell, Pre Purchase plan | $59.99 a month ($79.99 Complete) | Cart drawer, rewards bars, free gifts, upsells, A/B testing | 4.9 from 1,144 reviews |

Prices come from each app's Shopify App Store listing. Order based tiers mean the cost climbs as you grow, so check where your monthly orders fall before comparing.

My rule for choosing: if all you need is a progress bar and one add on, a theme drawer with a small custom section is lighter and cheaper than any app. If you sell many SKUs and want recommendations that change by cart contents, an app earns its fee, as long as you remove the theme's own drawer so two carts aren't loading.

## Does a cart drawer slow down a Shopify store?

It can, and the cost shows up when the shopper taps add to cart. Google's Interaction to Next Paint (INP) metric measures how long a page takes to respond to clicks and taps across the whole visit. Google rates an INP at or below 200 milliseconds as good, above 200 up to 500 as needing improvement, and above 500 as poor, measured at the 75th percentile of real visits.

A drawer that has to wait on three apps before it can open is exactly the kind of interaction INP catches. The usual causes I find:

- Two cart systems on one store: the theme's drawer and an app's drawer both listening for add to cart.
- Upsell, rewards, gift wrap and subscription widgets each fetching their own data when the drawer opens.
- Large unoptimized product images in the recommendation carousel.
- Review and loyalty scripts loading on every page whether the cart is open or not.

The fix is usually subtraction. One cart system, one recommendation request, small images, and scripts that load only when needed. My guide to [Shopify speed optimization](/shopify-speed-optimization) covers the rest.

## What is a better cart drawer worth?

Here is the math for a store with 50,000 sessions a month, the median add to cart rate of 7.0% and a $70 average order value.

| Scenario | Sessions adding to cart | Cart to order rate | Orders a month | Revenue a month |
| --- | --- | --- | --- | --- |
| Median store (79% cart abandonment) | 3,500 | 21% | 735 | $51,450 |
| Two points better (77% abandonment) | 3,500 | 23% | 805 | $56,350 |
| Five points better (74% abandonment) | 3,500 | 26% | 910 | $63,700 |
| Best 20% level (63% abandonment) | 3,500 | 37% | 1,295 | $90,650 |

A two point improvement in cart to order rate is worth $4,900 a month, about $58,800 a year, from the same traffic. Five points is worth $12,250 a month. Add a modest lift in AOV from a well placed add on and the gains stack, because both numbers multiply into revenue per session. My [conversion revenue calculator](/tools/conversion-revenue-calculator) runs the same math with your numbers.

The drawer alone won't take a median store to the top 20%. Product pages, shipping costs and checkout all feed that number. But it is one of the cheapest places to start, because it's one component, it's seen by every buyer, and changes can be tested in days.

## Mobile cart drawer checklist

| Check | Pass looks like |
| --- | --- |
| Drawer opens after add to cart | Opens in well under half a second on a mid range phone |
| Checkout button | Pinned to the bottom, visible without scrolling |
| Subtotal | Always visible next to the checkout button |
| Shipping | Shows the remaining amount to free shipping, or the cost |
| Add on | One relevant product, sized so it doesn't push checkout off screen |
| Express payment | Shop Pay and other wallets below the main button |
| Trust line | Returns window or guarantee in one short line |
| Empty state | Best sellers or a featured collection, not a blank panel |
| Close control | Large enough to tap, plus tap outside to close |
| Quantity and remove | Buttons big enough for a thumb, no tiny "x" links |
| No popups on top | Email capture and rewards popups suppressed while the drawer is open |

## How do I test a cart drawer change?

Test the drawer on the metric it affects, not on clicks. The right primary metric is revenue per session or orders per session, with checkout starts per add to cart and AOV as the diagnostics.

A few practical points:

1. **Change one thing at a time** when the traffic is small. A store with 20,000 monthly sessions and 1,400 add to carts can detect a large change in a few weeks, not a subtle one.
2. **Run full weeks.** Weekend shoppers behave differently, so test in seven day blocks.
3. **Watch for side effects.** A progress bar that lifts AOV but drops conversion can still win or lose; revenue per session settles it.
4. **Recheck speed after every app change.** A new widget can quietly add delay to every add to cart.

In my client work, winning tests average a 14% lift, and rebuilt pages average a 2.1x conversion lift. Not every cart test wins; the point of testing is that you find out which ones do before you commit to them. The [A/B testing tools report](/reports/shopify-ab-testing-tools-2026) covers what brands use.

## What I see on Shopify stores

The pattern in my scans is that stores build the drawer once, when they install a theme or an app, and then add widgets over the years without taking any away. By the time I look at it, the drawer has a rewards widget, a gift wrap toggle, two recommendation rows, a coupon field and a note box, and the checkout button sits below the fold on a phone.

The fixes I make most often are the boring ones. I remove the coupon field, cut recommendations to one, add the free shipping progress and a returns line, and make sure the drawer matches what the announcement bar and shipping policy promise. Then I test. Cart fixes are some of the fastest wins on a store. On one skincare client, a sample month of my work lifted AOV from $58 to $64 while conversion rose from 2.1% to 3.2%. A subscription brand I work with went from 3.8% to 5.3% conversion with no extra ad spend, and a tea subscription brand's subscribe and save opt in went from 7% to 32% after I rebuilt the subscription option above add to cart. Those came from whole funnel work, not the drawer alone, but the drawer is always part of it. Client work is under NDA; more on the [results page](/results).

## Methodology and limits

The benchmarks on this page come from published sources I opened on December 23, 2026. Littledata's figures cover 530 Shopify stores sending data to GA4 over 90 days (September 21 to December 19, 2026); its add to cart rate includes only stores that track add to cart events. Baymard's 70.22% is an unweighted average of 50 published studies from 2006 to 2025, and its abandonment reasons come from its own survey of US online shoppers, so they describe what shoppers say, not what they do. Shopify's Shop Pay figures come from a study Shopify commissioned, with no public methodology, so I present them as Shopify's claims. App prices are from Shopify App Store listings in December 2026 and change often.

My own store percentages (15% mentioning free shipping in the cart, 23% with an empty cart suggestion, 43% with dynamic checkout buttons) come from automated scans of Shopify brand stores in November 2026, with client stores excluded. Automated checks show whether something is present in the page code, not how well it works, and some carts load content only after a click, so these are lower bounds. The worked example uses round numbers to show the method, not a forecast for any store.

## Sources

- [Littledata: add to cart rate, checkout completion and cart abandonment benchmarks, 530 Shopify stores, Sep 21 to Dec 19, 2026](https://www.littledata.io/average/add-to-cart-rate-(all-devices))
- [Littledata: ecommerce conversion rate benchmark, 530 Shopify stores](https://www.littledata.io/average/ecommerce-conversion-rate-(all-devices))
- [Baymard Institute: cart abandonment rate statistics, updated October 28, 2026](https://baymard.com/lists/cart-abandonment-rate)
- [Baymard Institute: how to display promotional fields](https://baymard.com/guidelines/615-how-to-display-promotional-fields)
- [Baymard Institute: added to cart confirmation design examples](https://www.baymard.com/ecommerce-design-examples/added-to-cart-confirmation)
- [Nielsen Norman Group: adding an item to a shopping cart, provide clear, persistent feedback (2018)](https://www.nngroup.com/articles/cart-feedback/)
- [Nielsen Norman Group: applying discounts and promotions on ecommerce websites (2019)](https://www.nngroup.com/articles/applying-discounts/)
- [Shopify Help Center: theme settings, cart](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/theme-settings)
- [Shopify: Shop Pay conversion claims](https://www.shopify.com/blog/shop-pay)
- [Shopify: enterprise checkout page](https://www.shopify.com/enterprise/shopify-checkout)
- [web.dev: Interaction to Next Paint (INP)](https://web.dev/articles/inp)
- [Shopify App Store: UpCart](https://apps.shopify.com/upcart-cart-builder)
- [Shopify App Store: Rebuy](https://apps.shopify.com/rebuy)
- [Shopify App Store: AfterSell](https://apps.shopify.com/aftersell)
- [My cart abandonment statistics page, with my scans of 599 stores](/reports/cart-abandonment-statistics-2026)
- [My product page buy box study, 596 pages](/reports/shopify-product-page-buy-box-2026)
- [My Shopify tech stack report](/reports/shopify-tech-stack-report-2026)
- [My Shopify store benchmarks](/reports/shopify-store-benchmarks-2026)
