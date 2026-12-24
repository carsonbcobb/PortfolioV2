---
slug: /shopify-replatforming-checklist
status: new
cluster: platform
hub: /shopify-migration
title_tag: "Shopify Replatforming Checklist 2026: Keep Sales and SEO"
meta_description: "A 45 step Shopify migration checklist: data, 100,000 redirect limit, customer passwords, subscriptions and tracking. Most moves lose 10% or less of SEO."
h1: "The Shopify replatforming checklist: migrate without losing sales or rankings"
updated: 2026-12-23
author_block: true
offer:
  headline: "Moving to Shopify?"
  body: "I've led 5+ ecommerce platform migrations and 7+ subscription migrations. I plan the move, keep your rankings with redirects, rebuild what converts, and watch sales through launch. A complete rebuild averages 3 to 6 weeks."
  cta_label: "See Maximize Sales"
  cta_url: /start?offer=maximize-sales
related:
  - /woocommerce-to-shopify
  - /shopify-migration
  - /migrate-shopify-subscriptions
  - /shopify-plus-worth-it
  - /shopify-sales-dropped
faq: from_h2_questions
---

A move to Shopify keeps its sales and rankings when five things are done right: every product, customer and order moves cleanly; every old URL that earned traffic gets a 301 redirect to its closest new page; the pages that sell are rebuilt rather than copied; tracking, email and subscriptions are reconnected and tested; and sales, rankings and errors are watched daily for the first month. Done well, the search dip is small. Shopify's own SEO migration guide says most migrations see organic declines of 10% or less, and Google says a small to medium site can take a few weeks for most pages to move in its index.

Most of the losses I see after a replatform trace back to a short list of misses: redirects that weren't mapped, customer passwords that couldn't move and nobody warned customers, subscriptions that didn't carry their saved payment methods, and conversion tracking that fired twice or not at all. This checklist is built to catch each of those before launch.

## Key numbers at a glance

| Fact | Number | Source |
| --- | --- | --- |
| URL redirects allowed on standard Shopify plans | 100,000 | Shopify Help Center |
| URL redirects allowed on Shopify Plus | 200,000,000 | Shopify Help Center |
| How long to keep redirects live | At least 1 year, ideally indefinitely | Google Search Central; Shopify blog |
| Redirect chain length to aim for | No more than 3 hops, fewer than 5 | Google Search Central |
| Time for most pages to move in Google | A few weeks for a small to medium site | Google Search Central |
| Typical organic decline after a migration | 10% or less for most migrations | Shopify SEO migration guide |
| Time for traffic to return to normal | One to six months | Shopify SEO migration guide |
| Product or customer CSV file size limit | 15 MB per file | Shopify Help Center |
| Customer passwords you can migrate | None; customers set new ones | Shopify Help Center |

## How do I migrate to Shopify without losing sales?

Treat the migration as two projects that share a launch date. The first is a data and SEO project: move everything, redirect everything, lose nothing. The second is a conversion project: the new store should sell better than the old one, because you're rebuilding the pages anyway. Most teams plan the first and forget the second, then wonder why the new store converts the same or worse.

The checklist below runs in the order the work happens. Shopify's own migration checklist gives one ordering rule worth following: migrate your store data to Shopify before you start configuring store settings, and check for migration errors before you build the theme around the data.

### Phase 1: Before you start

| Task | Why it matters | Done |
| --- | --- | --- |
| Export every URL from the old site: products, collections or categories, pages, blog posts, images | You can't redirect URLs you haven't listed | ☐ |
| Pull the last 12 months of landing page traffic and revenue from analytics, and clicks and impressions from Search Console | Tells you which URLs carry revenue and must not break | ☐ |
| Export backlinks to the old domain from a link tool | Linked URLs pass authority and need redirects even with no traffic | ☐ |
| List every app and integration (email, SMS, reviews, subscriptions, ERP, 3PL, loyalty) and its Shopify equivalent | Missing integrations break operations on launch day | ☐ |
| Record current baselines: conversion rate by device, add to cart rate, AOV, organic sessions, top 50 keyword positions | Without a baseline you can't tell a dip from noise after launch | ☐ |
| Decide what gets rebuilt, not just copied: product page, cart, navigation, collection pages | This is where the migration can add revenue | ☐ |
| Choose a launch window away from your biggest sales weeks | Shopify's guide says to migrate at least six months before your busy season, or right after it | ☐ |
| Pick the Shopify plan (see [is Shopify Plus worth it](/shopify-plus-worth-it)) | Plan decides redirect limits, checkout customization and B2B | ☐ |

