---
slug: /migrate-shopify-subscriptions
status: new
cluster: subscriptions
hub: /recharge-vs-skio-vs-loop
title_tag: "How to Migrate Shopify Subscriptions Without Losing Subscribers"
meta_description: "A 10 step plan for moving subscribers between Recharge, Skio, Loop, Stay AI and other Shopify apps without double charges, lost cards or a churn spike."
h1: "How to migrate Shopify subscriptions without losing subscribers"
updated: 2026-12-18
author_block: true
offer:
  headline: "Want the migration handled end to end?"
  body: "I've run 7+ subscription platform migrations, including Recharge to Stay AI. I map every plan and price, run the cutover between billing runs, rebuild your flows and product page widget, and watch the first billing cycle so nothing slips."
  cta_label: "See the Maximize Sales plan"
  cta_url: /start?offer=maximize-sales
related:
  - /recharge-vs-skio-vs-loop
  - /skio-alternatives
  - /recharge-alternatives
  - /shopify-subscriptions
  - /shopify-migration
  - /tools/subscription-calculator
faq: from_h2_questions
---

You can move subscribers between Shopify subscription apps without asking customers to re-enter their cards, as long as the move is planned around where their payment methods live. The safe order is: map every plan and price, pause billing in the old app, migrate during a gap between billing runs, test real subscriptions, rebuild your flows and widget, tell subscribers, then watch the first full billing cycle before you uninstall anything.

Want the fees at your own volume? Put your subscription revenue and order count into my [subscription app cost calculator](/tools/subscription-app-cost-calculator) to see what Recharge, Skio, Loop, Smartrr, Stay AI and Bold would each cost you a month and a year.

Most lost subscribers in a migration don't come from the data move. They come from what changes around it: a portal that looks different, emails that stop sending, a failed payment retry that was never turned back on, or a price that quietly changed.

## Do customers have to re-enter their cards?

Usually not. Apps built on Shopify's subscription contracts keep customers' saved payment methods in Shopify, so the new app can take over the contracts without new card details. Older setups that charge through Stripe, Braintree, Authorize.net or PayPal need their payment methods imported into Shopify first. Shopify's developer docs describe connecting the old gateway as a secondary gateway and linking each customer's saved method, which also avoids collecting cards again.

The exceptions are where migrations go wrong. Shopify's docs note that Stripe imports cover credit cards only and Braintree covers cards and Apple Pay, so subscribers paying another way may need to update their payment method. Find those subscribers before the move, not after their first failed charge.

## The 10 step migration plan

1. **Pick the destination on your numbers.** Compare fees at your volume, retention tools and integrations. Ask for custom quotes if you're over about $100,000 a month in subscription revenue. My [Recharge vs Skio vs Loop comparison](/recharge-vs-skio-vs-loop) has fees at three sizes.
2. **Export everything.** Every active subscription with next charge date, frequency, price, discount, product or bundle contents, prepaid balance, shipping address and notes. Keep a dated copy you never edit.
3. **Map every plan exactly.** Frequencies, discounts and prices must match one for one. Pay special attention to grandfathered prices, first order discounts that differ from recurring ones, and subscription only products.
4. **Check where payment methods live.** Shopify Payments contracts move with the subscription. Stripe, Braintree, Authorize.net and PayPal methods need importing. List subscribers whose payment type can't move.
5. **Choose the cutover window.** Look at how next charge dates are spread across the month and pick the quietest gap. Pause billing in the old app during the move so nobody gets charged twice, which Shopify's migration docs also call out.
6. **Run a test migration.** Move a handful of real subscriptions, including your own card. Charge one, skip one, swap a product, change the address, cancel one.
7. **Rebuild what sits around the data.** Product page subscribe widget, customer portal, cancel flow, failed payment retries, Klaviyo or email flows (event names usually change), loyalty, helpdesk and analytics integrations. Remove the old app's theme code so two widgets never load at once.
8. **Tell subscribers.** One short email: what's changing, that nothing is needed from them, how to log in to the new portal, and when their next order ships.
9. **Watch the first full billing cycle.** Compare expected charges against actual charges every day. Track failed payments, duplicate charges, support tickets and cancellations against your normal rate.
10. **Uninstall the old app last.** Only after a full cycle has billed cleanly and you've kept the export.

## How long does a subscription migration take?

Plan on one to two weeks for most brands. Stay AI says its process takes up to two weeks from kickoff to the post migration call. Smartrr estimates about a day for simple setups and one to two weeks for complex ones. Your own prep (mapping plans, rebuilding flows, testing) usually takes longer than the vendor's part.

## What do the subscription apps include for migration?

Every major Shopify subscription app offers migration help: Loop includes managed migration on every paid plan, Stay AI and Skio include it at no charge, and Recharge includes it on Scale.

| App | Migration help (checked Dec 2026) |
| --- | --- |
| Recharge | End to end migration support on Scale ($499/mo), not on Starter |
| Skio | Comprehensive migration included; custom builds for unusual setups |
| Loop | White glove, fully managed migration on every paid plan, no setup or migration fees |
| Stay AI | Onboarding manager, contracts cloned with no site downtime, no implementation charge |
| Smartrr | Success manager plus a migration engineer, no published fee |

Vendor help covers the data. It doesn't rebuild your product page widget, your email flows or your cancel flow, and it doesn't watch your revenue afterward. Those are on you or whoever runs your store.

## What are the most common migration mistakes?

The most common subscription migration mistakes are moving on a heavy billing day, letting prices drift, forgetting email flows, leaving failed payment retries off and leaving two subscribe widgets on the product page.

- **Moving on a heavy billing day.** Charges in flight during the move are where double charges and missed charges happen.
- **Letting prices drift.** A subscriber locked at an old price who suddenly pays the new one will cancel, and may dispute the charge.
- **Forgetting the emails.** Klaviyo flows built on the old app's events stop firing, so upcoming order reminders and win back emails go silent.
- **Leaving failed payment retries off.** Retry settings don't always carry over. Every day they're off, recoverable revenue is lost.
- **Two widgets on the product page.** Old theme code left behind can show two subscribe options, or none.
- **Switching apps to fix a conversion problem.** If few shoppers subscribe, the app is rarely the cause.

## Should you migrate at all?

Migrate when fees, features or ownership give you a real reason. Recharge buying Skio in 2026 pushed many brands to price their options, which is smart, but there's no announced shutdown of either app. If the real problem is low subscription uptake, fix the product page first. In my November 2026 check of 434 reorderable Shopify brands, 52% of those offering subscriptions had left at least one best seller with no subscribe option.

## From my work

I've run more than seven subscription platform migrations, including moving a brand from Recharge to Stay AI. The migration itself is the easy part to get right with a checklist. The revenue comes from what you fix at the same time: on one tea brand, rebuilding the subscribe option as a default selected widget above add to cart took subscription opt in from 7% to 32%.

## Sources

- [Migrate customer information to Shopify (Shopify developer docs)](https://shopify.dev/docs/apps/build/purchase-options/subscriptions/migrate-to-subscriptions-api/migrate-customer-information.md)
- [Migrating to Recharge (Recharge help center)](https://support.getrecharge.com/hc/en-us/articles/360008830853)
- [Stay AI pricing and migration FAQ](https://stay.ai/pricing)
- [Loop pricing and migration terms](https://www.loopwork.co/pricing)
- [Recharge pricing](https://getrecharge.com/pricing/)
- [Skio pricing](https://skio.com/pricing)
- [Shopify subscription benchmarks 2026 (my study)](/reports/shopify-subscription-benchmarks-2026)
