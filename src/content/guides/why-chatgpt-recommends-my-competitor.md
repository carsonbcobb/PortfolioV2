---
title: "Why ChatGPT Recommends Your Competitor Instead of You"
description: "ChatGPT names a median of 4 brands per shopping answer and showed sources in 45 of 48 I tested. If those sources skip you, so does ChatGPT. 5 causes and fixes."
slug: "/guides/why-chatgpt-recommends-my-competitor"
h1: "Why ChatGPT recommends your competitors instead of you"
answer: "ChatGPT recommends your competitors because the sources it trusts mention them and not you, and their product pages state the facts the shopper asked about more clearly than yours. In my November 2026 tests, ChatGPT named a median of 4 brands per shopping answer and showed a source in 45 of 48, led by review and testing sites (35% of answers) and magazines (33%). Ahrefs' study of 75,000 brands points the same way: branded web mentions correlated with ChatGPT visibility at 0.664, far more than backlinks or domain rating."
datePublished: 2026-11-09
dateModified: 2026-12-23
faq:
  - question: "Why does ChatGPT recommend my competitor instead of me?"
    answer: "Because the sources ChatGPT trusts for that question mention your competitor and not you, and their product page states the facts the shopper asked about more clearly than yours. ChatGPT showed a source or store link in 45 of 48 product answers I checked, led by review and testing sites (35%) and magazines (33%)."
  - question: "How does ChatGPT decide which products to recommend?"
    answer: "OpenAI says ChatGPT includes products it judges relevant to the shopper's intent, using the question and context plus structured data such as price and description. In practice that means what other sites say about a product, how well its own page answers the exact question, and whether its product data is readable."
  - question: "Do bigger brands always win in AI recommendations?"
    answer: "No. In my test of 48 buyer questions, 27 answers named at least one growing Shopify brand and 14 of 44 top picks (32%) were one of them. Ahrefs found branded web mentions correlate with AI visibility far more than domain rating, so being talked about matters more than being big."
  - question: "How do I know if AI is recommending my competitors?"
    answer: "Ask the way a real shopper would, more than once, and count how many answers name you and each competitor. Do the same in Gemini and Google AI Mode, since only 23% of brands named came from all three in my tests, and write down the sources each answer cites."
  - question: "Is my Shopify store blocking ChatGPT?"
    answer: "Probably not. In a November 2026 check of 94 Shopify stores, none blocked OpenAI's search crawler, and Shopify's default robots.txt has no AI rules. The more common problem is product data that only appears after JavaScript runs, which affected 11% of stores; Vercel found OpenAI's crawlers don't run JavaScript."
  - question: "Does adding schema make ChatGPT recommend my products?"
    answer: "Not on its own. In my tests, structured data mostly helped AI get facts like price and rating right. Schema keeps the AI accurate once you're in the answer; outside sources and clear product pages get you in."
  - question: "Can I pay to be recommended by ChatGPT?"
    answer: "No. OpenAI says product results aren't ads. You can buy a separate, labeled ad, but in my December 2026 sample 65 of 71 logged out answers showed an ad and in 62 of those 65 the advertiser wasn't named in the answer itself."
  - question: "How long does it take to start getting recommended?"
    answer: "It depends on why you're being skipped. A missing fact on your own product page is in your hands; getting into the reviews and articles AI trusts depends on other people. One young wellness brand I worked with went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days."
---

You asked ChatGPT for the best product in your space, and it named four brands that weren't you. Maybe one of them is half your size, or has worse reviews. It isn't random, and it isn't about size. Here's what's actually going on, based on checking 94 Shopify stores and 48 real buyer questions across ChatGPT, Gemini and Google AI Mode in November 2026, and on the largest outside studies of how AI picks brands.

## The short version