### Phase 2: Data

| Task | What to watch for | Done |
| --- | --- | --- |
| Products with variants, options, images, descriptions, SEO titles and meta descriptions | Imported products may be hidden until made available to sales channels; failed variants must be added by hand (Shopify checklist) | ☐ |
| Product attributes into metafields | Specs, ingredients, materials and sizing feed filters, structured data and AI shopping answers | ☐ |
| Collections rebuilt with the same membership and sort order | Old category pages are often your best ranking pages | ☐ |
| Customers, with email and SMS consent set per channel | Shopify's import takes only "yes" or "no" for each channel; never import opted out contacts as subscribers | ☐ |
| Order history | So customers see past orders, reports stay comparable and repeat purchase flows work | ☐ |
| Reviews with dates, ratings, photos and the product they belong to | Losing reviews drops conversion and removes star ratings from search | ☐ |
| Gift cards, store credit and open discount codes | Customers will try to use them in week one | ☐ |
| Subscriptions and saved payment methods | See the subscriptions section below | ☐ |
| Blog posts and their images | Shopify's checklist includes importing blog posts as part of migration | ☐ |
| Split any CSV over 15 MB | Shopify rejects product and customer CSV files over 15 MB | ☐ |

### Phase 3: Search rankings

| Task | Detail | Done |
| --- | --- | --- |
| Map every old URL with traffic, revenue or links to its closest new URL | Google calls this mapping one of the most important steps in a move | ☐ |
| Import redirects by CSV | Shopify updates an existing redirect if the "Redirect from" path matches | ☐ |
| Avoid chains | Redirect old URLs straight to the final URL, not through an older redirect | ☐ |
| Carry over or improve titles, meta descriptions and H1s | Ranking pages should keep their target query in the title | ☐ |
| Carry over body content on ranking category and product pages | Thin new pages lose rankings the old pages earned | ☐ |
| Add structured data: Product, Offer, AggregateRating, BreadcrumbList, Organization | Keeps rich results and helps AI shopping engines read the catalog | ☐ |
| Submit the new sitemap in Search Console on launch day | Shopify notes new pages can take 48 to 72 hours to be indexed after submission | ☐ |
| Update internal links, menus and ad destination URLs to final URLs | Redirects slow users down, so Google advises updating your own links | ☐ |

### Phase 4: Conversion

| Task | Why | Done |
| --- | --- | --- |
| Product page buy box rebuilt mobile first | Price, reviews, benefit, add to cart and the main objection visible on the first screen | ☐ |
| Delivery estimate and guarantee near the button | Two of the top reasons shoppers abandon (Baymard) | ☐ |
| Variant buttons instead of dropdowns where possible | Easier on a phone | ☐ |
| Cart, shipping rates and free shipping threshold set and tested | Surprise costs are the top reason for checkout abandonment | ☐ |
| Payment options: Shop Pay, other express wallets, installments | Faster checkout for returning shoppers | ☐ |
| Trust content: reviews, returns, contact, About page | New domains and new layouts can feel unfamiliar to returning customers | ☐ |
| Site search tested with typos and synonyms | Searchers are high intent shoppers | ☐ |

### Phase 5: Tracking and marketing

| Task | How to check | Done |
| --- | --- | --- |
| GA4 purchase event fires once per order with the right value | Place test orders and compare GA4 to Shopify orders | ☐ |
| Ad platform pixels (Meta, Google Ads, TikTok) firing purchase once | Use each platform's event testing tool | ☐ |
| Email and SMS platform connected; flows rebuilt on Shopify events | Abandoned cart, browse abandonment, welcome, post purchase, winback | ☐ |
| Email sender authentication (SPF, DKIM) set on your domain | Shopify's checklist lists it as required | ☐ |
| Post purchase survey for attribution | Captures where customers heard about you during the move | ☐ |
| Sales channels reconnected: Google and YouTube, Meta, TikTok, Shop | Product feeds must point at the new product IDs | ☐ |

