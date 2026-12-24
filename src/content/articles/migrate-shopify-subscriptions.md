---
slug: /migrate-shopify-subscriptions
status: new
cluster: subscriptions
hub: /recharge-vs-skio-vs-loop
title_tag: "Migrate Shopify Subscriptions Without Losing Subscribers"
meta_description: "Shopify says to pause billing in the old app during a move, and gateway transfers take 10+ business days. A 10 step plan to switch subscription apps safely."
h1: "How to migrate Shopify subscriptions without losing subscribers"
updated: 2026-12-23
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

You can move subscribers between Shopify subscription apps without asking customers to enter their cards again, as long as the move is planned around where their payment methods live. Shopify's developer docs describe importing saved payment methods from Stripe, Braintree, Authorize.net and PayPal by their gateway IDs, and strongly recommend pausing billing in the old app during the move to avoid charging anyone twice. Plan on one to three weeks. Smartrr quotes one to two weeks for complex programs, Skio's help center says to expect one to three weeks for a store to store move, and Recharge says a payment gateway transfer takes at least 10 business days.

The safe order is to map every plan and price, check where payment methods live, pause billing in the old app, migrate during a gap between billing runs, test real subscriptions, rebuild your flows and widget, tell subscribers, then watch the first full billing cycle before you uninstall anything.

Most lost subscribers in a migration don't come from the data move. They come from what changes around it: a portal that looks different, emails that stop sending, a failed payment retry that was never turned back on, or a price that quietly changed. This guide covers all of it, with the math on what a botched move costs.

Want the fees at your own volume first? My [subscription app cost calculator](/tools/subscription-app-cost-calculator) shows what Recharge, Skio, Loop, Smartrr, Stay AI and Bold would each cost you a month and a year.

## Key facts at a glance

| Question | Short answer | Source |
| --- | --- | --- |
| Do customers enter their cards again? | Usually not; payment methods are imported by gateway ID | Shopify developer docs |
| What must happen during the move? | Pause billing in the current app to avoid double billing | Shopify developer docs |
| Stripe imports cover | Credit cards only | Shopify developer docs |
| Braintree imports cover | Credit cards and Apple Pay; PayPal moves separately through PayPal Express | Shopify developer docs |
| Gateway transfer time | At least 10 business days | Recharge help center |
| Store to store move with Skio | 1 to 3 weeks, can't be expedited | Skio help center |
| Smartrr migration | One day for simple builds, typically 1 to 2 weeks for complex ones | Smartrr |
| What often can't move | Shop Pay payment methods (in some store to store moves), prepaid gift subscriptions | Skio help center |

## Do customers have to enter their cards again?

Usually not. Apps built on Shopify's subscription contracts store customers' payment methods with Shopify, so a new app can take over those subscriptions without new card details. Older setups that charge through Stripe, Braintree, Authorize.net or PayPal need their payment methods imported into Shopify first.

Shopify's migration guide explains how. The old processor is connected as a secondary or legacy subscription gateway, existing customers keep being charged through it, and new or updated contracts charge through Shopify Payments. Each customer's saved payment method is then attached to their Shopify customer record by its ID at the old gateway. Nobody has to type a card number again.

The exceptions are where migrations go wrong.

| Old gateway | What Shopify can import | What needs separate handling |
| --- | --- | --- |
| Stripe | Credit cards | Any other payment type; custom Stripe charge flows may cause more authorization failures |
| Braintree | Credit cards and Apple Pay | PayPal (extract and migrate through PayPal Express); Google Pay and other methods aren't supported directly |
| Authorize.net | Customer profiles, by customer profile ID and payment profile ID | Profiles without both IDs |
| PayPal Express | Billing agreements starting with "B" | Requires PayPal approval for reference transactions |

Source: Shopify developer docs, migrate customer information to Shopify.

Find the subscribers in the right hand column before the move, not after their first failed charge. Export subscriber counts by gateway and payment type, and plan a separate message for anyone who will need to update their payment method.

## What happens to payment methods when moving between Shopify stores?

Moving subscriptions from one Shopify store to another (for example, during a replatform or a brand merger) is harder than moving between apps on the same store. Skio's help center lays out the key point: the new store needs a valid payment method for every customer, and if the old store's payment data sits with Shopify Payments, the merchant has to ask Shopify Payments for a transfer first.

