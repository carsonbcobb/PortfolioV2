---
slug: /shopify-speed-optimization
status: new
cluster: cro-hiring
hub: /shopify-conversion-optimization
title_tag: "Shopify Speed Optimization 2026: Fixes That Move Sales"
meta_description: "76% of Shopify sites pass Core Web Vitals on mobile, yet the median brand homepage ships 604 KB of HTML and 28 scripts. The speed fixes that raise conversion."
h1: "Shopify speed optimization: the fixes that actually move sales"
updated: 2026-12-23
author_block: true
offer:
  headline: "Slow store, and apps you're afraid to remove?"
  body: "I speed up Shopify stores where it moves sales: product pages and mobile first. On one rebuild, mobile load time went from 7.9 to 2.1 seconds, conversion rose 24% and the work paid for itself in 6 weeks. Speed is part of every plan."
  cta_label: "See Fix the Leaks"
  cta_url: /start?offer=fix-the-leaks
related:
  - /reports/shopify-homepage-page-weight-scripts-2026
  - /reports/shopify-image-loading-speed-2026
  - /shopify-low-conversion-rate
  - /shopify-page-builders
  - /shopify-developer-rates
faq: from_h2_questions
---

The speed fixes that move sales on Shopify are the ones shoppers feel on a phone: the main product image loading first, the buy box appearing without jumping around, and the page not waiting on app code that does nothing there. Shopify itself is fast: the HTTP Archive's 2025 Web Almanac found 76% of Shopify sites pass Core Web Vitals on mobile, against 35% for WooCommerce and Magento. What slows a Shopify brand store down is what gets added on top. In my November 2026 check of 609 Shopify brand homepages, the median homepage shipped 604 KB of HTML and 28 script tags before a single image loaded, and 34% of product pages lazy loaded the main product image, which tells the browser to wait on the one thing shoppers came to see.

So the work is mostly subtraction and ordering: remove leftover and unused app code, load the main image first, keep scripts off pages where they do nothing, and stop the buy box from shifting. That's what moves sales. Chasing a perfect PageSpeed score usually doesn't.

This page sets out the targets, how Shopify compares to other platforms, what weighs down a typical brand store, the fixes ranked by impact, how to find your own problems, and what faster speed is worth in revenue.

## Key numbers at a glance

| Measure | Figure | Source |
| --- | --- | --- |
| Shopify sites passing Core Web Vitals on mobile | 76% | HTTP Archive Web Almanac 2025 |
| WooCommerce and Magento sites passing on mobile | 35% each | HTTP Archive Web Almanac 2025 |
| Median Shopify brand homepage HTML | 604 KB | My check of 609 homepages, Nov 2026 |
| Brand homepages over 1 MB of HTML | 21% | Same |
| Median script tags on a brand homepage | 28 | Same |
| Product pages that lazy load the first product image | 34% | My check of 596 product pages, Nov 2026 |
| Product pages marking an image high priority | 43% | Same |
| Retail conversion change per 0.1 second faster on mobile | +8.4% (correlation across 37 brand sites) | Deloitte, via web.dev |

## How fast should a Shopify store be?

Google's Core Web Vitals give the targets, and Shopify's own web performance report uses the same ones. Each metric is judged at the 75th percentile of real visits, so three quarters of your visitors need to get a good experience, not just the average one.

| Metric | What it measures | Good | Needs improvement | Poor |
| --- | --- | --- | --- | --- |
| Largest Contentful Paint (LCP) | How fast the largest thing on screen loads, usually the main product image | 2.5 seconds or less | Over 2.5 up to 4 seconds | Over 4 seconds |
| Interaction to Next Paint (INP) | How fast the page responds to taps, such as choosing a variant or adding to cart | 200 milliseconds or less | Over 200 up to 500 ms | Over 500 ms |
| Cumulative Layout Shift (CLS) | How much the layout jumps while loading | 0.1 or less | Over 0.1 up to 0.25 | 0.25 or more |

Source: web.dev Core Web Vitals; Shopify Help Center, web performance reports.