### Phase 6: Launch week

| Task | When | Done |
| --- | --- | --- |
| Place real orders on every payment method and device; test failed payments, refunds, cancellations and partial fulfillment | Before DNS switch (Shopify checklist covers these tests) | ☐ |
| Point the domain and confirm SSL | Launch day | ☐ |
| Crawl the old URL list and confirm each returns a 301 to a page that returns 200 | Launch day | ☐ |
| Send customers the account invite or a "set your new password" email | Launch day | ☐ |
| Watch daily: orders, conversion by device, 404s, Search Console coverage, email sends, subscription renewals | First 30 days | ☐ |
| Compare to baselines weekly | Weeks 1 to 8 | ☐ |

## What data can you move to Shopify, and what can't you?

Most data moves. A few things don't, and those cause the most launch week surprises.

| Data | Moves? | How |
| --- | --- | --- |
| Products, variants, images | Yes | CSV import, Shopify's Store Migration app, or a migration service |
| Customers | Yes, without passwords | CSV or app; "you can't migrate customer passwords from another online store using a CSV" |
| Marketing consent | Yes, per channel | Separate email and SMS consent columns |
| Order history | Yes, through apps or the API | Shopify's own Store Migration app covers products and customers only |
| Reviews | Usually | Through your review app's importer |
| Customer passwords | No | Customers set new ones after an invite |
| Saved payment methods for subscriptions | Sometimes | Depends on the payment processor and subscription apps on both sides |
| URLs | No, they change | Shopify uses fixed paths such as /products/ and /collections/, so redirects are required |

Shopify's Store Migration app is made by Shopify, costs nothing, and imports products and customers from Square, WooCommerce, Etsy, Wix, Amazon, eBay, Clover and Lightspeed. It had a 3.1 out of 5 rating from 78 reviews when I checked. For order history, reviews and custom data, plan on a paid migration tool or a developer.

The passwords point deserves a plan of its own. Shopify's checklist says that because passwords are encrypted, only customer records are imported. Every returning customer has to set a new password. Tell them before launch, send the invite on launch day, and make guest checkout and Shop Pay easy so nobody is forced to sign in to buy.

## How do I keep my Google rankings when moving to Shopify?

Redirects carry the rankings. Shopify uses fixed URL patterns: products live at /products/product-name, collections at /collections/collection-name and blog posts at /blogs/blog-name/article-title. Almost every URL on a WooCommerce, Magento or BigCommerce store changes, so almost every URL that matters needs a 301 redirect.

Google's site move guidance is clear on the essentials. It recommends server side permanent redirects (301 or 308), says that "301 and other permanent redirects don't cause a loss in PageRank," advises keeping redirects "for as long as possible, generally at least 1 year," and warns against chains of more than 3 to 5 hops. It also says visibility "may fluctuate temporarily during the move."

### How much search revenue is at risk?

Shopify's SEO migration guide gives a simple formula: revenue at risk equals your share of traffic from SEO, times the share of that SEO traffic that is non branded, times 15% to 30%. Branded searches (people typing your name) rarely suffer in a move. Non branded searches are what can drop.

Here is the math on a store doing $250,000 a month.