Skio lists what it can't move in a store to store migration: Shop Pay payment methods (it says it's unclear whether Shopify Payments can move them), prepaid gift subscriptions, and changes made in the old store after the migration. It also says it can't run multiple rounds of migration, so the cutover has to be right the first time. If you're also changing platforms or stores, see my [Shopify migration guide](/shopify-migration).

## The 10 step migration plan

| Step | What to do | What goes wrong if you skip it |
| --- | --- | --- |
| 1. Pick the destination on your numbers | Compare fees, retention tools and integrations at your volume | Moving to an app that costs more or lacks a feature you rely on |
| 2. Export everything | Every active subscription with next charge date, frequency, price, discount, contents, prepaid balance, address, notes | No way to check or roll back |
| 3. Map every plan exactly | Match frequencies, discounts and prices one for one | Price drift and cancellations |
| 4. Check where payment methods live | Count subscribers by gateway and payment type | Failed charges on unsupported types |
| 5. Choose the cutover window | Pick the quietest gap in next charge dates; pause billing in the old app | Double charges or missed charges |
| 6. Run a test migration | Move a handful of real subscriptions, including your own | Errors found by customers instead of you |
| 7. Rebuild what sits around the data | Widget, portal, cancel flow, payment retries, email flows, integrations | Silent revenue loss |
| 8. Tell subscribers | One short email about what changes | Support tickets and confused cancellations |
| 9. Watch the first full billing cycle | Compare expected and actual charges daily | Problems found weeks late |
| 10. Uninstall the old app last | Only after a clean cycle | Lost data and lost fallback |

Here is each step in more detail.

1. **Pick the destination on your numbers.** Compare fees at your volume, retention tools and integrations. Ask for custom quotes if you're over about $100,000 a month in subscription revenue. My [Recharge vs Skio vs Loop comparison](/recharge-vs-skio-vs-loop) has fees at several sizes.
2. **Export everything.** Keep a dated copy you never edit. It's your reference for every check after the move.
3. **Map every plan exactly.** Pay special attention to grandfathered prices, first order discounts that differ from recurring ones, subscription only products, and bundles. Skio's process, for example, has the merchant fill in a variant mapping file matching old variants to new variant IDs and prices.
4. **Check where payment methods live.** Shopify Payments contracts move with the subscription on the same store. Stripe, Braintree, Authorize.net and PayPal methods need importing, as covered above.
5. **Choose the cutover window.** Look at how next charge dates are spread across the month and pick the quietest gap. Shopify's docs strongly recommend pausing billing in the current app during the migration so no contract gets billed twice.
6. **Run a test migration.** Move a handful of real subscriptions, including one on your own card. Charge one, skip one, swap a product, change the address, cancel one.
7. **Rebuild what sits around the data.** Product page subscribe widget, customer portal, cancel flow, failed payment retries, Klaviyo or email flows (event names usually change), loyalty, helpdesk and analytics integrations. Remove the old app's theme code so two widgets never load at once.
8. **Tell subscribers.** One short email: what's changing, that nothing is needed from them, how to log in to the new portal, and when their next order ships.
9. **Watch the first full billing cycle.** Compare expected charges against actual charges every day. Track failed payments, duplicate charges, support tickets and cancellations against your normal rate.
10. **Uninstall the old app last.** Only after a full cycle has billed cleanly and you've kept the export. Note that some destination apps do part of this for you; Skio's help center says that after a store to store migration it disables billing in the old store, cancels the old subscriptions silently and deletes the old selling plans.

## How do I pick the cutover date?

Export next charge dates and count how many subscriptions bill on each day of the month. Most stores have clear peaks, often around the day the subscription program launched or a big promotion ran.

Here is an example for a store with 3,000 active monthly subscriptions.

| Days of the month | Subscriptions billing | Share | Fit for cutover |
| --- | --- | --- | --- |
| 1 to 5 | 780 | 26% | Avoid, heavy billing |
| 6 to 10 | 420 | 14% | Possible |
| 11 to 15 | 270 | 9% | Best window |
| 16 to 20 | 330 | 11% | Possible |
| 21 to 25 | 540 | 18% | Avoid |
| 26 to 31 | 660 | 22% | Avoid, heavy billing |

Illustrative distribution. Your own export will show where your quiet window is.