Shopify's web performance report sits in the Shopify admin. It's based on real user data, it can be delayed by up to 36 hours, and it covers the last 90 days. Start with mobile product pages, because that's where most of your revenue is decided. Shopify, citing Contentsquare's 2026 benchmark, says mobile now makes up 70% of all ecommerce traffic.

## How fast are Shopify stores compared to other platforms?

Shopify starts ahead. Its hosting, CDN and checkout are managed for you, which is why it leads on real user speed among large ecommerce platforms.

| Platform | Sites with good Core Web Vitals on mobile |
| --- | --- |
| Shopify | 76% |
| Squarespace Commerce | 69% |
| OpenCart | 68% |
| Wix eCommerce | 66% |
| PrestaShop | 50% |
| WooCommerce | 35% |
| Magento | 35% |

Source: HTTP Archive Web Almanac 2025, ecommerce chapter (published January 2026). The same chapter puts Shopify at 25.3% of ecommerce sites on mobile.

That 76% is across all Shopify sites, including many small, simple stores. Established brand stores run far more apps, tracking and content, which is why many of them fall into the other 24%.

## How heavy is a typical Shopify brand store?

Heavier than it needs to be. Here is what I found across Shopify brand stores in November 2026.

| Measure | Result |
| --- | --- |
| Median homepage HTML (609 homepages) | 604 KB |
| Homepages over 1 MB of HTML | 21% (126 stores) |
| Median script tags | 28 |
| Homepages with 60 or more script tags | 6% |
| Median outside script hosts | 6 |
| Median images in the homepage source | 69 |
| Homepages with 100 or more images in the source | 33% |
| Homepages with video in the source | 40% |
| Homepages loading Google Fonts | 31% |
| Product pages lazy loading the first product image | 34% |
| Product pages marking an image fetchpriority high | 43% |
| Product pages preloading an image | 12% |

Sources: my [homepage page weight report](/reports/shopify-homepage-page-weight-scripts-2026) (609 homepages) and my [image loading report](/reports/shopify-image-loading-speed-2026) (598 homepages and 596 product pages).

By product area, apparel (762 KB median HTML) and home (701 KB) were heaviest, and food and drink (454 KB) lightest. In an earlier study of 153 homepages, the typical homepage called 20 outside companies, and 18% called 30 or more ([tech stack report](/reports/shopify-tech-stack-report-2026)).

## What slows down a Shopify store the most?

Five things, in the order I usually find them.

1. **App code, including code from apps you removed.** Shopify's own help center says some apps add code to your theme "that isn't automatically removed when you uninstall the app." Leftover snippets keep loading on every page. In my homepage study, almost half of stores carried code from two or more review tools, which usually means at least one is a leftover.
2. **The main image loading late.** Lazy loading tells the browser not to fetch an image until it's about to scroll into view. That's right for images further down the page and wrong for the main product image. Google's web.dev team measured this. Across the web, pages using lazy loading had a median 75th percentile LCP of 3,546 milliseconds against 2,922 without it, and in a lab test on WordPress sites, turning lazy loading off for images in the first screen cut median LCP on archive pages by about 13% on desktop and 15% on mobile.
3. **Third party tags.** Every pixel, chat widget, heatmap, review carousel and popup adds requests and main thread work. The HTTP Archive's 2024 Web Almanac found 92% of pages load at least one third party, with a median of 27 on the top million sites.
4. **Heavy hero sections.** Autoplay video, carousels and large uncompressed images at the top of the page delay LCP and push the buy box down.
5. **Layout shifts in the buy box.** Review stars, price badges, installment messaging and subscription widgets that load late push the add to cart button around, which is both a CLS problem and a missed tap problem.

## Which speed fixes move sales?

Rank fixes by what the shopper feels on a phone on a product page, not by points in a lab score.

| Fix | What it improves | Effort | Impact on sales |
| --- | --- | --- | --- |
| Load the main product image eagerly with high fetch priority | LCP on product pages | Low | High |
| Remove leftover code from uninstalled apps | Everything; fewer requests on every page | Low to medium | High |
| Load app scripts only on the pages that use them | LCP and INP | Medium | High |
| Reserve space for review stars, badges and installment widgets | CLS in the buy box | Low | Medium to high |
| Replace autoplay video or carousels at the top with one sized image | LCP, especially on mobile | Low | Medium to high |
| Remove unused tracking pixels and duplicate tags | INP and total script time | Low | Medium |
| Compress and size images to the space they fill on mobile | LCP and data use | Low | Medium |
| Limit fonts and font weights; self host where possible | LCP and layout stability | Low | Low to medium |
| Update an outdated theme | Everything | Medium to high | Medium to high |
| Rebuild page builder pages as theme sections | Script weight on those pages | Medium | Depends on traffic to those pages |

