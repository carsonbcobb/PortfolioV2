---
title: "Do Accessibility Widgets Stop ADA Lawsuits? 2026 Data"
description: "26% of 609 Shopify brand homepages load an accessibility overlay, yet only 18% pass basic checks. What overlays cost, what they can't fix and what lowers risk."
slug: "/reports/shopify-accessibility-overlays-2026"
h1: "Do accessibility widgets protect Shopify stores? What 609 brand homepages show"
answer: "An accessibility widget doesn't make a Shopify store accessible or protect it from lawsuits. In my November 2026 check, 26% of 609 brand homepages loaded an overlay such as accessiBe, yet only 18% of homepages passed five basic accessibility checks. In 2025 the FTC ordered accessiBe to pay $1 million over claims its tool could make any site compliant, and UsableNet counted 5,114 digital accessibility lawsuits that year, 70% against ecommerce."
datePublished: 2026-11-17
dateModified: 2026-12-23
author: true
cta: cro
reportStores: 617
faq:
  - question: "How many Shopify stores use an accessibility overlay?"
    answer: "In November 2026, 157 of 609 Shopify brand homepages I checked (26%) loaded code from an accessibility overlay. accessiBe was the most common at 18%, then UserWay at 6% and AudioEye at 3%. accessiBe alone was on 107 of the 157 overlay stores (68%)."
  - question: "Does an accessibility overlay make a Shopify store compliant?"
    answer: "No tool can guarantee that on its own. In April 2025 the FTC finalized an order requiring accessiBe to pay $1 million over claims that its tool could make any website WCAG compliant. The European Disability Forum and IAAP say overlays 'do not make the website accessible or compliant.'"
  - question: "Do accessibility widgets stop ADA lawsuits?"
    answer: "Not reliably. UsableNet's 2025 report counted 5,114 digital accessibility lawsuits, 70% against ecommerce and 64% against companies under $25 million in revenue, and it tracks suits filed against sites that use widgets every month. Fixing the site itself is what lowers the risk."
  - question: "How much does an accessibility overlay cost?"
    answer: "accessiBe's accessWidget listed $490 a year for up to 5,000 visits a month, $1,490 a year for up to 30,000 and $3,990 a year for up to 100,000 on its pricing page in December 2026."
  - question: "Which Shopify stores use accessibility overlays most?"
    answer: "Supplements (32%) and beauty (31%) stores were most likely to load one in my data, apparel (18%) least likely."
  - question: "What actually lowers ADA risk for a Shopify store?"
    answer: "Fixing the page itself: alt text on product images, labels on icon links, buttons and form fields, readable color contrast, keyboard access to menus, variant pickers and the cart, and a real accessibility statement with a way to get help."
  - question: "Do accessibility fixes help AI search?"
    answer: "Many of the same fixes do. Descriptive alt text, real headings, labeled buttons and readable text in the page source help screen readers and also help machines understand a page. An overlay that changes the page after it loads doesn't change what a crawler reads."
---

**By Carson Cobb. Data collected November 16 and 17, 2026. Updated December 23, 2026 with lawsuit data, pricing and outside research.**

An accessibility widget doesn't make a Shopify store accessible, and it doesn't stop lawsuits. In my November 2026 check, 26% of 609 Shopify brand homepages loaded an overlay such as accessiBe, yet only 18% of 598 homepages passed five basic accessibility checks. In April 2025 the FTC finalized an order requiring accessiBe to pay $1 million over claims that its tool could make any website compliant ([FTC](https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million)).

Accessibility overlays are the small widget in the corner that promises to make a site accessible with one line of code. They are popular with Shopify brands because the risk they promise to remove is real: UsableNet counted 5,114 ADA digital accessibility lawsuits in 2025, 70% of them against ecommerce, and 64% against companies with less than $25 million in annual revenue ([UsableNet 2025 year end report](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text)). That describes most Shopify brands.

I checked how many Shopify brand homepages still load an overlay, and set that against what the law, the regulators and disability organizations say overlays can and can't do.

## Key numbers at a glance

