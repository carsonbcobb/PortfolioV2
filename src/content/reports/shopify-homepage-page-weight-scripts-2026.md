---
title: "Shopify Homepage Page Weight 2026: 609 Stores Measured"
description: "The median Shopify brand homepage sends 604 KB of HTML before images, with 28 script tags and 6 outside script hosts. 21% send over 1 MB. Data from 609 stores."
slug: "/reports/shopify-homepage-page-weight-scripts-2026"
h1: "How heavy is a Shopify homepage? HTML size, scripts and outside tools across 609 brands"
answer: "The median Shopify brand homepage sends 604 KB of HTML before any images, scripts or styles load. In my November 2026 check of 609 Shopify brand homepages, 21% sent over 1 MB of HTML, the median homepage had 28 script tags and loaded scripts from 6 outside hosts, and apparel and home were heaviest. For context, the HTTP Archive's 2025 Web Almanac puts the median homepage HTML on the web at 22 KB, and Googlebot indexes only the first 2 MB of an HTML file."
datePublished: 2026-11-17
dateModified: 2026-12-23
cta: cro
reportStores: 617
faq:
  - question: "How big is a typical Shopify homepage?"
    answer: "In November 2026, the median Shopify brand homepage's HTML was 604 KB before any images, scripts or styles loaded. A quarter were under 365 KB and a quarter over 920 KB, and 21% were over 1 MB."
  - question: "How does Shopify homepage HTML compare to the rest of the web?"
    answer: "It's far heavier. The HTTP Archive's 2025 Web Almanac puts the median homepage HTML at 22 KB on mobile and the 90th percentile at 155 KB. The Almanac likely measures bytes sent over the network, so the comparison isn't exact, but the median Shopify brand homepage in my data is 604 KB."
  - question: "How many scripts does a Shopify homepage load?"
    answer: "The median homepage had 28 script tags with a source in its page source, and scripts from 6 outside hosts that aren't Shopify. 6% had 60 or more. Apps that load through app embeds or pixels can add more after the page loads."
  - question: "Why is my Shopify homepage HTML so large?"
    answer: "Usually inline data and code: product and collection data for menus and quick view, app settings, JSON for sections and inline styles. Shopify's own theme guidance notes that duplicate mobile and desktop menus double the DOM size, and closed drawers and filter panels can add thousands of nodes."
  - question: "Does a heavy homepage hurt Google rankings?"
    answer: "It can. Googlebot crawls only the first 2 MB of an HTML file for web search, so text past that point isn't indexed. Heavy pages also tend to be slower, and Google's Core Web Vitals call an LCP over 4 seconds at the 75th percentile poor."
  - question: "Does page weight affect AI search?"
    answer: "Indirectly. AI referred shoppers are valuable: Adobe found they converted 60% better than other traffic to US retail sites in July 2026. A slow page wastes that intent, and crawlers have to work through more code to reach the words that describe your products."
  - question: "How much does page speed affect conversion?"
    answer: "A Google commissioned study by Deloitte and 55 across 37 brands found a 0.1 second improvement in mobile speed lifted retail conversion rates by 8.4% and retail spending by 9.2%. That study is from 2019 data, but it remains one of the largest controlled looks at speed and sales."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026 with outside benchmarks, Google's crawl limits and a worked example.**

The median Shopify brand homepage sends 604 KB of HTML before a single image, script file or stylesheet loads. In my November 2026 check of 609 Shopify brand homepages, 21% sent more than 1 MB of HTML, the median page had 28 script tags, and scripts came from a median of 6 outside hosts. For comparison, the HTTP Archive's 2025 Web Almanac puts the median homepage HTML across the web at 22 KB on mobile, with the 90th percentile at 155 KB ([Web Almanac 2025](https://almanac.httparchive.org/en/2025/page-weight)).

Every app a store installs promises more conversions. Each one also adds code to the page, and much of it lands in the HTML document itself: app settings, product data for quick view, section JSON, inline styles. This report measures that weight, explains where it comes from, puts it next to outside benchmarks and Google's crawl limits, and shows what it's worth to fix.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Median homepage HTML size | 604 KB | 609 homepages |
| Middle half of homepages (25th to 75th percentile) | 365 KB to 920 KB | 609 homepages |
| Homepages over 1 MB of HTML | 126 (21%) | 609 homepages |
| Median script tags with a source | 28 | 609 homepages |
| Homepages with 60 or more script tags | 6% | 609 homepages |
| Median outside script hosts | 6 | 609 homepages |
| Most outside script hosts on one homepage | 20 | 609 homepages |
| Median homepage HTML across the web, mobile | 22 KB | Web Almanac 2025 |
| HTML Googlebot reads for web search | First 2 MB | Google, February 2026 |