The theme update deserves attention. In my November 2026 check of 599 brand stores, 76% ran a theme that wasn't linked to its Theme Store listing, so it can't receive the developer's speed and accessibility updates, and of 80 stores on Dawn, 30 ran version 10 or older ([most popular Shopify themes](/reports/most-popular-shopify-themes-2026)). Shopify requires Theme Store themes to have a minimum average Lighthouse performance score of 60 across home, product and collection pages, so a current version of a Theme Store theme is a reasonable starting point. More on builders in [Shopify page builders compared](/shopify-page-builders).

## How do I find what's slowing my store?

Use field data to find which pages are slow, then lab tools to find why.

| Step | Tool | What to look for |
| --- | --- | --- |
| 1. Find slow page types | Shopify web performance report | Which of LCP, INP or CLS is "Poor" or "Moderate" on mobile |
| 2. Confirm with Google's data | Search Console Core Web Vitals report or PageSpeed Insights field data | Groups of URLs failing, usually product or collection pages |
| 3. Find the cause on one page | PageSpeed Insights lab test or Chrome DevTools | The LCP element, long tasks, layout shifts, third party script time |
| 4. List every outside script host | View page source, search "script src" | Hosts you can't match to an app you use |
| 5. Check the main image | View page source on a product page | loading="lazy" on the first product image, missing fetchpriority |
| 6. Test on a real phone | A mid range phone on mobile data | Whether the buy box is visible and tappable fast |

Step 4 is where most of the quick wins come from. Match each outside host to an app you actively use. Anything left over is either a removed app's leftover snippet or a tool nobody looks at. Remove both, then retest.

## Does a speed app fix a slow Shopify store?

Rarely on its own. Speed apps can defer scripts, lazy load images and compress files, but they can't remove the code that's slowing you down, and some add their own. A speed app that lazy loads every image can make things worse by lazy loading the main product image, the exact problem web.dev's study measured. The lasting fix is removing and reordering what loads. Use a speed app only after the cleanup, and only for something specific you can measure.

## Does page speed affect Google rankings?

Somewhat. Google says Core Web Vitals, along with other page experience aspects, align with what its core ranking systems "seek to reward," and it highly recommends that site owners achieve good Core Web Vitals. In practice, relevance and content decide most rankings, and speed works as a tiebreaker between similar pages. The bigger reason to be fast is the shopper, not the ranking: a slow product page loses the sale whether the visitor came from Google, an ad or an AI assistant.

That last group matters more every month. Adobe reported that AI referral traffic to US retail sites rose 62% year over year in July 2026 and that those visitors converted 60% better than other traffic. AI referred shoppers usually land directly on a product page ready to decide, so a slow first screen wastes exactly the visitors who were closest to buying.

## How much is faster speed worth?

The best known study is Deloitte's "Milliseconds Make Millions," done with Google. It monitored mobile load times on 37 European and American brand sites across more than 30 million sessions for 30 days at the end of 2019. For retail sites, a 0.1 second improvement in mobile speed went with an 8.4% rise in conversion rate and 9.2% more spent per order. That's a correlation across sites, not a controlled test, so I use it as a ceiling, not a forecast.

Here's the math on a store with 80,000 sessions a month, a 1.8% conversion rate and a $75 average order, using deliberately conservative lifts.

| Scenario | Conversion rate | Orders a month | Revenue a month | Gain a year |
| --- | --- | --- | --- | --- |
| Today | 1.8% | 1,440 | $108,000 | |
| Speed work lifts conversion 3% | 1.854% | 1,483 | $111,240 | About $38,900 |
| Speed work lifts conversion 6% | 1.908% | 1,526 | $114,480 | About $77,800 |
| Speed work lifts conversion 10% | 1.98% | 1,584 | $118,800 | About $129,600 |