Pick the quietest stretch, pause billing in the old app the day before, migrate, run your test subscriptions, and resume billing in the new app. If a few subscriptions fall due during the pause, decide in advance whether to bill them a day late or skip them, and tell those customers.

## How long does a subscription migration take?

| Vendor or process | Timeline it states | Notes |
| --- | --- | --- |
| Smartrr | One day for simple builds; typically 1 to 2 weeks for complex programs and larger subscriber bases | Dedicated success manager and a migration engineer |
| Skio, store to store | 1 to 3 weeks; can't be expedited | Prompt replies help |
| Recharge, gateway transfer (Existing Subscriber Migration) | At least 10 business days | Scheduled charges continue; manual charges and refunds for existing customers pause during the transfer |
| Your own prep | Usually longer than the vendor's part | Mapping, rebuilding flows, testing, customer messages |

Sources: Smartrr migrations page, Skio help center, Recharge help center, December 2026.

Recharge's gateway transfer is worth understanding if you're moving off a legacy Stripe or Braintree setup. It involves submitting a request, asking the current gateway to export tokenized card data by secure transfer, having the new gateway return a file mapping old tokens to new ones, and sending that file to Recharge to update each customer's payment method. During the transfer, scheduled charges keep running, but you can't manually process or refund charges for existing customers.

## What do the subscription apps include for migration?

| App | Migration help | Price context |
| --- | --- | --- |
| Recharge | Migration support on Scale; not listed on Starter | Starter $149 a month + 1.5% + 20¢; Scale $499 + 1.25% + 20¢ |
| Skio | Migration and onboarding included on Scale | $499 a month billed annually or $599 monthly, + 1.25% + 20¢ |
| Loop | White glove migration on every paid plan, no setup, migration or onboarding fees | Starter $99 + 1%; Pro $399 + 0.75% |
| Stay AI | High touch customer success team for migration | $499 a month + 1% + 19¢ per transaction |
| Smartrr | Success manager plus a dedicated migration engineer | No per transaction fee; see its pricing page |

Sources: Recharge, Skio and Loop pricing pages, Stay AI's Shopify App Store listing and Smartrr's migrations page, December 2026.

Vendor help covers the data. It doesn't rebuild your product page widget, your email flows or your cancel flow, and it doesn't watch your revenue afterward. Those are on you or whoever runs your store.

## What does a bad migration cost?

The data move is rarely the expensive part. The churn spike afterward is. Here is the math for a store with 3,000 active subscribers on a $40 monthly order.

| Extra cancellations in the month after the move | Subscribers lost | Monthly recurring revenue lost | Revenue lost if each would have stayed 6 more months |
| --- | --- | --- | --- |
| 1% | 30 | $1,200 | $7,200 |
| 3% | 90 | $3,600 | $21,600 |
| 5% | 150 | $6,000 | $36,000 |
| 10% | 300 | $12,000 | $72,000 |

Illustrative. Six remaining months is an assumption; use your own average subscriber lifetime.

Compare that with the fee savings that usually motivate a move. At $50,000 a month in subscription revenue with a $50 order, moving from Recharge Starter (about $1,099 a month in fees) to Loop Starter (about $599) saves about $500 a month, or $6,000 a year. A botched migration that costs 3% of subscribers wipes out more than three years of those savings. The move is worth it only if it's done carefully.

Failed payments are the other quiet cost. Recurly's July 2026 benchmarks put involuntary churn (lost to failed payments) at 1.38% for ecommerce, about a third of all churn on its network. If payment retry settings don't carry over and stay off for even one billing cycle, that share climbs. Check the new app's retry schedule and dunning emails before you resume billing; my [failed payment recovery guide](/shopify-failed-payment-recovery) covers what to set.

## What are the most common migration mistakes?

| Mistake | What happens | How to prevent it |
| --- | --- | --- |
| Moving on a heavy billing day | Double charges and missed charges for subscriptions in flight | Pick the quietest window and pause billing in the old app |
| Letting prices drift | A subscriber locked at an old price pays the new one, cancels and may dispute | Map every price one for one and spot check after import |
| Forgetting the emails | Flows built on the old app's events stop firing; upcoming order reminders and win back emails go silent | Rebuild flows on the new app's event names before cutover |
| Leaving failed payment retries off | Recoverable revenue lost every day | Set the retry schedule before resuming billing |
| Two widgets on the product page | Old theme code shows two subscribe options, or none | Remove the old app's snippets and app embeds |
| Ignoring unsupported payment types | Subscribers paying with PayPal or wallets fail on their first charge | Count them by gateway and message them in advance |
| Migrating twice | Some vendors can't run repeated rounds | Test with a small batch first, then do the full move once |
| Switching apps to fix a conversion problem | Same low opt in on a new app | Fix the offer on the product page first |

