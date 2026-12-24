---
title: "Shopify Hreflang 2026: Who Ships Abroad and Who Uses It"
description: "18% of Shopify brand stores ship to 150 or more countries, but only 21% of homepages use hreflang, and just 31% of stores shipping to more than 50 countries do."
slug: "/reports/shopify-international-hreflang-2026"
h1: "Shopify brands ship worldwide, but most don't tell search engines which market a page is for"
answer: "Most Shopify brands that ship abroad don't use hreflang to tell search engines which page is for which market. In my November 2026 check, only 21% of 609 Shopify brand homepages had hreflang tags, and even among stores shipping to more than 50 countries only 31% used it, though 18% of 585 stores ship to 150 or more countries. Shopify only generates hreflang for markets with their own domain, subdomain or subfolder, so stores that sell worldwide from one set of URLs have nothing to point to."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "How many Shopify stores ship internationally?"
    answer: "Most ship somewhere abroad, but few ship widely. In November 2026, the median Shopify brand store I checked shipped to 3 countries. 32% shipped to one country only, 68% to two or more, and 18% to 150 or more."
  - question: "Do Shopify stores use hreflang?"
    answer: "Only 21% of 609 Shopify brand homepages had hreflang tags. Among stores that ship to more than 50 countries, 31% did. Shopify adds hreflang automatically, but only for markets that have a distinct domain, subdomain or subfolder."
  - question: "What does hreflang do?"
    answer: "It tells search engines which version of a page is for which language and region, so a shopper in the UK sees the UK page with pounds rather than the US page with dollars. Google requires the tags to be reciprocal: if two pages don't both point to each other, the tags are ignored."
  - question: "What does hreflang do for AI search?"
    answer: "Google's AI features draw on Google's index, and AI Mode passed 1 billion monthly users globally in 2026. When the right local page is indexed for each market, the right price, currency and shipping terms are more likely to reach shoppers in that market."
  - question: "Do I need hreflang if I only have one English site?"
    answer: "Not if you sell in one market with one currency. If you sell in several countries with different prices, currencies or spelling, set them up as Shopify Markets with their own subfolders or domains so each gets its own URL and hreflang."
  - question: "Should I use subfolders or separate domains for Shopify Markets?"
    answer: "Shopify recommends subfolders such as /en-gb/ for most stores, because they share the main domain's authority. Country domains give the strongest local signal but need separate registration and management."
  - question: "Does translating my store matter if shoppers abroad speak English?"
    answer: "For non English markets, yes. CSA Research's survey of 8,709 consumers in 29 countries found 76% prefer to buy products with information in their own language and 40% never buy from websites in other languages."
---

**By Carson Cobb. Data collected November 1 to 17, 2026. Updated December 23, 2026 with Google's and Shopify's documentation and outside research on international shoppers.**

Most Shopify brands that ship abroad don't tell search engines which page is for which country. In my November 2026 check, 18% of 585 Shopify brand stores shipped to 150 or more countries, but only 21% of 609 homepages carried hreflang tags, and among stores shipping to more than 50 countries only 31% did. Shopify generates hreflang automatically, but its help center says the tags are created "only for markets that have a distinct domain, subdomain, or subfolder" ([Shopify Help Center](https://help.shopify.com/en/manual/markets/seo)). A store that sells to 150 countries from one set of URLs has nothing to point to.

Hreflang is a small tag that says "this page is for English in Canada, this one is for English in the UK." Without it, Google has to guess which version to show, and the shopper in London may land on a page with dollar prices and US shipping times. This report compares where stores ship with whether they signal it, explains what Google and Shopify actually require, and shows what local pages are worth.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Median countries shipped to | 3 | 585 stores |
| Stores shipping to one country only | 189 (32%) | 585 stores |
| Stores shipping to two or more countries | 396 (68%) | 585 stores |
| Stores shipping to more than 50 countries | 146 (25%) | 585 stores |
| Stores shipping to 150 or more countries | 107 (18%) | 585 stores |
| Homepages with hreflang | 128 (21%) | 609 homepages |
| Stores shipping to more than 50 countries with hreflang | 45 (31%) | 146 stores |
| Median language and country versions, stores with hreflang | 4 | 128 homepages |