Even the smallest case pays back a few days of cleanup work many times over. My [conversion revenue calculator](/tools/conversion-revenue-calculator) runs the same math for your numbers. And speed compounds with everything else, because every visitor you pay for converts at your current rate.

## What does a fast Shopify product page look like?

A short checklist for the page that matters most.

| Check | Target |
| --- | --- |
| Main product image | Not lazy loaded; fetchpriority high; sized for mobile |
| Buy box on the first mobile screen | Price, reviews, variant picker, add to cart visible without scrolling |
| Layout shift | Space reserved for stars, badges, installments and subscription options |
| Scripts | Only apps used on product pages load there |
| Hero media | No autoplay video above the buy box on mobile |
| Fonts | Two families or fewer, limited weights |
| Field data | LCP 2.5 seconds or less, INP 200 ms or less, CLS 0.1 or less at the 75th percentile |

## What I see in my work

I've done conversion and growth work for Shopify brands for seven years, and I do the implementation myself, including speed work. The pattern I see most is a store with a perfectly good theme slowed down by years of apps: two review tools, two popup tools, three analytics scripts and the leftover code of apps removed long ago. Nobody wants to remove anything because nobody knows what's safe to remove.

The fix is methodical. List every script host, match each to an app in use, remove the rest, fix the main image, reserve space in the buy box, and retest on a real phone. I treat speed as part of conversion work, not a separate project, because a faster page that still doesn't answer the shopper's questions doesn't sell more. On one store rebuild, mobile load time went from 7.9 to 2.1 seconds, conversion rose 24% and the work paid for itself in 6 weeks, and an intimates brand's mobile performance score went from 31 to 85. Rebuilt pages across my client work average a 2.1x conversion lift, and a health and wellness brand I work with went from 2.4% to 6.7% conversion. More on what drags conversion down: [why your Shopify conversion rate is low](/shopify-low-conversion-rate).

## Methodology and limits

Targets come from Google's Core Web Vitals documentation and Shopify's web performance report documentation. Platform comparisons come from the HTTP Archive's 2025 Web Almanac ecommerce chapter, which measures all detected sites on each platform, not just brand stores. My own figures come from automated reads of Shopify brand store pages in November 2026, with client stores excluded; they measure the page source as first sent, so scripts injected later by apps, app embeds and pixels aren't counted and real totals are higher. The lazy loading figures come from web.dev's analysis, which mixes correlation across the web with a lab test on WordPress sites. Deloitte's speed and conversion figures are a cross site correlation from 2019 data, which is why the worked example uses smaller, conservative lifts. Your own result depends on your traffic, products and what's slowing your pages.

## Sources

- [web.dev: Core Web Vitals](https://web.dev/articles/vitals)
- [Shopify Help Center: web performance reports](https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports)
- [HTTP Archive Web Almanac 2025: ecommerce](https://almanac.httparchive.org/en/2025/ecommerce)
- [HTTP Archive Web Almanac 2024: third parties](https://almanac.httparchive.org/en/2024/third-parties)
- [web.dev: the performance effects of too much lazy loading](https://web.dev/articles/lcp-lazy-loading)
- [web.dev: Milliseconds make millions (Deloitte study)](https://web.dev/case-studies/milliseconds-make-millions)
- [Google Search Central: Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Shopify Help Center: uninstalling apps](https://help.shopify.com/en/manual/apps/uninstalling-apps)
- [Shopify Theme Store requirements](https://shopify.dev/docs/storefronts/themes/store/requirements)
- [Shopify: mobile vs desktop conversion rates (citing Contentsquare)](https://www.shopify.com/blog/mobile-vs-desktop-conversion-rates)
- [Digital Commerce 360: Adobe AI referral traffic data, July 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)
- [My Shopify homepage page weight report, 609 stores](/reports/shopify-homepage-page-weight-scripts-2026)
- [My Shopify image loading report, 599 stores](/reports/shopify-image-loading-speed-2026)
- [My Shopify tech stack report](/reports/shopify-tech-stack-report-2026)
- [My most popular Shopify themes report, 599 stores](/reports/most-popular-shopify-themes-2026)
