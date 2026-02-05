/**
 * SubZero Subscription Logic Engine
 *
 * On-device receipt parser and subscription detector.
 * Uses regex/keyword matching to identify recurring billing patterns.
 * All processing happens locally - no data leaves the device.
 */

import { Transaction, ParsedReceipt, Subscription, ScanResult } from '../types';

// Recurring billing keywords and patterns
const RECURRING_KEYWORDS = [
  'monthly',
  'annual',
  'yearly',
  'subscription',
  'recurring',
  'renew',
  'renewal',
  'auto-renew',
  'billing cycle',
  'next billing',
  'charged every',
  'per month',
  'per year',
  '/mo',
  '/yr',
  'billed monthly',
  'billed annually',
];

const BILLING_CYCLE_PATTERNS: Record<string, RegExp> = {
  weekly: /\b(week(ly)?|every\s*week|per\s*week|\/wk)\b/i,
  monthly: /\b(month(ly)?|every\s*month|per\s*month|\/mo(nth)?)\b/i,
  quarterly: /\b(quarter(ly)?|every\s*3\s*months?|per\s*quarter)\b/i,
  yearly: /\b(year(ly)?|annual(ly)?|every\s*year|per\s*year|\/yr)\b/i,
};

// Currency pattern to extract amounts
const CURRENCY_PATTERN = /\$\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/g;

// Common subscription service names
const KNOWN_SERVICES: Record<string, string> = {
  netflix: 'Netflix',
  spotify: 'Spotify',
  'apple music': 'Apple Music',
  'amazon prime': 'Amazon Prime',
  hulu: 'Hulu',
  'disney+': 'Disney+',
  'disney plus': 'Disney+',
  'hbo max': 'HBO Max',
  'youtube premium': 'YouTube Premium',
  chatgpt: 'ChatGPT Plus',
  openai: 'ChatGPT Plus',
  github: 'GitHub',
  dropbox: 'Dropbox',
  icloud: 'iCloud',
  'google one': 'Google One',
  adobe: 'Adobe Creative Cloud',
  microsoft: 'Microsoft 365',
  office: 'Microsoft 365',
  notion: 'Notion',
  slack: 'Slack',
  zoom: 'Zoom',
  gym: 'Gym Membership',
  fitness: 'Fitness Subscription',
  'new york times': 'New York Times',
  nyt: 'New York Times',
  'wall street journal': 'Wall Street Journal',
  wsj: 'Wall Street Journal',
  medium: 'Medium',
  substack: 'Substack',
  patreon: 'Patreon',
  twitch: 'Twitch',
  'xbox game pass': 'Xbox Game Pass',
  'playstation plus': 'PlayStation Plus',
  'ps plus': 'PlayStation Plus',
  'nintendo online': 'Nintendo Switch Online',
};

/**
 * Detects if a transaction contains recurring billing indicators
 */
export function isRecurringBilling(content: string): boolean {
  const lowerContent = content.toLowerCase();
  return RECURRING_KEYWORDS.some((keyword) =>
    lowerContent.includes(keyword.toLowerCase())
  );
}

/**
 * Extracts monetary amounts from text content
 */
export function extractAmounts(content: string): number[] {
  const matches = content.matchAll(CURRENCY_PATTERN);
  const amounts: number[] = [];

  for (const match of matches) {
    const amount = parseFloat(match[1].replace(',', ''));
    if (!isNaN(amount) && amount > 0) {
      amounts.push(amount);
    }
  }

  return amounts;
}

/**
 * Detects the billing cycle from content
 */
export function detectBillingCycle(
  content: string
): 'weekly' | 'monthly' | 'quarterly' | 'yearly' {
  for (const [cycle, pattern] of Object.entries(BILLING_CYCLE_PATTERNS)) {
    if (pattern.test(content)) {
      return cycle as 'weekly' | 'monthly' | 'quarterly' | 'yearly';
    }
  }
  return 'monthly'; // Default assumption
}

/**
 * Identifies known service names from content
 */
export function identifyService(content: string): string | null {
  const lowerContent = content.toLowerCase();

  for (const [keyword, serviceName] of Object.entries(KNOWN_SERVICES)) {
    if (lowerContent.includes(keyword)) {
      return serviceName;
    }
  }

  return null;
}

/**
 * Calculates confidence score based on matching patterns
 */
export function calculateConfidence(content: string): number {
  let score = 0;
  const lowerContent = content.toLowerCase();

  // Check for recurring keywords (up to 0.4)
  const keywordMatches = RECURRING_KEYWORDS.filter((k) =>
    lowerContent.includes(k.toLowerCase())
  ).length;
  score += Math.min(keywordMatches * 0.1, 0.4);

  // Check for currency amounts (up to 0.3)
  const amounts = extractAmounts(content);
  if (amounts.length > 0) score += 0.3;

  // Check for known service (0.3)
  if (identifyService(content)) score += 0.3;

  return Math.min(score, 1);
}

