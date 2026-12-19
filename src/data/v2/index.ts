// Per page data for the v2 layout: the service and product area pages (src/data/v2/pages/<slug>.json) and the
// reports (src/data/v2/reports/<file>.json). Every number in these files comes from the page's own copy or /results.
export type ServiceData = {
  heroSub: string;
  heroStat: { big: string; small: string };
  fixIntro?: string;
  fixes: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  stats: { big: string; small: string }[];
  caseNote: { tag?: string; found: string; fixed: string; result: string };
  links?: { text: string; href: string }[];
  /** A titled list of guides this page is the hub for. Each link uses that page's own title. */
  guides?: { title: string; pages: string[] };
};
export type IndustryData = {
  question: string;
  tiles: { big: string; text: string; href?: string }[];
  introLinks: { text: string; href: string }[];
  foundSection: string;
  introStarts: string;
};
export type Chart = { section: string; title: string; unit: string; items: { label: string; value: number; text: string }[] };
export type ReportData = { findings: { big: string; small: string }[]; charts?: Chart[] };

const base = (p: string) => p.split('/').pop()!.replace(/\.json$/, '');
const pages = import.meta.glob<{ default: unknown }>('./pages/*.json', { eager: true });
const reports = import.meta.glob<{ default: ReportData }>('./reports/*.json', { eager: true });

export const serviceData = (slug: string) => {
  const hit = Object.entries(pages).find(([p]) => base(p) === slug);
  const d = hit?.[1].default as ServiceData | undefined;
  return d && 'fixes' in d ? d : undefined;
};
export const industryData = (slug: string) => {
  const hit = Object.entries(pages).find(([p]) => base(p) === slug);
  const d = hit?.[1].default as IndustryData | undefined;
  return d && 'tiles' in d ? d : undefined;
};
/** A report's data, by its slug ("reports/x") or markdown file name */
export const reportData = (key: string) => {
  const k = key.replace(/^reports\//, '');
  return Object.entries(reports).find(([p]) => base(p) === k)?.[1].default;
};
