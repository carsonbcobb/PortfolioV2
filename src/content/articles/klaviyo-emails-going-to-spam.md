---
slug: /klaviyo-emails-going-to-spam
status: new
cluster: risk
hub: /klaviyo-email-for-shopify
title_tag: "Klaviyo Emails Going to Spam? 9 Fixes for Shopify (2026)"
meta_description: "Gmail wants spam rates under 0.10% and never 0.30%, and Microsoft sent 15.1% of mail to spam in 2025. Why Klaviyo emails hit spam, and 9 fixes."
h1: "Why your Klaviyo emails are going to spam, and how to fix it"
updated: 2026-12-23
author_block: true
offer:
  headline: "Email revenue dropping?"
  body: "I fix deliverability and rebuild the flows that sell. Across my clients, email averages 30% of store revenue, and my email work has lifted email revenue 40% on average. Email flows are part of Maximize Sales."
  cta_label: "See Maximize Sales"
  cta_url: /start?offer=maximize-sales
related:
  - /klaviyo-vs-omnisend
  - /klaviyo-vs-attentive
  - /klaviyo-email-for-shopify
  - /shopify-sales-dropped
faq: from_h2_questions
---

Klaviyo emails usually land in spam for one of three reasons: the sending domain isn't fully authenticated, the list includes many people who never open, or too many recipients mark the emails as spam. Gmail requires anyone sending 5,000 or more messages a day to Gmail accounts to authenticate with SPF, DKIM and DMARC, support one click unsubscribe, and keep the spam rate in Google Postmaster Tools below 0.10%, never reaching 0.30%. Yahoo and Microsoft's Outlook.com now enforce similar rules, and Microsoft rejects mail from high volume senders that fail them.

The stakes are real even for healthy senders. Validity's 2026 benchmark found that in 2025, 87.2% of commercial email reached the inbox worldwide, 6.6% went to spam and 6.1% went missing. At Microsoft mailboxes, only 77.4% reached the inbox and 15.1% landed in spam.

This page explains how to tell whether your Klaviyo emails are going to spam, what each mailbox provider requires, and the nine fixes in the order I check them, with the math on what a deliverability problem costs a Shopify brand.

## Key deliverability numbers at a glance

| Metric | Threshold or figure | Source |
| --- | --- | --- |
| Gmail bulk sender threshold | About 5,000 messages a day to Gmail accounts | Google |
| Gmail spam rate target | Below 0.10%, never 0.30% or higher | Google |
| Yahoo spam rate limit | Below 0.3%, measured on mail delivered to the inbox | Yahoo |
| Unsubscribe deadline | Honor within 2 days | Yahoo |
| Klaviyo healthy spam complaint rate | Under 0.01%; over 0.05% needs attention | Klaviyo |
| Klaviyo healthy bounce rate | Under 1%; over 2% needs attention | Klaviyo |
| Klaviyo healthy unsubscribe rate | Under 0.3%; over 1% needs attention | Klaviyo |
| Global inbox placement, 2025 | 87.2% inbox, 6.6% spam, 6.1% missing | Validity |
| Microsoft inbox placement, 2025 | 77.4% inbox, 15.1% spam | Validity |
| Average spam complaint rate, 2025 | 0.06% | Validity |

Note how much stricter Klaviyo's own "healthy" complaint rate (under 0.01%) is than Gmail's hard ceiling (0.30%). Gmail's number is where filtering becomes likely; Klaviyo's is where a sender has nothing to worry about.

## What do Gmail, Yahoo and Microsoft require from bulk senders?

All three large mailbox providers now require the same basics. The details differ in ways that matter for a Shopify brand sending from Klaviyo.

| Requirement | Gmail | Yahoo | Outlook.com (Microsoft) |
| --- | --- | --- | --- |
| Who it applies to | 5,000+ messages a day to Gmail accounts | Bulk senders | Domains sending 5,000+ emails a day to Outlook, Hotmail and Live addresses |
| SPF | Required, along with DKIM | Required, along with DKIM | Must pass |
| DKIM | Required | Required | Must pass |
| DMARC | Required; policy can be p=none; From domain must align | Required, at least p=none, must pass, relaxed alignment accepted | Required, at least p=none, aligned with SPF or DKIM |
| One click unsubscribe | Required for marketing and subscribed messages | Required; RFC 8058 method recommended | Functional unsubscribe link recommended |
| Spam rate | Below 0.10%, never 0.30% | Below 0.3% | Send only to people who consented |
| In force since | February 1, 2024 | Not dated on the page | May 5, 2025 |
| Failing mail | Google doesn't publish exact actions | Yahoo doesn't publish exact actions | Rejected with error 550 5.7.515 |