## How should I tell subscribers about the move?

Keep it short and send it a few days before cutover. The goal is to prevent tickets and cancellations, not to announce a new platform.

| Part of the email | What it says |
| --- | --- |
| Subject | A plain note that their subscription is moving to a new account page, nothing needed from them |
| What's changing | The page where they manage their subscription |
| What isn't | Their products, price, schedule and payment method |
| What to do | Nothing, unless they pay with a method that can't move; then one clear link to update it |
| Next order | The date their next order ships |
| Help | A reply address that reaches a person |

Send a separate, earlier message to anyone whose payment method can't be imported, with the reason and a direct update link.

## Should I migrate at all?

Migrate when fees, features or ownership give you a real reason. Recharge bringing Skio into the company in 2026 pushed many brands to price their options, which is smart, but there's no announced shutdown of either app; my note on the [Recharge and Skio acquisition](/recharge-skio-acquisition) covers what it changes.

If the real problem is low subscription uptake, fix the product page first. In my November 2026 benchmark of 434 reorderable Shopify brands, 72% offered subscriptions, but 52% of those had left at least one best seller with no subscribe option. That gap costs more than any fee difference between apps.

## From my work

I've run more than seven subscription platform migrations, including moving a brand from Recharge to Stay AI. The migration itself is the easy part to get right with a checklist. Where I see brands lose money is in the weeks around it: email flows that stopped firing because the new app names its events differently, a cancel flow that went from offering a skip and a swap to offering nothing but cancel, and a payment retry schedule nobody turned back on.

The revenue comes from what you fix at the same time. On one tea subscription brand, I rebuilt the subscription option above add to cart and the subscribe and save opt in went from 7% to 32%. A migration is a good moment to make that kind of change, because the widget is being rebuilt anyway.

## Methodology and limits

Payment method and billing guidance comes from Shopify's developer documentation on migrating customer information, Recharge's help center article on consolidating legacy gateways, and Skio's help center article on store to store migrations, read in December 2026. Timelines are what each vendor states; your prep work comes on top. App prices come from each vendor's pricing page or Shopify App Store listing. The cutover distribution and churn cost tables are illustrative models, not client data, and the six month lifetime is an assumption. Churn figures come from Recurly's network, which covers more than Shopify brands. Vendors change processes often, so confirm each step with your destination app before you start.

## Sources

- [Shopify developer docs: migrate customer information to Shopify](https://shopify.dev/docs/apps/build/purchase-options/subscriptions/migrate-to-subscriptions-api/migrate-customer-information)
- [Shopify developer docs: about subscriptions](https://shopify.dev/docs/apps/build/purchase-options/subscriptions)
- [Recharge: consolidating legacy payment gateways before migrating existing subscribers](https://support.getrecharge.com/hc/en-us/articles/38501859457559-Consolidating-legacy-payment-gateways-before-migrating-existing-subscribers)
- [Skio: moving subscriptions between stores, important considerations](https://help.skio.com/docs/-migrations-migration-moving-subscriptions-from-store-a-on-platform-x-to-store-b-on-platform-y-important-considerations)
- [Smartrr: migrations](https://smartrr.com/migrations)
- [Stay AI on the Shopify App Store](https://apps.shopify.com/stayai-subscriptions)
- [Loop pricing and migration terms](https://loopwork.co/pricing)
- [Recharge pricing](https://getrecharge.com/pricing)
- [Skio pricing](https://skio.com/pricing)
- [Recurly: churn rate benchmarks, July 2026](https://www.recurly.com/research/churn-rate-benchmarks)
- [My Shopify subscription benchmarks, 434 reorderable brands](/reports/shopify-subscription-benchmarks-2026)
- [Recharge vs Skio vs Loop](/recharge-vs-skio-vs-loop)
- [Loop Subscriptions review](/loop-subscriptions-review)
