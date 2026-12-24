---
slug: /shopify-failed-payment-recovery
status: new
cluster: subscriptions
hub: /best-shopify-subscription-apps
title_tag: "Shopify Failed Payment Recovery: Settings That Save Subs"
meta_description: "About 7% of subscription charges fail on the first try, and only 53% of failed monthly payments get recovered. The retry, dunning and card update settings that fix it."
h1: "Failed payment recovery for Shopify subscriptions: the settings that keep subscribers"
updated: 2026-12-23
author_block: true
offer:
  headline: "Losing subscribers you never meant to lose?"
  body: "I audit retry settings, dunning emails and card update flows, then fix what's leaking. Across the subscription programs I've worked on, subscriber churn fell 22% on average."
  cta_label: "See Fix the Leaks"
  cta_url: /start?offer=fix-the-leaks
related:
  - /best-shopify-subscription-apps
  - /recharge-vs-skio-vs-loop
  - /migrate-shopify-subscriptions
  - /klaviyo-emails-going-to-spam
faq: from_h2_questions
---

Failed payments are the quietest way to lose subscribers: the customer didn't cancel, their card did. Recharge says about 7% of recurring charges fail on the first attempt, and Recurly's 2026 State of Subscriptions data (2,200 businesses, 76 million subscribers) shows only 53% of failed monthly payments are ever recovered. Recurly estimates that this kind of involuntary churn makes up 20% to 40% of all subscription churn. Recovering more comes down to four settings in your subscription app: smart retries spread over about two weeks, dunning emails and texts with a one tap card update, a fallback that pauses or skips instead of cancelling, and account updater support so expired cards refresh on their own.

Every major Shopify subscription app has these tools. Most brands never check how they're set, and the defaults are rarely the best choice for a consumer subscription.

This page covers how much failed payments cost, why cards fail, what each setting does, how Recharge, Skio and Loop handle recovery, a worked example of what better recovery is worth, and the checklist I use when I audit a subscription program.

## Key numbers at a glance

| Statistic | Figure | Source |
| --- | --- | --- |
| Recurring charges that fail on the first attempt | About 7% | Recharge |
| Failed monthly payments that are recovered | 53% | Recurly, 76 million subscribers (Jan 2026) |
| Failed annual renewals that are recovered | About 23% | Recurly |
| Involuntary churn as a share of total churn | An estimated 20% to 40% | Recurly (April 2026) |
| Recovered transactions that happen within 10 days of failure | 90% | Recurly network data |
| Recovery lift from optimized retries in one retailer analysis | About 53% to 71% | Recurly |
| Failed payments recovered automatically, without customer action | About 15% on average | Skio help center |
| Stripe's default Smart Retries policy for new accounts | Up to 8 retries within 2 weeks | Stripe documentation |
| Recharge's recovery claim | "Up to 88%" of failed payments | Recharge pricing page (a best case from one customer) |

The gap between 53% and 71% recovery is the whole opportunity in one line. On a subscription program of any size, those 18 points are subscribers who wanted to stay.

## How much revenue do failed payments cost?

More than most brands assume, because each failed payment that isn't recovered usually ends a subscription, not just one order.

Here's the math on a program with 2,500 active monthly subscribers, a $45 order value and an average of six more orders left in a typical subscriber's life:

