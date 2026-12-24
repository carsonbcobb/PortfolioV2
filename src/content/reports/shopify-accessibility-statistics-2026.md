---
title: "Shopify Accessibility Statistics 2026: 598 Homepages Checked"
description: "Only 18% of 598 Shopify brand homepages passed five basic accessibility checks. 54% had links with no name and 44% had images with no alt attribute."
slug: "/reports/shopify-accessibility-statistics-2026"
h1: "Shopify accessibility statistics 2026: how 598 brand homepages do on five basic checks"
answer: "Most Shopify brand homepages fail at least one basic accessibility check. On November 17, 2026, only 107 of 598 Shopify brand homepages I checked (18%) passed all five checks. 54% had links with no name, usually icon links for cart, account, search or social, 44% had images with no alt attribute and 31% had form fields with no label. The WebAIM Million found Shopify home pages averaging 75.1 detected errors, 33.9% above the web average."
datePublished: 2026-11-17
dateModified: 2026-12-23
cta: cro
reportStores: 599
faq:
  - question: "How accessible are Shopify stores?"
    answer: "Most fail at least one basic check. In November 2026, only 107 of 598 Shopify brand homepages I checked (18%) passed all five checks I ran: images with an alt attribute, links with a name, buttons with a name, labeled form fields, and zoom allowed on mobile. 491 (82%) failed at least one."
  - question: "What is the most common accessibility issue on Shopify?"
    answer: "Links with no accessible name, usually icon links like the cart, account or social icons with no text or label. 54% of homepages had at least one, and the median among them was 4."
  - question: "How do Shopify stores compare with other websites on accessibility?"
    answer: "Worse on average. The 2026 WebAIM Million detected Shopify on 42,516 of the top million home pages, averaging 75.1 detected errors per page, 33.9% above the overall average of 56.1."
  - question: "Do Shopify product pages have accessibility issues?"
    answer: "Yes, especially form labels. 46% of 596 product pages had a form field with no label, 38% an image with no alt attribute and 38% a button with no name. Quantity selectors, variant inputs and subscription or bundle app widgets are the usual cause."
  - question: "Do Shopify themes include a skip to content link?"
    answer: "Most do. 83% of homepages had a skip link, which lets keyboard and screen reader users jump past the menu. Shopify Theme Store themes must also average a Lighthouse accessibility score of at least 90."
  - question: "How many shoppers are affected by inaccessible stores?"
    answer: "Many. The CDC says more than 1 in 4 US adults have some type of disability, including 5.5% with a vision disability and 12.2% with a mobility disability."
  - question: "Does accessibility affect SEO and AI search?"
    answer: "Several fixes overlap. Alt text, named links and buttons, and real headings help screen readers and also help search engines and AI tools understand a page. They don't replace each other, but they come from the same clean markup."
---

**By Carson Cobb. Data collected November 17, 2026. Updated December 23, 2026 with new breakdowns and outside research.**