/**
 * Parses a single transaction to extract receipt information
 */
export function parseReceipt(transaction: Transaction): ParsedReceipt | null {
  const content = transaction.content;

  if (!isRecurringBilling(content)) {
    return null;
  }

  const amounts = extractAmounts(content);
  const serviceName = identifyService(content) || transaction.merchant || 'Unknown Service';
  const billingCycle = detectBillingCycle(content);
  const confidence = calculateConfidence(content);

  // Skip low confidence matches
  if (confidence < 0.3) {
    return null;
  }

  return {
    serviceName,
    amount: amounts[0] || 0,
    isRecurring: true,
    billingPattern: billingCycle,
    rawContent: content,
    confidence,
  };
}

/**
 * Normalizes amount to monthly cost
 */
export function normalizeToMonthlyCost(
  amount: number,
  cycle: 'weekly' | 'monthly' | 'quarterly' | 'yearly'
): number {
  switch (cycle) {
    case 'weekly':
      return amount * 4.33; // Average weeks per month
    case 'monthly':
      return amount;
    case 'quarterly':
      return amount / 3;
    case 'yearly':
      return amount / 12;
    default:
      return amount;
  }
}

/**
 * Main function: Scans transactions and identifies subscriptions
 * All processing is done locally on-device
 */
export function scanForSubscriptions(transactions: Transaction[]): ScanResult {
  const subscriptionMap = new Map<string, Subscription>();

  for (const transaction of transactions) {
    const parsed = parseReceipt(transaction);

    if (parsed) {
      const existingSubscription = subscriptionMap.get(parsed.serviceName);
      const monthlyCost = normalizeToMonthlyCost(
        parsed.amount,
        parsed.billingPattern as 'weekly' | 'monthly' | 'quarterly' | 'yearly'
      );

      // Update or create subscription entry
      if (!existingSubscription || parsed.confidence > (existingSubscription.confidence || 0)) {
        subscriptionMap.set(parsed.serviceName, {
          id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          serviceName: parsed.serviceName,
          monthlyCost: Math.round(monthlyCost * 100) / 100,
          lastUsedDate: transaction.date,
          billingCycle: parsed.billingPattern as 'weekly' | 'monthly' | 'quarterly' | 'yearly',
          status: 'active',
          detectedFrom: transaction.source as 'email' | 'notification' | 'manual',
          confidence: parsed.confidence,
        });
      }
    }
  }

  const subscriptions = Array.from(subscriptionMap.values());
  const totalMonthlySpend = subscriptions.reduce(
    (sum, sub) => sum + sub.monthlyCost,
    0
  );

  return {
    subscriptions,
    totalMonthlySpend: Math.round(totalMonthlySpend * 100) / 100,
    scanDate: new Date(),
    sourcesScanned: [...new Set(transactions.map((t) => t.source))],
  };
}

/**
 * Filters subscriptions by various criteria
 */
export function filterSubscriptions(
  subscriptions: Subscription[],
  filters: {
    minCost?: number;
    maxCost?: number;
    status?: Subscription['status'];
    category?: Subscription['category'];
    minConfidence?: number;
  }
): Subscription[] {
  return subscriptions.filter((sub) => {
    if (filters.minCost !== undefined && sub.monthlyCost < filters.minCost) return false;
    if (filters.maxCost !== undefined && sub.monthlyCost > filters.maxCost) return false;
    if (filters.status && sub.status !== filters.status) return false;
    if (filters.category && sub.category !== filters.category) return false;
    if (filters.minConfidence !== undefined && (sub.confidence || 0) < filters.minConfidence) return false;
    return true;
  });
}

/**
 * Sorts subscriptions by different criteria
 */
export function sortSubscriptions(
  subscriptions: Subscription[],
  sortBy: 'cost' | 'name' | 'lastUsed' | 'confidence',
  descending: boolean = true
): Subscription[] {
  const sorted = [...subscriptions].sort((a, b) => {
    switch (sortBy) {
      case 'cost':
        return a.monthlyCost - b.monthlyCost;
      case 'name':
        return a.serviceName.localeCompare(b.serviceName);
      case 'lastUsed':
        return new Date(a.lastUsedDate).getTime() - new Date(b.lastUsedDate).getTime();
      case 'confidence':
        return (a.confidence || 0) - (b.confidence || 0);
      default:
        return 0;
    }
  });

  return descending ? sorted.reverse() : sorted;
}