| Recovery rate | Failed charges a month (7%) | Recovered | Subscribers lost | Future revenue lost a month |
| --- | --- | --- | --- | --- |
| 53% (Recurly's monthly average) | 175 | 92.75 | 82.25 | $22,208 |
| 71% (Recurly's optimized example) | 175 | 124.25 | 50.75 | $13,703 |
| Difference | | 31.5 more saved | 31.5 fewer lost | $8,505 a month |

The math: 2,500 × 7% = 175 failed charges a month. Each lost subscriber takes 6 × $45 = $270 of future revenue with them. Moving recovery from 53% to 71% saves 31.5 subscribers a month, or $8,505 of future revenue every month, about $102,000 a year. The 7%, 53% and 71% come from Recharge and Recurly; the subscriber count, order value and remaining orders are assumptions, so replace them with your own.

To get your own number, look in your subscription app's analytics for failed charges in the last 90 days and how many were recovered. Multiply the unrecovered ones by your average remaining subscriber value. For most subscription brands that number is larger than the app's monthly fee. My [subscription calculator](/tools/subscription-calculator) helps with the lifetime value side.

## Why do subscription payments fail?

Cards fail for reasons that fall into two groups, and they need different treatment.

| Type | Common causes | Can a retry fix it? | What does fix it |
| --- | --- | --- | --- |
| Soft decline | Insufficient funds, temporary hold, generic "do not honor," issuer risk checks | Often, on a later day | Smart retry timing |
| Expired or replaced card | Card expired, reissued after fraud, new card number | No | Account updater, or the customer updating the card |
| Hard decline | Lost or stolen card, incorrect number, authorization revoked | No | A new payment method from the customer |
| Authentication required | Bank wants the customer to confirm (common in Europe) | No | Customer confirms through a link |

Stripe's documentation lists the hard decline codes it won't retry, including `lost_card`, `stolen_card`, `incorrect_number`, `revocation_of_authorization` and `authentication_required`. For those, retries are pointless until the customer adds a new card, which is why dunning messages matter as much as retry logic.

Recurly's research across more than 1,300 subscription businesses (2018) found the top decline reasons included temporary holds, insufficient funds, generic declines and invalid card numbers, and that the first three each had recovery rates over 45%, while invalid card numbers recovered at just over 20%. Soft declines recover; hard ones need the customer.

## What retry schedule should a Shopify subscription use?

Several retries spread over one to two weeks, timed smartly if your app supports it, not all on day one. The published guidance lines up:

| Source | Recommended or default schedule |
| --- | --- |
| Stripe Smart Retries | Default for new accounts: up to 8 retries within 2 weeks, timed by AI |
| Skio | Suggested first phase: a 3 day retry interval and 7 retry attempts, across multiple phases |
| Recurly | 90% of recovered transactions happen within the first 10 days of a failure |
| Loop | Retry count and interval set by the merchant; Loop recommends pausing rather than cancelling after the last retry |

Why spread retries out: insufficient funds clears on payday, temporary holds lift after a day or two, and issuer risk checks often pass on a second attempt. Recurly reports that one failure code "succeeds 18% of the time when retried on a Tuesday," which is the kind of pattern smart retry models learn. Firing every retry in the first 24 hours wastes attempts on the days least likely to succeed.

Why not retry for months: Recurly's data shows 90% of recoveries happen in the first 10 days. Past about two weeks, the customer's card has usually changed for good, and repeated declines can hurt your standing with card networks.

## What should dunning emails and texts say?

Dunning messages are the reminders a customer gets when a payment fails. They matter because hard declines and expired cards can only be fixed by the customer, and Skio's help center notes that only about 15% of failed payments are recovered automatically without customer action.

| Message | When | What it should include |
| --- | --- | --- |
| First notice | Soon after the first failure, or after the first retries, depending on your app's advice | Plain subject line ("Your order didn't go through"), what's in the order, one button to update the card |
| Reminder | Midway through the retry window | The same link, a reminder of what they'll miss, the next ship date |
| Final notice | One to two days before the subscription pauses or cancels | Clear deadline, the one tap link, and an option to skip or pause instead |
| Card expiry warning | Before a saved card expires | A link to update the card before anything fails |

Skio suggests notifying customers through Klaviyo only after the first two retry phases, so soft declines get a chance to clear on their own without bothering the customer. Recharge lets merchants customize notification copy and branding and A/B test versions. Whichever app you use, the link has to open straight to the payment update screen, logged in, on a phone. Every extra login step loses customers.

Dunning only works if it reaches the inbox. If your failed payment emails send from your email platform, make sure the sending domain is authenticated and your spam complaint rate is low. More in [why Klaviyo emails go to spam](/klaviyo-emails-going-to-spam).

## Should a failed subscription cancel, pause or skip?

Pause or skip, almost always. Cancelling at the end of the retry window turns a temporary card problem into a lost customer who has to sign up again.

| Option | What happens | When to use it |
| --- | --- | --- |
| Skip the order | The failed cycle is skipped and the subscription stays active until the next billing date | Short term card problems; keeps the subscriber in the program |
| Pause | Subscription is on hold until the customer or the merchant resumes it | Loop's recommended default for most merchants |
| Cancel | Subscription ends; customer must sign up again | Rarely; only when you're sure the customer is gone |

Loop's help center puts it directly: "For most merchants, Pause subscription is the best default." Stripe offers the same choices for its own subscriptions (cancel, mark unpaid, leave past due, or pause). Recurly's subscriber research supports the reasoning: 38% of consumers prefer pausing over canceling. A paused subscriber who updates their card next month comes back with one tap.

## What is an account updater, and does it help?

An account updater refreshes saved card details automatically when a bank issues a new card number or expiry date. Visa's version, Visa Account Updater, works like this: issuers send updates when a cardholder's account changes, and enrolled merchants (through their payment processor) ask about cards they bill regularly. The service returns updated card numbers or expiry dates, or tells the merchant the account is closed or to contact the cardholder.

For a subscription brand, this fixes the expired card problem before it becomes a failed payment. Whether you get it depends on your payment processor and subscription app rather than a setting you turn on yourself, so ask your app's support whether account updater is active for your store's cards. It's one of the cheapest recoveries there is, because the customer never sees a failure at all.

## How do Recharge, Skio and Loop handle failed payments?

| App | Price (Dec 2026) | Failed payment tools | Notes from their docs |
| --- | --- | --- | --- |
| Recharge | Starter $149 a month + 1.50% + 20¢; Scale $499 a month + 1.25% + 20¢ | Failed Payment Recovery on all plans: AI powered retries and smart notifications | Claims "up to 88%" recovery (one customer's result) and up to 23% more recoveries than alternatives (unnamed); ML trained on 1.3 million daily transactions across 20,000+ brands |
| Skio | Scale $599 a month + 1.25% + 20¢ | Smart Payment Recovery with phased retry campaigns | Suggests 3 day intervals and 7 attempts in a first phase; sends failure events to Klaviyo for messaging |
| Loop | Starter $99 a month + 1% + 15¢ per loyalty order; Pro $399 a month | "Advanced payment recovery campaigns" listed on Starter | Merchant sets retries; pause, skip or cancel after final failure; backup card option |

Prices come from each app's pricing page or Shopify App Store listing. Comparisons of the apps overall: [Recharge vs Skio vs Loop](/recharge-vs-skio-vs-loop), [best Shopify subscription apps](/best-shopify-subscription-apps), and the [Recharge pricing](/recharge-pricing) breakdown.

Read every vendor recovery claim with care. Recharge's 88% comes from one customer's case study and is labeled "up to." Recurly's 53% is an average across a huge network, and its 71% is one enterprise retailer's optimized result. Your own baseline is the number that matters, and it's in your app's analytics.

## What are the failed payment settings to check?

This is the checklist I run on every subscription program I audit.

| Setting | What good looks like | Common mistake |
| --- | --- | --- |
| Retry schedule | Several retries over one to two weeks | All retries in the first 48 hours |
| Retry timing | Smart or AI timing if offered | Fixed intervals ignoring paydays |
| Hard declines | Stop retrying; go straight to customer messaging | Retrying a stolen card eight times |
| First dunning message | Clear subject, one tap card update link, mobile tested | Link goes to a login page |
| Final notice | Deadline plus skip or pause options | Silent cancellation |
| End of retries | Pause or skip | Cancel |
| Card expiry warning | Sent before the card expires | Not set up |
| Account updater | Confirmed active with the processor | Never asked about |
| Backup payment method | Offered where the app supports it | Not offered |
| Deliverability | Authenticated sending domain, low spam rate | Dunning emails landing in spam |
| Reporting | Monthly failed, recovered and lost counts and revenue | Nobody looks at it |

## How do you measure failed payment recovery?

Track four numbers every month, from your subscription app's analytics or an export of charges:

| Metric | How to calculate it | What it tells you |
| --- | --- | --- |
| First attempt failure rate | Failed first charges ÷ all scheduled charges | Whether your card data is healthy; compare with Recharge's 7% |
| Recovery rate | Failed charges later paid ÷ all failed charges | How well retries and dunning work; compare with Recurly's 53% |
| Days to recovery | Median days from first failure to successful charge | Whether your retry window is the right length; Recurly finds 90% recover within 10 days |
| Involuntary churn | Subscriptions ended by payment failure ÷ active subscriptions | The leak in subscriber terms, separate from customers who chose to cancel |

Look at the recovery rate by decline type if your app shows it. A low recovery rate on soft declines points at retry timing. A low rate on expired and hard declines points at dunning messages, the card update flow, or the account updater. Change one thing at a time and compare the same months, since failure rates rise around the holidays and when banks reissue cards after fraud events.

## What I see in subscription audits

Failed payment settings are one of the first things I check on a subscription store, because they're almost never tuned. The pattern I see most is a store that cancels after the final retry, sends one generic email from the app's default template, and has no card expiry reminder at all. Fixing those is quick work, and it protects every subscriber the brand already paid to acquire.

Across the subscription programs I've worked on, subscriber churn fell 22% on average. Recovery is one part of keeping subscribers. The other parts are the cancel flow and the subscribe offer itself. A tea subscription brand saw its subscribe and save opt in go from 7% to 32% after I rebuilt the subscription option above add to cart, and a subscription brand went from 3.8% to 5.3% conversion with no extra ad spend. Client work is under NDA; more on the [results page](/results). For the wider picture, see my [subscription ecommerce statistics](/reports/subscription-ecommerce-statistics-2026) and [Shopify subscription benchmarks](/reports/shopify-subscription-benchmarks-2026).

## Methodology and limits

Figures come from pages I opened on December 22 and 23, 2026. Recharge's 7% first attempt failure rate and its recovery claims are vendor figures from its own customers; the 88% is a single customer's best case. Recurly's 53% and 23% recovery rates come from its 2026 State of Subscriptions data (2,200 businesses, 76 million subscribers), which skews toward software and media rather than physical goods; its 20% to 40% involuntary churn share is an estimate given without a separate source; and its decline reason findings date from 2018. Skio's 15% automatic recovery is an average from its help center. Stripe's defaults apply to Stripe Billing, which most Shopify subscription apps don't use directly, but they show what a large payments company treats as a sensible schedule. App prices are from pricing pages and Shopify App Store listings in December 2026. The worked example uses assumed subscriber counts and lifetime values to show the method.

## Sources

- [Recharge: failed payments, what they are and how to solve them (7% first attempt failure)](https://getrecharge.com/blog/failed-payments-what-they-are-and-how-to-solve-them/)
- [Recharge: Failed Payment Recovery product page](https://getrecharge.com/products/retain/failed-payment-recovery/)
- [Recharge: pricing](https://getrecharge.com/pricing)
- [Recurly: analyzing trends of 76 million subscribers, January 14, 2026](https://recurly.com/blog/analyzing-trends-of-76-million-subscribers/)
- [Recurly: a data based failed payment recovery strategy, April 30, 2026](https://recurly.com/blog/failed-payment-recovery-data-based-strategy/)
- [Recurly: top payment decline reasons, 2018](https://recurly.com/blog/subscription-benchmarks-top-payment-decline-reasons/)
- [Stripe: automate payment retries (Smart Retries)](https://docs.stripe.com/billing/revenue-recovery/smart-retries)
- [Visa: Visa Account Updater overview](https://developer.visa.com/capabilities/vau/overview)
- [Skio help center: payment recovery](https://help.skio.com/docs/payment-recovery.md)
- [Shopify App Store: Skio](https://apps.shopify.com/skio)
- [Loop help center: payment recovery](https://help.loopwork.co/en/articles/12711171-payment-recovery)
- [Shopify App Store: Loop Subscriptions](https://apps.shopify.com/loop-subscriptions)
- [My subscription ecommerce statistics](/reports/subscription-ecommerce-statistics-2026)
- [My Shopify subscription benchmarks](/reports/shopify-subscription-benchmarks-2026)