| What I found | Number | Where it's from |
| --- | --- | --- |
| Brands ChatGPT names per shopping answer | Median 4, at most 8 | My test of 48 buyer questions |
| Answers showing a source or store link | 45 of 48 | My test |
| Answers citing review and testing sites | 35% | My test |
| Answers citing magazines and publishers | 33% | My test |
| Top picks that were growing Shopify brands | 14 of 44 (32%) | My test |
| Brands named by all three AIs | 23% | My test across ChatGPT, Gemini and Google AI Mode |
| Correlation of branded web mentions with ChatGPT visibility | 0.664 | Ahrefs, 75,000 brands |
| Correlation of domain rating with ChatGPT visibility | 0.266 | Ahrefs |
| Stores blocking OpenAI's search crawler | 0 of 94 | My check |
| Stores with product data only visible after JavaScript | 11% of 94 | My check |

## Why is ChatGPT showing competitors instead of my product?

Because the sources ChatGPT trusts for that question mention your competitors and not you, and their product pages state the facts the shopper asked about more clearly than yours do. ChatGPT showed a source or store link in 45 of 48 product answers I checked, so those outside pages decide most picks.

If the review site, the "best of" article and the Reddit thread behind the answer all name your competitor, so will the AI. Check the cited sources for your question. Usually you'll find your competitor in two or three of them and yourself in none.

ChatGPT recommends the brands it can find good reasons for. Most of those reasons come from other websites, not yours. Your own store decides whether the AI gets your facts right once it has chosen you. It rarely decides whether you get chosen.

