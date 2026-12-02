// Payment links for the "Continue to payment" button on /start.
//
// Paste each Stripe Payment Link over its placeholder value. A link that still starts with PAYMENT_LINK_
// is treated as missing, and the button falls back to an email to carson@carsoncobb.com instead.
//
// In Stripe, set each link's "After payment" redirect to:
//   Focus links:             https://www.carsoncobb.com/welcome?offer=focus
//   Full links:              https://www.carsoncobb.com/welcome?offer=full
//   Full Store Audit link:   https://www.carsoncobb.com/welcome?offer=full-store-audit
//   AI Shelf Report:         https://www.carsoncobb.com/welcome?offer=ai-shelf-report
//   AI Shelf Report + Fixes: https://www.carsoncobb.com/welcome?offer=ai-shelf-report-fixes
//   Focus, 6 categories:                   https://www.carsoncobb.com/welcome?offer=focus-6
//   AI Shelf Report, 6 categories:         https://www.carsoncobb.com/welcome?offer=ai-shelf-report-6
//   AI Shelf Report + Fixes, 6 categories: https://www.carsoncobb.com/welcome?offer=ai-shelf-report-fixes-6

export const PAYMENT_LINKS = {
  // Close the Gap: Focus
  focus: 'https://buy.stripe.com/eVq5kC22C1jvaWH7iaawo0a', // $2,500/month, month to month

  // Close the Gap: Full
  full: 'https://buy.stripe.com/00waEWbDc6DP6Grbyqawo09', // $5,000/month, month to month

  // Full Store Audit
  fullStoreAudit: 'https://buy.stripe.com/6oU9AS6iS8LX6Gr5a2awo08', // $1,997 one time

  // AI Shelf Report: paste the Stripe Payment Link over PAYMENT_LINK_AI_SHELF_REPORT
  aiShelfReport: 'https://buy.stripe.com/eVq14m36G5zLfcXcCuawo0b', // $1,000/month, month to month

  // AI Shelf Report + Fixes: paste the Stripe Payment Link over PAYMENT_LINK_AI_SHELF_REPORT_FIXES
  aiShelfReportFixes: 'https://buy.stripe.com/5kQbJ0bDc5zL8OzcCuawo0c', // $1,500/month, month to month

  // The 6 category versions: paste each Stripe Payment Link over its placeholder.
  aiShelfReport6: 'PAYMENT_LINK_AI_SHELF_REPORT_6', // $1,500/month, month to month
  aiShelfReportFixes6: 'PAYMENT_LINK_AI_SHELF_REPORT_FIXES_6', // $2,000/month, month to month
  focus6: 'PAYMENT_LINK_FOCUS_6', // $3,500/month, month to month
} as const;

// The email subject while a link is still a placeholder. Offers not listed here use "Start <offer name>".
const FALLBACK_SUBJECTS: Partial<Record<keyof typeof PAYMENT_LINKS, string>> = {
  aiShelfReport: 'Starting the AI Shelf Report',
  aiShelfReportFixes: 'Starting the AI Shelf Report + Fixes',
  aiShelfReport6: 'Starting the AI Shelf Report, 6 categories',
  aiShelfReportFixes6: 'Starting the AI Shelf Report + Fixes, 6 categories',
  focus6: 'Starting Close the Gap: Focus, 6 categories',
};

export type PaymentKey = keyof typeof PAYMENT_LINKS;

/** The real link, or a mailto that starts the offer by email while the link is still a placeholder. */
export function paymentHref(key: PaymentKey, offerName: string): string {
  const link = PAYMENT_LINKS[key].trim();
  if (/^https:\/\//.test(link)) return link;
  return `mailto:carson@carsoncobb.com?subject=${encodeURIComponent(FALLBACK_SUBJECTS[key] ?? `Start ${offerName}`)}`;
}
