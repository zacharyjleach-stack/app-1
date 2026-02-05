/**
 * SubZero Mock Data
 *
 * Sample email/notification data for testing the subscription scanner.
 * In production, this would be replaced with actual local data sources.
 */

import { Transaction, Subscription } from '../types';

// Mock email/notification content for testing the parser
export const mockTransactions: Transaction[] = [
  {
    id: 'tx_001',
    source: 'email',
    content: `
      Your Netflix subscription has been renewed.
      Amount charged: $15.99
      Billing cycle: Monthly
      Next billing date: March 15, 2024
      Thank you for being a Netflix member!
    `,
    date: new Date('2024-02-15'),
    amount: 15.99,
    merchant: 'Netflix',
  },
  {
    id: 'tx_002',
    source: 'email',
    content: `
      Receipt from Spotify
      Spotify Premium - Individual Plan
      $10.99/mo
      Your subscription will automatically renew on 03/01/2024.
    `,
    date: new Date('2024-02-01'),
    amount: 10.99,
    merchant: 'Spotify',
  },
  {
    id: 'tx_003',
    source: 'notification',
    content: `
      ChatGPT Plus subscription renewed
      You've been charged $20.00 for your monthly ChatGPT Plus subscription.
      Manage your subscription at openai.com
    `,
    date: new Date('2024-02-10'),
    amount: 20.00,
    merchant: 'OpenAI',
  },
  {
    id: 'tx_004',
    source: 'email',
    content: `
      Your Adobe Creative Cloud membership
      Annual Plan - Billed Monthly
      Amount: $54.99/month
      Auto-renewal is ON
      Next payment: March 5, 2024
    `,
    date: new Date('2024-02-05'),
    amount: 54.99,
    merchant: 'Adobe',
  },
  {
    id: 'tx_005',
    source: 'email',
    content: `
      iCloud+ Storage Plan
      Your 200GB iCloud+ plan ($2.99/mo) has been renewed.
      Thank you for using iCloud.
    `,
    date: new Date('2024-02-20'),
    amount: 2.99,
    merchant: 'Apple',
  },
  {
    id: 'tx_006',
    source: 'email',
    content: `
      GitHub Pro Subscription
      Thank you for your payment of $4.00.
      Your GitHub Pro subscription renews monthly.
    `,
    date: new Date('2024-02-12'),
    amount: 4.00,
    merchant: 'GitHub',
  },
  {
    id: 'tx_007',
    source: 'notification',
    content: `
      Xbox Game Pass Ultimate
      Your subscription for $16.99/month has been renewed.
      Enjoy hundreds of games on console, PC, and cloud!
    `,
    date: new Date('2024-02-08'),
    amount: 16.99,
    merchant: 'Microsoft',
  },
  {
    id: 'tx_008',
    source: 'email',
    content: `
      New York Times Digital Subscription
      Your annual subscription ($200/year) is active.
      Auto-renewing yearly.
    `,
    date: new Date('2024-01-15'),
    amount: 200.00,
    merchant: 'NYT',
  },
  {
    id: 'tx_009',
    source: 'email',
    content: `
      One-time purchase receipt
      Thank you for your purchase at Amazon.
      Order total: $49.99
      This is not a subscription.
    `,
    date: new Date('2024-02-18'),
    amount: 49.99,
    merchant: 'Amazon',
  },
  {
    id: 'tx_010',
    source: 'email',
    content: `
      Your Notion subscription
      Notion Plus plan - $10/month
      Billed monthly, auto-renewing
      Thank you for using Notion!
    `,
    date: new Date('2024-02-14'),
    amount: 10.00,
    merchant: 'Notion',
  },
];

// Pre-processed mock subscriptions for UI testing
export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub_001',
    serviceName: 'Netflix',
    monthlyCost: 15.99,
    lastUsedDate: new Date('2024-02-20'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'streaming',
    detectedFrom: 'email',
    confidence: 0.95,
  },
  {
    id: 'sub_002',
    serviceName: 'Spotify',
    monthlyCost: 10.99,
    lastUsedDate: new Date('2024-02-21'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'streaming',
    detectedFrom: 'email',
    confidence: 0.92,
  },
  {
    id: 'sub_003',
    serviceName: 'ChatGPT Plus',
    monthlyCost: 20.00,
    lastUsedDate: new Date('2024-02-19'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'software',
    detectedFrom: 'notification',
    confidence: 0.88,
  },
  {
    id: 'sub_004',
    serviceName: 'Adobe Creative Cloud',
    monthlyCost: 54.99,
    lastUsedDate: new Date('2024-01-30'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'software',
    detectedFrom: 'email',
    confidence: 0.90,
  },
  {
    id: 'sub_005',
    serviceName: 'iCloud',
    monthlyCost: 2.99,
    lastUsedDate: new Date('2024-02-21'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'cloud',
    detectedFrom: 'email',
    confidence: 0.85,
  },
  {
    id: 'sub_006',
    serviceName: 'GitHub',
    monthlyCost: 4.00,
    lastUsedDate: new Date('2024-02-21'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'software',
    detectedFrom: 'email',
    confidence: 0.87,
  },
  {
    id: 'sub_007',
    serviceName: 'Xbox Game Pass',
    monthlyCost: 16.99,
    lastUsedDate: new Date('2024-02-15'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'gaming',
    detectedFrom: 'notification',
    confidence: 0.91,
  },
  {
    id: 'sub_008',
    serviceName: 'New York Times',
    monthlyCost: 16.67, // $200/12 months
    lastUsedDate: new Date('2024-02-10'),
    billingCycle: 'yearly',
    status: 'active',
    category: 'news',
    detectedFrom: 'email',
    confidence: 0.82,
  },
  {
    id: 'sub_009',
    serviceName: 'Notion',
    monthlyCost: 10.00,
    lastUsedDate: new Date('2024-02-18'),
    billingCycle: 'monthly',
    status: 'active',
    category: 'productivity',
    detectedFrom: 'email',
    confidence: 0.89,
  },
];

// Calculate total monthly spend from mock data
export const mockTotalMonthlySpend = mockSubscriptions.reduce(
  (sum, sub) => sum + sub.monthlyCost,
  0
);