The largest outside study agrees. Ahrefs analyzed 75,000 brands across millions of AI answers and found branded web mentions had the strongest correlation with visibility: 0.664 in ChatGPT, 0.656 in AI Overviews and 0.709 in AI Mode. Domain rating correlated at only 0.266 in ChatGPT, and link metrics showed very weak correlations everywhere ([Ahrefs, brand visibility factors](https://ahrefs.com/blog/ai-brand-visibility-correlations)).

| Factor (Ahrefs, Spearman correlation) | ChatGPT | AI Overviews | AI Mode |
| --- | --- | --- | --- |
| Branded web mentions | 0.664 | 0.656 | 0.709 |
| Branded anchor text | 0.511 | 0.527 | 0.628 |
| Branded search volume | 0.352 | 0.392 | 0.466 |
| Domain rating | 0.266 | 0.326 | 0.285 |

Source: [Ahrefs, December 2025](https://ahrefs.com/blog/ai-brand-visibility-correlations). Correlation isn't causation, and Ahrefs says so, but the pattern is consistent across all three systems: being talked about predicts being recommended far better than having a strong link profile.

## How does ChatGPT decide which products to recommend?

OpenAI publishes the outline. It says ChatGPT includes a product when it judges the product relevant to the shopper's intent, using the question and context such as Memory and custom instructions, and structured metadata from first and third party providers such as price and description. Not every matching product is shown. When a shopper clicks a product, merchants are ranked by availability, price, quality and whether they're the maker or primary seller ([OpenAI, shopping with ChatGPT](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt)).

Google describes a similar process for AI Mode. It uses "query fan out": the model breaks one question into several related searches and pulls results for each ([Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)). So a shopper's single question about "a fragrance free moisturizer for sensitive skin" may trigger searches about fragrance free formulas, sensitive skin reviews and price comparisons, and your brand has to show up well in those too.

Put together, three layers decide who gets named.

| Layer | What it decides | What you control |
| --- | --- | --- |
| Outside sources | Whether you're a candidate at all | Getting into reviews, tests, articles and threads |
| Your product page | Whether you're the best match for this exact question | The facts your page states, in plain words |
| Your product data | Whether the AI describes your price, rating and stock correctly | Clean, readable structured data and catalog fields |

## How do I compare my brand mentions vs competitors in ChatGPT?

Ask the way a real shopper would, more than once, and count how many answers name you and how many name each competitor. Then do the same in Gemini and Google AI Mode. A single question in a single chat tells you very little, because AI answers change between runs.

| Position in ChatGPT's list | Named again in repeat runs |
| --- | --- |
| First pick | 98% |
| Third | 74% |
| Fifth or lower | 56% |

Source: my [repeat run test](/reports/how-often-ai-recommendations-change), 55 runs of 12 buyer questions, November 2026.

A larger outside study shows the same instability at scale. SparkToro and Gumshoe had 600 volunteers run 12 identical prompts through ChatGPT, Claude and Google's AI nearly 3,000 times; the odds of getting the same list of brands twice were under 1 in 100, and the same list in the same order closer to 1 in 1,000 ([Search Engine Land](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076)). They recommend measuring how often a brand appears across many runs, not where it ranks once.

To check properly:

- **Ask like a shopper, with context.** Not your brand name or product title, but the question a buyer types: "best magnesium for sleep for someone who wakes up at 3am," or "a gift for a coffee lover under $50." Add the details real shoppers add, like who it's for, the budget and the problem.
- **Ask each question more than once,** in a new chat each time, and note how often each brand comes up, not just whether it came up once.
- **Check ChatGPT, Gemini and Google AI Mode.** They [agree less than you'd think](/reports/chatgpt-gemini-ai-mode-brand-overlap-2026): only 23% of the brands named came from all three. You can be invisible in ChatGPT and doing fine in AI Mode, or the reverse.
- **Write down the sources each answer cites.** Those are the pages deciding who gets named.

The fast way to do the first pass is the [gap report](/ai-visibility-check): it shows how often ChatGPT recommends you against your top competitor, in about a minute.

## What makes ChatGPT recommend one brand over another?

Evidence it can trust for that exact question. These are the five causes I see most often, in the order they usually matter.

| Cause | How to spot it | First fix |
| --- | --- | --- |
| 1. Other sites vouch for your competitor | The cited sources name them, not you | Get into those sources |
| 2. You only win the narrow question | You're named for your exact product, missing on broader questions | Test the full set of buyer questions |
| 3. Your product page doesn't answer the question | Their page states the fact asked about; yours doesn't | Rewrite best seller pages around buyer questions |
| 4. AI can't read your product data | Product data appears only after JavaScript, or in duplicate blocks | Fix structured data in the theme |
| 5. Your rating is below the bar, or misread | AI quotes a wrong or sub 4.0 rating | Fix rating data; collect recent reviews |

### 1. Other sites are vouching for your competitors

In [48 buyer questions](/reports/sources-chatgpt-cites-2026), ChatGPT showed a source or a store link in 45 answers.

| Source type ChatGPT showed | Share of answers |
| --- | --- |
| Independent review and testing sites | 35% |
| Magazines and publishers | 33% |
| Brands' own stores | 29% |
| Medical, veterinary or research sources | 29% |
| Reddit | Once in 48 |

Source: my [sources ChatGPT cites study](/reports/sources-chatgpt-cites-2026), November 2026.

If the three articles ChatGPT trusts for "best magnesium for sleep" all name the same four brands, those four brands get named. That's the biggest single reason a good brand gets skipped.

**What to do:** search your own buyer questions, note which sources the AI cites, and work out how to get your product into those sources: reviews, comparison articles, expert roundups, Reddit threads that already rank.

### 2. You only win the narrow question

A brand gets named when the question matches its exact product ("best roasted chickpea snack"), then disappears on the broader question shoppers actually ask ("healthy snacks to replace chips"). You may be the top answer for "best plastic free serum bar" and missing from "best zero waste skincare."

In my [wording test](/reports/how-question-wording-changes-ai-recommendations), rewriting 24 short questions the way shoppers ask them changed ChatGPT's top pick in 15 of 24, and mentions of growing Shopify brands fell from 25 to 16 on ChatGPT and from 33 to 20 on Google AI Mode when the questions got specific. One question tells you almost nothing. You need the full set of questions a buyer asks on the way to your product, and you need to know which version your buyers use.

### 3. Your product pages don't answer the questions

AI answers are built from facts: what it's made of, who it's for, how to use it, how it compares. Across 121,519 Shopify products, the median description was [about 60 words](/reports/shopify-product-data-depth-2026). In a closer check of 94 product pages, only 23% explained how to use the product and 16% compared it to anything ([do product pages answer AI shopper questions](/reports/do-product-pages-answer-ai-shopper-questions)).

| What the product page covers (94 pages) | Share |
| --- | --- |
| Ingredients or materials | 79% |
| Returns or a guarantee | 79% |
| Who the product is for | 40% |
| How to use it | 23% |
| A comparison to anything | 16% |

If your page doesn't say your serum is fragrance free and made for sensitive skin, the AI can't recommend it for "fragrance free serum for sensitive skin." If the shopper asks for "a vitamin C serum that doesn't oxidize" and your competitor's page explains how their formula stays stable while yours talks about glow, the AI goes with the page that answers. The brand with the better product often loses because its page never says the thing.

### 4. The AI can't read your product data

Nobody I checked was blocking ChatGPT. But [11% of stores](/reports/ai-crawler-access-shopify) had product data that only appeared after scripts ran, and for some it was the only product data on the page. That matters because OpenAI's crawlers don't run JavaScript: Vercel's analysis with MERJ found OAI-SearchBot, ChatGPT-User and GPTBot fetch JavaScript files but don't execute them, while Gemini, which uses Googlebot's infrastructure, does ([Vercel, the rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler?ref=t01.li)).

Review apps cause the other common problem. In my check of 94 stores, 29% had two or three Product blocks, mostly from review apps, and the errors came when the rating sat in a separate fragment with no price or was added by a script ([duplicate product schema](/reports/duplicate-product-schema-ai-visibility)). I fix both in the theme itself: see [Shopify structured data that AI understands](/shopify-structured-data).

### 5. Your ratings are below the bar, or wrong

In Google AI Mode, [79 of 82 rated product cards](/reports/star-ratings-reviews-ai-answers) were 4.0 stars or higher. Ratings work like a minimum bar: below 4.0 you rarely show, and above it other things decide the order. Shopper research says the same about people: Northwestern's Spiegel Research Center found purchase likelihood peaks at ratings between 4.0 and 4.7, not at a perfect 5.0 ([Spiegel Research Center](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)).

AI also misreads ratings often. All three AIs got the rating right for only [7 of 22 products](/reports/what-ai-gets-wrong-about-products-2026) I asked about directly. If AI thinks you have 3.9 stars when you have 4.7, you'll fall below the 4.0 bar and your competitor won't.

## Why does AI recommend a smaller competitor?

Size has little to do with it. AI assistants aren't ranking brands by revenue. They pick the brand that trusted sources mention, whose page states the facts the shopper asked about, and whose rating clears the bar, which is often a smaller specialist brand.

In my [test of 48 buyer questions](/reports/who-chatgpt-recommends-2026), 27 answers named at least one growing Shopify brand, and 14 of 44 top picks were one of them. That's how a competitor with worse reviews or a fraction of your sales can still be the brand ChatGPT names.

Here's a short example. A shopper asks for "the best moisturizer for dry skin." Your page says your moisturizer is "for all skin types." Your competitor's page says "for dry skin" and explains why. Both brands show up in the sources, but only one page answers the question, so the competitor gets named. You fix the first problem with outside coverage and the second with the words on your own product page.

The picks are also sticky. Asked again in a fresh chat, [the top pick matched in 10 of 11 questions](/reports/who-chatgpt-recommends-2026#are-chatgpts-recommendations-the-same-every-time), so a competitor that's in the answer today tends to stay there until something about the evidence changes.

## What is losing that recommendation worth?

AI referred shoppers are some of the best traffic a store gets, which is what makes being skipped expensive. Adobe found AI referred visits to US retail sites converted 60% better than other traffic in July 2026 and brought 53% more revenue per visit ([Digital Commerce 360 on Adobe's data](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)).

| Input | Example |
| --- | --- |
| Shoppers a month asking AI questions where your category comes up and clicking through | 1,000 |
| Brands named per answer | About 4 |
| Your competitor's share of those clicks if named in most answers | About 250 |
| Conversion rate for AI referred visitors (60% above a 1.5% store rate) | 2.4% |
| Orders a month | 6 |
| At a $70 average order | $420 a month, $5,040 a year |

The click numbers are an illustration, not a measurement; plug in your own. The point is how the gap compounds. The competitor who's named gets those orders, plus the reviews and repeat purchases that follow, which add to the evidence that gets them named next time. For a skincare brand I worked with, AI referred visitors converted at 2.6x the site average.

## How do I fix it?

Find the exact reason first, then fix that. Run the questions your buyers ask in ChatGPT, Gemini and Google AI Mode, list the sources each answer cites, and compare your competitor's product page with yours on the facts in the question. The gap is usually a missing source mention or a fact your page never states.

1. **Write down how your shoppers actually ask,** short and long, with the context a real shopper adds: who it's for, the budget, the problem it solves. The pattern usually shows up within the first ten.
2. **Run each one in ChatGPT, Gemini and Google AI Mode,** more than once.
3. **Record who gets named and which sources get cited.** For every answer that names your competitor, list the sources. That's your competition and your target list.
4. **Compare their product page with yours** on the specific facts in the question, then fix the product pages for your best sellers so they answer the questions in plain sentences.
5. **Ask each AI directly about your product's price and rating,** and check the answers.
6. **Clean up product data** so price, rating and availability are readable without scripts and tied to the right product.
7. **Go after the sources** the AI already trusts for your questions.

| Fix | How fast it can show | Why |
| --- | --- | --- |
| Product page facts and structured data | Weeks | AI has to read the page again; Google AI Mode searches the live web |
| Price and rating accuracy | Weeks | Depends on recrawl and on removing conflicting data |
| Getting into review sites and articles | Months | Depends on other people publishing |
| Displacing a sticky top pick | Longest | The first pick repeats 98% of the time until the evidence changes |

These are the results I can point to. A young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days. A consumer health brand went from being recommended on 31% of product questions to 74%, with AI referral traffic up 3.4x. Client work is under NDA, so brands aren't named.

When you want it done properly across every product, [Close the Gap](/close-the-gap) covers exactly this, against your main competitors, and when you want it handled, that's [AI search optimization for Shopify brands](/ai-search), the work I do.

## How I checked this

My own figures come from published tests, each linked where it's used: 48 buyer questions asked of ChatGPT, Gemini and Google AI Mode in November 2026 with every brand and source recorded; 55 repeat runs of 12 questions; 24 questions rewritten the way shoppers ask them; 94 Shopify stores checked for crawler access, structured data and product page content; and 121,519 products from 606 stores checked for description length. Client stores are excluded from all of them.

The outside research is the largest available: Ahrefs' correlation study of 75,000 brands, SparkToro and Gumshoe's study of nearly 3,000 runs, Vercel and MERJ's crawler analysis, Adobe's retail traffic data, and OpenAI's and Google's own documentation, all opened December 23, 2026. Correlation studies show what recommended brands have in common, not what caused the recommendation, and AI answers change as models and sources change, so the specific brands named in any test are a snapshot. The causes on this page held across every test I ran; the exact numbers will move.

## Sources

- [Ahrefs: top brand visibility factors in ChatGPT, AI Mode and AI Overviews, 75,000 brands](https://ahrefs.com/blog/ai-brand-visibility-correlations)
- [OpenAI Help Center: shopping with ChatGPT](https://help.openai.com/en/articles/11128490-shopping-with-chatgpt)
- [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Search Engine Land: AI recommendation lists rarely repeat (SparkToro and Gumshoe)](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076)
- [Vercel: the rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler?ref=t01.li)
- [Spiegel Research Center: how online reviews influence sales](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)
- [Digital Commerce 360: Adobe AI referral traffic data, July 2026](https://www.digitalcommerce360.com/2026/08/19/adobe-ai-referral-traffic-data-july-2026/)
- [My study: who ChatGPT recommends](/reports/who-chatgpt-recommends-2026)
- [My study: sources ChatGPT cites](/reports/sources-chatgpt-cites-2026)
- [My study: how often AI recommendations change](/reports/how-often-ai-recommendations-change)
- [My study: how question wording changes AI recommendations](/reports/how-question-wording-changes-ai-recommendations)
- [My study: do product pages answer AI shopper questions](/reports/do-product-pages-answer-ai-shopper-questions)
- [My study: AI crawler access on Shopify](/reports/ai-crawler-access-shopify)
- [My study: star ratings and reviews in AI answers](/reports/star-ratings-reviews-ai-answers)