| Measure | Value | Source |
| --- | --- | --- |
| Shopify brand homepages loading an overlay | 157 of 609 (26%) | My scan, Nov 16 and 17, 2026 |
| Homepages loading accessiBe | 107 (18%) | My scan |
| Overlay stores that use accessiBe | 107 of 157 (68%) | Computed from my scan |
| Shopify brand homepages passing five basic checks | 107 of 598 (18%) | My [accessibility statistics](/reports/shopify-accessibility-statistics-2026) |
| Stores with no alt text on any sampled product image | 35% | My scan |
| ADA digital accessibility lawsuits in 2025 | 5,114 | UsableNet |
| Share of 2025 lawsuits against ecommerce | 70% | UsableNet |
| FTC payment ordered from accessiBe | $1 million | FTC, April 2025 |
| Shopify home pages with detected WCAG failures, average errors | 75.1 errors per page | WebAIM Million, 2026 |

## How many Shopify stores use an accessibility overlay?

| Overlay | Homepages | Share of 609 | Share of the 157 overlay stores |
| --- | --- | --- | --- |
| accessiBe | 107 | 18% | 68% |
| UserWay | 37 | 6% | 24% |
| AudioEye | 16 | 3% | 10% |
| Any of these | 157 | 26% | 100% |

The last column is new in this update: each overlay's count divided by the 157 stores that loaded any overlay. The three counts add to 160 against 157 stores, so 3 stores loaded two overlays at once, which only adds a second script to every page load.

## Which product areas use overlays most?

| Product area | Homepages | Any overlay |
| --- | --- | --- |
| Supplements | 121 | 32% |
| Beauty | 127 | 31% |
| Food and drink | 153 | 24% |
| Pet | 41 | 22% |
| Home | 75 | 23% |
| Apparel | 92 | 18% |

Supplements and beauty lead, with nearly a third of homepages each. Apparel uses overlays least, even though it tests nearly as much as any category (47% of apparel homepages load an A/B testing tool, in my [testing tools report](/reports/shopify-ab-testing-tools-2026)). Brands that measure their changes seem less inclined to buy a fix they can't measure, though my data can't prove why.

## What do accessibility overlays do and not do?

An overlay runs in the browser after the page loads. It can add a menu to change contrast or font size, and it may try to guess labels for images and buttons. It doesn't change your page source, your product images' alt text, or how your theme is built.

| Claim you'll hear | What the evidence says | Source |
| --- | --- | --- |
| "Makes your site compliant" | The FTC alleged accessiBe's tool did not make all sites WCAG compliant; the order bars the claim without evidence | FTC, April 22, 2025 |
| "Replaces fixing the site" | Overlays are not "an acceptable alternative or a substitute for fixing the website itself" | European Disability Forum and IAAP, May 17, 2023 |
| "Helps users" | Some features can help some users, but most duplicate tools already in browsers and assistive technology | EDF and IAAP |
| "Protects against lawsuits" | UsableNet tracks lawsuits filed against sites using widgets in every month of 2025 | UsableNet |
| "Independent reviews say it works" | The FTC alleged accessiBe formatted third party articles and reviews to look independent without disclosing its connection | FTC |

