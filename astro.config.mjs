import { defineConfig } from 'astro/config';
import { ARTICLE_GROUPS, GROUPS, LINK_PHRASE } from './src/data/audiences.ts';

// The article's slug (no leading slash) from its frontmatter, and its group, if it is a report or guide.
const slugOfFile = (file) => String(file.data?.astro?.frontmatter?.slug ?? '').replace(/^\//, '');
const articleGroup = (file) => GROUPS[ARTICLE_GROUPS[slugOfFile(file)]];

// Wraps every markdown table in a scroll box, so wide tables scroll on their own on phones
// instead of widening the page.
function rehypeTableScroll() {
  const wrap = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      wrap(child);
      if (child.type !== 'element' || child.tagName !== 'table') return child;
      return {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Table' },
        children: [child],
      };
    });
  };
  return wrap;
}

// Links to other sites in markdown open in the same tab with rel="noopener", and are followed (no nofollow).
function rehypeExternalLinks() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = String(node.properties?.href ?? '');
      if (/^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?carsoncobb\.com(\/|$)/.test(href)) {
        node.properties.rel = ['noopener'];
      }
    }
    (node.children ?? []).forEach(walk);
  };
  return walk;
}

// Guides end with a line linking the gap report. That link becomes the standard accent
// button on its own line, after the closing paragraph. (Reports get the ReportCta card instead.)
const CHECK_HREF = '/ai-visibility-check';
function rehypeReportCta() {
  const text = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(text).join(''));
  return (tree, file) => {
    if (!/[\\/]content[\\/](guides|pages)[\\/]/.test(file.path ?? '')) return;
    // Articles end on their own landing section (ServiceBlock), so their closing line keeps a plain link.
    if (articleGroup(file)) return;
    const blocks = tree.children.filter((n) => n.type === 'element');
    const last = blocks[blocks.length - 1];
    if (!last || last.tagName !== 'p') return;
    const i = last.children.findIndex((c) => c.type === 'element' && c.tagName === 'a' && c.properties?.href === CHECK_HREF);
    if (i < 0) return;
    const link = last.children[i];
    const label = text(link).trim();
    const next = last.children[i + 1];
    const button = {
      type: 'element',
      tagName: 'p',
      properties: { className: ['report-cta'] },
      children: [
        {
          type: 'element',
          tagName: 'a',
          properties: { href: CHECK_HREF, className: ['btn', 'btn--accent'], dataTrack: 'visibility_check' },
          children: [{ type: 'text', value: label }],
        },
      ],
    };
    // Guides keep their closing paragraph word for word, with the button after it.
    if (/[\\/]content[\\/]guides[\\/]/.test(file.path ?? '')) {
      tree.children.splice(tree.children.indexOf(last) + 1, 0, { type: 'text', value: '\n' }, button);
      return;
    }
    if (i === last.children.length - 1 || (next?.type === 'text' && /^\s*[.!]?\s*$/.test(next.value) && i + 2 === last.children.length)) {
      // The link was the whole closing sentence: drop it, the button says it.
      last.children.splice(i, 2);
      const prev = last.children[i - 1];
      if (prev?.type === 'text') prev.value = prev.value.trimEnd();
    } else {
      last.children.splice(i, 1, { type: 'text', value: label });
    }
    if (!text(last).trim()) tree.children.splice(tree.children.indexOf(last), 1, button);
    else tree.children.splice(tree.children.indexOf(last) + 1, 0, { type: 'text', value: '\n' }, button);
  };
}

