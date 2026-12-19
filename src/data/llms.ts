// The text of /llms.txt and /llms-full.txt. Built from facts.ts and the same plan data as the pages, so prices,
// stats and who does the work here always match the pricing cards and the JSON-LD.
import {
  SITE_URL,
  EMAIL,
  PROGRAM,
  ALL_PLANS,
  REPORT,
  isReportPlan,
  hoursLine,
  HOURS_ANSWER,
  FULL_AUDIT,
  CHECK_PATH,
  ENGINES,
  AGENCY_PARTNER_PLANS,
  AGENCY_PARTNER_INTRO,
  TOP_REPORTS,
  SIZE_COMPARE,
  TERMS_LIST,
  FAQS,
  PRICING_FAQS,
  AI_CASES,
  AI_CASES_NOTE,
} from './site';
import { FACTS, FACTS_DESCRIPTION } from './facts';
import { CONTENT_PAGES, TOOLS } from './pages';
import { REPORT_HUB, REPORTS, AI_RESEARCH, MARKDOWN_PAGES, COMPETITOR_GUIDE, slugOf } from './reports';
import { GUIDES } from './guides';
import { HEADINGS, articlesUnder } from './articles';

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const url = (path: string) => `${SITE_URL}${path}`;
const pages = (kind: string) =>
  CONTENT_PAGES.filter((p) => p.kind === kind).map((p) => `- [${p.label}](${url(`/${p.slug}`)}): ${p.summary}`);
const { offers } = FACTS;

const head = () => [
  `# ${FACTS.name}`,
  '',
  `> ${FACTS.role}. ${FACTS.location.serves}`,
  '',
  FACTS_DESCRIPTION,
  '',
  '## Who does the work',
  '',
  FACTS.implementationThird[0],
  '',
  ...FACTS.implementationThird.slice(1).map((l) => `- ${l}`),
  '',
  '## Numbers',
  '',
  ...Object.values(FACTS.stats).map((s) => `- ${s.value} ${s.label}`),
  `- ${FACTS.abTesting.replace("I've", 'Carson has')}`,
  `- Results: ${url('/results')}. Clients are anonymous under NDA.`,
  '',
  `## Offers for brands (full pricing: ${url('/pricing')})`,
  '',
  // The three Close the Gap plans, then the AI Shelf Report plans, from the same plan data as the cards.
  ...ALL_PLANS.map(
    (z) =>
      `- **${z.name}** (${url(isReportPlan(z) ? REPORT.path : PROGRAM.path)}): ${usd(z.monthly)} a month, month to month, cancel with 30 days written notice. ${z.terms}${z.hours ? ` ${hoursLine(z)}` : ''}${z.six ? ` Also available for up to 6 product categories at ${usd(z.six.monthly)} a month.` : ''} ${z.fit}. ${z.tagline} ${z.desc} Includes: ${z.items.join('; ')}.${z.more ? ` ${z.more}` : ''}`,
  ),
  `- **${offers.audit.name}** (${url(FULL_AUDIT.path)}): ${usd(offers.audit.price)} one time. ${offers.audit.fit}. ${FULL_AUDIT.summary} ${FULL_AUDIT.timing} ${FULL_AUDIT.walkthrough}`,
  `- **Gap report** (${url(CHECK_PATH)}): takes about a minute, no login. Shows how often ChatGPT recommends a Shopify store against a top competitor, how accurately it describes the brand, whether AI crawlers can reach the store, and what its top product pages tell AI.`,
  '',
  `Every plan is month to month. Cancel any time with 30 days written notice. ${HOURS_ANSWER} ${PROGRAM.guaranteeAll} ${PROGRAM.upgrade}`,
  '',
  `Contact: ${EMAIL}. Start any offer online at ${url('/pricing')}, or email with questions.`,
  '',
];

