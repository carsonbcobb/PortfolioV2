---
title: "Shopify Organization Schema 2026: 609 Homepages Checked"
description: "75% of 609 Shopify brand homepages publish Organization structured data, but only 30% describe what the brand does and 11% say when it was founded."
slug: "/reports/shopify-organization-schema-2026"
h1: "Organization schema on Shopify: what 609 brand homepages tell AI about who they are"
answer: "Most Shopify brand homepages have Organization schema, but few say what the brand does. In my November 2026 check, 456 of 609 Shopify brand homepages (75%) had Organization structured data. Only 30% of those blocks described the brand, 22% included contact details and 11% a founding date, while 19% of homepages had no structured data at all. Google says Organization markup helps it tell your organization apart from others, and recommends adding every property that applies."
datePublished: 2026-11-17
dateModified: 2026-12-23
reportStores: 617
faq:
  - question: "Do Shopify stores have Organization schema?"
    answer: "Most do. In November 2026, 456 of 609 Shopify brand homepages I checked (75%) had Organization structured data in the page source, usually added by the theme. 19% had no structured data on the homepage at all, and another 6% had structured data but no Organization block."
  - question: "What should Organization schema include for AI search?"
    answer: "At minimum the brand name, logo, a one or two sentence description of what the brand makes, and sameAs links to the brand's real profiles. Only 30% of the Organization blocks I checked had a description, while 79% had sameAs links. Google says no property is required and recommends adding every one that applies."
  - question: "Does Organization schema help a brand get recommended by ChatGPT?"
    answer: "Not on its own. In my research, brands that AI named had Organization sameAs links at 75% against 79% for brands it skipped. It helps machines connect your site to your brand name and profiles, which matters more when your name is shared with other things."
  - question: "How common is Organization schema across the web?"
    answer: "Much less common than on Shopify brand homepages. The HTTP Archive's 2024 Web Almanac found Organization JSON LD on 7.16% of mobile pages and WebSite on 12.73%, across all page types. On Shopify brand homepages in my check, Organization was on 75% and WebSite on 68%."
  - question: "Can I put my return policy in Organization schema?"
    answer: "Yes. Google added support for return policies at the organization level in June 2024, so one store wide policy can be declared once. A product level return policy takes precedence, and Google recommends Merchant Center if you have an account."
  - question: "Do AI assistants actually read structured data?"
    answer: "Microsoft's Fabrice Canel confirmed in 2025 that schema markup helps Microsoft's LLMs understand content. In my own test, ChatGPT gave the correct price for all 20 products with Product structured data and 2 of 4 without it, so schema helps accuracy more than it wins mentions."
  - question: "Where do I edit Organization schema on Shopify?"
    answer: "Most themes output it from theme settings and social links. To add a description, founding date or contact point you usually edit the theme's structured data snippet or use a schema app. Check the result with Google's Rich Results Test or the Schema Markup Validator."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026 with Google's documentation, web wide benchmarks and outside research.**

Most Shopify brand homepages have Organization schema, but few use it to say what the brand does. In my November 2026 check, 456 of 609 Shopify brand homepages (75%) had Organization structured data. Only 30% of those blocks included a description of the brand, 22% contact details and 11% a founding date, while 19% of homepages had no structured data at all. Google's documentation says Organization markup helps it understand a business's administrative details and tell it apart from other organizations, that no property is required, and that sites should add every property that applies ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/logo?authuser=1)).

When an AI assistant decides whether "Acme" in a review is your Acme, it needs something that ties your site to your name, your logo and your profiles. Organization structured data on the homepage is the cleanest way to say that in a format machines read without guessing. This report covers what 609 brand homepages declare, how that compares with the rest of the web, what Google and Microsoft say about it, and what a complete block looks like.

## Key numbers at a glance

| Measure | Result | Base |
| --- | --- | --- |
| Homepages with Organization structured data | 456 (75%) | 609 homepages |
| Homepages with no structured data at all | 117 (19%) | 609 homepages |
| Homepages with structured data but no Organization block | 36 (6%) | 609 homepages |
| Organization blocks with sameAs links | 79% | 456 blocks |
| Median sameAs links per store | 7 | Stores with sameAs |
| Organization blocks with a description | 30% | 456 blocks |
| Organization blocks with a contact point | 22% | 456 blocks |
| Organization blocks with a founding date or founder | 11% | 456 blocks |
| Homepages with a WebSite block | 68% | 609 homepages |
| Homepages with a site search action | 62% | 609 homepages |
| Homepages with structured data that fails to parse | 2% | 609 homepages |