// Reports: marks where the ReportCta card goes, for [...slug].astro to fill in.
// - short_version: after the "The short version" section, else after bulleted
//   "Key numbers at a glance", else after the first table, else before the second h2.
// - end: before the method section ("How this was done", "How this was compiled", ...), else at the end.
// The plain closing sentences that linked /ai-search or /ai-visibility-check are dropped, because the card
// replaces them, with a question that only leads into one. Any other sentence in the same paragraph
// ("No store is named in this report.") stays.
const SERVICE_LINK = /^\/(ai-search|ai-visibility-check|close-the-gap|full-store-audit)(?:[?#]|$)/;
const CTA_ANCHOR = /^(Close the Gap|Full Store Audit|gap report|Get your gap report)$/;
const METHOD_HEADING = /^(How this was (done|compiled)|About these numbers|Method)$/;
const isReportFile = (path = '') =>
  (/[\\/]content[\\/]reports[\\/]/.test(path) && !/[\\/]index\.md$/.test(path)) ||
  /[\\/]state-of-shopify-subscriptions-2026\.md$/.test(path);
function rehypeReportCtaSlots() {
  const text = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(text).join(''));
  const isEl = (n, tag) => n?.type === 'element' && (!tag || n.tagName === tag);
  // Only the old plain CTA links count: a service link with its button label as the anchor. A contextual link
  // with descriptive anchor text ("AI search optimization for Shopify brands") stays in the copy.
  const linksService = (n) =>
    isEl(n) &&
    ((n.tagName === 'a' && SERVICE_LINK.test(String(n.properties?.href ?? '')) && CTA_ANCHOR.test(text(n).trim())) ||
      (n.children ?? []).some(linksService));
  const slot = (name) => ({ type: 'element', tagName: 'div', properties: { dataCtaSlot: name }, children: [] });

  // Split a paragraph into sentences: a sentence ends where a text node has ".", "!" or "?" then space or its end.
  const sentences = (children) => {
    const out = [[]];
    for (const child of children) {
      if (child.type !== 'text') {
        out.at(-1).push(child);
        continue;
      }
      const parts = child.value.split(/(?<=[.!?])(\s+)/);
      parts.forEach((part, i) => {
        if (i % 2 === 1) {
          out.push([]);
          return;
        }
        if (part) out.at(-1).push({ type: 'text', value: part });
      });
      if (/[.!?]$/.test(child.value)) out.push([]);
    }
    return out.filter((s) => s.length && s.some((n) => n.type !== 'text' || n.value.trim()));
  };

  return (tree, file) => {
    if (!isReportFile(file.path)) return;
    const top = () => tree.children.filter((n) => isEl(n));

    // Drop the plain CTA sentences.
    for (const p of top().filter((n) => isEl(n, 'p') && linksService(n))) {
      // A question that only leads into the link ("Want your store's score?") goes with it.
      const all = sentences(p.children);
      const drop = all.map((s) => s.some(linksService));
      all.forEach((s, i) => {
        if (drop[i + 1] && /\?\s*$/.test(text({ children: s }))) drop[i] = true;
      });
      const kept = all.filter((_, i) => !drop[i]);
      if (!kept.length) {
        tree.children.splice(tree.children.indexOf(p), 1);
        continue;
      }
      p.children = kept.flatMap((s, i) => (i ? [{ type: 'text', value: ' ' }, ...s] : s));
    }

    const blocks = top();
    const h2s = blocks.filter((n) => isEl(n, 'h2'));
    const isTable = (n) => isEl(n, 'table') || (isEl(n, 'div') && [].concat(n.properties?.className ?? []).includes('table-scroll'));
    const insertBefore = (node, name) => tree.children.splice(tree.children.indexOf(node), 0, slot(name));
    const insertAfter = (node, name) => tree.children.splice(tree.children.indexOf(node) + 1, 0, slot(name));

    const method = h2s.find((h) => METHOD_HEADING.test(text(h).trim()));
    if (method) insertBefore(method, 'end');
    else tree.children.push(slot('end'));

    const short = h2s.find((h) => /^(The short version|Key findings)$/.test(text(h).trim()));
    const afterShort = short && h2s[h2s.indexOf(short) + 1];
    const firstTable = blocks.find(isTable);
    // Key numbers written as bullets, with no table: the card goes after them, not after a later section's table.
    const numbers = h2s.find((h) => /^Key numbers at a glance$/.test(text(h).trim()));
    const afterNumbers = numbers && h2s[h2s.indexOf(numbers) + 1];
    const bulletNumbers = afterNumbers && (!firstTable || blocks.indexOf(firstTable) > blocks.indexOf(afterNumbers));
    if (afterShort) insertBefore(afterShort, 'short_version');
    else if (bulletNumbers) insertBefore(afterNumbers, 'short_version');
    else if (firstTable) insertAfter(firstTable, 'short_version');
    else if (h2s[1]) insertBefore(h2s[1], 'short_version');
    else throw new Error(`${file.path}: no place for the short version CTA`);
  };
}

// Guides and article style pages that aren't reports: marks where the top service line goes, after the opening
// summary (a table or the first paragraph), for the route to fill in with ServiceBlock.
function rehypeArticleSlot() {
  const isEl = (n, tag) => n?.type === 'element' && n.tagName === tag;
  const isTable = (n) => isEl(n, 'table') || (isEl(n, 'div') && [].concat(n.properties?.className ?? []).includes('table-scroll'));
  return (tree, file) => {
    if (!articleGroup(file) || isReportFile(file.path)) return;
    const first = tree.children.find((n) => isEl(n, 'p') || isTable(n));
    if (!first) throw new Error(`${file.path}: no opening paragraph for the service line`);
    tree.children.splice(tree.children.indexOf(first) + 1, 0, { type: 'element', tagName: 'div', properties: { dataCtaSlot: 'top' }, children: [] });
  };
}

// Every report and guide: one link in the body copy to the page its group sends readers to, on the first words
// that name what that page covers (GROUPS[...].match), unless the copy already links that page.
// Only paragraphs and list items count: never headings, tables or text that is already a link.
function rehypeContextLink() {
  const isEl = (n) => n?.type === 'element';
  const SKIP = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table', 'script', 'style']);
  return (tree, file) => {
    const group = articleGroup(file);
    if (!group) return;
    const href = group.destination;
    const links = (n) =>
      (isEl(n) && n.tagName === 'a' && (n.properties?.href === href || String(n.properties?.href ?? '').startsWith(`${href}#`))) ||
      (n.children ?? []).some(links);
    if (links(tree)) return;
    // Depth first, in reading order: the first text inside a p or li that matches the pattern.
    const visit = (node, inBlock, pattern) => {
      if (!node.children) return false;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === 'text' && inBlock) {
          const m = child.value.match(pattern);
          if (!m) continue;
          const before = child.value.slice(0, m.index);
          const after = child.value.slice(m.index + m[0].length);
          const link = { type: 'element', tagName: 'a', properties: { href, dataContextLink: '' }, children: [{ type: 'text', value: m[0] }] };
          node.children.splice(i, 1, ...[before && { type: 'text', value: before }, link, after && { type: 'text', value: after }].filter(Boolean));
          return true;
        }
        if (!isEl(child) || SKIP.has(child.tagName)) continue;
        if (visit(child, inBlock || child.tagName === 'p' || child.tagName === 'li', pattern)) return true;
      }
      return false;
    };
    const phrase = LINK_PHRASE[slugOfFile(file)];
    const patterns = phrase ? [new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))] : group.match;
    if (!patterns.some((pattern) => visit(tree, false, pattern)) && phrase) throw new Error(`${file.path}: LINK_PHRASE "${phrase}" is not in the copy`);
  };
}