## How big is a typical Shopify homepage?

The median is 604 KB of HTML, and the spread is wide.

| Homepage HTML | Homepages | Share of 609 | Cumulative share |
| --- | --- | --- | --- |
| Under 250 KB | 65 | 11% | 11% |
| 250 to 499 KB | 183 | 30% | 41% |
| 500 to 999 KB | 235 | 39% | 79% |
| 1 MB or more | 126 | 21% | 100% |

The cumulative column adds the counts from the top down and divides by 609. It shows that only 41% of homepages stay under half a megabyte of HTML, and only 11% stay under 250 KB.

The HTML document is the first file the browser gets and the one everything else waits on. The browser has to download it, parse it and build the page structure before it can show the main content. Images, fonts and script files load after, so a heavy document adds delay before any of them start.

## How does a Shopify homepage compare with the rest of the web?

It is much heavier in HTML than the typical website.

| Benchmark | Median | 75th percentile | 90th percentile | Source |
| --- | --- | --- | --- | --- |
| Shopify brand homepages, HTML document | 604 KB | 920 KB | Not measured | My check, 609 homepages, Nov 2026 |
| All homepages on the web, HTML, mobile | 22 KB | 78 KB | 155 KB | Web Almanac 2025, July 2025 crawl |
| All homepages on the web, HTML, desktop | 22 KB | 80 KB | 154 KB | Web Almanac 2025 |
| All homepages, total page weight, mobile | 2,559 KB | | | Web Almanac 2025 |
| All homepages, JavaScript, mobile | 632 KB | | | Web Almanac 2025 |
| All homepages, requests, mobile | 75 | | | Web Almanac 2025 |

