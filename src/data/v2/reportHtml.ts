// HTML helpers for the v2 report and product area layouts. They work on the compiled markdown HTML.
import type { Chart } from './index';

const decode = (s: string) =>
  s
    .replace(/&amp;|&#x26;|&#38;/g, '&')
    .replace(/&lt;|&#x3C;|&#60;/gi, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const textOf = (html: string) =>
  decode(html.replace(/<[^>]+>/g, ''))
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

const H2 = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/g;
const idOf = (attrs: string) => attrs.match(/\bid="([^"]*)"/)?.[1];

/** The H2s of the given HTML parts, for the table of contents */
export function tocOf(parts: string[]) {
  return parts.flatMap((html) =>
    [...html.matchAll(H2)].filter((m) => idOf(m[1])).map((m) => ({ id: idOf(m[1])!, text: textOf(m[2]) })),
  );
}

/** Drops the "By Carson Cobb. Data checked ..." line at the top of a report body: the hero has the byline. */
export const stripByline = (html: string) => html.replace(/^\s*<p>\s*<strong>\s*By Carson Cobb\.[^<]*<\/strong>\s*<\/p>/, '');

/** Splits HTML into the part before the first H2 and one block per H2 (heading included). */
export function sectionsOf(html: string) {
  const idx = [...html.matchAll(/<h2\b/g)].map((m) => m.index!);
  if (!idx.length) return { intro: html, sections: [] as { heading: string; id?: string; html: string }[] };
  const intro = html.slice(0, idx[0]);
  const sections = idx.map((start, i) => {
    const chunk = html.slice(start, idx[i + 1] ?? html.length);
    const m = chunk.match(/^<h2\b([^>]*)>([\s\S]*?)<\/h2>/)!;
    return { heading: textOf(m[2]), id: idOf(m[1]), html: chunk };
  });
  return { intro, sections };
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(n));

/** A labeled horizontal bar chart: one row per item, each bar an inline SVG. The highest value is coral, the rest muted gray.
 * The text stays HTML so it keeps its size on phones, where the label sits above the bar. */
export function barChart(chart: Chart) {
  const max = Math.max(...chart.items.map((i) => i.value));
  const rows = chart.items
    .map((it) => {
      const pct = Math.max(1, Math.round((it.value / max) * 1000) / 10);
      const fill = it.value === max ? '#ff5a5f' : '#c9cbd1';
      return `<li class="bar"><span class="bar__label">${esc(it.label)}</span><span class="bar__track"><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect width="${pct}" height="10" rx="1.5" fill="${fill}"/></svg></span><span class="bar__value">${esc(it.text)}</span></li>`;
    })
    .join('');
  return `<figure class="barchart"><figcaption class="barchart__title">${esc(chart.title)}</figcaption><ul class="barchart__rows" role="list">${rows}</ul></figure>`;
}

/** Inserts each chart right after its section's H2, when every number it shows is written in that section. */
export function insertCharts(parts: string[], charts: Chart[] = [], where = '') {
  const done = new Set<Chart>();
  const out = parts.map((html) => {
    const { intro, sections } = sectionsOf(html);
    return (
      intro +
      sections
        .map((s) => {
          const c = charts.find((c) => !done.has(c) && textOf(c.section) === s.heading);
          if (!c) return s.html;
          const body = textOf(s.html);
          const missing = c.items.filter((i) => !body.includes(i.text));
          if (missing.length || c.items.length < 3) {
            console.warn(`[charts] ${where}: skipped "${c.title}", numbers not in "${s.heading}": ${missing.map((m) => m.text).join(', ')}`);
            done.add(c);
            return s.html;
          }
          done.add(c);
          return s.html.replace(/^(<h2\b[\s\S]*?<\/h2>)/, `$1${barChart(c)}`);
        })
        .join('')
    );
  });
  charts.filter((c) => !done.has(c)).forEach((c) => console.warn(`[charts] ${where}: no section "${c.section}"`));
  return out;
}

const METHOD = /^(how (this|the data|it) (was|were|did|is)|how i (measured|tested|checked|did this|ran|built|ran this)|method|methodology|how this report was made|about the data|about these numbers)/i;

/** The methodology section, in a collapsible "How I measured it" box. */
export function collapseMethod(parts: string[]) {
  return parts.map((html) => {
    const { intro, sections } = sectionsOf(html);
    return (
      intro +
      sections
        .map((s) =>
          METHOD.test(s.heading)
            ? `<details class="method" id="${s.id ?? 'method'}"><summary>How I measured it</summary><div class="method__body">${s.html.replace(/^<h2\b[\s\S]*?<\/h2>/, '')}</div></details>`
            : s.html,
        )
        .join('')
    );
  });
}