export default defineConfig({
  site: 'https://www.carsoncobb.com',
  output: 'static',
  trailingSlash: 'ignore',
  // /gap-report is the short name for the gap report, which lives at /ai-visibility-check.
  // Fallbacks only: Amplify's custom rules (hosting/amplify-rules.json, from scripts/amplify-rules.mjs) answer these with a 301 first.
  redirects: {
    '/gap-report': '/ai-visibility-check',
    '/recharge-vs-skio': '/recharge-vs-skio-vs-loop#recharge-vs-skio',
    '/recharge-vs-loop': '/recharge-vs-skio-vs-loop#recharge-vs-loop',
    '/skio-vs-loop': '/recharge-vs-skio-vs-loop#skio-vs-loop',
    '/guides/why-chatgpt-doesnt-recommend-my-shopify-store': '/guides/why-chatgpt-recommends-my-competitor',
    // Five thin benchmark reports, merged into one report on November 25, 2026.
    '/reports/shopify-shipping-policy-benchmarks-2026': '/reports/shopify-store-benchmarks-2026#shipping-policies',
    '/reports/shopify-return-policy-benchmarks-2026': '/reports/shopify-store-benchmarks-2026#return-policies',
    '/reports/shopify-contact-options-benchmarks-2026': '/reports/shopify-store-benchmarks-2026#contact-options',
    '/reports/shopify-back-in-stock-benchmarks-2026': '/reports/shopify-store-benchmarks-2026#back-in-stock-alerts',
    '/reports/shopify-announcement-bar-benchmarks-2026': '/reports/shopify-store-benchmarks-2026#announcement-bars',
  },
  build: {
    // agencies.html instead of agencies/index.html. Amplify serves /agencies straight from
    // agencies.html; a folder made it 301 to /agencies/, away from the canonical URL.
    format: 'file',
    inlineStylesheets: 'always',
  },
  markdown: {
    rehypePlugins: [rehypeTableScroll, rehypeContextLink, rehypeReportCta, rehypeReportCtaSlots, rehypeArticleSlot, rehypeExternalLinks],
  },
});
