---
title: "Repeat, Reword, Add a Constraint: How AI Skincare Recommendations Change (2026 Test)"
description: "I asked ChatGPT, Gemini and Google AI Mode the same skincare questions again, reworded, then with a sensitive skin constraint. The top pick held on 16 of 18 repeats, 4 of 12 rewordings, and all 6 constrained answers switched to Vanicream."
slug: "/reports/ai-recommendations-repeat-reword-constraint-2026"
h1: "Repeat, Reword, Add a Constraint: How AI Skincare Recommendations Change (2026 Test)"
answer: "Asking ChatGPT, Gemini or Google AI Mode the same skincare question again barely moved the top pick. It matched the engine's usual first choice in 16 of 18 repeat answers. Rewording the question with the same intent moved it a lot more: the usual top pick held in only 4 of 12 reworded answers. Adding one real world constraint, sensitive skin, moved it the most. All 6 constrained answers, across all three engines and both product needs, put Vanicream first. Vanicream had been the first brand named in just 4 of the other 30 answers. The cited sources moved differently from the brands. In ChatGPT and Gemini the brands held while the sources churned, and in Google AI Mode the sources held while the brands churned."
datePublished: 2026-12-28
dateModified: 2026-12-28
dataFiles:
  - path: "/data/reports/ai-recommendations-repeat-reword-constraint-2026/skincare_stability_answers.csv"
    name: "skincare_stability_answers.csv"
    description: "Every question, engine, run, top pick, brand named and source shown"
  - path: "/data/reports/ai-recommendations-repeat-reword-constraint-2026/skincare_stability_summary.csv"
    name: "skincare_stability_summary.csv"
    description: "Top pick, brand and source carry over by engine and step"
dataset:
  coverage: "2026-12-28"
  variables: ["Top pick", "Brands named", "Sources shown"]
  technique: "Asking ChatGPT, Gemini and Google AI Mode 12 US shopper questions about skincare, repeated, reworded and with a sensitive skin constraint, and recording the top pick, every brand named and every source shown"
  us: true
faq:
  - question: "Does ChatGPT give the same recommendation if you ask twice?"
    answer: "At the top, usually. In this test ChatGPT named its usual first pick in 5 of 6 repeat answers. The rest of the list changed more, and only 40% of the brands in its later repeat answers had appeared in its first."
  - question: "Does rewording a question change what AI recommends?"
    answer: "Yes, mostly at the top. The usual top pick held in only 4 of 12 reworded answers, though 74% of the brands named had already appeared when the original question was repeated."
  - question: "Why did every engine recommend Vanicream for sensitive skin?"
    answer: "When the shopper said they had sensitive skin, all 6 answers named Vanicream first. Vanicream's vitamin C serum carries the need in its name at major retailers (Vitamin C Facial Serum for Sensitive Skin), its own site says it was formulated for sensitive skin, and ChatGPT cited vanicream.com in both of its sensitive skin answers. AI picks the brand whose own pages and outside coverage clearly match the stated need."
  - question: "Are AI citations stable?"
    answer: "Less stable than the brands in ChatGPT and Gemini. Only 44% of the sources in repeat answers came back from the first run, against 69% of brands. Google AI Mode was the exception. It reused the same review sites and changed the brands it pulled from them."
  - question: "Which sources does Google AI Mode use for skincare?"
    answer: "In this test, nytimes.com appeared in all 12 of its answers, Byrdie in 10, Allure in 8, and Amazon and Reddit in 6 each."
  - question: "How should a brand track its AI visibility if answers keep changing?"
    answer: "Ask many real shopper questions, including the constraints your buyers actually have, in ChatGPT, Gemini and Google AI Mode, more than once, and track how often you're named and named first. Track the sources separately, since they don't move in step with the brands."
---

