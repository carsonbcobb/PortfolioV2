---
slug: /woocommerce-to-shopify
status: new
cluster: platform
hub: /shopify-migration
title_tag: "WooCommerce to Shopify 2026: Cost, Steps, What Breaks"
meta_description: "Shopify's migration app skips orders, SEO data, blogs and reviews. What moves from WooCommerce, what breaks, costs from $29 a month, and keeping rankings."
h1: "WooCommerce to Shopify: what moves, what breaks, and what it costs"
updated: 2026-12-23
author_block: true
offer:
  headline: "Moving off WooCommerce?"
  body: "I plan and run the move, map every redirect, rebuild the pages that convert, and move subscriptions without losing subscribers. I've led 5+ ecommerce platform migrations."
  cta_label: "See Maximize Sales"
  cta_url: /start?offer=maximize-sales
related:
  - /shopify-replatforming-checklist
  - /shopify-migration
  - /migrate-shopify-subscriptions
  - /shopify-plus-worth-it
faq: from_h2_questions
---

Products, variants, images, prices, inventory and customers move from WooCommerce to Shopify easily: Shopify's own Store Migration app imports all of them at no charge. What it doesn't move is the part that keeps your revenue: orders and order history, collections, menus, SEO data, blog posts and pages, reviews, and apps, according to Shopify's July 2026 guide to the app. Add the four things that break on every WooCommerce move (URLs, plugins, custom code and subscription payment tokens) and you have the real plan.

On cost, Shopify itself starts at $29 a month billed yearly ($39 monthly) and runs to $299 a month on Advanced billed yearly, with Plus from $2,300 a month, per Shopify's pricing page checked December 23, 2026. The platform fee is rarely the big number. The rebuild is.

WooCommerce is still the most common store software on the web: W3Techs counts it on 45.7% of sites that use a known ecommerce system, against 34.6% for Shopify, as of December 23, 2026. So a lot of growing brands are making this move, and most of the trouble they hit is predictable. This page covers what moves, what breaks, what it costs, how to keep your Google rankings, and the math on whether the move pays back.

## WooCommerce to Shopify at a glance

| Question | Short answer | Source |
| --- | --- | --- |
| Can Shopify import my WooCommerce store? | Products, prices, inventory, images, SKUs, barcodes and customers, yes, with Shopify's Store Migration app | Shopify, July 2026 |
| What does Shopify's app skip? | Orders, collections, menus, SEO data, blogs and pages, reviews, apps | Shopify, July 2026 |
| Do customer passwords move? | No. Customers must be invited to set a new password | Shopify Help Center |
| Do my URLs change? | Yes. WooCommerce uses /product/ and /product-category/; Shopify uses /products/ and /collections/ | WooCommerce docs, Shopify Help Center |
| How many redirects can Shopify hold? | 100,000 on standard plans | Shopify Help Center |
| How long should redirects stay? | At least a year, ideally forever | Google Search Central |
| What does Shopify cost? | $29 to $299 a month billed yearly, Plus from $2,300 | Shopify pricing, December 23, 2026 |
| Can subscriptions move? | Yes, if your payment processor's saved cards can be moved into Shopify's vault | Skio migration docs |

## What moves easily from WooCommerce to Shopify?

Catalog and customer data moves cleanly with the right tool. The question is which tool covers which data, because no single option covers everything.

| Data | Shopify Store Migration app | Paid migration apps or CSV | Notes |
| --- | --- | --- | --- |
| Products, variants, descriptions | Yes | Yes | Check variant option names after import |
| Prices and compare at prices | Yes | Yes | |
| Inventory levels | Yes | Yes | Re import on cutover day |
| Product images | Yes | Yes | Alt text often needs a second pass |
| SKUs and barcodes | Yes | Yes | Barcodes matter for Google Shopping |
| Customers and addresses | Yes | Yes | Passwords never move |
| Orders and order history | No | Yes (for example Cart2Cart lists orders) | Needed for reports and customer history |
| Collections | No | Some apps | Rebuild as smart collections where you can |
| Reviews | No | Some apps (Cart2Cart lists reviews) | Or export from your review plugin into a Shopify review app |
| Blog posts and pages | No | Some apps, or by hand | Keep the same slugs where Shopify allows |
| SEO titles and descriptions | No | Some apps | Easy to lose without noticing |
| Plugins and integrations | No | No | Replaced, not migrated |