The 36 homepages with structured data but no Organization block are 609 minus the 456 with Organization data minus the 117 with none.

## How many Shopify homepages have Organization schema?

Three in four. That's high, and it's mostly the theme's doing. Most current Shopify themes output an Organization block automatically from the store name, the logo uploaded in theme settings and the social links entered in the theme editor. Brands get the block without ever thinking about it, which explains both why it's common and why it's thin.

It's also far more common than on the web as a whole.

| Schema type | Shopify brand homepages (my check, Nov 2026) | All mobile pages (Web Almanac 2024) |
| --- | --- | --- |
| Organization | 75% | 7.16% |
| WebSite | 68% | 12.73% |
| Any JSON LD | 81% (100% minus the 19% with none) | 41% |
| sameAs pointing to Instagram | Not measured separately | 3.67% |
| sameAs pointing to Facebook | Not measured separately | 4.53% |

Source for the right column: [HTTP Archive Web Almanac 2024, Structured Data](https://almanac.httparchive.org/en/2024/structured-data). The Almanac covers all page types, not only homepages, which is part of why its rates are lower, and its text and captions disagree slightly on the JSON LD share (41% in the text).

So Shopify brands start ahead. The opportunity isn't adding the block. It's filling it in.

## What does Shopify Organization schema include?

| Field | What it tells AI and search engines | Share of 456 | Missing from |
| --- | --- | --- | --- |
| Name | The brand name | 99% | 1% |
| Logo | Which image is the brand mark | 87% | 13% |
| sameAs links | Which social and retail profiles are yours | 79% | 21% |
| Description | What the brand makes, in its own words | 30% | 70% |
| Contact point | How to reach customer service | 22% | 78% |
| Founding date or founder | How long the brand has been around, and who started it | 11% | 89% |

The "missing from" column is 100% minus the share present.

The pattern follows what themes fill in automatically. Name, logo and social links come from theme settings, so they're nearly always there. Description, contact point and founding date usually need someone to edit the theme's structured data snippet or install a schema app, so they're mostly missing.

## Which product areas fill it in?

| Product area | Homepages | Organization data | With description |
| --- | --- | --- | --- |
| Supplements | 121 | 79% | 34% |
| Beauty | 127 | 71% | 32% |
| Food and drink | 153 | 69% | 22% |
| Pet | 41 | 80% | 24% |
| Home | 75 | 77% | 38% |
| Apparel | 92 | 82% | 32% |

Description share is of stores with Organization data.

Apparel has the highest rate of Organization data (82%), and home the highest share with a description (38%). Food and drink is lowest on both (69% and 22%), which fits the older and more heavily customized themes I see in that category. The spread between areas is smaller than the gap between fields: in every area, most Organization blocks name the brand without saying what it does.

## Why does the description matter?

A name and a logo tell a machine that a brand exists. They don't tell it what the brand is for. When a shopper asks for "a clean deodorant brand that's safe for sensitive skin," the AI is matching your brand to a need. The one sentence description is your chance to state that need plainly, in the same words you use everywhere else.

Google's site name documentation makes the consistency point directly. It says Google's system looks at the home page and references to the site across the web, that WebSite structured data is the most important way to state a preferred name, and that the name in structured data should match how the home page and other sources refer to the site ([Google Search Central, site names](https://developers.google.com/search/docs/appearance/site-names?authuser=9)). The same logic applies to the description. If your Organization description, About page, Instagram bio and Amazon storefront all describe the brand the same way, a machine has one consistent answer. If they disagree, it has to choose.

In my [brand name consistency report](/reports/shopify-brand-name-consistency-2026), 10 of 96 stores published two or more versions of their own name across their site name, Organization data and product data, and 25% didn't state their name in Organization data at all.

## What should the Organization description say?

On the client stores I've worked on, the descriptions that do exist are usually a slogan or a copy of a homepage meta description written for a sale. Neither helps a machine match the brand to a shopper's need. The best descriptions answer three questions in one or two sentences.

| Question the description should answer | Weak | Better |
| --- | --- | --- |
| What do you make? | "Wellness, reimagined." | "Plant based protein powders and bars." |
| Who is it for? | "For everyone." | "For people with dairy sensitivities who want a high protein snack." |
| Why choose you, in a checkable way? | "Premium quality ingredients." | "Third party tested for heavy metals, with results published for every batch." |

These are illustrations for a fictional brand. The "checkable" column matters because AI tools tend to repeat concrete facts, such as a test, a certification or a material, rather than vague claims. In my research on [why AI recommends products](/reports/why-ai-recommends-products-reasons-2026), vague claims like premium quality never appeared as a reason in any answer, while materials, ingredients and certifications came up again and again.

Keep the description factual and identical in spirit to your About page and profile bios. If it reads like ad copy, it's the wrong text for this field.

## Does Organization schema help with AI recommendations?

It helps AI get facts right more than it helps a brand get picked.

| Evidence | Finding | Source |
| --- | --- | --- |
| Microsoft on its LLMs | Fabrice Canel confirmed schema markup helps Microsoft's LLMs understand content | Search Engine Land, March 2025 |
| Brands AI named vs skipped | Organization sameAs links on 75% of named brands vs 79% of skipped brands | My research, 617 brands |
| Product schema and price accuracy | ChatGPT gave the right price for 20 of 20 products with Product schema, 2 of 4 without | My test, 24 products |
| Google's purpose for the markup | Helps Google tell your organization apart from others; can influence logo and knowledge panel | Google Search Central |

Sources: [Search Engine Land](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455), my reports on [what AI named brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026) and [whether schema changes what ChatGPT says](/reports/does-schema-change-what-chatgpt-says), and Google's Organization documentation.

The honest reading is that Organization schema is a foundation, not a lever. In my data, the brands AI named didn't have better Organization data than the brands it skipped; what separated them was what other people published about them. But when AI does consider your brand, structured data helps it state the right facts, and Organization data is where the facts about the company itself live. It matters most when your brand name is also a common word or is shared with another company, because the sameAs links and logo are how a machine tells the two apart.

## What else can Organization schema carry?

More than most brands use. Google added support for return policies at the organization level in June 2024. Its return policy documentation says a standard policy that applies to most or all products can be specified with `MerchantReturnPolicy` nested under `Organization` through the `hasMerchantReturnPolicy` property, and recommends placing return information on a single page that describes the business's policy ([Google Search Central, return policy](https://developers.google.com/search/docs/appearance/structured-data/return-policy)).

Google also spells out which source wins when they disagree.

| Precedence (strongest first) | Where the return policy is set |
| --- | --- |
| 1 | Content API for Shopping return settings |
| 2 | Merchant Center or Search Console settings |
| 3 | Product level merchant listing markup |
| 4 | Organization level markup |

Source: Google Search Central return policy documentation, checked December 23, 2026.

So Organization level markup is the fallback, not the override. For a store with a Merchant Center account, the policy set there comes first; the Organization block matters most for stores without one and as a consistent statement for systems other than Google. Google's Organization documentation adds that merchants can influence their merchant knowledge panel and brand profile through details such as return policy, address and contact information, and lists identifiers like `iso6523` and `naics` that work behind the scenes.

In my [shipping and return policy schema report](/reports/shopify-shipping-return-policy-schema-2026), only 11% of 516 product pages declared a return policy in structured data. Putting the store wide policy in the Organization block once is the simplest way to close that gap for stores with one policy for everything.

## What does a complete Organization block look like?

Here's an example for a fictional brand, with every field from the table above plus the return policy. The values are placeholders.

```json
{
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "name": "Example Brand",
  "url": "https://www.examplebrand.com",
  "logo": "https://www.examplebrand.com/logo.png",
  "description": "Example Brand makes plant based protein powders and bars for people with dairy sensitivities, tested by a third party lab for heavy metals.",
  "foundingDate": "2019",
  "founder": { "@type": "Person", "name": "Jordan Example" },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "help@examplebrand.com"
  },
  "sameAs": [
    "https://www.instagram.com/examplebrand",
    "https://www.youtube.com/@examplebrand",
    "https://www.tiktok.com/@examplebrand",
    "https://www.linkedin.com/company/examplebrand"
  ],
  "hasMerchantReturnPolicy": {
    "@type": "MerchantReturnPolicy",
    "applicableCountry": "US",
    "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
    "merchantReturnDays": 30
  }
}
```

OnlineStore sits under Organization in schema.org's hierarchy, through the OnlineBusiness type, and it's the type Google's own return policy examples use. Every property in the example is defined on schema.org's Organization type: `foundingDate` is "the date that this organization was founded", `founder` takes a person or organization, `contactPoint` describes a contact point, and `hasMerchantReturnPolicy` specifies a return policy that may apply ([schema.org](https://schema.org/Organization)). The description is the line most stores are missing: what you make, who it's for, and one specific, checkable reason to choose you. Write it the way you'd want an AI to repeat it.

## What I see in my client work

Most of the Organization blocks I find on new client stores were written by the theme years ago and never touched. The logo URL points to an old logo, the sameAs list includes a Twitter account the brand abandoned, and there's no description. Sometimes there are two Organization blocks, one from the theme and one from an SEO app, with different names.

The fix is a single snippet, so it's one of the first things I do in AI search work. It doesn't move recommendations on its own, but it removes doubt about who the brand is, which every later step depends on. In that work, a young wellness brand went from never mentioned by ChatGPT to recommended in 58% of its buyers' questions within 90 days. Client work is under NDA. More on the [results page](/results).

## How do I improve Organization schema on Shopify?

1. **Check your homepage source.** Search it for "Organization" or "OnlineStore". If it isn't there, your theme isn't outputting it. If it's there twice, remove one.
2. **Add a plain description.** One or two sentences: what you make, who it's for, what makes it different. Use the same wording as your About page and your profiles.
3. **List every real profile in sameAs.** Instagram, TikTok, YouTube, LinkedIn, Amazon storefront, Wikipedia if you have one. Only profiles you control and keep active.
4. **Add a founding date, founder and contact point.** They're small, and almost nobody has them.
5. **Add your store wide return policy** if you have one policy for everything.
6. **Match your WebSite block.** The site name in WebSite structured data should be the same name as in Organization data and the homepage title.
7. **Validate.** Use Google's Rich Results Test or the Schema Markup Validator. One broken bracket means none of the block is read, which was the case on 2% of homepages.

Fixing what AI can read about your brand is part of [Close the Gap](/close-the-gap). The [gap report](/ai-visibility-check) is a quick first look. For the rest of the store's markup, see [structured data gaps on Shopify](/reports/shopify-structured-data-gaps-2026).

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads. 609 homepages were readable.
- **When:** November 16 and 17, 2026.
- **How:** I read each homepage's source as the server first sends it, before any JavaScript runs, which is how many AI crawlers read pages. I parsed every JSON LD block and counted Organization, OnlineStore and Corporation types as Organization data.
- **Derived numbers:** the 36 homepages with structured data but no Organization block, the "missing from" column and the any JSON LD share are subtraction on the counts and percentages above.
- **Outside research:** Google's documentation was read on December 23, 2026. The Web Almanac figures are from HTTP Archive's 2024 crawl across all page types. Microsoft's statement is reported by Search Engine Land from a conference talk and a LinkedIn confirmation, not a formal document. All outside sources were checked on December 23, 2026.
- **Limits:** structured data added later by JavaScript wasn't counted. A field was counted as present if it had any value, whatever its quality, and I didn't check whether sameAs links pointed to active profiles.

No store or brand is named in this report.

## Sources

- [Google Search Central: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/logo?authuser=1)
- [Google Search Central: provide a site name to Google Search](https://developers.google.com/search/docs/appearance/site-names?authuser=9)
- [schema.org: Organization type](https://schema.org/Organization)
- [HTTP Archive Web Almanac 2024: Structured Data](https://almanac.httparchive.org/en/2024/structured-data)
- [Search Engine Land: Microsoft Bing and Copilot use schema for their LLMs, March 2025](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455)
- [Google Search Central: merchant return policy structured data](https://developers.google.com/search/docs/appearance/structured-data/return-policy)
- [My report on what AI named Shopify brands have in common](/reports/what-ai-named-shopify-brands-have-in-common-2026)
- [My report on whether schema changes what ChatGPT says](/reports/does-schema-change-what-chatgpt-says)
- [My brand name consistency report](/reports/shopify-brand-name-consistency-2026)
- [My shipping and return policy schema report](/reports/shopify-shipping-return-policy-schema-2026)
