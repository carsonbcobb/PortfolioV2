// Content pages (src/content/pages/*.md) and tools: what each one is, for the JSON-LD,
// breadcrumbs, footer, sitemap and llms.txt. The page copy itself lives in the markdown.

import type { PlanKey } from './schema';

export type PageKind = 'service' | 'industry' | 'guide' | 'report';

export interface ContentPageInfo {
  slug: string;
  kind: PageKind;
  /** Short name for breadcrumbs, the footer and llms.txt */
  label: string;
  /** One line summary for llms.txt */
  summary: string;
  /** Service and industry pages: the Service entry in the JSON-LD */
  service?: { name: string; serviceType: string; audience: string; offers?: boolean | 'only'; plans?: PlanKey[]; usOnly?: boolean };
}

export const CONTENT_PAGES: ContentPageInfo[] = [
  {
    slug: 'ai-search',
    kind: 'service',
    label: 'AI search optimization',
    summary:
      'How AI assistants decide what to recommend, the work on the site that gets a Shopify brand recommended, the outside sources AI relies on, and how it is measured.',
    service: {
      name: 'AI search optimization for Shopify brands',
      serviceType: 'AI search optimization (AEO and GEO)',
      audience: 'Shopify brands',
      offers: true,
    },
  },
  {
    slug: 'shopify-structured-data',
    kind: 'service',
    label: 'Shopify structured data',
    summary:
      'Hand coded JSON-LD built into your Shopify theme, so ChatGPT, Gemini and Google read your products, prices and reviews correctly.',
    service: {
      name: 'Shopify structured data for ChatGPT, Gemini and Google',
      serviceType: 'Shopify structured data (JSON-LD)',
      audience: 'Shopify brands',
      offers: true,
    },
  },
  {
    slug: 'shopify-subscriptions',
    kind: 'service',
    label: 'Shopify subscriptions',
    summary: 'Fixing subscription offers, Recharge or Skio plans, product page widgets, cancel flows and subscriber email.',
    service: {
      name: 'Shopify subscription setup and optimization',
      serviceType: 'Shopify subscription management',
      audience: 'Shopify brands selling products customers reorder',
    },
  },
  {
    slug: 'shopify-conversion-optimization',
    kind: 'service',
    label: 'Conversion rate optimization',
    summary:
      'Finding and fixing what stops Shopify visitors from buying: product pages, cart, checkout, offers, mobile speed and testing.',
    service: {
      name: 'Conversion rate optimization for Shopify brands',
      serviceType: 'Conversion rate optimization',
      audience: 'Shopify brands',
      offers: true,
      plans: ['fullAudit'],
    },
  },
  {
    slug: 'klaviyo-email-for-shopify',
    kind: 'service',
    label: 'Klaviyo email',
    summary: 'Klaviyo flows and segments for Shopify brands: welcome, cart, post purchase, subscriber and winback.',
    service: {
      name: 'Klaviyo email for Shopify brands',
      serviceType: 'Email marketing',
      audience: 'Shopify brands using Klaviyo',
      plans: ['fullAudit'],
    },
  },
  {
    slug: 'shopify-migration',
    kind: 'service',
    label: 'Shopify migration',
    summary: 'Moving to Shopify or rebuilding a theme without losing rankings, reviews or subscribers.',
    service: {
      name: 'Shopify migrations and theme rebuilds',
      serviceType: 'Shopify migration',
      audience: 'Brands moving to Shopify or rebuilding their theme',
    },
  },
  {
    slug: 'fractional-head-of-ecommerce',
    kind: 'service',
    label: 'Fractional head of ecommerce',
    summary: 'Running a Shopify store end to end for brands without a full time ecommerce lead: conversion, development, subscriptions, email and daily decisions.',
    service: {
      name: 'Fractional head of ecommerce for Shopify brands',
      serviceType: 'Ecommerce management',
      audience: 'Shopify brands without a full time ecommerce lead',
    },
  },
  {
    slug: 'ai-search-international-brands',
    kind: 'service',
    label: 'International brands selling in the US',
    summary:
      'For brands from Korea, Japan, Europe, the UK, Australia and elsewhere: getting named when US shoppers ask ChatGPT, Gemini and Google AI Mode, and fixing the outdated retailer and distributor listings AI repeats.',
    service: {
      name: 'AI search for international brands selling into the US',
      serviceType: 'AI search optimization (AEO and GEO)',
      audience: 'Brands outside the US selling to US shoppers',
      offers: true,
    },
  },
  {
    slug: 'supplement-brands',
    kind: 'industry',
    label: 'Supplement brands',
    summary: 'Getting supplements recommended by ChatGPT, Gemini and Google AI Mode, then turning that traffic into orders.',
    service: {
      name: 'AI search and CRO for supplement brands',
      serviceType: 'AI search and conversion optimization',
      audience: 'Supplement brands on Shopify',
      offers: 'only',
    },
  },
  {
    slug: 'food-beverage-brands',
    kind: 'industry',
    label: 'Food and beverage brands',
    summary: 'Getting food and drinks recommended by ChatGPT, Gemini and Google AI Mode, then turning that traffic into orders.',
    service: {
      name: 'AI search and CRO for food and beverage brands',
      serviceType: 'AI search and conversion optimization',
      audience: 'Food and beverage brands on Shopify',
      offers: 'only',
    },
  },
  {
    slug: 'pet-brands',
    kind: 'industry',
    label: 'Pet brands',
    summary: 'Getting pet products recommended by ChatGPT, Gemini and Google AI Mode, then turning that traffic into orders.',
    service: {
      name: 'AI search and CRO for pet brands',
      serviceType: 'AI search and conversion optimization',
      audience: 'Pet brands on Shopify',
      offers: 'only',
    },
  },
  {
    slug: 'beauty-skincare-brands',
    kind: 'industry',
    label: 'Beauty and skincare brands',
    summary: 'Getting beauty and skincare products recommended by ChatGPT, Gemini and Google AI Mode, then turning that traffic into orders.',
    service: {
      name: 'AI search and CRO for beauty and skincare brands',
      serviceType: 'AI search and conversion optimization',
      audience: 'Beauty and skincare brands on Shopify',
      offers: 'only',
    },
  },
  {
    slug: 'korean-skincare-brands',
    kind: 'industry',
    label: 'Korean skincare brands',
    summary:
      'Getting Korean skincare brands recommended by ChatGPT, Gemini and Google AI Mode when US shoppers ask, and winning those sales on their own store.',
    service: {
      name: 'AI search optimization for Korean skincare brands selling in the US',
      serviceType: 'AI search optimization for Korean skincare brands',
      audience: 'Korean skincare brands selling to US shoppers',
      offers: 'only',
      usOnly: true,
    },
  },
  {
    slug: 'apparel-brands',
    kind: 'industry',
    label: 'Apparel brands',
    summary: 'Getting apparel and fashion recommended by ChatGPT, Gemini and Google AI Mode for fit, fabric and sizing questions, then turning that traffic into orders.',
    service: {
      name: 'AI search and CRO for apparel brands',
      serviceType: 'AI search and conversion optimization',
      audience: 'Apparel brands on Shopify',
      offers: 'only',
    },
  },
  {
    slug: 'activewear-brands',
    kind: 'industry',
    label: 'Activewear brands',
    summary: 'Getting leggings, sports bras and training gear recommended by ChatGPT, Gemini and Google AI Mode, then turning that traffic into orders.',
    service: {
      name: 'AI search and CRO for activewear brands',
      serviceType: 'AI search and conversion optimization',
      audience: 'Activewear brands on Shopify',
      offers: 'only',
    },
  },
  {
    slug: 'agency-vs-fractional-head-of-ecommerce',
    kind: 'guide',
    label: 'Agency vs independent specialist',
    summary: 'An honest comparison of hiring an agency or an independent specialist for SEO, AI search and conversion: cost, accountability and speed.',
  },
  {
    slug: 'recharge-vs-skio-vs-loop',
    kind: 'guide',
    label: 'Recharge vs Skio vs Smartrr vs Loop',
    summary: 'Real fees, features and migration support for Recharge, Skio, Smartrr and Loop, with Stay AI, Bold and Shopify Subscriptions.',
  },
  {
    slug: 'recharge-skio-acquisition',
    kind: 'guide',
    label: 'Recharge bought Skio',
    summary: 'What Recharge and Skio have said about the merger, what changes for merchants on each, and whether to switch.',
  },
  {
    slug: 'state-of-shopify-subscriptions-2026',
    kind: 'report',
    label: 'State of Shopify Subscriptions 2026',
    summary: 'Data from 606 Shopify stores and 121,519 products on subscriptions, sold out best sellers, gifting and bundles.',
  },
];