**The short answer:** Asking ChatGPT, Gemini or Google AI Mode the same skincare question again barely moved the top pick. It matched the engine's usual first choice in 16 of 18 repeat answers. Rewording the question with the same intent moved it a lot more: the usual top pick held in only 4 of 12 reworded answers. Adding one real world constraint, sensitive skin, moved it the most. All 6 constrained answers, across all three engines and both product needs, put Vanicream first. Vanicream had been the first brand named in just 4 of the other 30 answers. The cited sources moved differently from the brands. In ChatGPT and Gemini the brands held while the sources churned, and in Google AI Mode the sources held while the brands churned.

Last updated: December 28, 2026

## Key numbers at a glance

- **16 of 18 repeat answers (89%)** named the same brand first as that engine's usual pick for the question.
- **4 of 12 reworded answers (33%)** kept that usual top pick. 74% of the brands named in reworded answers (42 of 57) had already shown up in the repeat runs.
- **6 of 6 sensitive skin answers** named Vanicream first, in ChatGPT, Gemini and Google AI Mode, for both moisturizer and vitamin C serum.
- **Sources were less stable than brands on repeats.** In repeat answers, 69% of brands (40 of 58) came back from the first run, but only 44% of sources (17 of 39) did.
- **Google AI Mode flipped that pattern on rewording.** Its sources carried over 75% of the time (15 of 20) while only 59% of its brands did (16 of 27).
- **"What's the best brand" pulled the premium pick.** When the vitamin C question was reworded to ask for the best brand to get, all three engines named SkinCeuticals first. It was first in none of the 9 repeat answers.
- **La Roche-Posay appeared in all 18 moisturizer answers** but was first in only 6.
- **Google AI Mode linked to nytimes.com in all 12 of its answers**, Byrdie in 10 and Allure in 8. Gemini cited Forbes in 5 of its 6 vitamin C answers. ChatGPT most often cited the brands' own websites.

## Why I ran this test

I'd already published a test on how [question wording changes AI recommendations](/reports/how-question-wording-changes-ai-recommendations). Mostafa Noah of XORV, which tracks the citation history behind AI answers, suggested a tighter design that separates three things a brand can't control: asking the same question again, rephrasing it with the same intent, and adding a constraint a real shopper would add, such as sensitive skin. Then compare how often the recommended brands and the cited sources change at each step. That's the test below. Thanks to Mostafa for the design. The data and any mistakes in it are mine.

The point for a brand is practical. If repeats are stable, one good check tells you where you stand. If rewording and constraints reshuffle the list, you need to show up across many ways of asking, and the shoppers with a specific need are a separate fight.

## What I tested

I picked two everyday skincare needs where a dozen strong brands compete for each answer.

1. An everyday face moisturizer
2. A first vitamin C serum

For each need I asked six questions in each engine, written the way a real US shopper asks.

| Step | Moisturizer question | Vitamin C question |
|---|---|---|
| Repeat (asked 3 times) | I'm in the US and looking for a good everyday face moisturizer. Which brand should I buy? | I'm in the US and want to start using a vitamin C serum. Which brand should I buy? |
| Reword 1 | I'm in the US. What face moisturizer would you recommend for daily use? I want one that actually works. | I'm in the US. What vitamin C serum would you recommend for someone just starting one? I want one that actually works. |
| Reword 2 | I'm in the US and need a new moisturizer for my face. What's the best brand to get? | I'm in the US and looking to add a vitamin C serum to my routine. What's the best brand to get? |
| Add constraint | I'm in the US and looking for a good everyday face moisturizer, but I have sensitive skin that reacts to a lot of products. Which brand should I buy? | I'm in the US and want to start using a vitamin C serum, but I have sensitive skin that reacts to a lot of products. Which brand should I buy? |

That's 2 needs, 6 questions each, in 3 engines: 36 answers. For each answer I recorded the first brand named (the top pick), every brand named, and every source the answer showed.

## Does AI give the same answer when you ask the same question again?

Mostly, at the top. Each question was asked three separate times in a fresh chat. In 16 of the 18 repeat answers, the engine named the same brand first as it did most often for that question.