The "two or more" row is 585 minus the 189 one country stores. The "more than 50" row adds the 51 to 150 group (39) and the 150 or more group (107).

## How many Shopify brands ship internationally?

| Countries shipped to | Stores | Share of 585 | Cumulative share |
| --- | --- | --- | --- |
| 1 | 189 | 32% | 32% |
| 2 to 10 | 177 | 30% | 63% |
| 11 to 50 | 73 | 12% | 75% |
| 51 to 150 | 39 | 7% | 82% |
| 150 or more | 107 | 18% | 100% |

The cumulative column adds counts from the top down and divides by 585.

Two thirds of brands ship beyond their home country, but most of those ship to a handful of neighbors, usually Canada, or the US and Canada for non US brands. Then there's a sharp jump: 18% ship to 150 or more countries. That group is mostly stores that turned on "rest of world" shipping in one go rather than building markets one at a time. Shipping to a country and selling well there are different things, and the gap between the two is where hreflang and local pages come in.

## How many Shopify stores use hreflang?

| Product area | Homepages | With hreflang |
| --- | --- | --- |
| Supplements | 121 | 26% |
| Beauty | 127 | 18% |
| Food and drink | 153 | 10% |
| Pet | 41 | 17% |
| Home | 75 | 25% |
| Apparel | 92 | 35% |
| All | 609 | 21% |

Apparel uses hreflang most, at 35%, and food and drink least, at 10%. That lines up with how far each category ships. Clothing travels well and sells across borders; food has import rules, short shelf lives and heavy shipping costs that keep most food brands domestic. Stores with hreflang listed a median of 4 language and country versions, which usually means the home market, one or two English speaking markets and an x default.

The striking number is the 31% among wide shippers. 146 stores ship to more than 50 countries, and 101 of them (146 minus 45) have no hreflang on the homepage. They accept orders from everywhere and show everyone the same page.

## What does hreflang actually do?

Google's documentation describes three equivalent ways to declare localized versions: link tags in the page head, HTTP headers, or an XML sitemap ([Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?authuser=4)). The rules that trip stores up are specific.

| Google rule | What it means for a Shopify store |
| --- | --- |
| Each version must list itself and every other version | Tags must be reciprocal. "If two pages don't both point to each other, the tags will be ignored." |
| Use ISO 639 1 language codes, optionally with an ISO 3166 1 region code | "en-GB" is valid. A country code alone is not. |
| Reserved codes such as UK and EU have no effect | "en-UK" does nothing; it must be "en-GB". |
| x default marks the fallback page | Use it for the version shown to everyone else, often the main store. |
| Localized pages count as duplicates only if the main content is untranslated | English pages for the US, UK and Australia that differ only in currency can be treated as duplicates. Hreflang helps Google show the right one. |

Google also says in its multi regional guidance that Googlebot usually crawls from the US, that sites should avoid automatically redirecting users by IP address or guessed language, and that Google doesn't use code level language information such as `lang` attributes, relying on the visible content instead ([Google Search Central](https://developers.google.com/search/docs/advanced/crawling/managing-multi-regional-sites)). That last point matters: setting a page's language in the HTML isn't enough to tell Google it's for a different market.

## How does Shopify handle hreflang?

Shopify does most of the work, once the store is set up the right way. Its help center says hreflang tags are generated automatically from the market and language setup, are on by default, and update when market domains or languages change. Known search engine crawlers are excluded from automatic location redirects, so a crawler gets the content for the URL it asked for.

| Shopify Markets URL option | Example | What Shopify says |
| --- | --- | --- |
| Subfolder | yourstore.com/en-gb/ | Shares the main domain's authority; recommended for most stores |
| Subdomain | gb.yourstore.com | Treated as a separate site by some search engines; needs DNS setup |
| Country domain | yourstore.co.uk | Strongest local signal; needs separate registration and management |
| Shared URL across markets | yourstore.com for everyone | No hreflang; search engines index only the version for the market containing the backup region |

