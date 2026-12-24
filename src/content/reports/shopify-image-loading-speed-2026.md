---
title: "Shopify Image Loading 2026: 34% Lazy Load the Main Image"
description: "34% of Shopify brand product pages lazy load the first product image, delaying what shoppers see first. Only 43% mark an image high priority. From 599 stores."
slug: "/reports/shopify-image-loading-speed-2026"
h1: "Shopify image loading: a third of brand stores slow down the first image shoppers see"
answer: "In my November 2026 check of 599 Shopify brand stores, 34% of product pages lazy loaded the first product image, which tells the browser to wait on the largest thing shoppers see, and only 43% marked an image fetchpriority high. Google and Shopify both say never to lazy load the image likely to be the Largest Contentful Paint. Across the web, the HTTP Archive's 2025 Web Almanac found native lazy loading on the LCP image of 10.4% of mobile pages."
datePublished: 2026-11-17
dateModified: 2026-12-23
cta: cro
reportStores: 599
faq:
  - question: "Should the first product image be lazy loaded on Shopify?"
    answer: "No. The first image in view is usually the largest element on the page, and lazy loading tells the browser to wait before fetching it. Shopify's theme guidance says to eagerly load images visible in the initial viewport. In November 2026, 34% of Shopify brand product pages I checked lazy loaded their first product image."
  - question: "What is fetchpriority high and should Shopify stores use it?"
    answer: "It tells the browser to fetch an image early. It's meant for the main image in view, like the homepage hero or the first product photo. In a Google Flights test it cut LCP from 2.6 to 1.9 seconds. 43% of product pages and 51% of homepages I checked used it on at least one image."
  - question: "How much slower is a page when the main image is lazy loaded?"
    answer: "Noticeably. In Google's CrUX data the median 75th percentile LCP was 3,546 ms for pages using lazy loading against 2,922 ms without, and Shopify's performance team found Shopify sites that lazy loaded the LCP image had LCP about 3 seconds slower in 2022 HTTP Archive data."
  - question: "Are Shopify stores better or worse than the rest of the web at image loading?"
    answer: "Worse on lazy loading, better on priority hints. 34% of Shopify brand product pages lazy load the first product image, against 10.4% of mobile pages with native lazy loading on the LCP image in the 2025 Web Almanac. But 43% use fetchpriority high, against 17.3% across the web."
  - question: "How many images does a Shopify homepage load?"
    answer: "The median Shopify brand homepage had 69 image tags in its page source, and a third had 100 or more. Most were lazy loaded, which is right for images below the fold, but 11% of homepages with 10 or more images lazy loaded none of them."
  - question: "Do Shopify homepages use video?"
    answer: "40% of homepages had a video element or an embedded video in the page source. Video can be worth it, but a hero video should have a lightweight poster image and shouldn't block the first view."
  - question: "Should I preload my main product image on Shopify?"
    answer: "Usually not. Shopify's performance team advises against preloading images on HTML and Liquid sites in most cases, because eager loading plus fetchpriority high does the job. 12% of product pages I checked preloaded an image, against 2.1% of mobile pages across the web."
---

**By Carson Cobb. Data collected November 17, 2026. Updated December 23, 2026 with web wide benchmarks, Google and Shopify guidance, and a worked example.**

