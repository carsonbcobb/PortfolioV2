---
slug: /shopify-accessibility-checklist
status: new
cluster: risk
hub: /shopify-accessibility-checklist
title_tag: "Shopify Accessibility Checklist 2026: 42 Checks, 598 Stores"
meta_description: "Only 18% of 598 Shopify brand homepages pass five basic accessibility checks. A 42 point WCAG 2.2 checklist for Shopify, with fail rates and how to test each one."
h1: "The Shopify accessibility checklist, with how often stores fail each check"
updated: 2026-12-23
author_block: true
offer:
  headline: "Want these fixed in your theme, not covered with a widget?"
  body: "I fix accessibility in your theme code as part of conversion work: alt text, labels, keyboard access, contrast and focus. It's part of every plan I run."
  cta_label: "See Fix the Leaks"
  cta_url: /start?offer=fix-the-leaks
related:
  - /shopify-ada-lawsuits
  - /reports/shopify-accessibility-statistics-2026
  - /reports/shopify-accessibility-overlays-2026
  - /shopify-cro-audit
faq: from_h2_questions
---

Start with five automated checks that catch the most common barriers: every link has a name, every image has an alt attribute, every button has a name, every form field has a label, and zoom isn't disabled. Only 18% of 598 Shopify brand homepages passed all five in my November 2026 check ([Shopify accessibility statistics](/reports/shopify-accessibility-statistics-2026)), and the WebAIM Million found Shopify home pages averaging 75.1 detected errors each, 33.9% above the web average ([WebAIM](https://webaim.org/projects/million/)). Then work through the manual checks below on a real phone, with a keyboard and with a screen reader.

The standard to aim for is WCAG 2.2 at level AA. It's the version the W3C published on October 5, 2023 ([W3C](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)), and it's what Shopify's own theme guidance and most legal settlements point to. This checklist turns it into the specific things that break on Shopify stores: icon links in the header, quantity selectors, variant pickers, cart drawers, popups and app widgets.

It's practical guidance from store work, not a legal compliance audit. For the legal side, see [Shopify ADA lawsuits](/shopify-ada-lawsuits).

## Key numbers at a glance

| Measure | Figure | Source |
| --- | --- | --- |
| Shopify brand homepages passing all five basic checks | 18% (107 of 598) | My scan, November 17, 2026 |
| Homepages with a link that has no name | 54% | My scan |
| Product pages with a form field that has no label | 46% of 596 | My scan |
| Homepages with a skip to content link | 83% | My scan |
| Average detected errors, Shopify home pages | 75.1 (web average 56.1) | WebAIM Million 2026 |
| Home pages with detected WCAG 2 failures | 95.9% | WebAIM Million 2026 |
| US adults with some type of disability | More than 1 in 4 | CDC |
| Digital accessibility lawsuits in 2025 | 5,114, 70% against ecommerce | UsableNet |
| Shopify homepages loading an overlay widget | 26% of 609 | My overlay report |

## Which accessibility standard should a Shopify store follow?

WCAG 2.2 level AA. Nothing in US law names it for private businesses, but every practical standard points there.

| Standard or rule | What it says | What it means for a Shopify brand |
| --- | --- | --- |
| WCAG 2.2 (W3C, October 5, 2023) | Adds nine success criteria to 2.1, including 2.4.11 Focus Not Obscured (AA), 2.5.8 Target Size Minimum (AA) and 3.3.8 Accessible Authentication (AA); removes 4.1.1 Parsing | The current technical target |
| US Department of Justice guidance (March 18, 2022) | The ADA applies to the goods and services businesses offer on the web; WCAG and Section 508 are "helpful guidance" | No set standard, but WCAG is the reference |
| Shopify Theme Store requirements | Lighthouse accessibility average of at least 90; keyboard access from homepage to checkout; 44 by 44 pixel touch targets | Your theme likely passed this at launch; your edits and apps may not |
| European Accessibility Act (from June 28, 2025) | Ecommerce services offered in the EU must be accessible; microenterprises under 10 staff and €2 million turnover may be exempt | Matters if you sell to EU consumers |

