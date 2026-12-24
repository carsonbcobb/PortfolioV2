---
title: "Shopify CRO Checklist (2026), Tested on 599 Stores"
description: "A Shopify CRO checklist built from 599 brand stores: only 11% show a delivery estimate, 18% pass basic accessibility checks and 33% run A/B tests."
slug: "/reports/shopify-cro-checklist-2026"
h1: "The Shopify CRO checklist, tested on 599 brand stores"
answer: "This is the checklist I use on every Shopify store I work on, with the share of 599 brand stores that pass each check. Most stores miss the basics: only 11% show a delivery estimate on the product page, 18% pass basic accessibility checks and 33% load an A/B testing tool. Those gaps line up with why shoppers leave: in Baymard's research, 20% of US shoppers abandoned a checkout because delivery was too slow and 13% because the returns policy wasn't satisfactory."
datePublished: 2026-11-17
dateModified: 2026-12-23
author: true
cta: cro
reportStores: 617
faq:
  - question: "What should be on a Shopify CRO checklist?"
    answer: "The product page buy box (delivery estimate, guarantee, clear variant picker, fast first image), product page content (who it's for, how to use it, comparisons), collection filters and sorting, search that handles typos, accessibility basics, and a testing and measurement setup."
  - question: "What do most Shopify stores miss for conversion?"
    answer: "In my November 2026 scans, the rarest were a delivery estimate on the product page (11%), passing five basic accessibility checks (18%), comparison content on the product page (25%) and an A/B testing tool (33%)."
  - question: "What is the first CRO fix for a Shopify store?"
    answer: "Usually the product page buy box on the top selling products: make the first image load fast, show delivery timing and the guarantee next to the button, and use buttons instead of dropdowns for variants. Then test changes rather than guessing."
  - question: "What is a good conversion rate for a Shopify store?"
    answer: "Shopify, citing Littledata, put the average Shopify conversion rate at 1.3% as of November 2026, with the top 20% of stores at 2.8% or higher. The checklist gaps in this report are among the most common reasons a store sits below that top group."
  - question: "Should the first product image be lazy loaded on Shopify?"
    answer: "No. Chrome's guidance says never to use loading=\"lazy\" on the largest image in the first screen and to mark it fetchpriority=\"high\" instead. In my scan, 66% of stores didn't lazy load the first product image and only 43% marked it high priority."
  - question: "How accessible are Shopify stores?"
    answer: "Only 18% of the 599 stores I checked passed all five basic accessibility checks. WebAIM's 2026 scan of the top million home pages found detected WCAG failures on 95.9% of them, and Shopify home pages averaged 75.1 detected errors, 33.9% above the overall average."
  - question: "Do most Shopify stores run A/B tests?"
    answer: "No. Only 33% of stores loaded an A/B testing tool in my November 2026 scan, while 41% loaded a session recording tool. In my own client work, winning tests average a 14% lift."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026 with outside research and new breakdowns.**

This is the checklist I use on every Shopify store I work on, with the share of 599 Shopify brand stores that pass each check. Most stores miss the basics: only 11% show a delivery estimate on the product page, 18% pass five basic accessibility checks, 34% state a guarantee or easy returns near the buy button, and 33% load an A/B testing tool.

Those gaps line up closely with why shoppers leave. In Baymard Institute's survey of US shoppers who abandoned a checkout, 20% said delivery was too slow, 19% didn't trust the site with their card details and 13% weren't satisfied with the returns policy. And the stakes are large: Shopify, citing Littledata, put the average Shopify conversion rate at 1.3% as of November 2026, with the top 20% of stores at 2.8% or higher.

Most CRO checklists are a list of best practices with no sense of which ones matter. This one shows how many established Shopify brands actually do each thing, how that compares with outside research, and where to start. The checks most stores fail are where a store can pull ahead fastest.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Product pages showing a delivery estimate | 11% | 599 stores |
| Stores passing all five basic accessibility checks | 18% | 599 stores |
| Product pages comparing options | 25% | 617 stores |
| Stores loading an A/B testing tool | 33% | 617 stores |
| Product pages stating a guarantee or easy returns | 34% | 599 stores |
| Product pages using variant buttons, not dropdowns | 42% of pages with choices | 599 stores |
| Average Shopify conversion rate, November 2026 | 1.3% (top 20% at 2.8%+) | Littledata, via Shopify |
| Home pages with detected WCAG failures | 95.9% | WebAIM Million 2026 |

## What does the product page buy box need?

| Check | Pass rate | Fail rate |
| --- | --- | --- |
| First product image not lazy loaded | 66% | 34% |
| Quantity selector | 63% | 37% |
| Product recommendations | 51% | 49% |
| Image marked high priority | 43% | 57% |
| Variant buttons, not dropdowns (pages with choices) | 42% | 58% |
| Sticky add to cart | 37% | 63% |
| Guarantee or free returns stated | 34% | 66% |
| Delivery estimate shown | 11% | 89% |

