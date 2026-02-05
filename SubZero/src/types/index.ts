/**
 * SubZero Type Definitions
 * All types for the subscription tracking system
 */

export interface Subscription {
  id: string;
  serviceName: string;
  monthlyCost: number;
  lastUsedDate: Date;
  billingCycle: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  status: 'active' | 'cancelled' | 'pending';
  category?: SubscriptionCategory;
  detectedFrom?: 'email' | 'notification' | 'manual';
  confidence?: number; // 0-1 confidence score from pattern matching
}

export type SubscriptionCategory =
  | 'streaming'
  | 'software'
  | 'gaming'
  | 'news'
  | 'fitness'
  | 'cloud'
  | 'productivity'
  | 'other';

export interface Transaction {
  id: string;
  source: string; // e.g., "email", "notification"
  content: string;
  date: Date;
  amount?: number;
  merchant?: string;
}

export interface ParsedReceipt {
  serviceName: string;
  amount: number;
  isRecurring: boolean;
  billingPattern: string;
  rawContent: string;
  confidence: number;
}

export interface ScanResult {
  subscriptions: Subscription[];
  totalMonthlySpend: number;
  scanDate: Date;
  sourcesScanned: string[];
}