A third of Shopify brand product pages tell the browser to wait on the most important image. In my November 2026 check of 599 Shopify brand stores, 34% of product pages lazy loaded the first product image, and only 43% marked any image as high priority with `fetchpriority="high"`. Shopify's own theme guidance says to eagerly load images visible in the initial viewport and never lazy load the Largest Contentful Paint image ([Shopify theme performance docs](https://shopify.dev/docs/storefronts/themes/best-practices/performance/never-lazy-load-lcp-image)). Across the wider web, the HTTP Archive's 2025 Web Almanac found native lazy loading on the LCP image of 10.4% of mobile pages ([Web Almanac 2025, Performance](https://almanac.httparchive.org/en/2025/performance)), so Shopify brands make this mistake about three times as often.

On most product pages, the first product photo is the largest thing on screen and the element Google times for Largest Contentful Paint (LCP). How a theme tells the browser to load that one image makes a visible difference on mobile. This report covers what 599 stores do, how that compares with the web, what Google's and Shopify's own tests found, and what fixing it is worth.

## Key numbers at a glance

| Measure | Shopify brand stores | Base |
| --- | --- | --- |
| Product pages lazy loading the first product image | 199 (34%) | 591 product pages |
| Product pages with an image marked fetchpriority high | 257 (43%) | 596 product pages |
| Product pages preloading an image | 74 (12%) | 596 product pages |
| Homepages lazy loading the first image | 180 (30%) | 598 homepages |
| Homepages with an image marked fetchpriority high | 302 (51%) | 598 homepages |
| Homepages with 100 or more images in the source | 200 (33%) | 598 homepages |
| Homepages with 10 or more images and none lazy loaded | 64 (11%) | 598 homepages |
| Median image tags on a homepage | 69 | 598 homepages |
| Homepages with video | 239 (40%) | 598 homepages |

## How many Shopify product pages lazy load the main image?

| Check | Product pages | Share |
| --- | --- | --- |
| First product image lazy loaded | 199 of 591 | 34% |
| First product image loaded eagerly | 392 of 591 | 66% |
| Image marked fetchpriority high | 257 of 596 | 43% |
| No image marked fetchpriority high | 339 of 596 | 57% |
| Image preloaded in the head | 74 of 596 | 12% |

The "eagerly" and "no image marked" rows are the remainders of the rows above them.

Lazy loading is good for images further down the page and bad for the first one in view. `loading="lazy"` tells the browser to hold off on an image until it's about to scroll into view. For an image that's already in view, the browser has to wait until it has laid out the page to work that out, so the download starts later than it would have. Shopify's guidance explains a second problem with JavaScript lazy loaders: they swap `src` for `data-src`, which hides the image URL from the browser's preload scanner until scripts run.

The 34% usually isn't a choice anyone made. Themes and apps apply lazy loading to every image in a product gallery, including the first, or a custom section sets `loading="lazy"` on all images to pass a speed audit.

## How does Shopify compare with the rest of the web?

| Measure | Shopify brand stores (my check, Nov 2026) | All mobile pages (Web Almanac 2025) |
| --- | --- | --- |
| Main image lazy loaded | 34% of product pages (first product image) | 10.4% (native lazy on LCP image) |
| Main image lazy loaded, native or JavaScript | Not measured separately | About 16 to 17% |
| fetchpriority high on the main image | 43% of product pages (any image) | 17.3% (on the LCP image) |
| Main image preloaded | 12% of product pages (any image) | 2.1% (LCP image) |
| Pages where the LCP element is an image | Not measured | 76.0% |
| Pages with good LCP | Not measured | 62% |
| Pages with good Core Web Vitals overall | Not measured | 48% |

Source for the right column: [HTTP Archive Web Almanac 2025, Performance chapter](https://almanac.httparchive.org/en/2025/performance).

The comparison isn't exact. The Almanac identifies the actual LCP element on each page; I identify the first product image in the source, which is usually but not always the LCP. And my fetchpriority and preload counts are for any image on the page, not only the main one. Still, the pattern is clear. Shopify brand stores are more likely than the average site to lazy load the main image, and also more likely to use priority hints, often on the same theme. Modern Shopify themes ship fetchpriority on the hero; custom sections and gallery apps then undo it with lazy loading.

There is good news in the trend. Shopify's performance team reported in 2022 that 59% of Shopify sites lazy loaded their LCP image in 2021 HTTP Archive data, against nearly 17% across the top 8 million pages ([Shopify Performance blog](https://performance.shopify.com/blogs/blog/optimizing-images-for-performance-on-shopify)). My 34% for brand product pages in 2026 is a different measure on a different sample, but it suggests the gap has narrowed a lot since Shopify changed its `image_tag` defaults.

## How much slower is a lazy loaded main image?

The published tests agree on direction and differ on size.

| Test | Lazy loaded | Not lazy loaded | Difference | Source |
| --- | --- | --- | --- | --- |
| CrUX, all pages, median 75th percentile LCP | 3,546 ms | 2,922 ms | 624 ms slower | web.dev |
| CrUX, WordPress pages, same measure | 3,768 ms | 3,495 ms | 273 ms slower | web.dev |
| WordPress A/B test, archive pages, mobile median LCP | 1,657 ms | 1,403 ms | 15% slower | web.dev |
| Shopify sites lazy loading the LCP image, HTTP Archive Sept 2022 | | | About 3 seconds slower LCP | Shopify Performance blog |
| Blog header switched from lazy to eager | | | 0.5 seconds faster LCP | Shopify Performance blog |
| Google Flights, fetchpriority high on the LCP image | 2.6 s | 1.9 s | 0.7 seconds faster | web.dev |

Sources: [web.dev, the performance effects of too much lazy loading](https://web.dev/articles/lcp-lazy-loading?hl=en), [web.dev, Fetch Priority API](https://web.dev/articles/fetch-priority) and the [Shopify Performance blog](https://performance.shopify.com/blogs/blog/optimizing-images-for-performance-on-shopify).

The CrUX comparison is correlation, not a controlled test: sites that use lazy loading may differ in other ways. The WordPress A/B test is controlled and found up to a 15% slower LCP on pages where above the fold images were lazy loaded, with the fix (skip lazy loading above the fold) recovering most of it while keeping the bandwidth savings. Google's Core Web Vitals call an LCP of 2.5 seconds or less good and over 4 seconds poor, at the 75th percentile of visits ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)). Half a second is often the difference between those bands.

## How many images does a Shopify homepage load?

| Check | Homepages | Share of 598 |
| --- | --- | --- |
| First image lazy loaded | 180 | 30% |
| Image marked fetchpriority high | 302 | 51% |
| 100 or more images in the source | 200 | 33% |
| 10 or more images, none lazy loaded | 64 | 11% |
| Video in the source | 239 | 40% |
| Google Fonts loaded | 187 | 31% |

The median homepage has 69 image tags in its source, and a third have 100 or more. Many of those are in menus, carousels and product cards below the fold, which is exactly where lazy loading helps. The 11% of homepages with 10 or more images and no lazy loading at all make the opposite mistake: the browser downloads every image at once and the hero competes with dozens of thumbnails for bandwidth.

Shopify's `image_tag` filter handles this by default. Its documentation says that without a `loading` argument, `image_tag` uses eager loading for sections 1 to 3 and lazy loading for section 4 and later. In product grids, Shopify's example marks only the first few cards eager. Themes that override that default with a blanket `loading: 'lazy'` are where most of the problems come from.

## Which product areas get it wrong most?

| Product area | First product image lazy | Product page fetchpriority high | Homepage video |
| --- | --- | --- | --- |
| Supplements | 35% | 47% | 38% |
| Beauty | 35% | 50% | 47% |
| Food and drink | 28% | 25% | 35% |
| Pet | 37% | 20% | 29% |
| Home | 36% | 54% | 44% |
| Apparel | 36% | 62% | 43% |

Lazy loading of the first image is fairly even across areas, between 28% and 37%. The bigger spread is in fetchpriority: 62% of apparel product pages use it against 20% of pet and 25% of food and drink. That fits what I see in theme choice. Apparel brands tend to run newer, image led themes that ship priority hints, while many food and pet stores run older themes or heavily customized ones.

## Why does the first image matter more with AI referred shoppers?

Shoppers arriving from AI answers land straight on a product page, often on mobile, already close to a decision. Adobe's data for July 2026 found AI referred visits to US retail sites converted 60% better than other traffic and generated 53% more revenue per visit ([Digital Commerce 360, August 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)). A slow first image is a bad first second for the most valuable visitor you have.

## What is a faster main image worth? A worked example

| Input | Example store | Notes |
| --- | --- | --- |
| Monthly product page sessions | 25,000 | Your analytics |
| Product page conversion rate | 2.0% | Your analytics |
| Average order value | $107 | Median Shopify store |
| Monthly revenue from these sessions | $53,500 | 25,000 times 2.0% times $107 |
| LCP improvement from eager loading the first image | 0.5 seconds | Shopify's own test result above |
| Relative conversion lift per 0.1 seconds | 8.4% | Deloitte and 55 for Google, retail, mobile |
| Planning lift, using a quarter of 0.1 seconds' effect | 2.1% | My conservative assumption |
| Added monthly revenue | $1,124 | $53,500 times 2.1% |
| Added yearly revenue | $13,482 | Monthly times 12 |

The Deloitte figure comes from a Google commissioned study of 37 brand sites and over 30 million sessions, which found a 0.1 second mobile speed improvement lifted retail conversions by 8.4% ([web.dev case study](https://web.dev/case-studies/milliseconds-make-millions)). I deliberately use only a quarter of that effect for a fix that saves several tenths of a second, because speed gains don't add up in a straight line and every store is different. The fix itself is usually one line in a product media snippet, so even the conservative case pays back immediately. The $107 order value is the median from my [conversion rate benchmarks](/shopify-conversion-rate-benchmarks).

## What I see when I fix image loading

On the stores I work on, the most common cause is a product gallery app or a custom section that hard codes `loading="lazy"` on every image. The theme underneath is often fine. The second most common cause is a hero slideshow where every slide gets fetchpriority high, which defeats the point, since the browser can't prioritize five images at once.

The fix takes minutes: eager load and prioritize only the first product image and the first hero image, lazy load everything else, and give the LCP image an explicit `sizes` attribute so the browser picks the right file without waiting for JavaScript. It's one of the first things I check in a conversion audit, because it costs nothing to change and shows up in field data within weeks. Speed work like this is part of the page rebuilds behind my results, which average a 2.1x conversion lift across my client work. Client work is under NDA. More on the [results page](/results).

## How do I check whether my main image is lazy loaded?

You don't need a developer to find out. Each of these checks takes a minute or two.

| Check | How | What you want to see |
| --- | --- | --- |
| First product image in the source | View source on a product page, search for the first image URL containing "/products/" or "/files/" | No `loading="lazy"` on that tag, and ideally `fetchpriority="high"` |
| JavaScript lazy loader | In the same tag, look for `data-src` or `data-srcset` instead of `src` | A real `src` the browser can find without scripts |
| Homepage hero | View source on the homepage, find the first large image | Same as the product image |
| Number of high priority images | Search the source for "fetchpriority" | One or two matches, not a whole slideshow |
| Field data | PageSpeed Insights, mobile, top product page URL | LCP at or under 2.5 seconds for real visitors |
| LCP element | Chrome DevTools, Performance panel, Insights tab | The LCP element is the product image and isn't flagged as lazy loaded |

If the first two checks fail, the fix is in the theme or the app that renders the gallery. If they pass but field LCP is still slow, the image itself is usually too large, or scripts and fonts are holding up the page, which my [homepage weight report](/reports/shopify-homepage-page-weight-scripts-2026) covers.

## How do I fix image loading on my Shopify store?

1. **Load the first product image eagerly**, with fetchpriority high. In most themes this is one setting or one line in the product media snippet.
2. **Do the same for the homepage hero**, and only the first slide if it's a slideshow.
3. **Keep lazy loading for everything below the fold.** Shopify's `image_tag` default does this by section order; don't override it with a blanket lazy setting.
4. **Check gallery and slider apps.** If an app renders your product images, confirm it doesn't lazy load the first one or swap `src` for `data-src`.
5. **Don't preload images in most cases.** Shopify's performance team says eager loading plus fetchpriority is usually enough on Liquid themes.
6. **Give hero videos a light poster image** and don't autoplay heavy files on mobile.
7. **Check the result** in PageSpeed Insights on mobile for your top product page, and in Chrome DevTools' Performance panel, which flags a lazy loaded LCP image.

Speed fixes that move conversion are part of my [Full Store Audit](/full-store-audit). For HTML size and script counts, see [Shopify homepage weight](/reports/shopify-homepage-page-weight-scripts-2026), and for the wider speed fix list, my [Shopify speed optimization](/shopify-speed-optimization) page. The [gap report](/ai-visibility-check) is a quick first look.

For this and other speed fixes, see [what slows a Shopify store and what to fix](https://ghostrevenue.co/guides/shopify-page-speed/).

## Methodology and limits

- **Stores:** 599 Shopify brand stores in six product areas: supplements (118), beauty (125), food and drink (152), pet (41), home (72) and apparel (91), from my dataset of 620 Shopify brand stores, client stores excluded. 598 homepages and 596 product pages were readable.
- **When:** November 17, 2026.
- **Pages:** the homepage and the product page of the first available product in each store's public product feed.
- **How:** page source as first sent by the server. The first product image is the first image tag pointing to a Shopify product or file image. Lazy loading counted from loading="lazy". Fetchpriority and preload were counted when any image on the page had them.
- **Derived numbers:** the remainder rows and the worked example are arithmetic on the counts above and stated assumptions.
- **Outside benchmarks:** the Web Almanac measures the actual LCP element on millions of pages from its 2025 crawl; my check measures the first product image on brand stores. Shopify's 59% figure is from 2021 HTTP Archive data. Every outside figure was checked on its source page on December 23, 2026.
- **Limits:** themes that load images with JavaScript, or swap attributes after load, may differ from what the source shows. This measures markup, not actual load times or Core Web Vitals.

No store or brand is named in this report.

## Sources

- [Shopify: never lazy load the LCP image](https://shopify.dev/docs/storefronts/themes/best-practices/performance/never-lazy-load-lcp-image)
- [Shopify Performance blog: optimizing images for performance on Shopify](https://performance.shopify.com/blogs/blog/optimizing-images-for-performance-on-shopify)
- [HTTP Archive Web Almanac 2025: Performance](https://almanac.httparchive.org/en/2025/performance)
- [web.dev: the performance effects of too much lazy loading](https://web.dev/articles/lcp-lazy-loading?hl=en)
- [web.dev: optimize resource loading with the Fetch Priority API](https://web.dev/articles/fetch-priority)
- [web.dev: how the Core Web Vitals thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds)
- [web.dev: Milliseconds make millions, Deloitte and 55 for Google](https://web.dev/case-studies/milliseconds-make-millions)
- [Digital Commerce 360: Adobe AI referral traffic data, July 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)
- [My Shopify homepage weight report](/reports/shopify-homepage-page-weight-scripts-2026)
- [My Shopify CRO checklist](/reports/shopify-cro-checklist-2026)
