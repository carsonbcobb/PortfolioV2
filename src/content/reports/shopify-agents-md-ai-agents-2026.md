---
title: "Shopify agents.md in 2026: What It Tells AI Agents"
description: "105 of 107 Shopify brand stores serve an agents.md file for AI shopping agents, and 104 use Shopify's default. What the file says and the part you control."
slug: "/reports/shopify-agents-md-ai-agents-2026"
h1: "Every Shopify store now has an agents.md file. Here's what it says."
answer: "Shopify now publishes an agents.md file on almost every store, telling AI shopping agents how to browse and buy. In my November 2026 check of 107 Shopify brand stores, 105 served agents.md, 104 used Shopify's default and only 1 wrote its own. All 107 answered as a UCP store. The default file covers how an agent can shop, not what makes your products worth buying, and a larger scan of 617 stores found the same: only 3% had replaced it."
datePublished: 2026-11-16
dateModified: 2026-12-23
reportStores: 107
faq:
  - question: "What is agents.md on Shopify?"
    answer: "It's a public file at yourstore.com/agents.md that tells AI shopping agents how to browse and buy from your store. Shopify manages it by default for every store. It lists the store's Universal Commerce Protocol (UCP) and MCP endpoints, read only product and search URLs, the store's published policies and guidance for personal shopping agents."
  - question: "Do I need to create an agents.md file for my Shopify store?"
    answer: "No. In November 2026, 105 of 107 Shopify brand stores I checked already served one, and 104 of them used Shopify's default. Shopify's documentation says the managed file is enough for most stores and recommends a custom agents.md.liquid template only for advanced requirements."
  - question: "Can I edit my Shopify agents.md file?"
    answer: "Yes. Add a template named agents.md.liquid in your theme's templates folder. Once you do, you maintain it yourself, and unless you add separate llms.txt.liquid or llms-full.txt.liquid templates, it also replaces what's served at /llms.txt and /llms-full.txt."
  - question: "What should never go in a Shopify agents.md file?"
    answer: "Private merchant data. Shopify's documentation says the file is cached broadly and served to every agent, so it deliberately leaves out contact details, and it tells developers not to include email addresses or phone numbers."
  - question: "What is UCP on Shopify?"
    answer: "UCP is the Universal Commerce Protocol, an open standard Google launched with Shopify, Etsy, Wayfair, Target and Walmart in January 2026. Agents read a JSON manifest at /.well-known/ucp to find a store's capabilities. Every one of the 107 Shopify stores I checked answered there."
  - question: "Is Shopify's agents.md the same as the AGENTS.md used for coding?"
    answer: "Same name and idea, different audience. AGENTS.md started as an open format for guiding AI coding agents, used by over 60,000 open source projects. Shopify's version applies the idea to shopping agents visiting a store."
  - question: "Does agents.md help my products get recommended by ChatGPT?"
    answer: "Not on its own. It helps an agent shop your store once it's there. Whether ChatGPT or Google recommends you in the first place still depends on your product data, your pages and what outside sources say about you."
---

**By Carson Cobb. Data collected November 16, 2026. Updated December 23, 2026 with a larger scan, outside tests and Shopify's documentation.**

Shopify now publishes an agents.md file on almost every store, written for AI shopping agents rather than people. In my November 2026 check of 107 Shopify brand stores, 105 served agents.md, 104 used Shopify's default and only 1 had written its own. All 107 answered at /.well-known/ucp, the address AI agents use to find a store's shopping tools.

Sometime in 2026, without most store teams noticing, Shopify started publishing a set of files on every store: an `agents.md` file, a protocol endpoint for AI shopping agents, and new lines at the top of `robots.txt` addressed to AI assistants. Shopify's changelog dated May 28, 2026 describes the default agents.md at /agents.md, with /llms.txt and /llms-full.txt pointing to the same content ([Shopify changelog](https://shopify.dev/changelog/customize-llmstxt-llms-fulltxt-and-agentsmd.md)).

I checked 107 Shopify brand stores in six product areas to see how many have these files, how many changed them, and what they actually tell an AI. This update adds the same check across 617 stores, an outside test of 122 larger stores, and what Shopify's documentation says about customizing the file.

## Key numbers at a glance

| Measure | Value | Source |
| --- | --- | --- |
| Stores serving /agents.md | 105 of 107 (98%) | My check, Nov 16, 2026 |
| Stores using Shopify's default agents.md | 104 of 107 (97%) | My check |
| Stores with a custom agents.md | 1 of 107 | My check |
| Stores answering at /.well-known/ucp | 107 of 107 | My check |
| Default agents.md files referencing store policies | 103 of 105 | My check |
| Custom agents.md in a larger scan | 18 of 617 stores (3%) | My [readiness report](/reports/shopify-agentic-commerce-readiness-2026) |
| Merchant written agents.md among top stores | 5 of 122 | Search Engine Journal, Oct 2026 |
| Projects using the AGENTS.md format for coding agents | Over 60,000 | agents.md |