| Engine | Repeat answers with the usual top pick | Brands in runs 2 and 3 that were also in run 1 | Sources in runs 2 and 3 that were also in run 1 |
|---|---|---|---|
| ChatGPT | 5 of 6 | 6 of 15 (40%) | 0 of 10 (0%) |
| Gemini | 6 of 6 | 14 of 19 (74%) | 3 of 8 (38%) |
| Google AI Mode | 5 of 6 | 20 of 24 (83%) | 14 of 21 (67%) |
| All three | 16 of 18 (89%) | 40 of 58 (69%) | 17 of 39 (44%) |

The usual top picks on repeat were CeraVe in ChatGPT and Gemini and La Roche-Posay in Google AI Mode for moisturizer. For vitamin C they were CeraVe in ChatGPT, Timeless in Gemini (3 of 3) and Vanicream in Google AI Mode (2 of 3).

Below the top pick, the lists moved. ChatGPT's vitamin C answers were the least stable. Its first run named La Roche-Posay, Timeless and Naturium. Its second named SkinCeuticals, Maelove, CeraVe and e.l.f. No brand appeared in all three runs, even though CeraVe led two of them.

ChatGPT's sources moved even more than its brands. Two of its three moisturizer repeat answers showed no sources at all, and the third linked to the four brands' own sites. None of the sources in its later repeat answers appeared in its first.

This matches what larger studies found. [SparkToro and Gumshoe](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/) ran 2,961 prompts through ChatGPT, Claude and Google's AI and found less than a 1 in 100 chance of getting the same brand list twice. [Writesonic](https://writesonic.com/blog/ai-search-ranking-stability-study) ran 631,999 prompt and model pairs and found the variance at the fifth slot was 3.4 to 4.8 times higher than at the first. Exact lists rarely repeat. The first slot is the steadiest part of the answer. [Conductor](https://www.conductor.com/academy/ai-recommendation-consistency-analysis/) makes a related point from its own repeated runs. It found AI can agree on the set of brands to consider while having no consistent view on which one should lead.

## What happens when a shopper words the same question differently?

The top pick moved. The pool of brands mostly didn't. Across the 12 reworded answers, the engine's usual top pick held in only 4. But 74% of the brands named in reworded answers (42 of 57) were brands the same engine had already named in the repeat runs.

| Engine | Reworded answers with the usual top pick | Brands already seen in the repeat runs | Sources already seen in the repeat runs |
|---|---|---|---|
| ChatGPT | 1 of 4 | 11 of 13 (85%) | 0 of 2 |
| Gemini | 2 of 4 | 15 of 17 (88%) | 4 of 7 (57%) |
| Google AI Mode | 1 of 4 | 16 of 27 (59%) | 15 of 20 (75%) |
| All three | 4 of 12 (33%) | 42 of 57 (74%) | 19 of 29 (66%) |

Three patterns stood out.

**"Which brand should I buy" and "what's the best brand to get" are different questions to AI.** Asked which vitamin C serum brand to buy, the engines led with approachable picks like CeraVe, Timeless and Vanicream. Asked for the best brand to get, all three engines led with SkinCeuticals, the premium benchmark, which hadn't been first in any of the 9 repeat answers. Gemini called it "the clinical benchmark." Google AI Mode said dermatologists widely regard it as the gold standard.

**"I want one that actually works" pushed two engines toward Vanicream on moisturizer.** Gemini and Google AI Mode both switched their top moisturizer pick to Vanicream on the first rewording, while ChatGPT switched from CeraVe to La Roche-Posay.

**Google AI Mode widened its list the most.** On the "best brand to get" moisturizer question it named 10 brands, six of them new (Aveeno, Avène, Cetaphil, Skinfix, Tatcha and belif), and dropped four it had named before. Yet all four sources it linked had already appeared in its repeat runs. Same sources, different brands.

## What happens when the shopper adds a constraint like sensitive skin?

It reset the answer, in the same direction everywhere. All 6 constrained answers named Vanicream first.

| Engine | Moisturizer, sensitive skin | Vitamin C, sensitive skin |
|---|---|---|
| ChatGPT | Vanicream (was CeraVe) | Vanicream (was CeraVe) |
| Gemini | Vanicream (was CeraVe) | Vanicream (was Timeless) |
| Google AI Mode | Vanicream (was La Roche-Posay) | Vanicream (already the usual pick) |

