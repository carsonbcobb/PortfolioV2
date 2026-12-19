// Fails the build if any banned term appears anywhere in the built site.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const BANNED = [
  // AEO, AI search, LLM and AI platform names are allowed since the AI search and CRO repositioning (Nov 2026).
  // No client brand names and no old audit price. Audits themselves are now offered (Ways to work together).
  /\bGEM\b/i,
  // Retired plans, hourly terms, and positioning (Round 3).
  /Essentials/,
  /Full Ownership/,
  // $1,500, $2,500 and $5,000 are the Close the Gap prices (Fix the Leaks, Boost Sales, Maximize Sales, Dec 7, 2026).
  // $1,000 and $1,500 are allowed again: the AI Shelf Report prices (offer ladder, Dec 1, 2026).
  // The old Close the Gap tiers, their 6 category price and its Stripe link (retired Dec 7, 2026).
  /Close the Gap: (Focus|Full)\b/,
  /\b([Oo]n|[Ii]n|[Ff]or) (Focus|Full)\b(?! Store| service)/,
  /\bFull and Focus\b/,
  /\$3,500\b/,
  /close-the-gap-(focus|full)/,
  /offer=(focus|full)\b(?!-store)/,
  /8x26oG7mW6DPe8T5a2awo0f/,
  // The gap report promises no video or follow up, and has one name (Dec 8, 2026).
  /gap video/i,
  /video of (your|the) full gap/i,
  /\$50K a month or more/,
  /AI Visibility Check/,
  /30 day fix list/i,
  /30\+(<\/strong>)? sites optimized/i,
  /30 days notice/i,
  // $750, $1,000 and $1,250 are allowed: the AI Shelf Report prices after the Dec 2026 price change ($750 and
  // $1,250 for the report, $1,000 for + Fixes). $1,250 used to be the old audit price; it is a real price now.
  // Retired offers (Close the Gap repositioning, Nov 18, 2026): the audit, the Build and the retainers.
  /AI Search and Conversion Audit/i,
  /AI Search and Visibility Audit/i,
  /\$4,500/,
  /\$7,500\/mo/,
  /\b(Core|Growth|Full|Dedicated) retainer/,
  /Builds? a month/,
  /\bfree (AI Visibility )?check\b/i,
  /free AI Visibility Check/i,
  /hours per month/i,
  /whole team/i,
  /Store Operator/i,
  // Extra Close the Gap work is $125 an hour, stated only in the hours line (Dec 7, 2026). Plans are never sold by the hour.
  /hour block/i,
  /\bhourly\b/i,
  /per hour/i,
  /\/hr\b/,
  // No calls (close without calls, Nov 19, 2026): buyers go from the gap report to paying online.
  /intro call/i,
  /book a call/i,
  /book an intro/i,
  /book the audit/i,
  /20 minute/i,
  /calendar\.app\.google/,
  /calendar\.google\.com\/calendar\/appointments/,
  /AI search audits/i,
  // AI visibility and accuracy fixes (Nov 25, 2026): facts the engines were quoting that are no longer true.
  // The one source of truth is src/data/facts.ts.
  /numbers are real/i,
  /results are real/i,
  /\$3,000\b/,
  /\$7,000\b/,
  /500\+ A\/B/i,
  /\b(three|3) month (program|sprint|minimum|commitment)/i,
  /\bsprint\b/i,
  /full store management/i,
  /\bNovi\b/,
  /\bMexico\b/,
  /AI search and conversion specialist/i,
  // Plan copy (Nov 27, 2026): no old scopes, handoff wording or retired report cadences.
  /up to 5 product categories/i,
  /tracked against up to/i,
  /ready (for your team )?to ship/i,
  /every week or two/i,
  /model watch/i,
  /share of voice/i,
  /AEO audits?/i,
  /pay upfront/i,
  /minimum commitment/i,
];
// Pages where one banned term is allowed on purpose. /about names Carson's in house roles, Gem among them,
// as he asked on November 14, 2026. Everywhere else it stays banned.
const ALLOWED = new Map([
  [/\bGEM\b/i.source, ['about.html']],
  // $3,000 appears only as market rates: other providers in two reports, and what an agency retainer costs in the home FAQ.
  [/\$3,000\b/.source, ['reports/who-ai-recommends-ai-search-agencies-shopify-2026.html', 'reports/which-agency-ai-recommends-international-brands-us-2026.html', 'index.html']],
  // Market rates and vendor terms quoted for other providers, never for Carson's own plans (December 18, 2026).
  [/\$3,500\b/.source, ['shopify-cro-cost.html']],
  [/\bhourly\b/i.source, ['shopify-cro-cost.html', 'shopify-developer-rates.html']],
  [/per hour/i.source, ['shopify-cro-cost.html', 'shopify-developer-rates.html']],
  [/\b(three|3) month (program|sprint|minimum|commitment)/i.source, ['intelligems-vs-shoplift.html']],
]);
const TEXT_EXT = new Set(['.html', '.xml', '.txt', '.json', '.js', '.css', '.svg', '.webmanifest']);

const files = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? files(p) : [p];
  });

let hits = 0;
for (const file of files(DIST)) {
  if (!TEXT_EXT.has(path.extname(file))) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const re of BANNED) {
    if (ALLOWED.get(re.source)?.includes(path.relative(DIST, file))) continue;
    const m = text.match(new RegExp(re.source, re.flags + 'g'));
    if (m) {
      hits += m.length;
      console.error(`${path.relative(DIST, file)}: ${m.length} × "${m[0]}"`);
    }
  }
}

if (hits) {
  console.error(`\nFound ${hits} banned term(s) in dist/.`);
  process.exit(1);
}
console.log('Banned-term check passed: 0 results in dist/.');
