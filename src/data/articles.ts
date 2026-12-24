// The organic guides and comparisons (src/content/articles/*.md): one page each, rendered by ArticlePage.astro at the
// slug in its frontmatter. Their copy is final, so this file only reads it: the hub and breadcrumb, the offer box,
// the related links, and the FAQ items, which are the H2 questions with the paragraph right under them.
import type { MarkdownInstance } from 'astro';
import { CONTENT_PAGES, TOOLS } from './pages';
import { GUIDES } from './guides';
import { MARKDOWN_PAGES, isoDate } from './reports';
import { textOf } from './v2/reportHtml';

export type Cluster = 'conversion-problems' | 'cro-hiring' | 'subscriptions' | 'apps' | 'platform' | 'risk' | 'statistics';

export interface ArticleFrontmatter {
  slug: string;
  status: 'new' | 'rebuild';
  cluster: Cluster;
  /** The page this one belongs under. The article's own path when it is a hub itself. */
  hub: string;
  title_tag: string;
  meta_description: string;
  h1: string;
  updated: Date | string;
  offer: { headline: string; body: string; cta_label: string; cta_url: string };
  related: string[];
}
export type Article = MarkdownInstance<ArticleFrontmatter>;

export const ARTICLES = Object.values(import.meta.glob<Article>('../content/articles/*.md', { eager: true })).sort((a, b) =>
  a.frontmatter.slug.localeCompare(b.frontmatter.slug),
);

export const articleByPath = (path: string) => ARTICLES.find((a) => a.frontmatter.slug === path);

/** The /reports heading each cluster sits under, also used for the llms.txt groups. In page order. */
export const HEADINGS = [
  'Conversion and CRO',
  'Subscriptions',
  'Shopify apps and tech stack',
  'Platform and checkout',
  'Accessibility and risk',
  'Statistics',
  'AI search',
] as const;
export type Heading = (typeof HEADINGS)[number];
export const CLUSTER_HEADING: Record<Cluster, Heading> = {
  'conversion-problems': 'Conversion and CRO',
  'cro-hiring': 'Conversion and CRO',
  subscriptions: 'Subscriptions',
  apps: 'Shopify apps and tech stack',
  platform: 'Platform and checkout',
  risk: 'Accessibility and risk',
  statistics: 'Statistics',
};
export const articlesUnder = (heading: string) => ARTICLES.filter((a) => CLUSTER_HEADING[a.frontmatter.cluster] === heading);

// Pages rebuilt at an address that was already live keep their first publish date. A new article needs no entry
// until its "updated" date changes.
const FIRST_PUBLISHED: Record<string, string> = {
  '/best-shopify-loyalty-apps': '2026-12-18',
  '/best-shopify-search-apps': '2026-12-18',
  '/best-shopify-subscription-apps': '2026-12-18',
  '/best-shopify-upsell-apps': '2026-12-18',
  '/gorgias-vs-richpanel': '2026-12-18',
  '/how-to-increase-aov-shopify': '2026-12-18',
  '/intelligems-vs-shoplift': '2026-12-18',
  '/judge-me-vs-loox': '2026-12-18',
  '/klaviyo-emails-going-to-spam': '2026-12-18',
  '/klaviyo-vs-attentive': '2026-12-18',
  '/klaviyo-vs-omnisend': '2026-12-18',
  '/loop-subscriptions-review': '2026-12-18',
  '/migrate-shopify-subscriptions': '2026-12-18',
  '/okendo-vs-judge-me': '2026-12-18',
  '/rebuy-vs-aftersell-vs-zipify': '2026-12-18',
  '/recharge-alternatives': '2026-12-18',
  '/recharge-pricing': '2026-12-18',
  '/recharge-vs-bold': '2026-12-18',
  '/recharge-vs-shopify-subscriptions': '2026-12-18',
  '/recharge-vs-stay-ai': '2026-12-18',
  '/reports/bnpl-statistics-2026': '2026-12-18',
  '/reports/cart-abandonment-statistics-2026': '2026-11-17',
  '/reports/ecommerce-conversion-rate-statistics-2026': '2026-12-18',
  '/reports/shopify-statistics-2026': '2026-12-18',
  '/reports/subscription-ecommerce-statistics-2026': '2026-12-18',
  '/shop-pay-installments-vs-afterpay-vs-klarna': '2026-12-18',
  '/shopify-accessibility-checklist': '2026-12-18',
  '/shopify-ada-lawsuits': '2026-12-18',
  '/shopify-add-to-cart-rate': '2026-12-18',
  '/shopify-cart-drawer': '2026-12-18',
  '/shopify-checkout-extensibility': '2026-12-18',
  '/shopify-conversion-rate-benchmarks': '2026-12-18',
  '/shopify-cro-agency-vs-freelancer': '2026-12-18',
  '/shopify-cro-audit': '2026-12-18',
  '/shopify-cro-cost': '2026-12-18',
  '/shopify-developer-rates': '2026-12-18',
  '/shopify-failed-payment-recovery': '2026-12-18',
  '/shopify-free-shipping-threshold': '2026-12-18',
  '/shopify-low-conversion-rate': '2026-12-18',
  '/shopify-page-builders': '2026-12-18',
  '/shopify-plus-worth-it': '2026-12-18',
  '/shopify-replatforming-checklist': '2026-12-18',
  '/shopify-sales-dropped': '2026-12-18',
  '/shopify-speed-optimization': '2026-12-18',
  '/skio-alternatives': '2026-12-18',
  '/skio-pricing': '2026-12-18',
  '/smile-vs-loyaltylion': '2026-12-18',
  '/woocommerce-to-shopify': '2026-12-18',
  '/yotpo-vs-okendo': '2026-12-18',
};
export const articleDates = (a: Article) => {
  const modified = isoDate(a.frontmatter.updated);
  return { published: FIRST_PUBLISHED[a.frontmatter.slug] ?? modified, modified };
};