The buy box is the part of the product page around the price and the add to cart button. It's where the last questions get answered: when will it arrive, what if it doesn't work, which option is right.

**Delivery and returns.** 89% of product pages don't say when the order will arrive, and 66% don't state a guarantee or easy returns. Those are two of the top reasons shoppers give for abandoning in Baymard's research (slow delivery at 20%, an unsatisfactory returns policy at 13%). Baymard's product page benchmark also found 44% of large sites don't show a return policy link or summary on the product page, so big retailers have the same gap.

**Variant pickers.** 58% of pages with choices still use dropdowns. Baymard's benchmark of large sites found 57% don't use buttons for size selection, almost the same share. Buttons show every option at once and work better with a thumb. More in my [variant picker report](/reports/shopify-variant-picker-buttons-vs-dropdowns-2026).

**The first image.** 34% of stores lazy load the first product image and 57% don't mark it high priority. Chrome's own guidance says "Never use `loading="lazy"` on the LCP image" and recommends adding `fetchpriority="high"` to it. Google's web.dev team found, in a lab test, that lazy loading only images below the fold improved Largest Contentful Paint by 14% to 18% on archive pages compared with lazy loading everything. More in my [image loading report](/reports/shopify-image-loading-speed-2026).

## What should the product page content cover?

| Check | Pass rate | Fail rate |
| --- | --- | --- |
| Mentions shipping | 93% | 7% |
| Says what it's made of | 75% | 25% |
| Says who it's for | 38% | 62% |
| Explains how to use it | 31% | 69% |
| Mentions testing or certification | 30% | 70% |
| Compares options | 25% | 75% |
| Video | 24% | 76% |

Shipping and materials are well covered because they are easy to write. The content that helps a shopper decide is rarer: who the product is for (38%), how to use it (31%) and how it compares with other options (25%). Those are also the questions shoppers now ask AI before they reach the store, which is why I cover them in [what AI named brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026).

Images carry part of this load too. Baymard found 42% of users try to judge a product's size from its images, and 37% of large sites don't show the product in scale.

## Do collections and search help shoppers find the right product?

| Check | Pass rate | Fail rate |
| --- | --- | --- |
| Search still finds products with a missing letter | 90% | 10% |
| Search returns something for "gift" | 89% | 11% |
| Search still finds products with swapped letters | 73% | 27% |
| Sorting on collections | 63% | 37% |
| Filters on collections | 62% | 38% |
| Collection description | 49% | 51% |

Search held up better than I expected: 90% of stores still find products with a missing letter. Swapped letters are harder, and 27% of stores fail them. Collection pages are the weaker spot. Baymard's 2025 benchmark rates product list UX "poor" to "mediocre" on 58% of large desktop sites and 78% of mobile sites. My [filters and sorting report](/reports/shopify-collection-filters-sorting-2026) and [site search report](/reports/shopify-site-search-typos-2026) go deeper.

## How accessible are Shopify stores?

| Check | Pass rate | Fail rate |
| --- | --- | --- |
| Zoom allowed on mobile | 93% | 7% |
| Skip to content link | 83% | 17% |
| Exactly one H1 | 54% | 46% |
| No links without a name | 46% | 54% |
| Passes all five basic accessibility checks | 18% | 82% |

Only 18% of stores pass all five checks. The wider web is no better. WebAIM's 2026 scan of the top one million home pages found detected WCAG 2 failures on 95.9% of them, an average of 56.1 errors per page. Shopify home pages averaged 75.1 detected errors, 33.9% above the overall average.

| WebAIM Million 2026, most common errors | Share of home pages | Related check in my scan | My fail rate |
| --- | --- | --- | --- |
| Low contrast text | 83.9% | (not checked) | |
| Missing image alt text | 53.1% | Part of the five checks | |
| Missing form input labels | 51% | Part of the five checks | |
| Empty links | 46.3% | No links without a name | 54% |
| Empty buttons | 30.6% | (not checked) | |
| Missing document language | 13.5% | (not checked) | |

Accessibility matters for conversion because the same problems that block a screen reader user (unlabeled buttons, links with no name, zoom turned off) also make a store harder to use for everyone on a small screen. It also carries legal risk in the US; see [Shopify ADA lawsuits](/shopify-ada-lawsuits) and my [accessibility statistics](/reports/shopify-accessibility-statistics-2026).

## Are Shopify stores set up to test and measure?

| Check | Pass rate | Fail rate |
| --- | --- | --- |
| Session recording tool | 41% | 59% |
| Attribution tool | 40% | 60% |
| A/B testing tool | 33% | 67% |