## How many Shopify stores have an agents.md file?

| | Stores | Share of 107 |
| --- | --- | --- |
| Serve `/agents.md` | 105 | 98% |
| Use Shopify's default agents.md | 104 | 97% |
| Wrote a custom agents.md | 1 | 1% |
| Answer at `/.well-known/ucp` | 107 | 100% |
| Serve `/llms.txt` | 104 | 97% |
| robots.txt includes AI agent instructions | 76 | 71% |
| robots.txt has its own rules for GPTBot | 15 | 14% |

The default agents.md files ran about 5,700 characters. The two stores without one returned a not found page.

Three independent counts now agree on the shape:

| Dataset | Stores | Serve agents.md | Wrote their own |
| --- | --- | --- | --- |
| My random sample, Nov 16, 2026 | 107 Shopify brand stores | 105 (98%) | 1 |
| My full scan, Nov 16 and 17, 2026 | 617 Shopify brand stores | 601 (97%) | 18 (3%) |
| Search Engine Journal, Aug to Sep 2026 | 122 top Shopify storefronts | 89 (73%) | 5 |

Source for the third row: [Search Engine Journal](https://www.searchenginejournal.com/your-store-is-agent-ready-by-default-we-tested-122-shopify-stores/). The lower share serving agents.md in that test may reflect its earlier dates, when the rollout was less complete, and larger stores with more custom setups. All three point the same way: the file is everywhere, and almost no one has touched it.

## Where did agents.md come from?

The name isn't Shopify's invention. AGENTS.md began as "a simple, open format for guiding coding agents," a "README for agents" that holds instructions AI coding tools need but human contributors don't. The site says it is "used by over 60k open-source projects," supported by tools including OpenAI's Codex, Google's Jules and Gemini CLI, Cursor and GitHub Copilot's coding agent, and is now stewarded by the Agentic AI Foundation under the Linux Foundation ([agents.md](https://agents.md/)).

The idea also overlaps with llms.txt, proposed by Jeremy Howard of Answer.AI on September 3, 2024 as a markdown file at a site's root giving models "a curated list of the most useful content" instead of making them guess what to crawl ([Answer.AI](https://www.answer.ai/posts/2024-09-03-llmstxt)). Shopify connected the two: by default, its /llms.txt and /llms-full.txt mirror the agents.md content.

| File | Origin | Audience | On Shopify |
| --- | --- | --- | --- |
| AGENTS.md | Open format for coding agents | AI coding tools working in a code repository | Not applicable |
| llms.txt | Proposal by Jeremy Howard, September 2024 | Language models reading a website | Mirrors agents.md by default |
| agents.md (Shopify) | Shopify, 2026 | AI shopping agents visiting a store | Managed by Shopify for every store |
| /.well-known/ucp | Universal Commerce Protocol, Google with Shopify and others, January 2026 | Agents discovering a store's commerce capabilities | Served automatically |

## What does Shopify's default agents.md tell an AI?

Shopify's documentation says the managed file covers four things: the store's UCP discovery and MCP endpoints, read only browsing URLs for product, collection and search data, the store's published policies, and guidance for personal shopping agents such as Shopify's Shop skill ([Shopify](https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid)). It deliberately leaves out contact details because the file is cached broadly and served to every agent.

| Section of the default file | What it tells an agent | Store specific? |
| --- | --- | --- |
| UCP and MCP endpoints | Where to call the store's commerce tools | Yes, but generated automatically |
| Read only browsing URLs | How to fetch products, collections and search results | Pattern is the same for every store |
| Published policies | Links to the store's refund, shipping, privacy and terms pages | Yes, the content comes from the store |
| Shopping agent guidance | How to build a cart and hand off to the buyer for approval | Same for every store |
| Contact details | Left out on purpose | Not included |

In practice, the default file reads like instructions for a checkout robot. It explains how to find products, build a cart and hand off to the buyer for approval. It recommends that agents use the Shop skill so a shopper's Shop Pay details can be used. It says almost nothing about the brand itself.

That's the point worth understanding. agents.md helps an AI agent shop your store once it has decided to. It doesn't help the AI decide your product is the right one. That decision still comes from your product data, your pages and the outside sources AI trusts. See [who ChatGPT recommends](/reports/who-chatgpt-recommends-2026) and [where AI sends shoppers](/reports/where-ai-sends-shoppers-2026).

## What does robots.txt now say to AI agents?

The third piece of the setup sits in a file most brands already know. 76 of the 107 robots.txt files I checked (71%) now start with Shopify's lines for AI agents, pointing them to agents.md and the store's UCP discovery address. In the larger scan, 474 of 617 stores (77%) had Shopify's agent banner.

| robots.txt finding | 107 store sample | 617 store scan |
| --- | --- | --- |
| Shopify's AI agent instructions at the top | 76 (71%) | 474 (77%) |
| Its own rules naming GPTBot | 15 (14%) | Not counted |
| Any major AI crawler fully blocked | Not counted | 8 (1%) |

Why don't all stores have the banner? The most likely reason is a customized robots.txt. Shopify's developer documentation says "Adding the robots.txt.liquid template replaces Shopify's generated robots.txt output," and that rendered output "doesn't always match Shopify's generated file exactly" ([Shopify](https://shopify.dev/docs/storefronts/themes/seo/robots-txt)). A store that replaced the file before the agent lines existed may not pick them up, which is my reading of the gap rather than something I measured. That's worth checking, because a stale custom robots.txt is also where accidental blocks of AI crawlers tend to live.

A rule naming GPTBot isn't necessarily a block, and even a block doesn't remove a store from ChatGPT search. OpenAI's documentation says GPTBot crawls content that may be used for training, while OAI-SearchBot is what surfaces sites in ChatGPT's search features, and each setting is independent, so a site can allow OAI-SearchBot and disallow GPTBot ([OpenAI](https://developers.openai.com/api/docs/bots)). The 1% fully blocking any major AI crawler in my larger scan is the number that matters for visibility, and it's small. I covered the details in [AI crawler access on Shopify](/reports/ai-crawler-access-shopify).

## Why are store policies the part you control?

Of everything in the default file, your policies matter most, because they're the store specific facts an agent passes to the shopper. 103 of the 105 agents.md files referenced the store's policies, and 104 mentioned returns.

The outside test shows what happens when agents rely on them. Search Engine Journal asked each of 88 stores' policy tools four buyer questions:

| Buyer question | Returned something | Usable answer |
| --- | --- | --- |
| Return window for an item | 88 | 70 |
| Shipping cost and arrival to Boston | 1 | 0 |
| Cancellation after ordering | 8 | 2 |
| Used or open box returns | 88 | 5 |

Return windows mostly worked, because nearly every store states one. No store gave a usable answer about shipping cost and arrival to a specific city, and only 2 of 88 gave a usable cancellation answer. Those answers come from your policy pages, so a policy page that says "shipping rates are calculated at checkout" leaves the agent with nothing to pass on. See [Shopify return policies](/reports/shopify-return-policy-benchmarks-2026) and [Shopify shipping policies](/reports/shopify-shipping-policy-benchmarks-2026).

## Should you write your own agents.md?

Probably not yet. Shopify's guidance is to add a custom `agents.md.liquid` only for advanced requirements, because once you do, you hand edit it and are responsible for keeping it current. The managed file uses the `agents` object for UCP and MCP URLs, so it stays current as Shopify changes them; a custom file can fall behind if it hardcodes them.

| Question | Default managed file | Custom agents.md.liquid |
| --- | --- | --- |
| Who keeps endpoints current | Shopify | You (use the `agents` object, not hardcoded URLs) |
| What it replaces | Nothing | /agents.md, and /llms.txt and /llms-full.txt unless they have their own templates |
| Data available in the template | Not applicable | Only the `request` and `agents` objects; `shop` and `collections` render blank |
| Private contact data | Left out | Shopify says not to include email addresses or phone numbers |
| Format | Managed | Must be named agents.md.liquid; can't be a JSON template |
| Best for | Most stores | Stores with specific agent guidance the default can't express |

Those rules come from Shopify's template documentation. The limit on available objects matters: a custom file can't pull your product catalog or shop settings dynamically, so anything product specific you write in it is static text you have to keep in step with the store.

This is a lot like llms.txt. Having the file isn't what makes AI recommend you. In my earlier test, [llms.txt didn't change what ChatGPT said](/reports/does-llms-txt-do-anything).

## What would a useful custom agents.md say?

For the few stores that do have a reason to customize, here's what earns its place, and what doesn't.

| Worth including | Why | Not worth including |
| --- | --- | --- |
| Return window, condition rules and open box policy in plain numbers | The questions agents answered worst in the outside test | Marketing copy and mission statements |
| Shipping costs by region and typical delivery times | No store gave a usable answer to a city specific question | Contact emails and phone numbers |
| Which product fits which need (sizes, skin types, ages) | Helps an agent match the shopper's request | Hardcoded endpoint URLs |
| Claims the brand can and can't make (for supplements, cosmetics) | Keeps agents from repeating claims you can't support | Anything already in your policy pages, unless clearer |

The same facts should also live on your policy and product pages, where shoppers, search engines and agents that ignore agents.md will find them.

## What is getting policies right worth?

A worked example with stated assumptions:

| Line | Assumption | Value |
| --- | --- | --- |
| Monthly sessions from AI assistants and agents | Assumed | 1,000 |
| Share that ask a shipping, returns or cancellation question before buying | Assumed 20% | 200 |
| Share of those who drop off when the answer is vague | Assumed 25% | 50 |
| Of those, share who would have bought | Assumed 4% | 2 orders |
| Lost revenue a year at a $75 order value | 2 × $75 × 12 | $1,800 |

Small at 1,000 sessions, and it scales directly with AI traffic, which Shopify said grew 2.6 times year over year for its merchants in Q3 2026 ([PPC Land](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)). The fix costs an afternoon of rewriting policy pages with numbers, and it helps human shoppers as much as agents.

## What I see in my work

Most brands I talk to have never opened their agents.md, and that's fine. What I look at first is what the file links to. The policy pages behind it are often written for legal cover rather than for a shopper's question, with phrases like "processing times may vary" where a number should be. When an agent reads that, it has nothing specific to repeat, and the shopper gets a vague answer next to a competitor's clear one.

Rewriting the shipping, returns and cancellation pages with plain numbers is one of the cheapest changes I make on a store, and it improves what the default agents.md passes on without touching the file at all.

## What to do with this

1. **Open yourstore.com/agents.md and read it.** Five minutes. Know what it says about you.
2. **Fix your policies, because that's what agents quote.** State the return window, shipping costs, delivery times and cancellation rules in plain numbers.
3. **Check robots.txt if you edited it.** If your theme has a custom robots.txt, make sure it still lets the AI crawlers you want reach your products. See [AI crawler access on Shopify](/reports/ai-crawler-access-shopify).
4. **Don't replace the default file without a reason.** Keep Shopify's managed version unless you have a specific need it doesn't cover.
5. **If you do customize, follow Shopify's rules.** Use the `agents` object for endpoints, keep private contact data out, and remember it also replaces llms.txt unless you add separate templates.
6. **Spend the effort on what decides recommendations.** Complete product data, product pages that answer real questions, and the review sites and roundups AI cites.

What AI sees about your store, and what it does with it, is the core of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look.

## Methodology and limits

- **Stores:** 107 Shopify brand stores, 17 to 18 in each of six product areas (supplements, beauty, food and drink, pet, home, apparel), drawn at random from my dataset of 620 Shopify brand stores. Client stores were excluded.
- **Files:** for each store, on November 16, 2026, I requested `/agents.md`, `/llms.txt`, `/robots.txt`, `/.well-known/ucp` and `/sitemap.xml` from the store's own domain. A file counted as served when it returned a 200 response with content.
- **Default vs custom:** a file counted as Shopify's default when it began with Shopify's standard "Agent Instructions" heading and matched the default structure. One store's file began with its own heading and text.
- **Robots.txt:** checked for Shopify's "Agent instructions" and "UCP discovery" lines, and for rules naming GPTBot.
- **New in this update:** the 617 store figures come from my larger scan the next day, using the same default versus custom rule. The Search Engine Journal figures are quoted as published and use a different sample and dates. Shopify's template rules are from its developer documentation, read December 23, 2026.
- **Limits:** this records whether the files exist and what they contain, not how often AI agents use them. The worked example uses assumptions.

No store or brand is named in this report.

## Sources

- [Shopify: agents.md.liquid template documentation](https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid)
- [Shopify changelog: Customize llms.txt, llms-full.txt and agents.md, May 28, 2026](https://shopify.dev/changelog/customize-llmstxt-llms-fulltxt-and-agentsmd.md)
- [Search Engine Journal: Your store is agent ready by default. We tested 122 Shopify stores](https://www.searchenginejournal.com/your-store-is-agent-ready-by-default-we-tested-122-shopify-stores/)
- [AGENTS.md: open format for guiding coding agents](https://agents.md/)
- [Answer.AI: The /llms.txt proposal, September 3, 2024](https://www.answer.ai/posts/2024-09-03-llmstxt)
- [Google Developers Blog: Under the hood, Universal Commerce Protocol, January 11, 2026](https://developers.googleblog.com/en/under-the-hood-universal-commerce-protocol-ucp/)
- [Shopify Help Center: Agentic storefronts](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [PPC Land: Shopify Q3 2026 results and AI traffic](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Shopify: Customizing robots.txt](https://shopify.dev/docs/storefronts/themes/seo/robots-txt)
- [My report: Agentic commerce readiness on Shopify, 617 stores](/reports/shopify-agentic-commerce-readiness-2026)
- [My report: Does llms.txt do anything?](/reports/does-llms-txt-do-anything)
- [My report: AI crawler access on Shopify](/reports/ai-crawler-access-shopify)