// Pages with their own route file, by the title they show.
const OTHER_TITLES: Record<string, string> = {
  '/pricing': 'Pricing',
  '/reports': 'Reports',
  '/full-store-audit': 'Full Store Audit',
};

/** A page's own title, for links to it. Throws on an unknown path, so a broken link can't ship. */
export function titleOf(path: string): string {
  const article = articleByPath(path);
  if (article) return article.frontmatter.h1;
  const page = [...MARKDOWN_PAGES, ...GUIDES].find((p) => p.frontmatter.slug.replace(/^\/?/, '/') === path);
  const title = page?.frontmatter.h1 ?? TOOLS.find((t) => `/tools/${t.slug}` === path)?.name ?? OTHER_TITLES[path];
  if (!title) throw new Error(`No page title for ${path}`);
  return title;
}

/** A hub's short name in the breadcrumb */
const crumbName = (path: string) => CONTENT_PAGES.find((p) => `/${p.slug}` === path)?.label ?? titleOf(path);

/** Breadcrumb after Home: the hub, then this page. A page that is its own hub sits right under Home. */
export function articleTrail(a: Article): { name: string; href?: string }[] {
  const { slug, hub, h1 } = a.frontmatter;
  return [...(hub === slug ? [] : [{ name: crumbName(hub), href: hub }]), { name: h1 }];
}

/** The related list from the frontmatter, then any page that names this one as its hub. */
export function relatedOf(a: Article) {
  const { slug, related } = a.frontmatter;
  const children = ARTICLES.filter((x) => x.frontmatter.hub === slug && x !== a).map((x) => x.frontmatter.slug);
  return [...new Set([...related, ...children])].filter((p) => p !== slug).map((href) => ({ href, label: titleOf(href) }));
}

/** FAQ items: every H2 ending in "?" answered by the paragraph right under it, word for word. A question that opens
 *  with a table or a list has no such paragraph, so it stays out of the schema. */
export const faqsOf = (html: string) =>
  [...html.matchAll(/<h2\b[^>]*>((?:(?!<\/h2>)[\s\S])*)<\/h2>\s*<p>((?:(?!<\/p>)[\s\S])*)<\/p>/g)]
    .map((m) => ({ q: textOf(m[1]), a: textOf(m[2]) }))
    .filter((f) => f.q.endsWith('?'));

/** The compiled copy, cut where the two offer boxes go: after the first two paragraphs (or the only one before the
 *  first heading), and before Sources. Checklist items lose their form inputs. */
export function articleParts(html: string, slug: string) {
  const clean = html.replace(/<input\b[^>]*type="checkbox"[^>]*>\s*/g, '');
  const firstH2 = clean.search(/<h2\b/);
  const intro = clean.slice(0, firstH2);
  const ends = [...intro.matchAll(/<\/p>/g)].map((m) => m.index! + 4);
  const sources = clean.search(/<h2 id="sources"/);
  if (!ends.length || sources < 0) throw new Error(`${slug} needs an opening paragraph and a Sources section`);
  const top = ends[Math.min(1, ends.length - 1)];
  return [clean.slice(0, top), clean.slice(top, sources), clean.slice(sources)];
}