Sources: [Shopify, Store Migration app guide, July 21, 2026](https://shopify.com/blog/store-migration-shopify-app); [Cart2Cart WooCommerce import on the Shopify App Store](https://apps.shopify.com/cart2cart-woocommerce-import). Cart2Cart prices by the number of records and options chosen, and bills separately from Shopify.

The two rows people regret skipping are orders and SEO data. Without orders, your Shopify reports start at zero, lifetime value and repeat purchase metrics reset, and customer service can't see what someone bought last year. Without SEO titles and meta descriptions, Shopify fills them from product titles and descriptions, which quietly rewrites how every page looks in Google.

## What about customer accounts and email consent?

Customers import from a CSV or a migration app, but two things need attention. First, passwords can't be migrated, because they're encrypted outside Shopify; after importing, you invite customers to create new passwords ([Shopify Help Center, importing customers](https://help.shopify.com/en/manual/customers/import-export-customers)). Plan an email that explains the move, so the first "set your password" message doesn't look like phishing.

Second, marketing consent has to come across correctly. Shopify's customer CSV has an "Accepts Email Marketing" field that takes only yes or no, and Shopify advises setting it to no for anyone who unsubscribed, never opted in, marked you as spam or bounced. Total spent and order counts don't import with customer profiles, and files must be 15 MB or smaller, so large lists get split.

## What breaks when you move from WooCommerce to Shopify?

Five things break on almost every move. None is hard to fix if it's planned; each is expensive if it's discovered after launch.

| What breaks | Why | How to handle it |
| --- | --- | --- |
| URLs | Shopify's paths are fixed: /products/, /collections/, /pages/, /blogs/ | Map every old URL to its new one with a 301 redirect before launch |
| Plugins | WordPress plugins don't run on Shopify | List each plugin and choose the Shopify app, built in feature or code that replaces it |
| Custom code | Custom PHP in your theme or functions file has no Shopify equivalent | Rebuild as Liquid theme code, an app or Shopify Functions |
| Subscriptions | Saved cards live with your payment processor, tied to WooCommerce | Move tokens into Shopify's vault through your subscription app's migration |
| Tracking | Pixels, GA4 events and server side tags are site specific | Rebuild with Shopify's customer events and your ad platforms' Shopify apps |

### How do WooCommerce URLs map to Shopify URLs?

WooCommerce's default product address is /product/product-name, categories live under /product-category/, and tags under /product-tag/, though a store may have changed these to a shop base such as /shop/product-name ([WooCommerce permalinks documentation](https://woocommerce.com/document/permalinks/)). Shopify uses /products/ and /collections/ and doesn't let you change those prefixes.

| WooCommerce URL | Shopify URL | Redirect needed |
| --- | --- | --- |
| /product/blue-hoodie/ | /products/blue-hoodie | Yes |
| /shop/hoodies/blue-hoodie/ | /products/blue-hoodie | Yes |
| /product-category/hoodies/ | /collections/hoodies | Yes |
| /product-tag/sale/ | /collections/sale (or a filtered collection) | Yes |
| /about-us/ | /pages/about-us | Yes |
| /2024/05/how-to-wash-merino/ or /blog/how-to-wash-merino/ | /blogs/news/how-to-wash-merino | Yes |
| /?product=111 | /products/blue-hoodie | Yes, if plain permalinks were ever indexed |
| /cart/ | Shopify's own /cart | No; Shopify reserves /cart and won't redirect it |

Shopify's redirect tool imports redirects in bulk from a CSV and holds up to 100,000 on standard plans. Two rules catch people out. A redirect only fires when nothing exists at the old address, and some paths, including /cart, /orders, /apps and /products itself, can't be redirected at all ([Shopify Help Center, URL redirects](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)).

Trailing slashes matter too. WooCommerce URLs usually end in a slash and Shopify's don't, so test a sample of redirects with and without the slash before launch.

### What replaces my WooCommerce plugins?

Most plugins have a direct Shopify equivalent, and some aren't needed because Shopify includes the feature.

| WooCommerce plugin type | Shopify replacement |
| --- | --- |
| Payment gateway plugins | Shopify Payments, Shop Pay and other built in providers |
| SEO plugin (titles, sitemaps, canonical tags) | Built in titles, descriptions, sitemap and canonical tags; structured data through the theme or an app |
| Caching and image optimization | Not needed; Shopify hosts on its own CDN |
| Security and backup plugins | Mostly not needed; Shopify runs hosting and security |
| WooCommerce Subscriptions | A Shopify subscription app (Recharge, Skio, Loop, Shopify Subscriptions and others) |
| Product reviews | A Shopify review app such as Judge.me, Okendo or Yotpo |
| Product bundles and upsells | A bundle or upsell app, or Shopify's own bundles |
| Custom fields (ACF and similar) | Metafields and metaobjects |
| Email marketing connector | Klaviyo or Shopify Email |

The custom fields row is the one to plan carefully. Many WooCommerce stores keep ingredients, sizing, specifications or FAQs in custom fields. On Shopify those belong in metafields and metaobjects, which also feed product schema and the details AI shopping tools read. My guide to [Shopify structured data](/shopify-structured-data) covers why that matters after the move.

## How do I move WooCommerce subscriptions to Shopify?

Subscriptions are the hardest part because the customer's saved card isn't really in WooCommerce. It sits with your payment processor, and Shopify's subscription system requires every subscription to have a valid payment method stored in Shopify's own vault. If your processor can't move saved cards to a gateway Shopify supports, those subscribers have to re subscribe ([Skio, migrating from WooCommerce to Shopify](https://help.skio.com/docs/migrations-migrating-from-woocommerce-to-shopify-skio)).

Skio's published process is a good model of how any subscription app does this.

| Step | What happens |
| --- | --- |
| 1. Verify payment methods | Check what share of subscribers can get a working payment method in Shopify and which will fail |
| 2. Map products | Match every WooCommerce product ID to a Shopify variant ID, adjusting prices if needed |
| 3. Preview | Generate a summary file of every subscription to be created |
| 4. Review | The merchant checks and approves the preview |
| 5. Migrate with billing off | Subscriptions are created in the new app while WooCommerce is still billing |
| 6. Cut over | Turn off WooCommerce renewals and go live on Shopify |
| 7. Turn billing on | The new app starts charging migrated subscriptions |
| 8. Catch stragglers | A final export picks up anyone who subscribed during the transition |

Source: [Skio migration documentation](https://help.skio.com/docs/migrations-migrating-from-woocommerce-to-shopify-skio).

The order of steps 5 to 7 matters. Turn billing on in the new app before turning it off in WooCommerce and some subscribers get charged twice; do it the other way with a gap and a renewal date gets skipped. For subscribers whose cards can't move, Skio suggests a re subscribe link with an incentive. My full guide covers the rest: [how to migrate Shopify subscriptions without losing subscribers](/migrate-shopify-subscriptions).

## How much does a WooCommerce to Shopify migration cost?

The platform costs are published and modest. The rebuild costs depend on how much of your current store you want to keep, and that is where budgets go wrong.

| Shopify plan | Billed yearly | Billed monthly | Online card rate (US, Shopify Payments) | Fee if you use another payment provider |
| --- | --- | --- | --- | --- |
| Basic | $29 a month | $39 a month | 2.9% + 30¢ | 2% |
| Grow | $79 a month | $105 a month | 2.7% + 30¢ | 1% |
| Advanced | $299 a month | $399 a month | 2.5% + 30¢ | 0.6% |
| Plus | From $2,300 a month | Not offered | 2.25% + 30¢ | 0.2% |

Source: [Shopify pricing](https://shopify.com/pricing), checked December 23, 2026.

Then the one time and running costs a migration adds:

| Cost line | What drives it |
| --- | --- |
| Data migration | Shopify's Store Migration app has no charge; paid apps price by records migrated (orders and reviews are what you pay for) |
| Theme | A paid theme from the Shopify Theme Store, or a custom build |
| Page rebuild | Product pages, collection pages, cart and home page rebuilt for conversion, not copied |
| Redirect mapping | Every indexed URL mapped and tested |
| Apps | Monthly fees replacing your plugins (reviews, subscriptions, email, search) |
| Subscription migration | Usually handled by the new subscription app's team, priced by the app |
| Tracking rebuild | GA4, ad pixels and server side events set up again |

One cost that surprises people is the third party payment fee. If you keep a payment provider other than Shopify Payments, Shopify adds 2% on Basic, 1% on Grow and 0.6% on Advanced on top of the provider's own fees. On $50,000 a month in sales on Grow, that's $500 a month for keeping your old processor. Moving to Shopify Payments removes it.

## Will Shopify convert better than WooCommerce?

Often, and mostly because of checkout. Shopify says Shop Pay lifts conversion by up to 50% compared with guest checkout and outperforms other accelerated checkouts by at least 10%, and that its presence alone raises lower funnel conversion by 5% even when shoppers don't use it. Those figures come from a study by an unnamed "Big Three" consulting firm that Shopify commissioned, completed in April 2023 ([Shopify, Shop Pay](https://www.shopify.com/blog/shop-pay)), so treat them as the vendor's own claim.

The checkout is only part of the funnel. If you copy your WooCommerce product pages onto a Shopify theme, you get the same pages on a different platform, and they'll convert about the same until the checkout step. Across my client work, rebuilt pages average a 2.1x conversion lift, and the migration is the cheapest moment to do that rebuild, because you're touching every template anyway. I've led 5+ ecommerce platform migrations, and on one rebuild, mobile load time went from 7.9 to 2.1 seconds, conversion rose 24% and the project paid for itself in 6 weeks.

Here's what that's worth on a typical store.

| Input | Before the move | After, same pages | After, rebuilt pages |
| --- | --- | --- | --- |
| Sessions a month | 40,000 | 40,000 | 40,000 |
| Conversion rate | 1.5% | 1.6% (small checkout gain) | 2.2% |
| Orders a month | 600 | 640 | 880 |
| Average order value | $85 | $85 | $85 |
| Revenue a month | $51,000 | $54,400 | $74,800 |
| Revenue a year | $612,000 | $652,800 | $897,600 |

The 1.5% starting rate is the median Shopify store in Littledata's benchmark, covered in my [Shopify conversion rate benchmarks](/shopify-conversion-rate-benchmarks). The after columns are illustrative inputs, not promises: the point is that the gap between copying and rebuilding is far larger than the gap between platforms.

## How do I keep my Google rankings when moving to Shopify?

Follow Google's own site move guidance, and expect a few weeks of movement. Google says a small to medium site can take a few weeks for most pages to move in its index, and that rankings may fluctuate temporarily before settling ([Google Search Central, site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?authuser=4)).

| Google's guidance | What it means on a WooCommerce move |
| --- | --- |
| Build a mapping of every old URL to its new URL | Pull URLs from your WordPress sitemap, Google Search Console and analytics, not just the product list |
| Use permanent server side redirects (301 or 308) | Shopify's URL redirects are 301s |
| Avoid redirect chains, ideally no more than 3 hops | Point old URLs straight at the final Shopify URL, not at an old redirect |
| Keep redirects at least 1 year, ideally indefinitely | Never delete the redirect CSV after launch |
| Update internal links and canonical tags | Fix links inside blog posts that still point to /product/ URLs |
| Submit the new sitemap | Submit Shopify's /sitemap.xml in Search Console |
| Move small and medium sites all at once | Launch the whole store on one day |
| Move during a low traffic period | Avoid launching in the weeks before Black Friday |

If the domain stays the same, which it usually does, you don't need Search Console's Change of Address tool. Google says to use it only for domain or subdomain changes.

Lost rankings after a WooCommerce move usually trace to one of three avoidable mistakes: product URLs that were redirected to the home page instead of the matching product, blog posts that weren't migrated at all, and SEO titles that were overwritten by product names. All three show up in Search Console within days, so check the Pages report and your top 50 landing pages daily for the first two weeks.

## How long does a WooCommerce to Shopify migration take?

Shopify says most businesses complete a Shopify migration in under three months ([Shopify](https://shopify.com/blog/store-migration-shopify-app)). The data import itself takes hours. The time goes into decisions and rebuilds, and a complete rebuild in my work averages 3 to 6 weeks.

| Phase | What happens |
| --- | --- |
| Audit | List every plugin, custom field, integration, URL and subscription; pull Search Console data for pages that earn traffic |
| Design and build | Theme chosen or built; product, collection and cart pages rebuilt for mobile conversion |
| Data migration | Test import, fix variant and image issues, then final import |
| Apps and integrations | Reviews, subscriptions, email, search and tracking set up |
| Redirects | Every URL mapped and tested |
| Subscription migration | Payment method check, product mapping, preview |
| Launch | DNS switched, final inventory and order import, subscriptions cut over |
| Watch | Daily checks of Search Console, conversion and checkout errors for two weeks |

## WooCommerce to Shopify migration checklist

| Before launch | Done |
| --- | --- |
| Every plugin listed with its Shopify replacement | |
| Custom fields moved to metafields | |
| Products, images, SKUs and barcodes imported and spot checked | |
| Orders imported for history and reports | |
| Customers imported with correct marketing consent | |
| Reviews imported into the new review app | |
| Blog posts and pages moved with their slugs | |
| SEO titles and meta descriptions moved | |
| Redirect CSV covering every indexed URL, tested with and without trailing slashes | |
| Subscription payment methods verified and products mapped | |
| GA4, ad pixels and server side events tested with a real order | |
| Customer email explaining the move and the password reset | |
| Sitemap submitted in Search Console on launch day | |

My [Shopify replatforming checklist](/shopify-replatforming-checklist) goes further on each line, and [my migration service page](/shopify-migration) covers how I run the move.

## Should I move to Shopify Plus?

Only when the numbers justify it. Plus starts at $2,300 a month, and its advantages (checkout customization, higher automation limits, lower card rates and B2B features) matter mainly for brands doing several million a year. Most stores leaving WooCommerce belong on Grow or Advanced first. I break down where the line sits in [is Shopify Plus worth it](/shopify-plus-worth-it).

## How I checked this

Every platform fact on this page comes from the vendor's own current documentation, opened on December 23, 2026: Shopify's pricing page, Shopify Help Center pages on URL redirects and customer imports, Shopify's guide to its Store Migration app, WooCommerce's permalink documentation, Skio's WooCommerce migration documentation and Google's site move guidance. The market share figures are W3Techs' live counts, which measure websites, not revenue, so they overstate WooCommerce's share of sales because many WooCommerce sites are small. The Shop Pay figures are Shopify's own, from a study it commissioned and didn't publish in full.

The revenue table is a worked example with stated inputs, not a forecast for any store. What a migration earns depends on what you rebuild, which is why I separate the platform change from the page rebuild throughout.

## Sources

- [Shopify: plans and pricing](https://shopify.com/pricing)
- [Shopify: Store Migration app guide, July 21, 2026](https://shopify.com/blog/store-migration-shopify-app)
- [Shopify Help Center: creating and managing URL redirects](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)
- [Shopify Help Center: importing and exporting customer lists](https://help.shopify.com/en/manual/customers/import-export-customers)
- [Shopify: Shop Pay conversion figures](https://www.shopify.com/blog/shop-pay)
- [WooCommerce: permalinks documentation](https://woocommerce.com/document/permalinks/)
- [Skio: migrating from WooCommerce to Shopify](https://help.skio.com/docs/migrations-migrating-from-woocommerce-to-shopify-skio)
- [Cart2Cart WooCommerce import on the Shopify App Store](https://apps.shopify.com/cart2cart-woocommerce-import)
- [Google Search Central: site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?authuser=4)
- [W3Techs: usage of ecommerce systems, December 23, 2026](https://w3techs.com/technologies/subdetails/ecommerce)
- [My Shopify replatforming checklist](/shopify-replatforming-checklist)
- [How to migrate Shopify subscriptions](/migrate-shopify-subscriptions)
- [Shopify conversion rate benchmarks](/shopify-conversion-rate-benchmarks)