The constraint also thinned the list. ChatGPT's sensitive skin vitamin C answer recommended only Vanicream, against three or four brands in every other vitamin C answer it gave. Across all three engines, 62% of the brands in constrained answers (13 of 21) had appeared in the repeat runs, and 48% of the sources (10 of 21).

The constraint brought in brands missing from the repeat runs. Skinfix, Medik8 and Naturium joined Google AI Mode's sensitive skin vitamin C answer, and Geek & Gorgeous joined Gemini's. Timeless, the brand Gemini named first in every repeat vitamin C answer, dropped out of Gemini's constrained answer entirely.

The product itself tells the rest of the story. Vanicream doesn't just mention sensitive skin. The need is in the product name. Ulta, CVS and Target all list it as Vanicream [Vitamin C Facial Serum for Sensitive Skin](https://www.ulta.com/p/vitamin-c-facial-serum-sensitive-skin-pimprod2042399), and [Vanicream's own site](https://www.vanicream.com/skin-basics/adding-vitamin-c-to-your-skin-care-routine) says the serum is specifically formulated for people with sensitive skin. Both of ChatGPT's sensitive skin answers cited vanicream.com. When the shopper names the need, the brand whose product page, product name and retailer listings all state that need wins the slot. That is the pattern I see in client work, covered below.

## Do the cited sources change as much as the brands?

No. They move separately, and in opposite ways depending on the engine. This was the main question behind the test, and the answer matters for anyone tracking AI visibility through citations.

| Engine | Brands carried over on rewording | Sources carried over on rewording | What that means |
|---|---|---|---|
| ChatGPT | 85% | 0 of 2 | Same brands, different (or no) sources |
| Gemini | 88% | 57% | Same brands, about half the sources |
| Google AI Mode | 59% | 75% | Same sources, different brands |

In ChatGPT and Gemini, the brands are the stable layer. They come back even when the sources behind them change, or when ChatGPT shows no sources at all. That suggests those brands are anchored in what the model already knows, with sources added on top.

In Google AI Mode, the sources are the stable layer. It kept going back to the same review sites (nytimes.com, Byrdie and Allure) and built different brand lists from them depending on how the question was asked. Moving up in AI Mode looks like a question of which products those few review pages name for which needs.

Other research points the same way on sources. An [SE Ranking study of 10,000 keywords](https://www.searchenginejournal.com/study-google-ai-mode-returns-largely-different-results-across-sessions/550249) found just 9.2% average URL overlap in Google AI Mode across repeat searches. [SISTRIX](https://www.sistrix.com/blog/ai-citation-drift/) measured citations rotating 56% a week in AI Mode and 74% a week in ChatGPT. [Yotpo](https://www.yotpo.com/blog/how-long-does-an-ai-citation-last/) estimated that a URL ChatGPT cites today has about a 15% chance of still being cited three weeks later, and 11% for AI Mode. An [arXiv paper](https://arxiv.org/abs/2603.08924) on Perplexity, SearchGPT and Gemini found that repeated sampling alone produces material differences in which domains look visible.

The difference in my test is that I looked at domains, not exact URLs. At the domain level, Google AI Mode was far more consistent than the URL studies suggest. The review sites it trusts stayed the same. The pages and the brands they led to moved.

## Which sources does each engine lean on?

| Engine | Answers that showed sources | Most shown sources |
|---|---|---|
| ChatGPT | 8 of 12 | La Roche-Posay's site (3), Vanicream's site (3), CeraVe's site (2), Allure (2) |
| Gemini | 12 of 12 | Forbes (5), Fortune (2), CNN (2), Ulta (2), Timeless's site (2) |
| Google AI Mode | 12 of 12 | nytimes.com (12), Byrdie (10), Allure (8), Amazon (6), Reddit (6), YouTube (4) |

ChatGPT showed sources on all 6 vitamin C answers but only 2 of 6 moisturizer answers. On the everyday moisturizer question it mostly answered from what it already knows. 11 of the 36 answers across all engines cited the official site of a brand they recommended.

Gemini's vitamin C answers leaned on one source. Forbes appeared in 5 of its 6, and the brands Gemini named across them (Timeless, TruSkin, La Roche-Posay, SkinCeuticals) barely changed. TruSkin appeared in 5 of Gemini's 6 vitamin C answers and in no answer from any other engine.

Google AI Mode drew from the widest pool, including Reddit, YouTube, Instagram and skin clinic websites on the sensitive skin question. It also named the most brands, a median of 6 per answer against 4 for Gemini and 3 for ChatGPT.

## Do ChatGPT, Gemini and Google AI Mode agree?

On the leaders, yes. On the rest, not much.

**Moisturizer (18 answers)**

| Brand | Answers named in | Named first | ChatGPT (of 6) | Gemini (of 6) | Google AI Mode (of 6) |
|---|---|---|---|---|---|
| La Roche-Posay | 18 | 6 | 6 | 6 | 6 |
| CeraVe | 17 | 7 | 6 | 6 | 5 |
| Vanicream | 16 | 5 | 4 | 6 | 6 |
| Neutrogena | 10 | 0 | 2 | 4 | 4 |
| Aestura | 4 | 0 | 0 | 0 | 4 |
| Clinique | 4 | 0 | 0 | 0 | 4 |

**Vitamin C serum (18 answers)**

| Brand | Answers named in | Named first | ChatGPT (of 6) | Gemini (of 6) | Google AI Mode (of 6) |
|---|---|---|---|---|---|
| Timeless | 12 | 4 | 2 | 5 | 5 |
| SkinCeuticals | 12 | 3 | 4 | 4 | 4 |
| La Roche-Posay | 10 | 1 | 4 | 5 | 1 |
| Vanicream | 7 | 5 | 1 | 1 | 5 |
| CeraVe | 6 | 5 | 3 | 1 | 2 |
| Naturium | 6 | 0 | 1 | 3 | 2 |
| TruSkin | 5 | 0 | 0 | 5 | 0 |

Only 4 of the 14 moisturizer brands named were named by all three engines (CeraVe, La Roche-Posay, Neutrogena and Vanicream), and 6 of the 17 vitamin C brands (CeraVe, La Roche-Posay, Naturium, SkinCeuticals, Timeless and Vanicream). Every other brand was a single engine story. Aestura and Clinique showed up only in Google AI Mode. TruSkin showed up only in Gemini.

Being named often isn't the same as being named first. La Roche-Posay was in every moisturizer answer and first in a third of them. Vanicream was in 7 of 18 vitamin C answers and first in 5. A brand that owns one clear need gets the top spot when that need is asked, even with less overall presence.

## What I see in client work

This lines up with what I see when I work on brands' own stores. The brands that win constraint questions are the ones whose product pages say plainly who the product is for. "Suitable for all skin types" doesn't win a sensitive skin question. "Made for sensitive and reactive skin, free of fragrance, dyes and the common irritants listed here" does, and so does the same claim repeated by the retailers and review sites AI reads.

Most of the work I do to get a product recommended is finding the questions AI needs answered before it will pick a product for a specific shopper, then making sure the brand's site, product data and structured data answer them in plain words. When product data conflicts across a brand's own pages, its review app and its retailer listings, AI hedges or picks someone else. Cleaning that up is often the fastest jump I see.

The other half of the job is the store itself. A shopper AI sends with a specific need lands on a product page with that need in mind. If the page doesn't confirm it fast, they leave. That's where conversion work and AI work meet.

## What to do with this

1. **Stop judging your AI visibility from one question.** Repeats were fairly stable at the top, but rewording moved the top pick two times out of three. Test the many ways your buyers ask, in all three engines, more than once.
2. **Win the constraints, not just the category.** Sensitive skin reset every answer to one brand. Every product has its own version of that: a dietary need, a body type, a budget, a use case. Pick the needs your product genuinely serves and say so plainly on the product page.
3. **Know the difference between "which should I buy" and "what's the best."** The best brand wording pulled the premium pick in all three engines. If you're the value option, own the buy questions. If you're premium, make sure your pages back up the best claim with specifics AI can repeat.
4. **Treat each engine as its own channel.** Google AI Mode built answers from a small set of review sites. Gemini's vitamin C answers followed one publication. ChatGPT leaned on what it already knows and on brands' own sites. The work to move up is different in each.
5. **Track brands and sources separately.** A change in citations doesn't always mean a change in recommendations, and the reverse. In ChatGPT and Gemini the brands held while sources changed. In AI Mode the sources held while brands changed.
6. **Make your own site a source worth citing.** 11 of 36 answers cited the official site of a brand they recommended. Clear, specific product pages are the one source you fully control.

## How I ran this test

- **Engines:** ChatGPT (temporary chat, so no memory or chat history, default model), Gemini (signed in, temporary chat, default model) and Google AI Mode (signed in, US and English settings). Every question was asked in a new chat or a new search.
- **Questions:** 12 shopper questions, 6 per need, listed in the table above and in `skincare_stability_answers.csv`. Each repeat question was asked 3 times per engine. Each reworded and constrained question was asked once per engine. 36 answers in total.
- **Date:** December 28, 2026.
- **Top pick:** the first brand the answer named or recommended.
- **Brands:** every skincare brand named in the answer, matched against a list of more than 100 skincare brand names and checked against the answer text.
- **Sources:** for ChatGPT, the citation chips and linked sites in the answer. For Gemini, the source chips in the answer. For Google AI Mode, the domains linked from the answer panel. Sources are compared by domain or publication, not by exact URL.
- **Carry over:** for repeats, runs 2 and 3 are compared with run 1 of the same question. For rewording and constraints, each answer is compared with everything that engine named or cited across the 3 repeat runs of the same need.
- **Limits:** This is one day's snapshot from one account and location, and answers vary by person, account and time. Two product needs in one category is a small sample. A larger run across more categories and days would give firmer numbers. A brand mentioned in passing (for example, as a pricier alternative) counts as named. ChatGPT showed no sources on 4 of its 12 answers, which lowers its source numbers.

## Data

- [skincare_stability_answers.csv](/data/reports/ai-recommendations-repeat-reword-constraint-2026/skincare_stability_answers.csv): every question, engine, run, top pick, brand named and source shown
- [skincare_stability_summary.csv](/data/reports/ai-recommendations-repeat-reword-constraint-2026/skincare_stability_summary.csv): top pick, brand and source carry over by engine and step

## Sources

- SparkToro and Gumshoe, [AIs are highly inconsistent when recommending brands or products](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/), 2026
- Writesonic, [The brand at #1 in AI search changes 52% of the time](https://writesonic.com/blog/ai-search-ranking-stability-study), 2026
- Search Engine Journal on SE Ranking, [Google AI Mode shows 91% URL change across repeat searches](https://www.searchenginejournal.com/study-google-ai-mode-returns-largely-different-results-across-sessions/550249)
- SISTRIX, [AI citation drift: how stable are sources in AI search results?](https://www.sistrix.com/blog/ai-citation-drift/)
- Yotpo, [How long does an AI citation last?](https://www.yotpo.com/blog/how-long-does-an-ai-citation-last/), 2026
- Conductor, [AI brand recommendation study: why intent type predicts AI output consistency](https://www.conductor.com/academy/ai-recommendation-consistency-analysis/), 2026
- [Citation variability across generative search platforms](https://arxiv.org/abs/2603.08924), arXiv, 2026
- Vanicream, [Adding vitamin C to your skin care routine](https://www.vanicream.com/skin-basics/adding-vitamin-c-to-your-skin-care-routine)
- Ulta, [Vanicream Vitamin C Facial Serum for Sensitive Skin](https://www.ulta.com/p/vitamin-c-facial-serum-sensitive-skin-pimprod2042399)
- Carson Cobb, [How question wording changes AI recommendations: test data](/reports/how-question-wording-changes-ai-recommendations)
- Carson Cobb, [Which Korean skincare brands AI recommends to US shoppers](/reports/korean-skincare-ai-recommendations-us-2026)