The FTC voted 3 to 0 to approve the final order on April 22, 2025. Among other things, it bars accessiBe from claiming its automated products can make any website WCAG compliant, or keep it compliant, without evidence. The European Disability Forum and the International Association of Accessibility Professionals went further in their 2023 joint statement: "Overlays do not make the website accessible or compliant with European accessibility legislation" ([EDF and IAAP](https://www.edf-feph.org/publications/joint-statement-on-accessibility-overlays/)). They also flagged that some repair overlays interfere with assistive technology and override users' own settings, and that detecting assistive technology use is a privacy problem.

Overlays still have users, and a contrast or text size menu can be a convenience. They aren't a substitute for an accessible store.

## What does the ADA require of an online store?

The US Department of Justice's guidance says businesses open to the public must provide full and equal enjoyment of their goods and services to people with disabilities, "including those offered on the web" ([ADA.gov, March 18, 2022](https://www.ada.gov/resources/web-guidance)). There is no DOJ regulation with detailed technical standards for private businesses' websites; the guidance says businesses have flexibility in how they comply, and points to WCAG and Section 508 as helpful standards.

Being sued once doesn't end the risk either. UsableNet found that 1,427 of the 2025 lawsuits targeted companies that had already been sued, which it put at 45% of federal filings. A store that settles and keeps the same theme, the same apps and the same widget is still the same target. That is the strongest practical argument for fixing the source: it is the only change that carries over to the next demand letter.

The barriers the DOJ lists are the same ones that show up in automated scans of Shopify stores:

| DOJ example of a barrier | Who it blocks | What I found on Shopify brand homepages |
| --- | --- | --- |
| Images without alt text | Blind shoppers using screen readers | 44% of 598 had an image with no alt attribute |
| Forms without labels | Screen reader users, people with cognitive disabilities | 31% had a form field with no label |
| Poor color contrast | Shoppers with limited vision or color blindness | Not measured in my scan; the most common failure on the web (83.9% of home pages, WebAIM) |
| Mouse only navigation | Shoppers who can't use a mouse or trackpad | Not measured; test by hand |
| Videos without captions | Deaf and hard of hearing shoppers | Not measured |

The Shopify figures are from my [Shopify accessibility statistics](/reports/shopify-accessibility-statistics-2026). An overlay can try to patch some of these in the browser, but it can't write accurate alt text for a product photo it has never seen described, and it can't change what the server sends.

## How does Shopify compare with the rest of the web?

The WebAIM Million, an annual automated scan of the top one million home pages, found detected WCAG failures on 95.9% of home pages in its February 2026 data, with an average of 56.1 errors per page ([WebAIM Million 2026](https://webaim.org/projects/million/)). It detected Shopify on 42,516 of those home pages, averaging 75.1 errors per page, 33.9% above the overall average.

| Failure type | All home pages (WebAIM 2026) | Shopify brand homepages (my scan, 598) |
| --- | --- | --- |
| Missing alt text | 53.1% | 44% (images with no alt attribute) |
| Missing form input labels | 51% | 31% |
| Empty links | 46.3% | 54% (links with no name) |
| Empty buttons | 30.6% | 32% (buttons with no name) |
| Low contrast text | 83.9% | Not measured |

The methods differ (WebAIM runs the WAVE engine on rendered pages; I parsed the HTML the server sends), so read across rows for the pattern, not the decimals. The pattern is clear: Shopify brands do somewhat better on alt attributes and labels, and worse on unnamed links, which are mostly icon links for cart, account, search and social.

## What does an overlay cost compared with fixing the store?

| Option | Yearly cost | What you get |
| --- | --- | --- |
| accessiBe Micro (up to 5,000 visits a month) | $490 | A widget; source code unchanged |
| accessiBe Growth (up to 30,000 visits a month) | $1,490 | Same |
| accessiBe Scale (up to 100,000 visits a month) | $3,990 | Same |
| Fixing the theme and app markup | One time work, then upkeep when apps change | Changes the code shoppers, screen readers and crawlers receive |

Prices from [accessiBe's pricing page](https://accessibe.com/pricing), checked December 23, 2026. Monthly billing is higher ($59, $179 and $479 a month).

The overlay is a recurring cost that renews every year without changing the store. Fixes to the theme are mostly one time: label the icons once, write alt text into the product data once, fix the quantity selector once. The upkeep comes from new apps and sections, which is where most of the issues I find come from.

## What actually lowers your risk?

| Fix | Why it matters | How to check |
| --- | --- | --- |
| Alt text on product images | 35% of stores had none on any sampled product image | Look at your product images in the admin; every one needs a description |
| Names on icon links and buttons | 54% of homepages had a link with no name | Tab through the header with a screen reader on |
| Labels on every form field | Newsletter, search, quantity, variant and app inputs | Click each field label; the cursor should land in the field |
| Color contrast | The most common failure on the web | Check text and buttons with a contrast checker |
| Keyboard navigation | Menus, variant pickers and the cart | Add to cart and check out with only the keyboard |
| Visible focus states | Keyboard users need to see where they are | Tab through and watch for the outline |
| Zoom allowed on mobile | 7% of homepages blocked it | Pinch to zoom on a phone |
| A real accessibility statement | Shows good faith and gives a route to help | A page with contact details and known limits |

This is practical guidance, not legal advice. More: [Shopify ADA lawsuits](/shopify-ada-lawsuits), the [Shopify accessibility checklist](/shopify-accessibility-checklist) and [Shopify accessibility statistics](/reports/shopify-accessibility-statistics-2026).

## How do you replace an overlay without losing ground?

Removing an overlay is easy; the work is making sure the store doesn't depend on it. This is the order I follow.

| Step | What to do | Why |
| --- | --- | --- |
| 1. Record what the widget changes | Turn it on and off and note which labels and alt texts it adds | Shows which gaps the theme has underneath |
| 2. Fix the theme's own markup | Label icon links and buttons, add alt text, fix form labels | Moves the fixes into the HTML every visitor and crawler receives |
| 3. Fix app widgets | Subscription, bundle, review and quiz apps near the buy button | Most issues I find come from apps, not the theme |
| 4. Test by hand | Keyboard through the main path; try a screen reader on a product page | Automated checks catch only part of the problems |
| 5. Publish an accessibility statement | Contact route, known limits, date reviewed | Gives shoppers a way to get help and shows good faith |
| 6. Decide on the widget | Keep it as a convenience menu, or remove it | Either way, it's no longer doing the work |
| 7. Recheck after every new app | New apps bring new unlabeled buttons and fields | Accessibility drifts as the store changes |

The first step is the useful one. Watching what the overlay tries to patch gives a ready inventory of the theme's gaps, a list you can hand to whoever does the fixes.

## Do accessibility fixes help sales and AI search too?

Yes, and this is the part most brands miss. Alt text, real headings, labeled buttons and text that exists in the page source are what a screen reader needs, and they're also what a crawler reads. An overlay's guesses happen after the crawler has left. I covered alt text in detail in [Shopify image alt text](/reports/shopify-image-alt-text-2026).

The same fixes help shoppers without disabilities. A quantity selector with a clear label, a variant picker that works with a thumb, readable contrast on a sale price and a size chart that isn't an image are conversion fixes as much as accessibility fixes. On stores I work on, the accessibility pass usually turns up at least one issue that was also costing sales, most often an app widget near the add to cart button that couldn't be used properly on mobile.

## What I see in my work

The overlays I find on brand stores were usually installed after a demand letter, a scare story in a founder group, or an app store suggestion, and then forgotten. Meanwhile the theme still has unlabeled icons, product images with no alt text and a subscription widget nobody can operate by keyboard. The widget becomes a monthly cost that makes the team feel covered while the actual barriers stay in place.

My approach is to treat the overlay as optional and the fixes as required. If a brand wants to keep the widget for its contrast and text size menu, that's fine, as long as nobody on the team believes it handles compliance.

## What to do with this

1. **Write real alt text** for product images: what the product is, the variant, what's shown.
2. **Check headings and labels.** One H1, buttons with text, form fields with labels.
3. **Test with a keyboard.** Can you add to cart and check out without a mouse?
4. **Audit your apps.** Most issues I find come from apps and custom sections added on top of the theme.
5. **Treat any overlay as an extra, not the fix.** If you keep one, don't rely on it for compliance, and don't load two.
6. **Publish an accessibility statement** with a way to reach you.

What shoppers and machines can read on your pages is part of my [Full Store Audit](/full-store-audit). The [gap report](/ai-visibility-check) is a quick first look.

For what to fix instead of relying on a widget, see [Shopify accessibility without an overlay](https://ghostrevenue.co/guides/shopify-accessibility/).

## Methodology and limits

- **Stores:** 617 Shopify brand stores in six product areas: supplements (123), beauty (127), food and drink (154), pet (41), home (76) and apparel (96). This is my full dataset of 620 Shopify brand stores, minus client stores and one store that blocked automated reads. 609 homepages were readable.
- **When:** November 16 and 17, 2026.
- **How:** overlay code detected from known script patterns in each homepage's source. Alt text checked on the images of up to four products per store through the public product data.
- **New in this update:** the share of overlay stores per tool and the overlap of 3 stores are arithmetic on the original counts. Lawsuit figures, prices and WebAIM figures are quoted as their publishers reported them; WebAIM's method differs from mine, so the side by side table compares patterns, not exact rates.
- **Limits:** overlays loaded only through tag managers or app embeds after load may be missed. Automated checks find only some barriers; contrast, keyboard use and screen reader behavior need manual testing. This isn't legal advice, and I'm not a lawyer.

No store or brand is named in this report.

## Sources

- [FTC: Final order requiring accessiBe to pay $1 million, April 22, 2025](https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million)
- [UsableNet: 2025 year end digital accessibility lawsuit report](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text)
- [European Disability Forum and IAAP: Joint statement on accessibility overlays, May 17, 2023](https://www.edf-feph.org/publications/joint-statement-on-accessibility-overlays/)
- [US Department of Justice: Guidance on web accessibility and the ADA, March 18, 2022](https://www.ada.gov/resources/web-guidance)
- [WebAIM: The WebAIM Million, 2026](https://webaim.org/projects/million/)
- [accessiBe: Pricing](https://accessibe.com/pricing)
- [My report: Shopify accessibility statistics 2026](/reports/shopify-accessibility-statistics-2026)
- [My report: Shopify image alt text](/reports/shopify-image-alt-text-2026)
- [My guide: Shopify ADA lawsuits](/shopify-ada-lawsuits)
- [My checklist: Shopify accessibility checklist](/shopify-accessibility-checklist)