More stores watch shoppers (41% load a session recording tool) than test changes (33%). Recordings show where people struggle; tests show whether a fix works. A checklist gets a store to average. Testing tells you what works for your shoppers. More in my [A/B testing tools report](/reports/shopify-ab-testing-tools-2026) and [Intelligems vs Shoplift](/intelligems-vs-shoplift).

## Do stores have the pages shoppers use to decide?

| Check | Pass rate | Fail rate |
| --- | --- | --- |
| Reviews page | 49% | 51% |
| Product quiz or finder | 40% | 60% |
| Science or testing page | 24% | 76% |
| Comparison page | 11% | 89% |

Decision pages answer the questions that come before a product page: which one is right for me, does it work, how is it different. Only 11% of stores have a comparison page. My [comparison pages report](/reports/shopify-comparison-pages-2026) covers why that gap matters for AI answers too.

## Which fixes match why shoppers abandon?

Here is each of Baymard's top abandonment reasons next to the check in this report that addresses it.

| Baymard reason for abandoning checkout | US shoppers | Checklist item | Stores passing |
| --- | --- | --- | --- |
| Extra costs too high (shipping, tax, fees) | 40% | Mentions shipping on the product page | 93% |
| Delivery was too slow | 20% | Delivery estimate shown | 11% |
| Didn't trust the site with card details | 19% | Guarantee stated, reviews page | 34%, 49% |
| Checkout too long or complicated | 17% | (checkout, outside this scan) | |
| Returns policy wasn't satisfactory | 13% | Guarantee or free returns stated | 34% |
| Couldn't see total cost up front | 12% | Mentions shipping on the product page | 93% |
| Not enough payment methods | 9% | (checkout, outside this scan) | |

Source for the first two columns: Baymard Institute, cart abandonment research, updated October 28, 2026 (excluding shoppers who were only browsing).

The mismatch is clearest on delivery. One in five abandoning shoppers cites slow delivery, and only one in nine product pages says when the order will arrive. Mentioning shipping is common (93%), but a vague "fast shipping" line doesn't answer "will it be here by Friday."

## Where should a Shopify store start with CRO?

Work from the bottom of each table up, on your top selling products first:

1. **The buy box.** Delivery estimate, guarantee line, buttons for variants, fast first image. ([Buy box](/reports/shopify-product-page-buy-box-2026), [variant pickers](/reports/shopify-variant-picker-buttons-vs-dropdowns-2026), [image loading](/reports/shopify-image-loading-speed-2026))
2. **Product page content.** Who it's for, how to use it, how it compares. ([What AI named brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026))
3. **Navigation.** Filters by need, sorting, and search that survives typos. ([Filters](/reports/shopify-collection-filters-sorting-2026), [site search](/reports/shopify-site-search-typos-2026))
4. **Accessibility basics.** Labels, alt attributes, zoom. ([Accessibility statistics](/reports/shopify-accessibility-statistics-2026))
5. **Then test.** A checklist gets you to average. Testing tells you what works for your shoppers. ([A/B testing on Shopify](/reports/shopify-ab-testing-tools-2026))

| Fix | Stores already passing | Typical effort | Where it pays off |
| --- | --- | --- | --- |
| Delivery estimate in the buy box | 11% | Low (app or theme block) | Every product page |
| Guarantee or returns line near the button | 34% | Low (copy) | Every product page |
| First image eager loaded and high priority | 43% to 66% | Low (theme code) | Mobile speed |
| Variant buttons instead of dropdowns | 42% | Medium (theme) | Products with options |
| "Who it's for" and "how to use" content | 31% to 38% | Medium (copy per product) | Top sellers first |
| Accessibility basics | 18% | Medium (theme audit) | Whole store |
| A/B testing tool | 33% | Medium (tool and process) | Everything after |

To run these checks with your own data behind them, see [what a Shopify CRO audit should include](/shopify-cro-audit). For budgets, see [how much Shopify CRO costs](/shopify-cro-cost). If sales just fell, start with [why Shopify sales drop](/shopify-sales-dropped). The AI side of the same work is in the [AI search checklist for Shopify](/reports/ai-search-checklist-shopify-2026).

## How do I run this checklist on my own store?

Most of these checks take a few minutes each and need nothing more than a phone and the page source.

1. **Open your best selling product on your phone.** Without scrolling, can you see the price, the reviews, the add to cart button, when it will arrive and what happens if it doesn't work out? Each missing item is a fail.
2. **Tap through the options.** If size, color or flavor is a dropdown, count it as a fail.
3. **View the page source and find the first product image.** If it has `loading="lazy"`, or lacks `fetchpriority="high"`, note it for your developer.
4. **Read the description as a stranger.** Does it say who the product is for, how to use it, and how it differs from the obvious alternative?
5. **Search your store with a typo.** Swap two letters in your best seller's name and see if it still appears.
6. **Open your biggest collection.** Can you filter by the thing shoppers choose by, and sort by best selling and price?
7. **Run an accessibility checker** such as WebAIM's WAVE on the homepage and one product page, and fix unlabeled buttons and links first.
8. **Check your tools.** Is anything in place to test a change before you roll it out to everyone?

