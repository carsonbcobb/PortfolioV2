---
title: "AI Crawler Access on Shopify 2026: Who Blocks ChatGPT?"
description: "0 of 94 Shopify stores blocked ChatGPT search crawler, and 1% of 617 block any major AI bot. The real gap: 11% had product data visible only after JavaScript."
slug: "/reports/ai-crawler-access-shopify"
h1: "AI crawler access on Shopify"
answer: "In my November 2026 check of 94 Shopify stores, none blocked ChatGPT's search crawler (OAI-SearchBot) in robots.txt, and Shopify's default file has no AI rules at all. A repeat scan of 617 Shopify brand stores found only 1% fully blocking any major AI crawler. The bigger gap is JavaScript: 11% of stores had product data that only appeared after scripts ran, and Vercel's crawler analysis found the bots from OpenAI, Anthropic and Perplexity don't run JavaScript."
datePublished: 2026-11-04
dateModified: 2026-12-23
reportStores: 94
faq:
  - question: "Does Shopify block ChatGPT by default?"
    answer: "No. Shopify's default robots.txt has no rules for AI crawlers, so ChatGPT's search crawler is allowed. In November 2026, none of 94 stores I checked blocked OAI-SearchBot, and none of 617 in a larger scan fully blocked OAI-SearchBot or ChatGPT-User."
  - question: "Which AI crawler matters for showing up in ChatGPT?"
    answer: "OAI-SearchBot. OpenAI says sites that opt out of OAI-SearchBot won't appear in ChatGPT search answers, and changes take about 24 hours. GPTBot is for model training, and blocking it does not remove you from ChatGPT search."
  - question: "Does blocking Google-Extended remove me from AI Overviews?"
    answer: "No. Google says Google-Extended does not affect inclusion or ranking in Google Search, and it is not a separate crawler. It controls use of content for training future Gemini models and for grounding outside Search."
  - question: "Do AI crawlers run JavaScript?"
    answer: "Most don't. Vercel's December 2024 analysis found the crawlers from OpenAI, Anthropic, Meta, ByteDance and Perplexity fetch JavaScript files but don't execute them. Google's Gemini uses Googlebot's rendering, and Applebot renders pages."
  - question: "What is the bigger access problem for Shopify stores?"
    answer: "Product data that only exists after JavaScript runs. 11% of the 94 stores I checked had at least one product data block that only appeared after scripts ran, and 3% had no product data at all until then."
  - question: "Can my firewall block AI crawlers even if robots.txt allows them?"
    answer: "Yes. Bot protection at a CDN can challenge or block AI crawlers regardless of robots.txt. Cloudflare, which says it protects traffic for 20% of the web, began asking new domains whether to allow AI crawlers on July 1, 2025, and more than one million customers had already chosen its one click AI block."
  - question: "How much do AI crawlers take compared with the traffic they send?"
    answer: "A lot. Cloudflare measured OpenAI crawling about 1,091 pages for every referred visit in July 2025 and Anthropic about 38,066, against about 5 for Google. Training made up about 80% of AI crawling over the year to August 2025."
---

**By Carson Cobb. Data checked November 2026, updated December 23, 2026.**

Almost no Shopify store blocks ChatGPT. In my November 2026 check of 94 Shopify stores, none blocked OpenAI's search crawler (OAI-SearchBot) in robots.txt, and a repeat scan of 617 Shopify brand stores found only 1% fully blocking any major AI crawler. The real access problem is quieter: 11% of the 94 stores had product data that only appeared after JavaScript ran, and the crawlers behind ChatGPT, Claude and Perplexity don't run JavaScript.

"Is my store blocking AI?" is one of the first questions brands ask, usually after reading that some publishers block ChatGPT. For Shopify brands the honest answer is almost always no. This report explains which crawler controls what, what Shopify stores actually have in their robots.txt files, how CDN bot protection changes the picture, and how to check that AI can read the product facts that matter.

## Key numbers at a glance

| Measure | Figure | Source |
| --- | --- | --- |
| Shopify stores blocking OAI-SearchBot in robots.txt | 0 of 94 | My check, November 2026 |
| Shopify brand stores fully blocking any major AI crawler | 1% (8 of 617) | My scan, November 16 and 17, 2026 |
| Stores with product data that only appeared after JavaScript | 11% (10 of 94) | My check |
| Stores with no product data at all until JavaScript ran | 3% (3 of 94) | My check |
| Major AI crawlers that execute JavaScript (OpenAI, Anthropic, Perplexity) | None | Vercel, December 2024 |
| Time for a robots.txt change to reach ChatGPT search | About 24 hours | OpenAI |
| Share of AI crawling done for training, 12 months to August 2025 | About 80% | Cloudflare |
| Product pages AI can't properly access, US retail | About 34% | Adobe, April 2026 |

