// Fails the build if any "[" (placeholder text) is left in the built pages.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');

const files = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? files(p) : [p];
  });

// Brackets that are meant to be there: question templates quoted word for word in a report's method
// or in its steps for readers to try.
const ALLOWED = [
  /\[product\] from \[brand\] cost on \[brand\]/g,
  /how much does \[your product\] cost/g,
  /\[your product\] vs(?=[”"])/g,
  // Brand name questions quoted as templates in the Australian skincare and ChatGPT ads reports.
  /\[(your )?brand\] (worth it|alternatives)/g,
];

let hits = 0;
for (const file of files(DIST)) {
  if (path.extname(file) !== '.html') continue;
  // JSON-LD and inline scripts legitimately contain brackets, so only check page text.
  const text = fs
    .readFileSync(file, 'utf8')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(new RegExp(ALLOWED.map((r) => r.source).join('|'), 'g'), '');
  for (const m of text.match(/\[[^<\n]{0,60}/g) ?? []) {
    hits++;
    console.error(`${path.relative(DIST, file)}: ${m}`);
  }
}

if (hits) {
  console.error(`\nFound ${hits} "[" placeholder(s) in dist/. Replace them before launch.`);
  process.exit(1);
}
console.log('Placeholder check passed: no "[" in dist/.');