export interface ToolInfo {
  slug: string;
  name: string;
  title: string;
  description: string;
  /** One line for the /tools index, the footer and llms.txt */
  summary: string;
}

export const TOOLS: ToolInfo[] = [
  {
    slug: 'conversion-revenue-calculator',
    name: 'Conversion revenue calculator',
    title: 'Shopify Conversion Revenue Calculator | Carson Cobb',
    description:
      'See what a higher conversion rate is worth to your Shopify store. Put in sessions, conversion rate and order value to see the extra revenue a month and a year.',
    summary: 'See what a 10%, 14% or 24% conversion lift is worth at your traffic, per month and per year.',
  },
  {
    slug: 'shopify-revenue-checker',
    name: 'Shopify revenue checker',
    title: "Shopify Revenue Checker: Estimate Any Store's Monthly Sales",
    description:
      "Estimate a Shopify store's monthly and yearly sales from traffic, conversion rate and order value, and learn how to check your own real numbers.",
    summary: "Estimate a Shopify store's monthly and yearly sales from visitors, conversion rate and order value.",
  },
  {
    slug: 'subscription-calculator',
    name: 'Subscription revenue calculator',
    title: 'Subscription Revenue Calculator for Shopify | Carson Cobb',
    description:
      'See what subscribe and save could add to your Shopify store. Put in your orders, order value and discount to estimate extra monthly and yearly revenue.',
    summary: 'Estimate what a subscribe and save offer could add each month and in year one.',
  },
  {
    slug: 'subscription-app-cost-calculator',
    name: 'Subscription app cost calculator',
    title: 'Shopify Subscription App Cost Calculator (2026) | Carson Cobb',
    description:
      'Compare what Recharge, Skio, Loop, Smartrr, Stay AI and Bold cost at your subscription revenue and order count, per month and per year, from public 2026 prices.',
    summary: 'See what Recharge, Skio, Loop, Smartrr, Stay AI and Bold would charge you at your numbers.',
  },
  {
    slug: 'free-shipping-calculator',
    name: 'Free shipping threshold calculator',
    title: 'Free Shipping Threshold Calculator | Carson Cobb',
    description:
      'Find the right free shipping threshold for your Shopify store from your order value, best seller price, add ons, shipping cost and margin.',
    summary: 'Find where to set your free shipping line so carts grow without losing margin.',
  },
];

export const toolBySlug = (slug: string) => {
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown tool: ${slug}`);
  return t;
};

export const pageBySlug = (slug: string) => {
  const p = CONTENT_PAGES.find((x) => x.slug === slug);
  if (!p) throw new Error(`No entry in CONTENT_PAGES for ${slug}`);
  return p;
};
