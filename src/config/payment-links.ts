// Payment links for the "Continue to payment" button on /start.
//
// Paste each Stripe Payment Link over its placeholder value. A link that still starts with PAYMENT_LINK_
// is treated as missing, and the button falls back to an email to carson@carsoncobb.com instead.
//
// In Stripe, set each link's "After payment" redirect to:
//   Fix the Leaks:           https://www.carsoncobb.com/welcome?offer=fix-the-leaks
//   Boost Sales:             https://www.carsoncobb.com/welcome?offer=boost-sales
//   Maximize Sales:          https://www.carsoncobb.com/welcome?offer=maximize-sales
//   Full Store Audit link:   https://www.carsoncobb.com/welcome?offer=full-store-audit
//   AI Shelf Report:         https://www.carsoncobb.com/welcome?offer=ai-shelf-report
//   AI Shelf Report + Fixes: https://www.carsoncobb.com/welcome?offer=ai-shelf-report-fixes
//   AI Shelf Report, 6 categories:         https://www.carsoncobb.com/welcome?offer=ai-shelf-report-6
//   AI Shelf Report + Fixes, 6 categories: https://www.carsoncobb.com/welcome?offer=ai-shelf-report-fixes-6
//   Quick Conversion Audit:  https://www.carsoncobb.com/welcome?offer=quick-conversion-audit
//
// The Quick Conversion Audit link is a one time $300 payment with two custom fields, the same way the other links
// collect the store at checkout: "Store URL" (text, required) and "Best seller product URL" (text, optional).
// Stripe keeps both on the payment, so they show in the payment's details in the dashboard.

// The Quick Conversion Audit takes 10 orders a round. Set this to false when they're taken: /quick-conversion-audit
// and /start?offer=quick-conversion-audit then show the sold out line and an email link instead of Start now.
export const QUICK_AUDIT_OPEN = true;

export const PAYMENT_LINKS = {
  // Close the Gap, three plans, month to month
  fixTheLeaks: 'https://buy.stripe.com/7sYdR8dLkaU5gh16e6awo0k', // $1,500/month
  boostSales: 'https://buy.stripe.com/eVq5kC22C1jvaWH7iaawo0a', // $2,500/month
  maximizeSales: 'https://buy.stripe.com/00waEWbDc6DP6Grbyqawo09', // $5,000/month

  // Full Store Audit
  fullStoreAudit: 'https://buy.stripe.com/6oU9AS6iS8LX6Gr5a2awo08', // $1,997 one time

  // Quick Conversion Audit: paste the Stripe Payment Link over PAYMENT_LINK_QUICK_CONVERSION_AUDIT
  quickConversionAudit: 'PAYMENT_LINK_QUICK_CONVERSION_AUDIT', // $300 one time

  // AI Shelf Report: paste the Stripe Payment Link over PAYMENT_LINK_AI_SHELF_REPORT
  aiShelfReport: 'https://buy.stripe.com/00w5kCcHg8LX3uf9qiawo0g', // $750/month, month to month

  // AI Shelf Report + Fixes: paste the Stripe Payment Link over PAYMENT_LINK_AI_SHELF_REPORT_FIXES
  aiShelfReportFixes: 'https://buy.stripe.com/8x2eVc6iS8LX6Grbyqawo0i', // $1,000/month, month to month

  // The 6 category versions.
  aiShelfReport6: 'https://buy.stripe.com/5kQ5kC5eO2nzc0LcCuawo0h', // $1,250/month, month to month
  aiShelfReportFixes6: 'https://buy.stripe.com/4gM4gy36GbY9d4P9qiawo0j', // $1,500/month, month to month
} as const;

// The email subject while a link is still a placeholder. Offers not listed here use "Start <offer name>".
const FALLBACK_SUBJECTS: Partial<Record<keyof typeof PAYMENT_LINKS, string>> = {
  aiShelfReport: 'Starting the AI Shelf Report',
  aiShelfReportFixes: 'Starting the AI Shelf Report + Fixes',
  aiShelfReport6: 'Starting the AI Shelf Report, 6 categories',
  aiShelfReportFixes6: 'Starting the AI Shelf Report + Fixes, 6 categories',
  quickConversionAudit: 'Quick Conversion Audit',
};

// The email body while a link is still a placeholder, for offers that need details to start.
const FALLBACK_BODIES: Partial<Record<keyof typeof PAYMENT_LINKS, string>> = {
  quickConversionAudit: "I'd like the Quick Conversion Audit.\n\nStore URL:\nBest seller product URL (optional):\n",
};

// Retired offer keys that are still in emails and messages already sent, and the plan each one opens now.
// Used by /start and /welcome. Both pages also accept the key with "close-the-gap-" in front.
export const OFFER_ALIASES: Record<string, string> = {
  focus: 'boost-sales',
  full: 'maximize-sales',
};

export type PaymentKey = keyof typeof PAYMENT_LINKS;

/** The real link, or a mailto that starts the offer by email while the link is still a placeholder. */
export function paymentHref(key: PaymentKey, offerName: string): string {
  const link = PAYMENT_LINKS[key].trim();
  if (/^https:\/\//.test(link)) return link;
  const body = FALLBACK_BODIES[key];
  return `mailto:carson@carsoncobb.com?subject=${encodeURIComponent(FALLBACK_SUBJECTS[key] ?? `Start ${offerName}`)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
}