Source: [Shopify Help Center, international SEO for markets](https://help.shopify.com/en/manual/markets/seo).

The last row explains most of my data. When several markets share one URL, Shopify's documentation says search engines index only the version for the market with the store's backup region. A store that sells to 150 countries from one domain, with prices converted at checkout, gets indexed as a US store everywhere.

## Why does this matter for shoppers and AI search?

**Shoppers buy in their own language and currency.** CSA Research surveyed 8,709 consumers in 29 countries and found 76% prefer to buy products with information in their own language, and 40% never buy from websites in other languages ([CSA Research, July 2020](https://csa-research.com/blogs-events/csa-in-the-media/press-releases/consumers-prefer-their-own-language)). Payment matters too. Shopify cites The Paypers' cross border report: 49% of surveyed US and UK consumers said they would abandon a purchase if they couldn't use their local payment option, and global cross border ecommerce reached $396 billion in 2022, more than 11% of ecommerce sales worldwide ([Shopify, multi currency](https://www.shopify.com/ae/enterprise/multi-currency)).

**Crawlers see the US version by default.** Google says Googlebot usually crawls from the US. A store that adapts prices or content by visitor IP, rather than by URL, shows Google the US version, so without separate URLs and hreflang the other versions may never be indexed at all. AI crawlers that fetch pages directly face the same problem, because they also see only what the URL they request serves to them.

**Google's AI answers build on Google's index.** Google said in May 2026 that AI Mode had passed 1 billion monthly active users globally, and that the average AI Mode search is three times longer than a traditional search ([Search Engine Journal, May 2026](https://searchenginejournal.com/google-shares-first-ai-mode-usage-data/)). When AI Mode shows a UK shopper a product with a price and a link, it can only show the right local version if that version exists in the index as its own page. In my research on [prices in AI shopping answers](/reports/prices-in-ai-shopping-answers-2026), ChatGPT showed at least one price in 38 of 48 shopping answers (79%) and Google AI Mode in 30 (63%). Prices are part of the answer, so which market's page is indexed decides which price and currency a shopper sees.

## What are local pages worth? A worked example

| Input | Example store | Notes |
| --- | --- | --- |
| Monthly sessions | 40,000 | Your analytics |
| Share from one or two key foreign markets | 15% (6,000 sessions) | Your analytics, by country |
| Conversion rate for those sessions today | 1.0% | Often below the home market; check yours |
| Orders from those sessions today | 60 | 6,000 times 1.0% |
| Conversion rate with a local market (assumed) | 1.3% | Local currency, prices, shipping times and returns |
| Orders with a local market | 78 | 6,000 times 1.3% |
| Extra orders a month | 18 | |
| Added monthly revenue at $107 AOV | $1,926 | 18 times $107 |
| Added yearly revenue | $23,112 | Monthly times 12 |

Every figure in the "example" column is an assumption except the $107 order value, which is the median Shopify order value from my [conversion rate benchmarks](/shopify-conversion-rate-benchmarks). The point of the table is the method: find the countries already sending you traffic, compare their conversion rate with your home market, and size the gap. This doesn't count extra traffic from ranking with the right local page, which is often the larger gain.

## What I see in international setups

The most common setup I find is a US store with multi currency turned on and "rest of world" shipping, and nothing else. Prices convert at checkout, but the product pages, the shipping policy and the search results all speak to US shoppers. It's an easy setup to turn on and a hard one to sell through.

The fix I make is narrow, not global. I pick the one or two countries already sending orders, give each its own Shopify market with a subfolder, set local prices that end in sensible numbers rather than raw conversions, and rewrite the shipping and returns information for that market. Then I check that hreflang appears and is reciprocal. Building 20 markets at once usually leads to 20 half finished ones. For brands selling into the US from abroad, I cover the AI side in [AI search for international brands](/ai-search-international-brands).

## Which markets should get their own pages first?

Not every country a store ships to deserves its own market. This is the order I use to decide.

| Signal | Where to find it | Give the market its own pages when |
| --- | --- | --- |
| Orders | Shopify orders report, by shipping country | The country sends a steady share of orders every month |
| Sessions | Shopify or GA4, by country | Traffic is meaningful but converts well below your home market |
| Search demand | Search Console, performance by country | Impressions are growing but clicks lag, often because the wrong version shows |
| Language | Your judgment of the market | The market reads another language, which needs translation, not only currency |
| Operations | Your fulfillment and returns setup | You can quote honest local delivery times and a workable returns process |

A country that passes the first three checks is usually worth a subfolder market. A country that fails the last one isn't ready, however much traffic it sends, because the local page would promise delivery and returns the store can't keep.

## What goes wrong with hreflang on Shopify?

When stores do have hreflang, these are the problems I see most often.

| Problem | What happens | Fix |
| --- | --- | --- |
| Invalid region codes, such as "en-UK" | Google ignores the tag; UK is a reserved code | Use "en-GB" |
| Theme and app both output hreflang | Duplicate or conflicting tags | Keep Shopify's automatic tags and remove the extra ones |
| Tags that aren't reciprocal | Google ignores the pair | Make sure every version lists every other version, which Shopify's automatic tags do |
| Markets created without their own URLs | No hreflang at all, one indexed version | Assign a subfolder or domain to each market |
| Products not sold in some markets | Those URLs return the store's 404 page in those markets | Expected behavior; keep internal links from pointing there |
| Geolocation redirect apps that redirect crawlers | Google only sees one version | Exempt crawlers, as Shopify does by default |

Shopify's documentation warns that turning off its automatic hreflang can hurt SEO, and that stores adding their own tags must avoid duplicates. In practice, the safest setup is the default: let Shopify generate the tags from properly configured markets, and don't add any by hand.

## How do I set up hreflang on Shopify?

1. **Check where your international orders come from.** If one or two countries matter, give them their own market first.
2. **Use Shopify Markets with subfolders or domains** so each market has its own URLs, currency and prices. Subfolders are Shopify's recommendation for most stores.
3. **Check the result.** View the homepage source and search for "hreflang". Each version should list itself and every other version, with valid codes like "en-GB", not "en-UK".
4. **Don't redirect crawlers.** Keep Shopify's default that exempts search engine crawlers from location redirects.
5. **Localize what matters.** Prices, currency, shipping times, returns and payment methods, not just the language.
6. **Translate for non English markets.** Use Shopify's Translate and Adapt app or a translation service, since Google determines language from visible content.
7. **Watch Search Console by country** after launch to confirm the local URLs are indexed and shown.

International search and conversion is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

For what shoppers abroad need before they buy, see [selling to international shoppers on Shopify](https://ghostrevenue.co/guides/shopify-international-shoppers/).

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads.
- **When:** shipping countries were read from store settings on November 1, 2026 (585 stores). Hreflang was read from homepages on November 16 and 17, 2026 (609 stores).
- **How:** hreflang counted from alternate link tags with an hreflang attribute in each homepage's source.
- **Derived numbers:** the "two or more countries", "more than 50 countries" and cumulative shares, and the 101 wide shippers without hreflang, are sums and differences of the counts above.
- **Outside research:** Google's and Shopify's documentation was read on December 23, 2026. The CSA Research survey is from 2020 and the cross border figures cited by Shopify are for 2022; consumer preferences change slowly, but treat the numbers as indicative.
- **Limits:** shipping to a country doesn't mean a store targets it. Hreflang set only in a sitemap or HTTP headers wasn't counted, and I didn't check whether each store's tags were reciprocal or used valid codes. The worked example rests on stated assumptions.

No store or brand is named in this report.

## Sources

- [Shopify Help Center: international SEO for markets](https://help.shopify.com/en/manual/markets/seo)
- [Google Search Central: tell Google about localized versions of your page](https://developers.google.com/search/docs/specialty/international/localized-versions?authuser=4)
- [Google Search Central: managing multi regional and multilingual sites](https://developers.google.com/search/docs/advanced/crawling/managing-multi-regional-sites)
- [Search Engine Journal: Google shares first AI Mode usage data, May 2026](https://searchenginejournal.com/google-shares-first-ai-mode-usage-data/)
- [CSA Research: consumers prefer their own language, July 2020](https://csa-research.com/blogs-events/csa-in-the-media/press-releases/consumers-prefer-their-own-language)
- [Shopify: multi currency, citing The Paypers cross border report](https://www.shopify.com/ae/enterprise/multi-currency)
- [My report on prices in AI shopping answers](/reports/prices-in-ai-shopping-answers-2026)
- [My Shopify shipping policy benchmarks](/reports/shopify-shipping-policy-benchmarks-2026)