Sources: Google email sender guidelines, Yahoo Sender Hub best practices, Microsoft's announcement of Outlook requirements for high volume senders.

Two points catch Shopify brands out. Google counts all mail from your domain toward the 5,000 a day threshold, and Klaviyo's help center notes that this includes transactional email. And Gmail's rules for all senders, not just bulk ones, say you must never impersonate Gmail in the From header, so a store sending marketing email "from" a gmail.com address is breaking the rules before anything else goes wrong.

## How do I know if my Klaviyo emails are going to spam?

No single number tells you, because mailbox providers don't report where each email lands. You read it from several signals together.

| Signal | Where to find it | What points to a spam problem |
| --- | --- | --- |
| Spam rate | Google Postmaster Tools | Rising toward 0.10% or above |
| Domain reputation and compliance status | Google Postmaster Tools | Reputation falling, or compliance checks failing |
| Open rate by mailbox provider | Klaviyo, campaign deliverability tab or a custom report | Gmail or Microsoft opens falling while others hold steady |
| Click rate | Klaviyo | Falling on a list that isn't shrinking |
| Bounce rate | Klaviyo | Above 1%, especially sudden jumps |
| Placed order rate from email | Klaviyo or Shopify | Email revenue falling with steady send volume |
| Seed test | Your own Gmail, Yahoo and Outlook test inboxes | Test emails landing in Spam or Promotions instead of the inbox |

Read open rates with care. Apple's Mail Privacy Protection "downloads remote content in the background by default," regardless of whether the person opens the email. That means opens from Apple Mail users are recorded even when nobody read anything, which props up open rates and can hide a spam problem at other providers. Split open rate by mailbox provider, and lean on clicks and orders, which Apple doesn't inflate.

Postmaster Tools has its own quirk. Google says it shows the spam rate of DKIM authenticated messages sent to Gmail accounts, the data is usually updated within 24 hours, and if Gmail is already sending many of your messages to spam, the rate can look low because fewer people see your emails in their inbox to report them. A low spam rate alongside falling Gmail opens is a warning sign, not a clean bill of health.

## Why are my Klaviyo emails going to spam?

In my experience the causes fall into three groups, and most stores have more than one.

| Cause | How it happens on Shopify stores | How common I find it |
| --- | --- | --- |
| Authentication gaps | Still sending "via klaviyomail.com" on Klaviyo's shared domain, no DMARC record, or a From address on a different domain than the one authenticated | Very common on stores that set up Klaviyo years ago |
| Low engagement | Campaigns sent to the full list, including people who haven't opened or clicked in a year | The most common cause |
| Complaints | Popups that promise a discount but sign people up to daily emails, no visible unsubscribe link, sending far more often than subscribers expect | Common after a list growth push |
| List quality | Imported lists from old platforms, giveaway signups, purchased or scraped addresses | Common after migrations |
| Sudden volume changes | A new domain or a dormant list blasted for Black Friday | Seasonal |
| Content | Image only emails, link shorteners, misleading subject lines | Less common than people think |

Content gets the most attention and usually matters least. Mailbox providers decide mostly on reputation, which is built from authentication and from how recipients react.

## How do I set up a branded sending domain in Klaviyo?

Most Klaviyo accounts start on a shared IP and a shared Klaviyo domain, which recipients see as "via klaviyomail.com." A branded sending domain makes the email come from your own domain, so your reputation is yours and doesn't depend on other senders.

The setup, per Klaviyo's help center:

1. **Pick a subdomain.** "send" is the most common choice for marketing (send.yourbrand.com). Klaviyo suggests "updates" for transactional mail. The subdomain must be unused.
2. **Add the DNS records Klaviyo gives you.** With static routing, that is up to three CNAME records (a "send" record and two DKIM records) plus one TXT record to verify the domain. With dynamic routing, up to four NS records plus the TXT record.
3. **Add a DMARC record** if your root domain doesn't have one. Klaviyo can generate a basic one (v=DMARC1; p=none;), which meets Gmail, Yahoo and Microsoft's minimum.
4. **Wait for DNS to update.** Klaviyo notes it can take up to 48 hours.
5. **Verify in Klaviyo**, then make sure your default From address uses the same root domain.

DMARC at p=none is the minimum. Validity's 2026 benchmark advises moving to at least p=quarantine, ideally p=reject, once you've confirmed every service that sends as your domain (Shopify notifications, your help desk, Google Workspace) passes SPF or DKIM. Move in stages and watch the DMARC reports, because a strict policy with an unauthenticated service will block your own mail.

