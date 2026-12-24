---
title: "Does llms.txt Do Anything? 2026 Evidence for Shopify"
description: "Google says to skip llms.txt, and Ahrefs found 97% of 38,000 llms.txt files got no requests in a month. 95% of Shopify stores serve the default file."
slug: "/reports/does-llms-txt-do-anything"
h1: "Does llms.txt do anything?"
answer: "Not for AI search visibility, on current evidence. Google's AI search guide says llms.txt can be skipped, Ahrefs found 97% of llms.txt files got no requests in May 2026, and SE Ranking found no link to AI citations across nearly 300,000 domains. In my November 2026 check, 89 of 94 Shopify stores served Shopify's default file. Leave it and spend the time on product pages."
datePublished: 2026-11-04
dateModified: 2026-12-23
reportStores: 94
faq:
  - question: "Does my Shopify store have an llms.txt file?"
    answer: "Almost certainly. In November 2026, 93 of 94 Shopify stores I checked returned an llms.txt file, and 89 of them were Shopify's default. Since May 28, 2026, Shopify serves a default agents.md on every store and mirrors it at /llms.txt unless the theme has its own template."
  - question: "Does llms.txt help you show up in ChatGPT or Google AI answers?"
    answer: "There is no public evidence that it does. Google's AI search guide lists llms.txt among things you can skip, John Mueller said no AI system currently uses it, and SE Ranking found no relationship between having the file and being cited by AI across nearly 300,000 domains."
  - question: "Do AI crawlers read llms.txt?"
    answer: "Rarely. Ahrefs analyzed 137,210 domains and found 97% of the llms.txt files on them got zero requests in May 2026. Of the requests that did come in, AI retrieval bots made 1.1% and SEO audit tools made 21.7%."
  - question: "Should I delete or edit my llms.txt file?"
    answer: "There is no reason to delete it. If you want to edit it, Shopify lets you add a templates/llms.txt.liquid file to the theme. Make sure the store description is accurate, then spend your time on product pages, structured data and the sources that mention you."
  - question: "Who uses llms.txt, then?"
    answer: "Mostly tools and agents, not search products. Chrome's Lighthouse 13.3 added an experimental llms.txt audit in its Agentic Browsing category, describing the file as an emerging convention, and some coding and documentation tools read it."
  - question: "What is llms.txt?"
    answer: "A Markdown file at a site's root that summarizes the site and lists its key links for AI systems. Jeremy Howard of Answer.AI proposed it on September 3, 2024."
---

**By Carson Cobb. Store data checked November 2026. Outside evidence rechecked and updated December 23, 2026.**

