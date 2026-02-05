/**
 * Engine barrel export
 * On-device processing logic
 */

export {
  scanForSubscriptions,
  parseReceipt,
  isRecurringBilling,
  extractAmounts,
  detectBillingCycle,
  identifyService,
  calculateConfidence,
  normalizeToMonthlyCost,
  filterSubscriptions,
  sortSubscriptions,
} from './SubscriptionLogic';
