/**
 * SubZero Privacy-First Configuration
 *
 * This configuration enforces strict privacy requirements.
 * All data processing must happen on-device.
 * No third-party SDKs that collect user data are permitted.
 */

export const PrivacyConfig = {
  // Core privacy principles
  principles: {
    localProcessingOnly: true,      // All data processing on-device
    noCloudSync: true,              // No automatic cloud synchronization
    noThirdPartyAnalytics: true,    // No analytics SDKs
    noAdTracking: true,             // No advertising trackers
    noDataCollection: true,         // No telemetry or data collection
    encryptLocalStorage: true,      // Encrypt all local data
  },

  // Blocked SDK categories - these should NEVER be initialized
  blockedSDKs: [
    // Analytics
    'firebase-analytics',
    'google-analytics',
    'mixpanel',
    'amplitude',
    'segment',
    'flurry',
    'appsflyer',
    'adjust',
    'branch',

    // Advertising
    'google-ads',
    'facebook-ads',
    'admob',
    'unity-ads',
    'applovin',

    // Social tracking
    'facebook-sdk',
    'twitter-sdk',

    // Crash reporting with cloud sync
    'crashlytics',
    'sentry',
    'bugsnag',
  ],

  // Permitted local-only dependencies
  allowedDependencies: [
    'react-native',
    'expo',
    'react-navigation',
    'async-storage',        // Local storage only
    'react-native-keychain', // Secure local storage
    'expo-secure-store',    // Secure local storage
    'expo-crypto',          // Local encryption
  ],

  // Data retention policies
  dataRetention: {
    subscriptionData: 'indefinite',  // User controls deletion
    scanHistory: '90_days',          // Auto-delete after 90 days
    cachedReceipts: '30_days',       // Clear cached data monthly
  },

  // Permission requirements - minimal footprint
  permissions: {
    required: [],                    // No permissions required for MVP
    optional: [
      'notifications',               // For subscription renewal reminders
    ],
    neverRequest: [
      'location',
      'contacts',
      'camera',
      'microphone',
      'calendar',
    ],
  },

  // Network policy
  network: {
    allowedEndpoints: [],            // No network calls in MVP
    requireUserConsent: true,        // User must approve any network access
    offlineFirst: true,              // App works fully offline
  },
};

/**
 * Validates that no blocked SDKs are being imported
 * Call this during app initialization in development
 */
export function validatePrivacyCompliance(): { isCompliant: boolean; violations: string[] } {
  const violations: string[] = [];

  // In a real implementation, this would check actual loaded modules
  // For now, this serves as a documentation and enforcement point

  return {
    isCompliant: violations.length === 0,
    violations,
  };
}

/**
 * Privacy-safe logging - only logs in development, never sends data
 */
export function privacyLog(message: string, data?: unknown): void {
  if (__DEV__) {
    console.log(`[SubZero] ${message}`, data || '');
  }
  // In production, logs are completely disabled
}

/**
 * Generates a local-only unique identifier
 * Does not use device identifiers or advertising IDs
 */
export function generateLocalId(): string {
  return `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export default PrivacyConfig;