Not for AI search visibility, on the evidence so far. Google's AI search guide lists llms.txt among things you don't need, [Ahrefs](https://ahrefs.com/blog/llmstxt-study/) found 97% of llms.txt files on 137,210 domains got zero requests in May 2026, and [SE Ranking](https://seranking.com/blog/llms-txt/) found no relationship between having the file and being cited by AI across nearly 300,000 domains. In my November 2026 check, 89 of 94 Shopify stores served Shopify's default llms.txt. It's harmless. Leave it and spend the time on product pages.

llms.txt is a plain text file at the root of a website that summarizes the site for AI systems. [Jeremy Howard of Answer.AI](https://www.answer.ai/posts/2024-09-03-llmstxt) proposed it on September 3, 2024, as a Markdown file with a title, a short summary and lists of key links, so a language model could pull the most useful context about a site. A year ago it was a niche idea. Now almost every Shopify store has one, because Shopify generates it by default. So the useful question is no longer "should I add one." It's "does it change anything, and is there anything worth doing with it."

This report shows what Shopify stores actually serve, what Google, OpenAI and Chrome have said, what the large log and citation studies found, and where the time is better spent.

## Key numbers at a glance

| Measure | Result | Source |
| --- | --- | --- |
| Shopify stores serving the default llms.txt | 89 of 94 (95%) | My check, November 2026 |
| Shopify stores with a custom llms.txt | 4 of 94 (4%) | My check |
| Shopify stores serving any llms.txt, wider scan | 604 of 617 (98%) | My scan, November 16 to 17, 2026 |
| Domains with an llms.txt file, Ahrefs sample | 28% of 137,210 | Ahrefs, May 2026 |
| llms.txt files that got zero requests in a month | 97% | Ahrefs, May 2026 |
| Share of llms.txt requests from AI retrieval bots | 1.1% | Ahrefs, May 2026 |
| Domains with llms.txt in SE Ranking's sample | 10.13% of nearly 300,000 | SE Ranking |
| Relationship between llms.txt and AI citations | None found | SE Ranking |
| Google's position for AI search | You don't need it | Google's AI search guide, May 2026 |

## What is llms.txt, and does my Shopify store have one?

Almost certainly. On May 28, 2026, [Shopify's developer changelog](https://shopify.dev/changelog/customize-llmstxt-llms-fulltxt-and-agentsmd) announced that every store includes a default agents.md file, and that /llms.txt and /llms-full.txt serve the same content by default. Merchants can override each path with a Liquid template in the theme (templates/llms.txt.liquid, templates/llms-full.txt.liquid or templates/agents.md.liquid). If no template exists, the path falls back to the agents.md template, then to the Shopify generated default.

Opening the file on a typical store shows a header that starts "Agent Instructions", a short description of the store, links to browse and search, basic store details like currency and contact information, and a block of links meant for shopping agents. Files run about 5,700 characters.

The 4 custom files in the sample were written by the brands themselves. They describe what the brand sells, list key product lines and link to important pages. One included a "last updated" timestamp, which suggests it is regenerated automatically.

| What I found | Stores | Share |
| --- | --- | --- |
| Shopify's default llms.txt | 89 | 95% |
| A custom llms.txt the brand wrote | 4 | 4% |
| No llms.txt | 1 | 1% |

Shopify's rollout caused some confusion. In a [Shopify Community thread](https://community.shopify.com/t/629150) from May 24, 2026, a merchant reported custom llms.txt files being replaced by the new agents.md content. Later posts in the same thread said a theme template restores a custom file, and one member reported on September 14, 2026 that /llms.txt returned the file directly as a mirror of agents.md. If you wrote your own llms.txt before May 2026, check that it still serves.

Shopify publishes the same content as agents.md for AI agents. 105 of 107 Shopify stores now serve an agents.md file, and 104 use Shopify's default ([agents.md on Shopify](/reports/shopify-agents-md-ai-agents-2026)).

## Does llms.txt help you show up in ChatGPT or Google AI answers?

There is no public evidence that it does, and the companies that run AI search have said as much.

| Source | What they said | Status |
| --- | --- | --- |
| Google Search | Its AI search guide (May 2026) groups llms.txt with content chunking, AI specific rewriting and special schema as tactics you don't need for generative AI features in Search. | Not used for Search |
| Google, John Mueller | Compared llms.txt to the keywords meta tag in April 2025, describing it as what a site owner claims the site is about, and said in June 2025 that "no AI system currently uses llms.txt." | Not used |
| Google, Gary Illyes | Confirmed with Amir Taboul at Search Central Live Deep Dive Asia Pacific that Google was not pursuing llms.txt. | Not used |
| Google Chrome | Lighthouse 13.3 added an experimental llms.txt audit in a separate Agentic Browsing category, calling it an emerging convention. | Experimental, for browser agents only |
| OpenAI | Its crawler documentation explains how OAI-SearchBot decides what can appear in ChatGPT search, through robots.txt. It doesn't say any OpenAI crawler reads llms.txt on other sites. | No stated use |
| Shopify | Generates the file by default as a mirror of agents.md and lets themes override it. | Supported by the platform |

Sources: [Search Engine Journal on Google's AI search guide](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/) and [on Google's llms.txt guidance by product](https://searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/), both May 2026; [Search Engine Journal on Mueller's keywords meta tag comparison](https://searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/), April 2025; [Search Engine Roundtable on Mueller's June 2025 comment](https://www.seroundtable.com/google-llms-txt-39607.html); [OpenAI's crawler overview](https://developers.openai.com/api/docs/bots.md).

Google's guide is the clearest statement. According to Search Engine Journal's summary, Google says you don't need to create machine readable files, AI text files, markup or Markdown to appear in generative AI search. What it recommends instead is original content with insight beyond common knowledge, standard technical SEO, and for products, Merchant Center feeds.

The honest reading: llms.txt is a convention a few tools support, not a ranking or recommendation signal for any major AI search product today. Chrome's experiment is the one to watch, because shopping agents that browse stores on a shopper's behalf are a real use case.

## Do AI crawlers actually read llms.txt?

Rarely. The two largest studies published so far point the same way.

[Ahrefs](https://ahrefs.com/blog/llmstxt-study/) looked at 137,210 domains in its web analytics product that had traffic in May 2026. 28% published an llms.txt file, and 97% of those files received zero requests that month. The remaining 3% of files got all the measured traffic, and 96% of those requests came from bots. The breakdown of who asked shows why the file doesn't move AI search:

| Who requested llms.txt | Share of requests |
| --- | --- |
| SEO audit tools | 21.7% |
| Other or unidentified | 14.9% |
| General web crawlers | 13.1% |
| Tech profiling tools | 11.6% |
| AI agents and agentic infrastructure | 10.5% |
| GEO and AEO tools | 5.8% |
| AI training crawlers | 5.3% |
| AI assistants | 2.5% |
| AI retrieval bots | 1.1% |

Source: Ahrefs, May 2026. Ahrefs notes its sample likely skews technical, so the 28% adoption figure is an upper bound.

AI retrieval bots, the kind that fetch pages to answer a question in an AI search product, made 1.1% of requests. The biggest group was SEO audit tools, which check for the file because their customers ask about it.

[SE Ranking](https://seranking.com/blog/llms-txt/) tested the other half of the question: whether having the file relates to being cited. Across nearly 300,000 domains, 10.13% had an llms.txt file, and neither statistical analysis nor a machine learning model found any effect on AI citations. Removing llms.txt as a feature from its model actually made the model more accurate.

| Study | Sample | Finding |
| --- | --- | --- |
| Ahrefs, May 2026 | 137,210 domains, 28% with llms.txt | 97% of files got zero requests; AI retrieval bots made 1.1% of requests |
| SE Ranking | Nearly 300,000 domains, 10.13% with llms.txt | No relationship between llms.txt and AI citations |
| My check, November 2026 | 94 Shopify stores, then 617 | 95% to 91% use Shopify's default; having the file no longer sets a store apart |

## Will llms.txt matter for AI shopping agents?

Possibly, and that's the one place to keep an eye on it. Chrome's Lighthouse audit sits in a category called Agentic Browsing, separate from its SEO checks, and Search Engine Journal's reading of it is that the file helps browser based agents understand a site's structure, not that it improves rankings or citations. Shopify's default file is written for exactly that audience: it tells an agent where to search, browse and check out.

Agent shopping is growing from a small base. McKinsey found the share of US AI users who bought directly through an AI tool rose from 10% in December 2025 to 17% in June 2026, as covered in my [agentic commerce readiness report](/reports/shopify-agentic-commerce-readiness-2026). If agents become a meaningful share of shoppers, the files that guide them will matter more. Shopify already maintains the default, so a store doesn't need to do anything to be ready for that.

## What does the default Shopify file say, and should I edit it?

The default file covers how an agent can shop the store: where to browse and search, store currency and contact details, and links for agents. It doesn't say what makes your products worth buying. That's fine for its purpose, and it's why editing it rarely matters for AI search.

If you want to edit it anyway, check one thing: the store description. It's the only part an AI system would plausibly quote, so it should describe what you sell in plain words. On Shopify that means adding a templates/llms.txt.liquid file to the theme, or editing agents.md.liquid, which feeds both.

## Where is the time better spent?

Here's how an afternoon of work compares across the things AI systems can read about a store.

| Task | Evidence that AI uses it | Typical effort | Where to read more |
| --- | --- | --- | --- |
| Rewrite llms.txt | No major AI search product says it reads the file; 97% of files got no requests | 1 to 2 hours | This report |
| Fix product structured data (price, availability, GTIN, reviews) | Google uses it for rich results and Merchant Center; OpenAI's feed has matching fields | Half a day | [Shopify structured data](/shopify-structured-data) |
| Add who it's for, how to use it and a comparison to top product pages | OpenAI says shopping research reads product pages directly | Half a day for 5 pages | [Do product pages answer AI shopper questions](/reports/do-product-pages-answer-ai-shopper-questions) |
| Make sure AI crawlers aren't blocked | OAI-SearchBot follows robots.txt; blocking it removes you from ChatGPT search answers | 30 minutes | [AI crawler access on Shopify](/reports/ai-crawler-access-shopify) |
| Get reviewed by a testing site or roundup | Review and testing sites were the top source type in ChatGPT answers in my tests | Weeks | [Sources ChatGPT cites](/reports/sources-chatgpt-cites-2026) |

The effort column is my own rough estimate from doing this work, not a measured figure. The evidence column is what matters. Every row except the first has a documented route into AI answers. [OpenAI's crawler documentation](https://developers.openai.com/api/docs/bots.md) says blocking OAI-SearchBot keeps a site out of ChatGPT search answers and that a robots.txt change takes about 24 hours to show. That one line in robots.txt matters more than anything in llms.txt.

## What should a Shopify store do about llms.txt?

1. **Leave the default file alone.** It does no harm, and if shopping agents start reading it, Shopify will keep it current.
2. **If you can edit it, check one thing.** Make sure the store description is accurate and describes what you sell in plain words. That's the part an AI system would quote.
3. **If you wrote a custom file before May 2026, confirm it still serves.** Add templates/llms.txt.liquid to the theme if it was replaced.
4. **Don't pay anyone to "optimize" it.** If an audit leads with llms.txt, it's leading with the least important item.
5. **Put the time where AI actually looks.** Your product pages, your structured data and the outside sources that mention your brand. The [AI Readiness Index](/reports/shopify-ai-readiness-index-2026) shows where most stores fall short.

## What I see in my work

llms.txt is the item brands ask me about most and the one I spend the least time on. In more than 50 AI search projects, what changed whether a brand was recommended was never a text file at the root of the site. It was product pages that say who each product is for, clean product data, and coverage on the sites ChatGPT, Gemini and Google AI Mode cite.

That work shows up in results. A young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days, and a consumer health brand went from being recommended on 31% of product questions to 74%. Neither involved llms.txt. If you want to see what AI actually says about your brand, my [AI Shelf Report](/ai-shelf-report) shows where you rank in all three engines, and [Close the Gap](/close-the-gap) covers the fixes.

## November 2026 update: 617 stores

- **98% of stores now serve llms.txt.** 604 of 617, almost all from Shopify's default.
- **91% use Shopify's default template**, which mirrors the store's agents.md.
- **7% of the files that respond start differently**, which usually means the store replaced the template.
- **The median file is about 5,800 characters.**

Shopify switched this on for stores, so having the file no longer sets a store apart. What it says still can. More in [agentic commerce readiness](/reports/shopify-agentic-commerce-readiness-2026).

## Methodology and limits

- **Stores:** 94 US Shopify stores across apparel, beauty and skincare, food and beverage, home, pet and supplements, 15 or 16 per category, drawn from the same dataset as my other reports.
- **Check:** I requested /llms.txt from each store in November 2026 and recorded whether it returned a real text file, its length and its opening line. Files starting with Shopify's "Agent Instructions" header were counted as the default.
- **Shopify rollout:** from Shopify's developer changelog of May 28, 2026 and the Shopify Community thread about the change. This replaces developer blog coverage I cited in the first version.
- **Statements:** Google's positions are taken from Search Engine Journal and Search Engine Roundtable coverage of Google's guide and of Google staff comments; Chrome's from Lighthouse documentation as reported by Search Engine Journal; OpenAI's from its crawler overview.
- **Studies:** Ahrefs measured requests to llms.txt files on sites using its analytics product, which skew technical. SE Ranking measured the relationship between having the file and AI citations, which can't rule out a small effect in a specific niche.
- **Removed in this update:** an earlier version cited a single site log study (about 62,000 AI bot visits with 84 llms.txt requests, about 0.1%). I couldn't find that study's original publication to verify it, so I replaced it with the larger Ahrefs and SE Ranking studies, which point the same way.
- **November 17, 2026 update:** 617 Shopify brand stores, my full dataset of 620 minus client stores and one store that blocked automated reads, scanned November 16 and 17, 2026.

No store is named in this report.

## Sources

- [Answer.AI: the /llms.txt proposal, September 3, 2024](https://www.answer.ai/posts/2024-09-03-llmstxt)
- [Shopify developer changelog: customize llms.txt, llms-full.txt and agents.md, May 28, 2026](https://shopify.dev/changelog/customize-llmstxt-llms-fulltxt-and-agentsmd)
- [Shopify Community: thread on /llms.txt and agents.md, May to September 2026](https://community.shopify.com/t/629150)
- [Ahrefs: we analyzed 137K sites, 97% of llms.txt files never get read, June 15, 2026](https://ahrefs.com/blog/llmstxt-study/)
- [SE Ranking: does llms.txt impact AI visibility and citations](https://seranking.com/blog/llms-txt/)
- [Search Engine Journal: Google's new AI search guide, May 15, 2026](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/)
- [Search Engine Journal: Google's llms.txt guidance depends on which product you ask, May 20, 2026](https://searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/)
- [Search Engine Journal: Mueller compares llms.txt to the keywords meta tag, April 17, 2025](https://searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/)
- [Search Engine Roundtable: Google says no AI system currently uses llms.txt, June 18, 2025](https://www.seroundtable.com/google-llms-txt-39607.html)
- [OpenAI: overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots.md)
- [My report: agents.md on Shopify](/reports/shopify-agents-md-ai-agents-2026)
- [My report: AI crawler access on Shopify](/reports/ai-crawler-access-shopify)
- [My report: Shopify AI Readiness Index](/reports/shopify-ai-readiness-index-2026)
