// Writes hosting/amplify-headers.yml: one rule per report with data files, so every CSV under /data/reports/<slug>/
// answers with a canonical Link header pointing at its report. Search engines then credit the report, not the raw file,
// and the CSVs stay crawlable. Built from each report's dataFiles frontmatter, so a new report gets its rule on the next
// run. Apply with `aws amplify update-app --custom-headers` (see hosting/README.md).
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://www.carsoncobb.com';
const DIR = 'src/content/reports';

const reports = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith('.md'))
  .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
  .map((src) => ({
    slug: src.match(/^slug: "\/(reports\/[^"]+)"$/m)?.[1],
    files: [...src.matchAll(/^\s+- path: "(\/data\/reports\/[^"]+\.csv)"$/gm)].map((m) => m[1]),
  }))
  .filter((r) => r.slug && r.files.length)
  .sort((a, b) => a.slug.localeCompare(b.slug));

const rules = reports.map(({ slug, files }) => {
  const dirs = [...new Set(files.map((f) => path.posix.dirname(f)))];
  if (dirs.length !== 1) throw new Error(`/${slug} lists data files in more than one folder: ${dirs.join(', ')}`);
  for (const f of files) {
    if (!fs.existsSync(path.join('public', f))) throw new Error(`/${slug} lists ${f}, which is not in public/`);
  }
  return [`  - pattern: '${dirs[0]}/*.csv'`, '    headers:', `      - key: 'Link'`, `        value: '<${SITE}/${slug}>; rel="canonical"'`].join('\n');
});

// Sample files under /samples/ (the AI Shelf Report and + Fixes sample PDFs and their previews) stay out of search, so they never compete with the
// page that links them.
const noindex = [`  - pattern: '/samples/*'`, '    headers:', `      - key: 'X-Robots-Tag'`, `        value: 'noindex'`].join('\n');

fs.writeFileSync('hosting/amplify-headers.yml', `customHeaders:\n${[...rules, noindex].join('\n')}\n`);
console.log(`Wrote ${rules.length} CSV canonical header rules and the /samples/ noindex rule.`);