## What spam complaint rate is too high?

Anything at or above 0.30% at Gmail is in the danger zone, and Klaviyo treats anything above 0.05% as needing attention. Those percentages are easier to feel as counts.

| Emails delivered | Complaints at 0.01% (Klaviyo healthy) | At 0.05% (Klaviyo needs attention) | At 0.10% (Gmail target) | At 0.30% (Gmail danger) |
| --- | --- | --- | --- | --- |
| 10,000 | 1 | 5 | 10 | 30 |
| 50,000 | 5 | 25 | 50 | 150 |
| 100,000 | 10 | 50 | 100 | 300 |
| 250,000 | 25 | 125 | 250 | 750 |

A Shopify brand sending a 100,000 person campaign can get into trouble with 100 people clicking "Report spam." That is why sending to unengaged people is so costly. Someone who signed up two years ago for a discount and forgot about you is far more likely to report you than to unsubscribe.

## How do I stop emailing unengaged subscribers?

Two steps. First, send campaigns to engaged segments rather than the full list. Second, run a sunset flow for people who have stopped engaging, then suppress the ones who don't respond.

Klaviyo's sunset flow guide defines its prebuilt "Sunset (Email)" segment strictly:

| Klaviyo sunset segment condition | Value |
| --- | --- |
| Can receive email marketing | Yes |
| Profile created | At least 180 days ago |
| Emails received | At least 5 in the last 72 weeks |
| Email opens and clicks | 0, over all time |
| Site activity, product views, checkouts started and orders | 0, over all time |
| Emails in the sunset flow | 1 to 3; more "can hurt your deliverability" |
| Wait after the last email | About 3 days for daily senders, 7 to 10 days for less frequent senders |
| End of flow | Mark the profile Unengaged, then suppress that segment |

That definition only catches people who have never engaged at all, so it's a safe starting point. For campaign targeting, I use a tighter rule based on recent engagement, because Apple's inflated opens make "opened in the last 90 days" less reliable than it used to be. A practical campaign segment is people who clicked, ordered, viewed a product or started checkout in the last 90 to 180 days, plus new subscribers from the last 30 days.

Don't sunset buyers by email activity alone. A customer who orders every two months but never clicks emails is valuable; keep them in flows and post purchase messages even if you leave them out of daily promotions.

## How do I warm up a new sending domain in Klaviyo?

Start with the people most likely to open and click, and grow volume gradually so mailbox providers see good reactions before they see high volume. Klaviyo and the mailbox providers don't publish one fixed schedule, so here is the pattern I use as a starting point and adjust based on results.

| Week | Who to send campaigns to | Rough daily volume |
| --- | --- | --- |
| 1 | Clicked or ordered in the last 30 days | A few thousand at most |
| 2 | Engaged in the last 60 days | About double week 1 |
| 3 | Engaged in the last 90 days | Double again if spam rate stays low |
| 4 | Engaged in the last 120 to 180 days | Near normal volume |
| After | Full engaged segment | Normal, with the sunset flow running |

Keep flows (welcome, abandoned cart, browse abandonment, post purchase) running throughout. Those go to people who just acted, so they engage well and help build reputation. Pause the step up if Gmail opens fall, bounces pass 1% or the Postmaster spam rate climbs.

## Does going to spam affect sales?

Directly, and quietly. A store doesn't get an error message when Gmail starts filtering; it just sees email revenue sag, which often shows up as an unexplained dip in total sales.

Here is the math on a Shopify brand doing $150,000 a month, with email driving a quarter of revenue ($37,500 a month).

| Share of email landing in spam | Email revenue lost a month | Lost a year |
| --- | --- | --- |
| 6.6% (2025 global average) | About $2,500 | About $30,000 |
| 15.1% (2025 Microsoft average) | About $5,700 | About $68,000 |
| 25% | About $9,400 | About $112,500 |
| 40% | $15,000 | $180,000 |

This assumes revenue falls in line with inbox placement, which is a simplification; a store's most engaged buyers are often the last to lose inbox placement. The direction is what matters. Even average deliverability leaves money in the spam folder, and a store with a reputation problem can lose a large share of its email revenue without any visible error. More: [why Shopify sales drop](/shopify-sales-dropped).

## Is Outlook harder than Gmail for deliverability?

In 2025, yes. Validity's benchmark put Microsoft inbox placement at 77.4%, with 15.1% of mail in spam, against 89.8% inbox and 6.4% spam at Gmail and 87.3% inbox and 6.4% spam at Yahoo. Validity called Microsoft "the toughest" of the large providers.