Source: [HTTP Archive Web Almanac 2025, Page Weight chapter](https://almanac.httparchive.org/en/2025/page-weight), published January 15, 2026.

One caution before reading across the rows. My figure is the length of the HTML document as the server sends it. The Web Almanac chapter doesn't state in the section I checked whether its byte counts are compressed network transfer sizes, and HTTP Archive generally reports bytes over the network. HTML compresses well, so the true gap is smaller than the raw ratio of 604 to 22 suggests. Even so, the median Shopify brand homepage in my data is well above the web's 90th percentile of 155 KB, which no reasonable compression adjustment closes.

The total page weight row is useful context. The whole median mobile homepage, with images, scripts, fonts and styles, is about 2.6 MB. On a typical Shopify brand homepage, the HTML alone is roughly a quarter of that.

## Which product areas have the heaviest homepages?

| Product area | Homepages | Median HTML | Median scripts | Median outside script hosts | HTML vs food and drink |
| --- | --- | --- | --- | --- | --- |
| Supplements | 121 | 567 KB | 33 | 6 | 1.25x |
| Beauty | 127 | 647 KB | 28 | 7 | 1.43x |
| Food and drink | 153 | 454 KB | 25 | 4 | 1.00x |
| Pet | 41 | 574 KB | 24 | 5 | 1.26x |
| Home | 75 | 701 KB | 29 | 6 | 1.54x |
| Apparel | 92 | 762 KB | 31 | 6 | 1.68x |

The last column divides each area's median HTML by the food and drink median of 454 KB.

Apparel and home are heaviest. Both sell large catalogs with many collections, so their homepages usually carry big mega menus, several product carousels and swatch data for every product card. Food and drink is lightest, with fewer products and simpler navigation. Supplements have the most script tags (median 33), which fits the subscription, quiz, loyalty and review apps that supplement brands tend to stack.

## What's on the page?

The most common tools in homepage code were Klaviyo (87%), Google Tag Manager (37%), Gorgias (35%), Rebuy (34%), Microsoft Clarity (31%), Attentive (24%), Triple Whale (23%) and Intelligems (19%). Almost half of stores had code from two or more review tools. Some of that code can belong to apps that were uninstalled. I break the tools down in [review apps](/reports/shopify-review-apps-2026), [the wider app stack](/reports/shopify-tech-stack-report-2026) and [testing tools](/reports/shopify-ab-testing-tools-2026).

Shopify's own guidance names the common causes. Its theme performance documentation says closed filter panels, cart drawers and dialogs can add thousands of DOM nodes, and that duplicate mobile and desktop menus double the DOM size. It tells theme developers to remove or defer app scripts that block HTML parsing and to use `defer` on non critical scripts ([Shopify theme performance best practices](https://shopify.dev/docs/storefronts/themes/best-practices/performance)). For apps, Shopify recommends app embed blocks because they load scripts only on the pages that need them, and asks that apps show low or no negative impact on real stores over time ([Shopify app storefront performance](https://shopify.dev/docs/apps/build/performance/storefront)).

The Theme Store bar is not high. Shopify requires a minimum average Lighthouse performance score of 60 across the home, product and collection pages for themes it lists. A theme can pass at 60 and still slow to a crawl once a store adds a dozen apps, a mega menu and ten homepage sections.

## Does a heavy homepage hurt Google rankings or AI crawling?

It can, in two ways.

**Crawl limits.** Google updated its documentation in February 2026 to say Googlebot crawls the first 2 MB of a supported file type such as HTML, and the first 64 MB of a PDF. Google's crawlers in general fetch the first 15 MB of a file, and John Mueller clarified that the 2 MB limit is specific to HTML and similar files indexed for web search ([Search Engine Roundtable, February 2026](https://www.seroundtable.com/googlebot-file-limits-40876.html?utm_src=newsraid.com)). 21% of the homepages I checked were already over 1 MB. Anything a heavy page puts after the 2 MB mark, which on a Shopify homepage is often the footer text, the brand story and the FAQ near the bottom, is at risk of not being indexed for search.

**Speed.** Google's Core Web Vitals rate a page "good" when 75% of visits get the main content within 2.5 seconds (Largest Contentful Paint), respond to taps within 200 milliseconds (Interaction to Next Paint) and shift layout by 0.1 or less. Above 4 seconds for LCP or 500 milliseconds for INP is rated poor ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)). A large HTML document and a long list of scripts push both numbers in the wrong direction, most of all on mid range phones.

AI crawlers face the same problem as Googlebot, usually with less patience. Many read the HTML as the server first sends it, without running scripts. In that view, a page with 600 KB of code and 3 KB of real text makes the crawler work through a lot of markup to reach the words that describe what you sell.

## Why does page weight matter more with AI referred shoppers?

Because the most valuable new visitors arrive on a single page and decide fast.

Adobe's data for July 2026, covering more than a trillion visits to US retail sites, found AI referral traffic up 62% year over year. AI referred visits converted 60% better than other traffic, generated 53% more revenue per visit, bounced 33% less and spent 59% more time on site ([Digital Commerce 360, August 19, 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)). Those shoppers have already done their research in the AI conversation. A page that's slow to become usable wastes intent the store didn't have to pay for.

## What is a faster homepage worth? A worked example

The best known study on speed and sales was commissioned by Google and run by Deloitte and 55. It tracked 37 European and American brand sites and over 30 million sessions for 30 days at the end of 2019. A 0.1 second improvement in mobile site speed lifted retail conversion rates by 8.4% and retail spending by 9.2% ([web.dev case study](https://web.dev/case-studies/milliseconds-make-millions)).

Here's what that would mean for a typical Shopify brand, as an illustration rather than a promise:

| Input | Example store | Notes |
| --- | --- | --- |
| Monthly sessions | 40,000 | Shopify Analytics |
| Conversion rate | 1.5% | Median Shopify store, see my benchmarks page |
| Average order value | $107 | Median Shopify store |
| Monthly revenue | $64,200 | 40,000 times 1.5% times $107 |
| Relative conversion lift for 0.1 seconds faster | 8.4% | Deloitte and 55, retail |
| New conversion rate | 1.63% | 1.5% times 1.084 |
| Added monthly revenue | $5,393 | $64,200 times 8.4% |
| Added yearly revenue | $64,714 | Monthly times 12 |

The 1.5% and $107 come from the median figures on my [conversion rate benchmarks page](/shopify-conversion-rate-benchmarks). The Deloitte figure is from 2019 data across large brands, so treat it as the direction and rough size of the effect, not a forecast for your store. Most of the gain from trimming a homepage shows up on mobile, where Shopify stores get most of their sessions. You can run your own numbers in my [conversion revenue calculator](/tools/conversion-revenue-calculator).

## What I see when I trim Shopify homepages

The heaviest homepages I work on almost always have the same three causes. First, leftover app code: snippets from review, upsell or popup apps that were uninstalled months ago but still sit in the theme and still load. Second, a mega menu that renders the full product catalog, sometimes twice (once for desktop, once for mobile), into every page's HTML. Third, homepage sections that each embed product data for quick view or swatches, even when the store doesn't use quick view.

Removing those rarely changes how the page looks. It changes how fast it shows up on a phone. Speed is one part of the conversion work behind my results: rebuilt pages across my client work average a 2.1x conversion lift, and an ongoing client went from 1.2% to 3.8%. Client work is under NDA. More on the [results page](/results).

## What should I check first on a heavy homepage?

Each outside script host means the browser has to look up another domain, open another connection and download code it has no control over. Each inline block of JSON or CSS makes the document itself bigger. The table below is the triage order I use, from the fastest win to the slowest.

| What you see in the source | Likely cause | Fix | Effort |
| --- | --- | --- | --- |
| Script hosts for apps you no longer use | Leftover snippets from uninstalled apps | Delete the snippets and their render tags | Under an hour per app |
| Two or more review, popup or upsell tools | Overlapping apps doing the same job | Keep one, remove the rest | A few hours |
| The same menu markup twice | Separate desktop and mobile menus | One responsive menu | A day of theme work |
| Large JSON blocks of product data | Quick view, swatches or carousels embedding full product objects | Load that data only when a shopper opens it | A day or two |
| Long inline style blocks in every section | Section level CSS repeated per instance | Move shared styles to one stylesheet | A day |
| Tag manager loading many tags on page load | Marketing pixels added over time | Audit tags, fire non essential ones later | A few hours |

Effort ranges are my estimates from theme work, not measured figures. They assume a developer who knows Liquid.

Start at the top. Leftover and overlapping apps cost nothing to remove and often account for several of the outside hosts. The theme changes lower down take longer but shrink the HTML for every visit, on every page that shares the header.

## How do I reduce my Shopify homepage weight?

1. **Measure the document.** View the page source, save it, and check the file size. Over 500 KB is heavier than most; over 1 MB is in the heaviest fifth of Shopify brand homepages.
2. **List every outside script host.** Search the source for "script src" and match each host to an app you actually use and pay for.
3. **Remove leftover app code.** Uninstalling an app doesn't always remove its snippets from the theme. Search the theme code for each removed app's name.
4. **Move app scripts to app embeds.** Shopify recommends app embed blocks so scripts load only where needed.
5. **Defer what isn't needed for the first view.** Chat widgets, review carousels and popups can load after the page is usable.
6. **Trim the menu and the homepage.** One menu that works on both mobile and desktop, fewer sections, and no product data for features you don't use.
7. **Keep important text high in the document.** Your brand description, key categories and answers to main questions should come early, well inside Googlebot's 2 MB.
8. **Test on a real phone on mobile data**, then check field data in PageSpeed Insights for your homepage and top product page.

Speed and app weight are part of my [Full Store Audit](/full-store-audit). For images specifically, see [Shopify image loading](/reports/shopify-image-loading-speed-2026). My [speed optimization page](/shopify-speed-optimization) covers the wider fix list. The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads. 609 homepages were readable.
- **When:** November 16 and 17, 2026.
- **How:** each homepage's HTML as the server first sends it. HTML size is the document length. Scripts are script tags with a source. Outside hosts are script domains that aren't the store or Shopify.
- **Derived numbers:** the cumulative shares and the ratios to the food and drink median are arithmetic on the counts and medians above. The worked example applies the Deloitte study's published lift to stated example inputs.
- **Outside benchmarks:** the Web Almanac figures come from HTTP Archive's July 2025 crawl and may be compressed transfer sizes, so they aren't directly comparable with my document lengths. Every outside figure was checked on its source page on December 23, 2026.
- **Limits:** this measures the page source, not full load time or Core Web Vitals. Scripts injected later by apps, app embeds or pixels weren't counted, so real script totals are higher. Tool detection is pattern based, and code from an uninstalled app counts as present.

No store or brand is named in this report.

## Sources

- [HTTP Archive Web Almanac 2025: Page Weight](https://almanac.httparchive.org/en/2025/page-weight)
- [Search Engine Roundtable: Googlebot file limits, 2 MB for HTML, February 2026](https://www.seroundtable.com/googlebot-file-limits-40876.html?utm_src=newsraid.com)
- [web.dev: how the Core Web Vitals thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds)
- [web.dev: Milliseconds make millions, Deloitte and 55 for Google](https://web.dev/case-studies/milliseconds-make-millions)
- [Digital Commerce 360: Adobe AI referral traffic data, July 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)
- [Shopify: theme performance best practices](https://shopify.dev/docs/storefronts/themes/best-practices/performance)
- [Shopify: app storefront performance](https://shopify.dev/docs/apps/build/performance/storefront)
- [My Shopify tech stack report](/reports/shopify-tech-stack-report-2026)
- [My Shopify review apps report](/reports/shopify-review-apps-2026)
- [My Shopify image loading report](/reports/shopify-image-loading-speed-2026)