Do it again every quarter, and after any theme change or app install, because themes and apps change the buy box more often than anyone expects.

## What is moving up the checklist worth? A worked example

Here is the math for a store at Littledata's November 2026 Shopify average. The traffic and order value are assumptions; the conversion rates come from the benchmark and from my own test results.

| Scenario | Sessions a month | Conversion rate | Orders | Average order value | Revenue a month |
| --- | --- | --- | --- | --- | --- |
| Shopify average (Littledata) | 30,000 | 1.3% | 390 | $90 | $35,100 |
| One winning test at my average lift of 14% | 30,000 | 1.48% | 444 | $90 | $39,960 |
| Top 20% threshold (Littledata) | 30,000 | 2.8% | 840 | $90 | $75,600 |

A single winning test at my client average adds about $4,860 a month, or $58,320 a year, at this traffic. Reaching the top 20% threshold more than doubles revenue from the same traffic. No single checklist item gets a store there; the stores that get there fix the buy box, the content and the navigation, then keep testing. My [conversion revenue calculator](/tools/conversion-revenue-calculator) runs this with your own numbers, and my [conversion rate benchmarks](/shopify-conversion-rate-benchmarks) compare every current dataset.

## What I see in my work

I've run conversion work for Shopify brands for seven years, and I do the implementation myself. This checklist is the order I work in. Rebuilt pages across my client work average a 2.1x conversion lift, and winning tests average a 14% lift. A health and wellness brand went from 2.4% to 6.7% conversion, and a subscription brand went from 3.8% to 5.3% with no extra ad spend. In almost every case, the first changes were from the top of this report: delivery and guarantee in the buy box, clearer options, and a faster first screen on mobile. Client work is under NDA, so brands aren't named; more on the [results page](/results).

Running this checklist on your store, and testing what matters, is my [Full Store Audit](/full-store-audit). The [gap report](/ai-visibility-check) is a quick first look.

For a step by step way to check your own store, see [how to review a Shopify store for conversion](https://ghostrevenue.co/guides/shopify-cro-audit/).

## Methodology and limits

- **Stores:** Shopify brand stores in six product areas from my dataset of 620, client stores excluded. Most checks come from 599 stores scanned November 17, 2026. Product page content, testing tools and measurement tools come from 617 stores scanned November 16 and 17, 2026.
- **Pages:** each store's homepage, the product page of the first product in its public feed, its all products collection, its predictive search and its page sitemap, read as first sent by the server.
- **Limits:** checks are automated and keyword or code based. They show whether something is present, not how well it works. One product page per store. Content added by apps after the page loads may be missed, so some pass rates (delivery estimates, sticky add to cart) may be slightly low.
- **December 2026 additions:** fail rates are 100 minus the pass rate. The abandonment table matches Baymard's reasons to my checks by hand. The worked example uses assumed traffic and order value with Littledata's benchmark rates and my client average test lift.
- **Outside data:** Baymard benchmarks large ecommerce sites; WebAIM scans the top million home pages; web.dev's lazy loading test was a lab test on WordPress pages. None of them is a study of Shopify brand stores specifically, so they are context for my data, not a direct comparison.

No store or brand is named in this report.

## Sources

- [Baymard Institute: cart abandonment rate statistics, updated October 28, 2026](https://baymard.com/lists/cart-abandonment-rate)
- [Baymard Institute: current state of ecommerce product page UX, updated March 18, 2026](https://baymard.com/blog/current-state-ecommerce-product-page-ux)
- [Baymard Institute: current state of product list and filtering UX, updated September 9, 2025](https://baymard.com/blog/current-state-product-list-and-filtering)
- [Shopify: ecommerce benchmarks (Littledata data), December 8, 2026](https://www.shopify.com/blog/ecommerce-benchmarks)
- [WebAIM: the WebAIM Million, 2026 report](https://webaim.org/projects/million/)
- [Chrome for Developers: optimize image priority](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority)
- [web.dev: the performance effects of too much lazy loading](https://web.dev/articles/lcp-lazy-loading)
- [My report: Shopify product page buy box](/reports/shopify-product-page-buy-box-2026)
- [My report: Shopify A/B testing tools](/reports/shopify-ab-testing-tools-2026)
- [My report: Shopify accessibility statistics](/reports/shopify-accessibility-statistics-2026)
- [My page: Shopify conversion rate benchmarks](/shopify-conversion-rate-benchmarks)