Microsoft also moved straight to rejection for high volume senders that fail authentication, with mail returned with the error "550; 5.7.515 Access denied, sending domain does not meet the required authentication level." If your Outlook and Hotmail open rates fell sharply in spring 2025 and never came back, check authentication first.

For most US Shopify brands, Gmail addresses dominate the list, so Gmail's rules decide most of the outcome. But if your audience skews older or toward work addresses, check your Microsoft share in Klaviyo before deciding where to focus.

## The 9 fixes, in the order I check them

| Order | Fix | Why it's in this position |
| --- | --- | --- |
| 1 | Use a branded sending domain in Klaviyo | Your reputation becomes your own; everything else builds on it |
| 2 | Set up SPF, DKIM and DMARC, with the From address aligned | Required by Gmail, Yahoo and Microsoft; quick to fix |
| 3 | Check spam rate and domain reputation in Google Postmaster Tools | Tells you how bad the problem is before you change sending |
| 4 | Make unsubscribing easy | One click unsubscribe in the header and a visible link; people who can't unsubscribe report spam instead |
| 5 | Stop sending campaigns to people who never engage | The biggest single lever on complaints and reputation |
| 6 | Warm up any new domain or dormant list | Volume spikes to cold contacts trigger filtering |
| 7 | Clean signup sources | No bought lists, clear popup promises, double opt in for risky sources |
| 8 | Cut frequency to unengaged groups before buyers | Keeps revenue while lowering complaints |
| 9 | Watch flows separately from campaigns | Welcome, cart and post purchase flows carry the most revenue per send |

Authentication comes first because it's quick to check and a failure blocks everything else. Engagement comes next because it's where most reputation problems start.

## From my work

Across my clients, email averages 30% of store revenue, and my email work has lifted email revenue 40% on average. Most of that comes from flows that send to the right people, which also keeps spam rates low.

The most common pattern I find on Shopify stores is a brand that grew its list fast with a discount popup, sent every campaign to everyone, and slowly lost Gmail inbox placement over a year without noticing, because Apple's inflated opens kept the dashboard looking fine. The fix is rarely dramatic. Authenticate properly, narrow campaigns to people who engage, run a sunset flow, and rebuild the flows that send to people who just acted.

I also check where email signups come from. A popup that promises 15% off and then sends daily promotions sets up complaints from day one. The promise on the popup should match what the subscriber actually gets.

## Methodology and limits

The sender requirements come from Google's email sender guidelines and Postmaster Tools help pages, Yahoo's Sender Hub best practices and Microsoft's announcement for high volume senders, read in December 2026. Klaviyo's thresholds come from its help center articles on deliverability monitoring, branded sending domains and sunset flows. The inbox placement figures come from Validity's 2026 benchmark report, which covers 2025 and measures placement with seed accounts, so it shows broad patterns rather than what any one brand will see.

The warm up schedule is my working practice, not a published standard. The revenue table is a model built on an assumed revenue mix, not client data, and it treats lost inbox placement as lost revenue one for one, which overstates the loss for a store whose best buyers keep inbox placement. Mailbox providers don't publish their filtering rules in full, so every fix here improves the odds rather than guarantees the inbox.

## Sources

- [Google: email sender guidelines](https://support.google.com/mail/answer/81126?hl=en)
- [Google: Postmaster Tools dashboards](https://support.google.com/mail/answer/14668346?hl=en)
- [Yahoo Sender Hub: best practices](https://senders.yahooinc.com/best-practices)
- [Microsoft: Outlook's new requirements for high volume senders](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem/4399730)
- [Klaviyo: how to set up a branded sending domain](https://help.klaviyo.com/hc/en-us/articles/115000357752-How-to-set-up-a-branded-sending-domain)
- [Klaviyo: monitoring email deliverability performance](https://help.klaviyo.com/hc/en-us/articles/115000201131-Monitoring-Email-Deliverability-Performance)
- [Klaviyo: how to create a sunset flow](https://help.klaviyo.com/hc/en-us/articles/360017518492-How-to-create-a-sunset-flow)
- [Validity: 2026 email deliverability benchmark report](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)
- [Apple: Mail Privacy Protection and privacy](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/)
- [Klaviyo email for Shopify](/klaviyo-email-for-shopify)
- [Klaviyo vs Omnisend](/klaviyo-vs-omnisend)
- [Klaviyo vs Attentive](/klaviyo-vs-attentive)