## Which AI crawler does what?

This is the part most brands get wrong, so it's worth being precise. Each AI company runs several bots, and they do different jobs. Blocking one does not block the others.

| Crawler | Company | What it's for | Does blocking it remove you from AI answers? |
| --- | --- | --- | --- |
| OAI-SearchBot | OpenAI | Finding pages to show in ChatGPT search | Yes. OpenAI says opted out sites won't appear in ChatGPT search answers, though they can still appear as navigational links |
| GPTBot | OpenAI | Collecting content that may train OpenAI's foundation models | No. It's independent of OAI-SearchBot |
| ChatGPT-User | OpenAI | Visiting a page when a user's question needs it | Not used for search inclusion, and OpenAI says robots.txt rules may not apply |
| OAI-AdsBot | OpenAI | Checking landing pages submitted as ChatGPT ads | Only relevant if you advertise in ChatGPT |
| ClaudeBot | Anthropic | Collecting content that could train Anthropic's models | No, it's the training crawler |
| Claude-SearchBot | Anthropic | Indexing content to improve Claude's search results | Blocking it may reduce your visibility in Claude's search answers |
| Claude-User | Anthropic | Fetching pages when a Claude user asks | Blocking it prevents retrieval for user questions |
| PerplexityBot | Perplexity | Surfacing and linking sites in Perplexity results; not used for model training | Yes, for Perplexity search results |
| Perplexity-User | Perplexity | Visiting a page a user's question needs | Perplexity says it generally ignores robots.txt because a user asked |
| Google-Extended | Google | A robots.txt token, not a crawler, for Gemini training and grounding outside Search | No. Google says it doesn't affect Search inclusion or ranking |