const body = () => [
  '## The two places a Shopify store loses sales, and how Carson fixes both',
  '',
  ...ENGINES.map((e) => `- **${e.tag}: ${e.title.replace(/\.$/, '')}.** ${e.text} More: ${url(e.link.href)}`),
  '',
  '## Partner pricing for agencies',
  '',
  AGENCY_PARTNER_INTRO,
  '',
  ...AGENCY_PARTNER_PLANS.map((p) => `- **${p.name}**: ${p.summary}`),
  '',
  '## Main pages',
  '',
  `- [Home](${url('/')}): The two places a Shopify store loses sales, how Carson fixes both, proof, the plans and FAQ.`,
  `- [Close the Gap](${url(PROGRAM.path)}): The main offer. The three monthly plans, how the work runs, the month 1 guarantee and the FAQ.`,
  `- [Pricing](${url('/pricing')}): Fix the Leaks, Boost Sales and Maximize Sales, the AI Shelf Report plans, the Full Store Audit, the gap report, and fit and terms.`,
  `- [Conversion rate optimization](${url('/shopify-conversion-optimization')}): Finding and fixing what stops Shopify visitors from buying, then testing what lifts sales.`,
  `- [AI search optimization](${url('/ai-search')}): How AI decides what to recommend, the work on the site, the outside sources AI relies on, and how it is measured.`,
  `- [Shopify structured data](${url('/shopify-structured-data')}): Hand coded JSON-LD built into the theme, so ChatGPT, Gemini and Google read products, prices and reviews correctly.`,
  `- [AI Shelf Report](${url(REPORT.path)}): The weekly report on where a brand stands in ChatGPT, Gemini and Google AI Mode against its competitors, with or without a weekly fix list.`,
  `- [Full Store Audit](${url(FULL_AUDIT.path)}): A one time conversion audit of every page, cart and checkout, email flows, analytics and subscriptions.`,
  `- [Gap report](${url(CHECK_PATH)}): Whether ChatGPT recommends your brand or your top competitor. Takes about a minute, no login.`,
  `- [Results](${url('/results')}): AI search results first, then conversion, testing, subscriptions, email and more.`,
  `- [About Carson Cobb](${url('/about')}): What Carson does, how he works, the numbers and his background.`,
  `- [For agencies](${url('/agencies')}): White label CRO and AI search implementation for agencies with Shopify clients.`,
  `- [Research reports](${url('/reports')}): ${REPORT_HUB.frontmatter.description}`,
  '',
  '## By product area (examples; Carson works with Shopify brands in every product category)',
  '',
  ...pages('industry'),
  `- [Every other product area](${url('/ai-search')}): AI search and conversion work the same way for Shopify brands in every product area.`,
  '',
  '## Start here: top research and the main guide',
  '',
  ...[COMPETITOR_GUIDE.slice(1), ...TOP_REPORTS].map((slug) => {
    const p = [...MARKDOWN_PAGES, ...GUIDES].find((m) => slugOf(m) === slug)!;
    return `- [${p.frontmatter.h1}](${url(`/${slug}`)}): ${p.frontmatter.answer ?? p.frontmatter.description}`;
  }),
  '',
  '## Other services',
  '',
  ...CONTENT_PAGES.filter(
    (p) => p.kind === 'service' && !['ai-search', 'shopify-conversion-optimization', 'shopify-structured-data'].includes(p.slug),
  ).map((p) => `- [${p.label}](${url(`/${p.slug}`)}): ${p.summary}`),
  '',
  '## AI search research',
  '',
  ...AI_RESEARCH.map((r) => `- [${r.frontmatter.h1}](${url(`/${slugOf(r)}`)}): ${r.frontmatter.description}`),
  '',
  '## Reports',
  '',
  `- [All reports](${url('/reports')}): ${REPORT_HUB.frontmatter.description}`,
  ...REPORTS.filter((r) => !AI_RESEARCH.includes(r)).map(
    (r) => `- [${r.frontmatter.h1}](${url(`/${slugOf(r)}`)}): ${r.frontmatter.description}`,
  ),
  '',
  // The guides and comparisons (src/content/articles), under the same headings as /reports.
  ...HEADINGS.flatMap((h) => {
    const list = articlesUnder(h);
    return list.length
      ? [`## ${h}`, '', ...list.map((a) => `- [${a.frontmatter.h1}](${url(a.frontmatter.slug)}): ${a.frontmatter.meta_description}`), '']
      : [];
  }),
  '## Guides',
  '',
  `- [All guides](${url('/guides')}): Plain answers to the questions founders ask about ChatGPT, Google AI and their Shopify store.`,
  ...GUIDES.map((g) => `- [${g.frontmatter.h1}](${url(`/${slugOf(g)}`)}): ${g.frontmatter.description}`),
  ...pages('guide'),
  '',
  '## Tools',
  '',
  `- [All tools](${url('/tools')}): The gap report plus subscription, free shipping and revenue calculators for Shopify brands.`,
  ...TOOLS.map((t) => `- [${t.name}](${url(`/tools/${t.slug}`)}): ${t.summary}`),
  '',
];

export const llmsText = () => [...head(), ...body()].join('\n');

// The full version adds the plan detail, the published case studies and every pricing and homepage FAQ answer.
export const llmsFullText = () => {
  const seen = new Set<string>();
  const faqs = [...FAQS, ...PRICING_FAQS, ...TERMS_LIST].filter((f) => !seen.has(f.q) && seen.add(f.q));
  return [
    ...head(),
    `## ${PROGRAM.name}: how the work runs`,
    '',
    ...PROGRAM.months.flatMap((m) => [`### ${m.when}: ${m.title}`, '', ...m.items.map((i) => `- ${i}`), '']),
    `### ${PROGRAM.always.title}`,
    '',
    ...PROGRAM.always.items.map((i) => `- ${i}`),
    '',
    PROGRAM.after,
    '',
    `### ${SIZE_COMPARE.title}`,
    '',
    `| | ${ALL_PLANS.map((z) => z.name).join(' | ')} |`,
    `| --- |${ALL_PLANS.map(() => ' --- |').join('')}`,
    ...SIZE_COMPARE.rows.map((r) => `| ${r.join(' | ')} |`),
    '',
    '## Case studies (anonymous)',
    '',
    ...AI_CASES.map((c) => `- **${c.stat} ${c.statLabel}** (${c.tag}). ${c.title} Before: ${c.before} After: ${c.after}`),
    '',
    AI_CASES_NOTE,
    '',
    '## FAQ',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    ...body(),
  ].join('\n');
};