Most Shopify brand homepages fail at least one basic accessibility check. On November 17, 2026, only 107 of 598 Shopify brand homepages I checked (18%) passed all five checks I ran. 54% had a link with no name, 44% had an image with no alt attribute and 31% had a form field with no label. That fits the wider web: the 2026 WebAIM Million found Shopify home pages averaging 75.1 detected errors each, 33.9% above the overall average ([WebAIM Million 2026](https://webaim.org/projects/million/)).

A full accessibility audit takes testing with real assistive technology. But some failures show up in a page's code before anyone touches it. I ran five of those basic checks on the homepage source of 598 Shopify brand stores, and three of them on product pages too. This update adds per element rates computed from the raw counts, the outside benchmarks, and what the numbers mean for the shoppers who hit these barriers.

## Key numbers at a glance

| Measure | Value | Source |
| --- | --- | --- |
| Homepages passing all five checks | 107 of 598 (18%) | My scan, Nov 17, 2026 |
| Homepages failing at least one check | 491 of 598 (82%) | Computed from my scan |
| Homepages with a link with no name | 54% | My scan |
| Homepages with an image with no alt attribute | 44% | My scan |
| Product pages with a form field with no label | 46% of 596 | My scan |
| Homepages with a skip to content link | 83% | My scan |
| Shopify home pages, average detected errors | 75.1 (web average 56.1) | WebAIM Million, Feb 2026 data |
| US adults with some type of disability | More than 1 in 4 | CDC |
| ADA digital accessibility lawsuits in 2025 | 5,114, 70% against ecommerce | UsableNet |

## How accessible are Shopify brand homepages?

| Check | Homepages failing | Share of 598 |
| --- | --- | --- |
| Link with no text or label | 322 | 54% |
| Image with no alt attribute | 262 | 44% |
| Button with no text or label | 191 | 32% |
| Form field with no label | 186 | 31% |
| Zoom disabled in the viewport tag | 39 | 7% |
| Passed all five | 107 | 18% |

Across all homepages, 4,192 of 63,744 images had no alt attribute, 3,120 of 122,776 links had no name, and 1,242 of 6,781 form fields had no label.

## How common is each problem once you count every element?

The homepage shares above tell you how many stores have at least one problem. The raw counts tell you how dense the problems are. This table is new in this update and is computed directly from the totals above.

| Element | Total on 598 homepages | Without a name, alt or label | Rate per element | Average per homepage | Average among failing homepages |
| --- | --- | --- | --- | --- | --- |
| Images | 63,744 | 4,192 | 6.6% | 107 images | 16 missing alt (4,192 ÷ 262) |
| Links | 122,776 | 3,120 | 2.5% | 205 links | 9.7 with no name (3,120 ÷ 322) |
| Form fields | 6,781 | 1,242 | 18.3% | 11 fields | 6.7 with no label (1,242 ÷ 186) |

Two things stand out. Form fields have by far the highest failure rate per element: almost one in five fields on a Shopify brand homepage has no label. And while only 2.5% of links lack a name, the average homepage has over 200 links, so the failing stores have close to ten each. Those are almost always the same handful of icons repeated in the header, the footer and the mobile menu.

## How do Shopify product pages do?

| Check | Product pages failing | Share of 596 |
| --- | --- | --- |
| Form field with no label | 274 | 46% |
| Image with no alt attribute | 228 | 38% |
| Button with no text or label | 226 | 38% |

Product pages fail labels more than homepages do (46% against 31%). The usual culprits are quantity selectors, variant inputs and app widgets for subscriptions or bundles. That matters because product pages are where the purchase decision happens: a shopper using a screen reader who can't tell which button selects a size or what a field is for can't buy.

## Which product areas are most accessible?

| Product area | Homepages | Passed all five | Links with no name | Images with no alt |
| --- | --- | --- | --- | --- |
| Supplements | 118 | 14% | 49% | 45% |
| Beauty | 125 | 19% | 54% | 45% |
| Food and drink | 152 | 17% | 51% | 45% |
| Pet | 41 | 22% | 56% | 34% |
| Home | 71 | 20% | 52% | 48% |
| Apparel | 91 | 20% | 64% | 40% |

No category does well. The best pass rate, pet at 22%, still means nearly four in five pet brand homepages fail a basic check. Apparel has the most unnamed links (64%), which fits its heavier use of icon navigation, wishlist hearts and social links. Supplements pass least often, at 14%.

## How do Shopify stores compare with the rest of the web?

The WebAIM Million runs an automated scan of the top one million home pages each year. In its February 2026 data, 95.9% of home pages had detected WCAG 2 failures, with an average of 56.1 errors per page, up 10.1% from 51 in 2025. Shopify was detected on 42,516 of those home pages and averaged 75.1 errors per page, 33.9% above the overall average.

| Failure type | All home pages (WebAIM 2026) | Shopify brand homepages (my scan) |
| --- | --- | --- |
| Low contrast text | 83.9% | Not measured |
| Missing alt text | 53.1% | 44% |
| Missing form input labels | 51% | 31% |
| Empty links | 46.3% | 54% |
| Empty buttons | 30.6% | 32% |
| Missing document language | 13.5% | Not measured |

WebAIM uses the WAVE engine on rendered pages, and I parsed the HTML the server sends without running scripts, so the rates aren't strictly comparable. The pattern is consistent, though: the same four or five failures make up most of what goes wrong, on Shopify and everywhere else.

## Who is affected when a store isn't accessible?

The CDC says more than 1 in 4 US adults have some type of disability ([CDC](https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us-infographic.html)). Each disability type meets different barriers on a store.

| Disability type | Share of US adults (CDC) | Barriers in my checks that affect them most |
| --- | --- | --- |
| Cognition | 13.9% | Unlabeled form fields, unclear buttons |
| Mobility | 12.2% | Keyboard access, small touch targets, zoom disabled |
| Hearing | 6.2% | Video without captions (not measured here) |
| Vision | 5.5% | Missing alt text, unnamed links and buttons, contrast, zoom disabled |
| Self care | 3.6% | Indirect; often uses the same assistive tools |

There is also direct evidence that these shoppers leave. The UK's Click Away Pound survey found in 2019 that 69% of disabled shoppers "will simply click away from websites that they find difficult to use," and estimated £17.1 billion a year in lost online spending in the UK, up from £11.75 billion in 2016 ([AbilityNet](https://www.abilitynet.org.uk/news-blogs/research-shows-businesses-lose-17-billion-ignoring-accessibility-needs)). 86% said they would pay more for a product from an accessible website rather than buy it for less on a harder to use one. The survey is UK based and several years old, but it is one of the few that measures the commercial cost rather than the legal one.

## What is accessibility worth to a Shopify store?

A worked example with stated assumptions:

| Line | Assumption | Value |
| --- | --- | --- |
| Monthly sessions | Assumed | 40,000 |
| Share of sessions from shoppers who rely on assistive technology or keyboard navigation | Assumed 2% | 800 |
| Conversion rate for those sessions on an inaccessible product page | Assumed 0.5% | 4 orders |
| Conversion rate after fixing labels, alt text and keyboard access | Assumed 2.0%, closer to the site average | 16 orders |
| Extra orders a month | 16 minus 4 | 12 |
| Extra revenue a year at a $70 order value | 12 × $70 × 12 | $10,080 |

The share of shoppers using assistive technology is the uncertain input, and I've kept it low on purpose; the CDC's 1 in 4 includes many people who browse without assistive tools. The point is that the fixes also remove friction for everyone else, and that the legal side adds a second, larger risk. UsableNet counted 5,114 ADA digital accessibility lawsuits in 2025, 70% against ecommerce and 64% against companies under $25 million in revenue ([UsableNet](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text)).

## What do Shopify's own theme requirements say?

Shopify requires themes in its Theme Store to have "a minimum average Lighthouse accessibility score of 90" across the home, product, collection and cart pages, and lists manual checks including keyboard access from homepage to checkout, labels on every input, descriptive product image alt text, 4.5 to 1 text contrast, visible focus and touch targets of at least 44 by 44 CSS pixels ([Shopify Partners](https://www.shopify.com/partners/blog/theme-store-accessibility-requirements)).

That explains the one check most stores pass: 83% had a skip to content link, because modern Theme Store themes include one by default. It also explains where the failures come from. In my audits, many issues come from apps and custom sections added on top of the theme rather than from the theme itself. The theme passed review; the store built on it didn't.

| Requirement | Shopify Theme Store | WCAG 2.2 |
| --- | --- | --- |
| Text contrast | At least 4.5 to 1 (3 to 1 for large text) | Same at level AA |
| Touch or click target size | At least 44 by 44 CSS pixels for critical controls | At least 24 by 24 CSS pixels (2.5.8, AA) |
| Form labels | Every input needs a label; placeholder text doesn't count | Required |
| Keyboard access | Homepage to checkout with keyboard only | Required |
| Focus | Visible indicator, logical order | Focus not obscured added in 2.2 (2.4.11, AA) |

WCAG 2.2 became a W3C Recommendation on October 5, 2023, adding nine success criteria including target size minimum and focus not obscured, and removing 4.1.1 Parsing as obsolete ([W3C](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)).

## Which parts of a Shopify store cause these failures?

From the pages I flagged and the stores I've audited, the same components come up again and again. This is where to look first.

| Component | Typical failure | Check it fails | Usual fix |
| --- | --- | --- | --- |
| Header cart, account and search icons | Icon with no text or aria label | Link or button with no name | Add a visually hidden label or aria label |
| Social icons in the footer | SVG icon link with no label | Link with no name | Label each with the network name |
| Slideshow arrows and dots | Buttons with only an icon | Button with no name | "Next slide", "Previous slide", "Go to slide 2" |
| Newsletter signup | Email field with placeholder text only | Form field with no label | A real label, visible or visually hidden |
| Quantity selector | Number input with no label, plus and minus buttons with no name | Form field and button checks | Label the input "Quantity"; name the buttons |
| Subscription and bundle app widgets | Radio buttons and selects with no labels | Form field with no label | Ask the app vendor or override in the theme |
| Review app stars and badges | Image with no alt | Image with no alt attribute | Alt text with the rating, or empty alt if decorative |
| Theme viewport tag | user scalable no, or maximum scale 1 | Zoom disabled | Remove those values |

Most of these take minutes each in the theme code. The app widgets are the stubborn ones, because the markup belongs to the app and can change with its next update.

## Is accessibility on the web getting better or worse?

Worse, by the broadest measure. The WebAIM Million found detected WCAG failures on 95.9% of home pages in 2026, up from 94.8% in 2025, and average detected errors rose 10.1% to 56.1 per page. The figures show the direction, not the cause. In my experience the cause on stores is accumulation: each new section, image and widget is another chance to miss a label.

| Year (WebAIM Million) | Home pages with detected failures | Average errors per page |
| --- | --- | --- |
| 2025 | 94.8% | 51 |
| 2026 | 95.9% | 56.1 |

Shopify stores follow the same pull. Each app that adds a widget to the homepage or product page brings its own markup, and the brand rarely reviews it. That is why I treat accessibility as something to recheck after every app install, not a one time project.

## How can I check my own Shopify store in ten minutes?

These checks don't replace an audit, but they catch the same issues my scan does.

| Check | How to do it | What a pass looks like |
| --- | --- | --- |
| Unnamed links and buttons | Turn on VoiceOver (Mac) or NVDA (Windows) and tab through the header | Every stop is announced with a word, not "link" or "button" alone |
| Missing alt attributes | Run a browser accessibility checker such as WAVE or Lighthouse on the homepage and a product page | No "missing alt text" errors on product images |
| Form labels | Click each field's visible label text | The cursor lands in the field |
| Zoom | Pinch to zoom on a phone | The page enlarges |
| Keyboard path | Add to cart and reach checkout using only Tab, Enter and the arrow keys | Every step works and you can see where focus is |

Lighthouse is the tool Shopify uses for its own Theme Store threshold, so a score well below 90 on your product page is a clear sign the store has drifted from the theme it started on.

## What I see in my work

When I audit a Shopify store, the accessibility problems and the conversion problems overlap more than most teams expect. The unlabeled quantity box is also the one shoppers mis tap on mobile. The subscription widget that a keyboard can't reach is often the one whose options are confusing to everyone. The product image with no alt text is also the one that tells a crawler nothing about the variant.

The fixes are rarely hard. A cart icon needs a label. A decorative image needs an empty alt and a product image needs a real one. A quantity box needs a label. What makes them persist is that nobody owns them after launch, and every new app adds a few more.

In my wider scan of 609 Shopify brand homepages, 26% loaded an accessibility overlay widget, which doesn't change any of this in the page source ([accessibility overlays on Shopify](/reports/shopify-accessibility-overlays-2026)).

## What to do with this

1. **Label every icon link and button.** Cart, account, search, close, next and previous slide, social icons.
2. **Give every image an alt attribute.** Describe product images; leave decorative ones empty.
3. **Label every form field.** Newsletter, search, quantity, variant and app inputs.
4. **Allow zoom.** Remove user scalable no or maximum scale 1 from the viewport tag.
5. **Check every app you add.** Run the same checks after installing anything that puts a widget on the product page.
6. **Then test with a keyboard and a screen reader.** These checks are a floor, not an audit.

More: the [Shopify accessibility checklist](/shopify-accessibility-checklist), [Shopify ADA lawsuits](/shopify-ada-lawsuits) and [Shopify image alt text](/reports/shopify-image-alt-text-2026). Accessibility issues that also cost conversions are part of my [Full Store Audit](/full-store-audit). The [gap report](/ai-visibility-check) is a quick first look.

For the fixes, see [which accessibility gaps cost a Shopify store sales](https://ghostrevenue.co/guides/shopify-accessibility/).

## Methodology and limits

- **Stores:** 599 Shopify brand stores in six product areas: supplements (118), beauty (125), food and drink (152), pet (41), home (72) and apparel (91), from my dataset of 620 Shopify brand stores, client stores excluded. 598 homepages and 596 product pages were readable.
- **When:** November 17, 2026.
- **How:** each page's source as the server first sends it, parsed without running JavaScript. A link or button had a name if it had text, an aria label, a title, or an image with alt text inside. A form field had a label if it had a label element, an aria label or a title.
- **New in this update:** the "failing at least one" count (598 minus 107) and the per element rates and averages are arithmetic on the original totals. WebAIM, CDC, Click Away Pound, Shopify, W3C and UsableNet figures are quoted as published.
- **Limits:** these are automated code checks, not a WCAG audit. Elements added later by JavaScript weren't checked, and some flagged items may be hidden from users. Contrast, keyboard use and captions weren't measured. The worked example uses assumptions. This isn't legal advice.

No store or brand is named in this report.

## Sources

- [WebAIM: The WebAIM Million, 2026](https://webaim.org/projects/million/)
- [CDC: Disability impacts all of us](https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us-infographic.html)
- [AbilityNet: Click Away Pound 2019 results](https://www.abilitynet.org.uk/news-blogs/research-shows-businesses-lose-17-billion-ignoring-accessibility-needs)
- [Shopify Partners: Theme Store accessibility requirements](https://www.shopify.com/partners/blog/theme-store-accessibility-requirements)
- [W3C: What's new in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [UsableNet: 2025 year end digital accessibility lawsuit report](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text)
- [US Department of Justice: Guidance on web accessibility and the ADA](https://www.ada.gov/resources/web-guidance)
- [My report: Accessibility overlays on Shopify](/reports/shopify-accessibility-overlays-2026)
- [My report: Shopify image alt text](/reports/shopify-image-alt-text-2026)
- [My checklist: Shopify accessibility checklist](/shopify-accessibility-checklist)