| Input | Value |
| --- | --- |
| Monthly revenue | $250,000 |
| Share of revenue from organic search | 25% |
| Share of organic that is non branded | 60% |
| Temporary drop on non branded organic (Shopify's range) | 15% to 30% |
| Revenue at risk | 25% x 60% x 15% to 30% = 2.25% to 4.5% of revenue |
| In dollars, per month during recovery | About $5,600 to $11,250 |

Shopify's guide says traffic can return to normal within one to six months. On this store, a clean migration risks roughly $5,600 to $11,250 a month for a few months. A migration that skips redirects on the top category pages risks far more, because those losses don't recover on their own.

## How many redirects can Shopify handle?

Shopify's Help Center says you can create a maximum of 100,000 URL redirects on standard plans and 200,000,000 on Shopify Plus. For most DTC brands, 100,000 is plenty. If you have more old URLs than that, prioritize by organic revenue; Shopify's guide notes the top 100,000 URLs usually capture all or most of it.

Three Shopify specific rules catch people out.

1. **Redirects only work on broken URLs.** If a page still loads at the old path, the redirect won't fire. And if you hide a product (which makes its URL return a 404), then make it visible again, Shopify automatically deletes the redirect.
2. **Query strings are unreliable.** Shopify warns that URLs with query strings, such as old faceted navigation URLs, might not work as expected with redirects. Redirect the clean path and let filtered variations fall to the category.
3. **Redirect to the closest match, not the homepage.** A discontinued product should go to its replacement or its collection. Sending everything to the homepage is treated as a soft 404 by search engines and confuses shoppers.

## How do I move subscriptions and saved payment methods?

Carefully, and with a plan agreed with both subscription apps before you start. Subscribers are your most valuable customers, and a migration that forces them to re-enter card details loses a share of them. Whether saved payment methods can move depends on the payment processor on the old platform and on what the new subscription app supports. Ask both vendors for their migration process in writing, run a test batch first, and check the first full renewal cycle day by day.

| Subscription migration step | Check |
| --- | --- |
| Export active subscriptions with next charge date, frequency, price, discount and product | Prices and discounts match exactly |
| Confirm payment method migration path with both vendors | Written process and timing |
| Migrate a small test batch | First renewals succeed |
| Migrate the rest outside a renewal peak | No double charges or skipped charges |
| Email subscribers before and after | Fewer support tickets and cancellations |

The full process is in my guide on [how to migrate Shopify subscriptions](/migrate-shopify-subscriptions). If you're coming from WooCommerce, see [WooCommerce to Shopify](/woocommerce-to-shopify).

## What should I rebuild instead of copy?

The product page, the cart and the navigation. A migration is the cheapest moment to fix them, because the theme is being built anyway.

In my November 2026 scan of about 600 Shopify brand stores, only 11% showed a delivery estimate on the product page, 34% stated a guarantee or returns near the buy button, and 37% used a sticky add to cart button ([product page buy box study](/reports/shopify-product-page-buy-box-2026)). Baymard Institute's research gives the reasons these matter: among US shoppers who abandon checkout (excluding those just browsing), 40% left because extra costs were too high, 20% because delivery was too slow and 19% because they didn't trust the site with their card details. Baymard puts the average documented cart abandonment rate at 70.22% across 50 studies.

Here's what the conversion side of a migration is worth on the same $250,000 a month store, if the rebuilt pages lift conversion by a modest amount.

| Scenario | Monthly revenue | Change |
| --- | --- | --- |
| Copy the old pages, no conversion change | $250,000 | None |
| Rebuilt pages lift conversion 10% | $275,000 | +$25,000 a month |
| Rebuilt pages lift conversion 20% | $300,000 | +$50,000 a month |

Even the 10% case is more than double the worst case SEO risk from the table above. Rebuilt pages across my client work average a 2.1x conversion lift, so 10% to 20% is a conservative planning range, not a stretch.

## How long does a Shopify replatform take?

It depends far more on the catalog, the integrations and the number of pages being rebuilt than on the data move itself. Data migration is rarely the slow part. Rebuilding the theme, reconnecting apps and integrations, mapping redirects and testing are what take the time. Large catalogs, custom ERP or 3PL integrations, B2B and subscriptions all add time. A complete rebuild in my work averages 3 to 6 weeks.

After launch, plan for a recovery window too. Google says most pages of a small to medium site move in its index within a few weeks, and Shopify's guide says traffic can take one to six months to fully return. That's why the timing rule matters: launch well before your busy season, not into it.

| Phase | What happens | What decides the length |
| --- | --- | --- |
| Planning and audit | URL inventory, baselines, app mapping, rebuild decisions | Number of URLs and integrations |
| Data migration | Products, customers, orders, reviews, content | Catalog size, data quality |
| Theme build and conversion rebuild | Product page, cart, collections, navigation | Number of templates and custom features |
| Integrations and tracking | Email, SMS, subscriptions, ERP, pixels | Number of systems |
| Testing | Orders, payments, redirects, tracking | Payment methods and edge cases |
| Launch and monitoring | DNS switch, daily checks | First 30 days, then weekly to 8 weeks |

## What should I watch after launch?

Watch the numbers that break first, daily for the first two weeks, then weekly.

| Metric | Where | Red flag |
| --- | --- | --- |
| Orders per day vs baseline | Shopify Analytics | Down more than normal week to week variation |
| Conversion rate by device | Shopify Analytics or GA4 | Mobile falling faster than desktop |
| 404 errors | Search Console, a crawler | Old URLs with traffic returning 404 |
| Indexed pages and coverage | Search Console | New URLs not being indexed after a few weeks |
| Top 50 keyword positions | Search Console or a rank tracker | Drops on non branded category terms |
| GA4 purchases vs Shopify orders | Both | Gap larger than before the move |
| Email flow sends | Email platform | Abandoned cart or welcome flows not sending |
| Subscription renewals | Subscription app | Failed charges above normal |

If sales do drop after launch, my guide on [why Shopify sales dropped](/shopify-sales-dropped) walks through how to find the cause, starting with tracking.

## What I see in my work

I've run conversion and growth work for Shopify brands for seven years and I do the implementation myself, including moves onto Shopify. I've led 5+ ecommerce platform migrations and 7+ subscription platform migrations. The pattern is consistent. The migrations that go badly are the ones treated as a data copy: same layout, same weak product pages, redirects done in a rush the week of launch. The ones that go well are treated as a rebuild with a data move inside it.

Moving platforms is the best moment to fix what was costing sales, because the pages are being rebuilt anyway. A health and wellness brand I work with went from 2.4% to 6.7% conversion after its pages were rebuilt, and a subscription brand went from 3.8% to 5.3% with no extra ad spend. On one rebuild, mobile load time went from 7.9 to 2.1 seconds, conversion rose 24% and the project paid for itself in 6 weeks. More on how I handle moves: [Shopify migration](/shopify-migration).

## Methodology and limits

This checklist combines Shopify's official documentation (migration checklist, URL redirects, customer and product import), Google's site move guidance, Shopify's SEO migration guide, Baymard Institute's checkout research, my own November 2026 scan of Shopify brand stores (client stores excluded), and the steps I follow in my own work. The redirect limits come from Shopify's Help Center; a Shopify blog post gives a lower Plus figure (20 million), and I've used the Help Center number because it's the official documentation. The revenue at risk formula and the "10% or less" decline figure come from a Shopify blog guide, not a controlled study, and actual results vary with site size, how many URLs change and how well redirects are mapped. The conversion examples use round numbers to show scale, not a forecast for your store.

## Sources

- [Google Search Central: site moves with URL changes](https://developers.google.com/search/docs/advanced/crawling/what-is-site-move)
- [Shopify Help Center: creating and managing URL redirects](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)
- [Shopify Help Center: checklist for migrating your online store to Shopify](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/new-to-shopify-checklists/migrating-to-shopify-checklist)
- [Shopify Help Center: importing and exporting customer lists](https://help.shopify.com/en/manual/customers/import-export-customers)
- [Shopify Help Center: importing products with a CSV file](https://help.shopify.com/en/manual/products/import-export/import-products)
- [Shopify blog: Shopify SEO migration guide](https://www.shopify.com/blog/shopify-seo-migration)
- [Shopify Store Migration app](https://apps.shopify.com/store-migration)
- [Baymard Institute: cart abandonment rate statistics](https://baymard.com/lists/cart-abandonment-rate?cId=cj)
- [My product page buy box study, 596 pages](/reports/shopify-product-page-buy-box-2026)
- [Shopify migration](/shopify-migration)
- [How to migrate Shopify subscriptions](/migrate-shopify-subscriptions)
- [WooCommerce to Shopify](/woocommerce-to-shopify)