Sources: [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots), [Anthropic's crawler help article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md), [Google's Google-Extended overview](https://developers.google.com/crawling/docs/google-extended).

If you only remember one line: blocking GPTBot keeps your content out of OpenAI's training, and blocking OAI-SearchBot keeps you out of ChatGPT's answers. Those are very different decisions, and only the second one costs you sales.

Two details from the documentation are worth knowing. OpenAI notes that if a site allows both GPTBot and OAI-SearchBot, one crawl may serve both purposes. And Google says that to control use in AI Overviews and AI Mode you use the Search generative AI control in Search Console, not Google-Extended.

## What do Shopify stores' robots.txt files say?

I fetched robots.txt from 94 US Shopify stores across six product areas in November 2026 and recorded every rule that named an AI crawler.

| Finding | Stores | Share |
| --- | --- | --- |
| Shopify default rules only, no AI specific rules | 84 | 89% |
| Rules that explicitly allow AI crawlers | 7 | 7% |
| Rules that block AI training crawlers only | 1 | 1% |
| Rules with AI entries that change nothing (empty disallow) | 2 | 2% |
| Rules that block ChatGPT's search crawler | 0 | 0% |
| Rules that block every crawler | 0 | 0% |

Two of the files listed AI crawlers with an empty disallow line, which allows everything. They read like a block at a glance, but they don't block anything. One file listed several AI crawlers in a group with dozens of allow lines copied from Shopify's defaults. It works, but it's the kind of file that breaks quietly when someone edits it later.

One store blocks AI training through its CDN with a managed robots.txt that disallows training crawlers like GPTBot and ClaudeBot while leaving search crawlers alone. That's a reasonable setup, as long as someone chose it on purpose.

Robots.txt isn't the only file Shopify writes for AI crawlers and agents. 105 of 107 Shopify stores now serve an agents.md file for AI agents, and 104 use Shopify's default ([agents.md on Shopify](/reports/shopify-agents-md-ai-agents-2026)).

### Why Shopify stores rarely block AI

Shopify generates a default robots.txt that it says "works for most stores," and the only way to change it is to add a robots.txt.liquid template to the theme. Shopify's developer documentation strongly recommends using its Liquid objects to edit rules, and warns that plain text replacements don't always match the generated file ([Shopify, robots.txt.liquid](https://shopify.dev/docs/storefronts/themes/seo/robots-txt)). Because editing takes a deliberate theme change, most stores never touch it, which is why 89% of the files I checked were Shopify's defaults.

## What changed when I scanned 617 stores?

I repeated the check on 617 Shopify brand stores on November 16 and 17, 2026.

| Finding | Result |
| --- | --- |
| Fully block any major AI crawler | 1% (8 of 617) |
| Fully block ChatGPT's search or user agents (OAI-SearchBot, ChatGPT-User) | 0 |
| Fully block PerplexityBot | 0 |
| Most blocked crawlers | GPTBot and CCBot (5 stores each) |
| Next most blocked | Google-Extended, ClaudeBot, Bytespider, Amazonbot and Diffbot (4 each) |
| Mention any AI crawler by name in robots.txt | 9% (56 of 617) |
| Carry Shopify's agent instructions banner in robots.txt | 77% |
| Disallow the whole site for all crawlers | 0 |

| Product area | Stores | Any major AI crawler fully blocked |
| --- | --- | --- |
| Supplements | 123 | 2% |
| Beauty | 127 | 1% |
| Food and drink | 154 | 0% |
| Pet | 41 | 2% |
| Home | 76 | 0% |
| Apparel | 96 | 4% |

The pattern holds at six times the sample size. When Shopify brands block anything, they block training crawlers, not the search crawlers that decide whether they appear in answers. Apparel is the area most likely to block, at 4%.

## Why do AI crawlers miss product data?

Because most of them read the HTML the server sends and stop there. Vercel analyzed crawler traffic across its network in December 2024 and found that none of the major AI crawlers render JavaScript, including OpenAI's OAI-SearchBot, ChatGPT-User and GPTBot, Anthropic's ClaudeBot, Meta's crawler, ByteDance's Bytespider and PerplexityBot. They download JavaScript files (11.50% of ChatGPT's fetches, 23.84% of Claude's) but don't execute them. Gemini uses Googlebot's infrastructure, which renders JavaScript, and Applebot uses a browser based crawler ([Vercel, The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler)).

| Crawler | Monthly fetches on Vercel's network | Renders JavaScript? | Share of fetches hitting 404 pages |
| --- | --- | --- | --- |
| Googlebot (Search and Gemini) | 4.5 billion | Yes | 8.22% |
| GPTBot (ChatGPT) | 569 million | No | 34.82% |
| Claude | 370 million | No | 34.16% |
| AppleBot | 314 million | Yes | not reported |
| PerplexityBot | 24.4 million | No | not reported |

Source: Vercel, December 17, 2024.

The 404 rates tell a second story. AI crawlers waste about a third of their fetches on missing pages, often old URLs and assets, against about 8% for Googlebot. A store that changes product URLs without redirects is harder for them to keep up with.

On Shopify, review apps and some SEO apps often add product data with scripts. When I compared each product page as delivered by the server with the same page after scripts ran:

| Finding | Stores | Share of 94 |
| --- | --- | --- |
| At least one product data block appeared only after scripts ran | 10 | 11% |
| No product data at all until scripts ran | 3 | 3% |
| The block that appeared late was usually the one carrying the star rating | | |

To a crawler that doesn't run JavaScript, the 3 stores in the second row had product pages with no machine readable price, availability or rating. For the other 7, the missing piece was usually the rating, which means an AI crawler may see a product with no reviews.

Adobe found the same problem at the top of retail. In its April 2026 data release, it said about 34% of product pages on US retail sites can't be properly accessed by AI, and roughly a quarter of homepage and category page content is not optimized for large language models ([TechCrunch on Adobe's data](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/)).

## Can a CDN or firewall block AI crawlers when robots.txt allows them?

Yes, and this is the check most worth running on your own store, because robots.txt can't show it. Robots.txt is a request. Bot protection at a CDN or firewall is enforcement, and it can challenge or block a crawler no matter what robots.txt says.

Cloudflare is the largest example. It says its network handles traffic for 20% of the web, and on July 1, 2025 it began asking new domains whether they want to allow AI crawlers, instead of allowing them by default. It also reported that more than one million customers had already turned on its one click option to block AI crawlers since September 2024 ([Cloudflare press release](https://cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large)).

Shopify serves stores through its own infrastructure, so the typical Shopify brand isn't affected unless it runs an extra proxy or firewall in front of the store. Brands that do should ask whoever manages it exactly which bots are challenged. I couldn't test firewall behavior reliably from outside, so it isn't counted in my numbers.

Crawler behavior also isn't uniform. In August 2025 Cloudflare reported that Perplexity switched to an undeclared crawler imitating a Chrome browser after being blocked, while ChatGPT-User fetched robots.txt and stopped when it was disallowed ([Cloudflare on undeclared crawlers](https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/)). For a brand that wants to be recommended, this rarely matters, but it's a reason not to treat robots.txt as a security tool.

## Why do some sites block AI crawlers at all?

Mostly because AI crawlers take far more than they send back. Cloudflare measures a crawl to refer ratio: pages crawled per visit referred.

| Company | Pages crawled per referred visit, July 2025 | Change, January to July 2025 |
| --- | --- | --- |
| Anthropic | 38,065.7 | Down 86.7% |
| OpenAI | 1,091.4 | Down 10.4% |
| Perplexity | 194.8 | Up 256.7% |
| Microsoft | 40.7 | Up 5.7% |
| Google | 5.4 | Up 43% |

Source: [Cloudflare, The crawl to click gap](https://blog.cloudflare.com/crawlers-click-ai-bots-training/), August 2025. Over the 12 months to August 2025, about 80% of AI crawling was for training, 18% for search and 2% for user actions.

For a news publisher whose product is the content itself, those ratios make blocking rational. For a Shopify brand whose product is a physical item, the calculation flips: the content exists to sell the product, and an AI answer that names the product is the goal. That is why blocking search crawlers almost never makes sense for a store, while blocking training crawlers is a business choice with little effect on sales.

## What should a Shopify store allow and block?

| Crawler | My default for a Shopify brand | Why |
| --- | --- | --- |
| OAI-SearchBot | Allow | Required to appear in ChatGPT search answers |
| ChatGPT-User, Claude-User, Perplexity-User | Allow | They fetch your page when a shopper asks about you |
| Claude-SearchBot, PerplexityBot | Allow | Search visibility in Claude and Perplexity |
| Googlebot, Bingbot | Allow | Google AI Overviews, AI Mode and Copilot draw on these indexes |
| GPTBot, ClaudeBot, CCBot, Google-Extended | Your choice | Training only; blocking doesn't remove you from search answers |
| Bytespider, unknown scrapers | Block if load is a problem | No shopping benefit for a US brand |

## What to do with this

1. **Check one line in robots.txt.** Open yourstore.com/robots.txt and make sure OAI-SearchBot is not disallowed. If you've added AI rules, make sure each block means what you think it means.
2. **Decide on training separately.** Blocking training crawlers is a business decision. It doesn't affect whether ChatGPT can recommend you, as long as the search crawler is allowed.
3. **Ask your CDN or firewall team what they block.** Bot protection can challenge AI crawlers even when robots.txt allows them.
4. **Make sure product data is in the page the server sends.** Price, availability and rating should not depend on a script. View the page source (not the inspector) and search for "Product". The [schema completeness report](/reports/shopify-product-schema-completeness-2026) covers which fields matter.
5. **Redirect changed URLs.** AI crawlers already hit 404s on about a third of fetches.

## What I see in my own work

When a brand asks me why ChatGPT gets its rating or price wrong, my data says to look past robots.txt first: zero of 94 stores blocked the search crawler, while 11% hid product data behind scripts. The usual cause is a review widget that injects the rating with a script, or two Product blocks that disagree. Fixing that is a theme change, and I do the implementation myself rather than handing a list to a developer. Crawler access is the first check; what AI reads once it gets in is covered on my [Shopify structured data](/shopify-structured-data) page.

## Methodology and limits

- **Stores (first check):** 94 US Shopify stores across apparel, beauty and skincare, food and beverage, home, pet and supplements, 15 or 16 per category, checked in November 2026.
- **robots.txt:** fetched from each store. I recorded every group naming an AI crawler (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot-Extended, CCBot and others) and whether the store blocked all crawlers.
- **JavaScript only data:** on one best selling product page per store, I counted Product structured data blocks in the HTML the server returned, then counted them again after the page finished loading in a browser. Blocks present only after loading were counted as JavaScript only.
- **617 store update:** my full dataset of 620 Shopify brand stores minus client stores and one store that blocked automated reads, scanned November 16 and 17, 2026. "Fully block" means a disallow of the whole site for that user agent.
- **Not measured:** firewall or bot protection challenges for specific crawlers, which can't be tested reliably from outside.
- **Crawler roles** come from each company's own documentation, checked December 23, 2026. Vercel's data is from December 2024 and covers sites on Vercel's network; crawler behavior can change.

No store is named in this report. [Get your gap report](/ai-visibility-check) to see whether AI can read your product pages.

## Sources

- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic: Does Anthropic crawl data from the web, and how can site owners block the crawler?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity: Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md)
- [Google: Overview of the Google-Extended token](https://developers.google.com/crawling/docs/google-extended)
- [Google: Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Shopify: Customize robots.txt](https://shopify.dev/docs/storefronts/themes/seo/robots-txt)
- [Vercel: The rise of the AI crawler, December 17, 2024](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- [Cloudflare: The crawl to click gap, August 2025](https://blog.cloudflare.com/crawlers-click-ai-bots-training/)
- [Cloudflare: Content Independence Day press release, July 1, 2025](https://cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large)
- [Cloudflare: Perplexity is using stealth, undeclared crawlers, August 4, 2025](https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/)
- [TechCrunch: Adobe data on AI traffic and AI readable product pages, April 16, 2026](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/)
- [My report: agents.md on Shopify](/reports/shopify-agents-md-ai-agents-2026)
- [My report: Shopify product schema completeness](/reports/shopify-product-schema-completeness-2026)
- [My report: agentic commerce readiness on Shopify](/reports/shopify-agentic-commerce-readiness-2026)
- [My report: does llms.txt do anything?](/reports/does-llms-txt-do-anything)