Sources: [W3C](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/), [ADA.gov](https://www.ada.gov/resources/web-guidance), [Shopify Partners](https://www.shopify.com/partners/blog/theme-store-accessibility-requirements), [Reed Smith on the EAA](https://www.reedsmith.com/our-insights/blogs/viewpoints/102kxnd/the-eu-accessibility-act-is-now-in-force/).

The DOJ guidance lists the barriers it sees most: poor color contrast, color used alone to convey information, missing alt text, videos without captions, inaccessible forms and mouse only navigation. Every one of those is on this checklist.

## How often do Shopify stores fail the basic checks?

Here is how 598 Shopify brand homepages and 596 product pages did on the checks that can be run from page code alone.

| Check | Homepages failing (598) | Product pages failing (596) |
| --- | --- | --- |
| Link with no name | 54% | not checked |
| Image with no alt attribute | 44% | 38% |
| Button with no name | 32% | 38% |
| Form field with no label | 31% | 46% |
| Zoom disabled | 7% | not checked |
| Passed all five | 18% | |

Source: my automated checks, November 17, 2026. These checks read the page source before JavaScript runs, so they catch code problems only. They don't replace testing with a keyboard and a screen reader.

The wider web has the same pattern. WebAIM's 2026 scan of the top million home pages found these failure rates:

| Failure type | All home pages (WebAIM 2026) | Shopify brand homepages (my scan) |
| --- | --- | --- |
| Low contrast text | 83.9% | Not measured |
| Missing alternative text | 53.1% | 44% |
| Missing form input labels | 51% | 31% |
| Empty links | 46.3% | 54% |
| Empty buttons | 30.6% | 32% |
| Missing document language | 13.5% | Not measured |

WebAIM also found that pages using ARIA averaged 59.1 detected errors against 42 for pages without it. ARIA isn't the cause, but adding ARIA attributes without testing often makes things worse, not better. The tools are different (WebAIM uses the WAVE engine on rendered pages), so read the comparison for the pattern, not the decimals.

## The Shopify accessibility checklist

Forty two checks in eight groups. The ones marked "automated" can be caught by a tool like WAVE or Lighthouse; the rest need a person.

### Images and media

- [ ] Every product image has alt text describing the product, not just repeating its title. (Automated finds missing; a person judges quality.)
- [ ] Decorative images use an empty alt (`alt=""`) so screen readers skip them.
- [ ] Every `img` has an alt attribute at all. Without one, screen readers may read the file name. (Automated)
- [ ] Review stars and badge images have alt text with the rating, or are marked decorative if the rating is also in text.
- [ ] Videos have captions, and videos with speech have a transcript.
- [ ] Nothing autoplays with sound. Autoplaying video in a slideshow is muted and can be paused.

### Buttons, links and icons

- [ ] Every icon button (cart, search, account, menu, close) has a text label or `aria-label`. (Automated)
- [ ] Social icons in the footer are labeled with the network name. (Automated)
- [ ] Slideshow arrows and dots are named ("Next slide", "Go to slide 2"). (Automated)
- [ ] Links say where they go, not "click here" or "learn more" alone.
- [ ] Variant swatches announce the color or size name, not just a color.
- [ ] Touch targets on primary controls are at least 44 by 44 pixels.

### Forms

- [ ] Every field has a label, including newsletter signups and search. Placeholder text doesn't count. (Automated)
- [ ] The quantity selector input is labeled "Quantity" and its plus and minus buttons are named. (Automated)
- [ ] Errors say what's wrong and how to fix it, and are announced to screen readers.
- [ ] Required fields are marked in text and with the `required` attribute.
- [ ] Address and email fields use `autocomplete`, which also speeds up checkout for everyone.
- [ ] Discount code and gift card fields are labeled.

### Keyboard and focus

- [ ] You can go from the homepage to checkout using only Tab, Shift Tab, Enter, Space and arrow keys.
- [ ] Focus is always visible, with a ring that contrasts at least 3 to 1 with the background.
- [ ] Focus order follows the visual order of the page.
- [ ] Menus and dropdowns open with Enter or Space and close with Escape, returning focus to the button that opened them.
- [ ] Nothing depends on hovering with a mouse.
- [ ] Sticky headers, sticky add to cart bars and chat widgets don't cover the focused element (WCAG 2.2, 2.4.11).

### Cart drawer, popups and modals

- [ ] Opening the cart drawer moves focus inside it.
- [ ] Focus stays inside an open popup or drawer until it's closed.
- [ ] Escape closes it and returns focus to where the shopper was.
- [ ] Email popups have a named close button that a keyboard can reach first.
- [ ] Popups use `role="dialog"` and a label.

### Visual

- [ ] Body text meets 4.5 to 1 contrast; large text (24 pixels regular or 18.5 bold) meets 3 to 1.
- [ ] Icons and input borders meet 3 to 1 contrast.
- [ ] Text over images and video in hero banners stays readable.
- [ ] Pages work zoomed to 200% without content being cut off.
- [ ] Sale prices, stock warnings and errors don't rely on color alone.
- [ ] Sale and regular prices are marked differently for screen readers, not just struck through visually.

### Page structure

- [ ] One H1 per page, with headings in order. Headings are used for structure, not size.
- [ ] A skip to content link that appears on focus. (83% of homepages in my check had one.)
- [ ] The page language is set on the `html` element. (Automated)
- [ ] Zoom isn't disabled: no `maximum-scale=1` or `user-scalable=no` in the viewport tag. (Automated)
- [ ] Price or availability changes after picking a variant are announced to screen readers.

### Policy and help

- [ ] An accessibility statement that says what you've done and how shoppers can contact you for help.
- [ ] A help or contact link in the same place on every page (WCAG 2.2, 3.2.6 Consistent Help).

Sources for thresholds: [Shopify's theme accessibility best practices](https://shopify.dev/docs/storefronts/themes/best-practices/accessibility), [Shopify Theme Store requirements](https://www.shopify.com/partners/blog/theme-store-accessibility-requirements) and [W3C](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/).

## Which parts of a Shopify store fail most often?

The same components come up in almost every audit I do. Start here.

| Component | Typical failure | Check it fails | Usual fix |
| --- | --- | --- | --- |
| Header cart, account and search icons | Icon with no text or label | Link or button with no name | Add visually hidden text or an `aria-label` |
| Footer social icons | Icon links with no label | Link with no name | Label each with the network name |
| Slideshow arrows and dots | Icon only buttons | Button with no name | "Next slide", "Previous slide", "Go to slide 2" |
| Newsletter signup | Email field with placeholder only | Form field with no label | A real label, visible or visually hidden |
| Quantity selector | Unlabeled input, unnamed plus and minus | Form field and button checks | Label "Quantity"; name the buttons |
| Subscription and bundle app widgets | Radio buttons and selects with no labels | Form field with no label | Ask the app vendor, or override in the theme |
| Review app stars | Star images with no alt | Image with no alt | Alt with the rating, or empty alt if decorative |
| Viewport tag | `user-scalable=no` or `maximum-scale=1` | Zoom disabled | Remove those values |
| Cart drawer | Focus stays on the page behind | Keyboard check | Move focus in on open, return it on close |
| Email popup | Close button unreachable or unnamed | Keyboard and button checks | Named close button, Escape to close |

Most of these take minutes in the theme code. App widgets are the stubborn ones, because the markup belongs to the app and can change with its next update. That's why product pages fail labels more often than homepages in my data (46% against 31%): quantity selectors, variant inputs and subscription widgets all live there.

## How can I test my Shopify store in ten minutes?

These checks won't replace an audit, but they catch the same problems my scan does.

| Test | How to do it | What a pass looks like |
| --- | --- | --- |
| Named links and buttons | Turn on VoiceOver (Mac) or NVDA (Windows) and Tab through the header | Every stop is announced with a word, not "link" or "button" alone |
| Alt attributes | Run WAVE or Lighthouse on the homepage and one product page | No missing alt errors on product images |
| Form labels | Click each field's visible label text | The cursor lands in the field |
| Zoom | Pinch to zoom on a phone | The page enlarges |
| Keyboard path | Add to cart and reach checkout using only the keyboard | Every step works and you can see where focus is |
| Popups and drawers | Open the cart drawer and the email popup, then press Escape | Each closes and focus returns |
| Contrast | Check the hero text and sale badges with a contrast checker | 4.5 to 1 for small text, 3 to 1 for large text and icons |

Lighthouse is the tool Shopify uses for its Theme Store threshold (an average accessibility score of at least 90 across home, product, collection and cart pages). A product page well below 90 is a clear sign the store has drifted from the theme it started on.

## Do accessibility apps and overlays fix these?

No. An overlay adds a toolbar on top of the page, but the unlabeled button, the missing alt attribute and the trapped focus are still in the code that screen readers read. In my check of 609 Shopify brand homepages, 26% loaded an overlay widget anyway ([overlay report](/reports/shopify-accessibility-overlays-2026)).

The legal record agrees. In April 2025 the FTC approved a final order requiring accessiBe to pay $1 million over claims its plug in could make any website compliant with WCAG, and barred it from making that claim without evidence ([FTC](https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million)). UsableNet's 2025 report lists lawsuits filed against companies that were using accessibility widgets month after month ([UsableNet](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text)). Fix the theme.

## Who benefits when a store is accessible?

More shoppers than most brands assume. The CDC says more than 1 in 4 US adults have some type of disability ([CDC](https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us-infographic.html)), and each type meets different barriers on a store.

| Disability type | Share of US adults (CDC) | Checklist groups that matter most |
| --- | --- | --- |
| Cognition | 13.9% | Forms, clear errors, consistent help, no surprise popups |
| Mobility | 12.2% | Keyboard and focus, touch targets, zoom |
| Independent living | 7.7% | Clear structure, consistent navigation |
| Hearing | 6.2% | Captions and transcripts |
| Vision | 5.5% | Alt text, named links and buttons, contrast, zoom |
| Self care | 3.6% | Often uses the same assistive tools as above |

Many of these shoppers don't use a screen reader at all. They zoom, use larger text, rely on a keyboard or switch device, or just need a form that explains its errors. Those same fixes help someone on a phone in bright sun or a parent holding a baby with one hand.

## What is fixing accessibility worth to a Shopify store?

Here's the worked example from my accessibility report, with every input stated as an assumption.

| Line | Assumption | Value |
| --- | --- | --- |
| Monthly sessions | Assumed | 40,000 |
| Sessions from shoppers relying on assistive tech or keyboard | Assumed 2% | 800 |
| Conversion on an inaccessible product page | Assumed 0.5% | 4 orders |
| Conversion after fixing labels, alt text and keyboard access | Assumed 2.0% | 16 orders |
| Extra orders a month | 16 minus 4 | 12 |
| Extra revenue a year at a $70 order | 12 × $70 × 12 | $10,080 |

The share of shoppers is the uncertain input, and I keep it low on purpose. The bigger gain usually comes from the overlap: the labeled quantity box and the visible focus help every shopper, and the legal exposure is a second, separate cost. My [conversion revenue calculator](/tools/conversion-revenue-calculator) runs the conversion side for your own numbers.

## How often should I recheck my store?

After every theme update and every app install that adds something to the storefront. The WebAIM Million found detected failures on 95.9% of home pages in 2026, up from 94.8% in 2025, with average errors up 10.1% to 56.1 per page. On Shopify stores, the cause I see is accumulation: each new section, banner image and widget is another chance to miss a label.

| When | What to check |
| --- | --- |
| After installing any app with a storefront widget | Its buttons, labels and keyboard access |
| After a theme update or new section | Lighthouse on home, product, collection and cart pages |
| Before a sale or launch | New banners for contrast and alt text; popups for keyboard access |
| Every quarter | The full ten minute test above |

## What I see in my work

These fixes double as conversion fixes. The unlabeled quantity box is also the one shoppers mis tap on a phone. The subscription widget a keyboard can't reach is usually the one whose options confuse everyone. The product image with no alt text tells a search crawler and an AI shopping tool nothing about the variant. Labeled buttons, visible focus and readable contrast help every shopper, which is part of why rebuilt pages across my client work average a 2.1x conversion lift.

The fixes are rarely hard. What makes them persist is that nobody owns them after launch, and every new app adds a few more. I treat accessibility as part of the theme, checked every time something changes, not a project that ends.

## Methodology and limits

The fail rates come from my automated checks of 598 Shopify brand homepages and 596 product pages on November 17, 2026, parsed from the page source without running JavaScript. A link or button counted as named if it had text, an `aria-label`, a title or an image with alt text inside; a form field counted as labeled if it had a label element, an `aria-label` or a title. Elements added later by JavaScript weren't checked, and some flagged elements may be hidden from users. Contrast, keyboard use and captions weren't measured. The checklist thresholds come from W3C, Shopify's theme documentation and the Theme Store requirements; the Theme Store article dates from 2021, so check current Shopify docs. The worked example uses assumptions. This isn't legal advice.

## Sources

- [WebAIM: The WebAIM Million, 2026](https://webaim.org/projects/million/)
- [W3C: What's new in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [Shopify: accessibility best practices for themes](https://shopify.dev/docs/storefronts/themes/best-practices/accessibility)
- [Shopify Partners: Theme Store accessibility requirements](https://www.shopify.com/partners/blog/theme-store-accessibility-requirements)
- [US Department of Justice: guidance on web accessibility and the ADA](https://www.ada.gov/resources/web-guidance)
- [Reed Smith: the EU Accessibility Act is now in force](https://www.reedsmith.com/our-insights/blogs/viewpoints/102kxnd/the-eu-accessibility-act-is-now-in-force/)
- [CDC: disability impacts all of us](https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us-infographic.html)
- [FTC: final order requiring accessiBe to pay $1 million, April 2025](https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million)
- [UsableNet: 2025 year end digital accessibility lawsuit report](https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text)
- [My report: Shopify accessibility statistics 2026](/reports/shopify-accessibility-statistics-2026)
- [My report: accessibility overlays on Shopify 2026](/reports/shopify-accessibility-overlays-2026)
- [Shopify ADA lawsuits](/shopify-ada-lawsuits)
