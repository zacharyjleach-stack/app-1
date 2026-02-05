/**
 * SubZero - Privacy-First Subscription Tracker
 *
 * Helps users identify and cancel unwanted subscriptions
 * by scanning local data. All processing happens on-device.
 */

import React, { useEffect } from 'react';
import { SubscriptionVault } from './src/ui/screens';
import { validatePrivacyCompliance, privacyLog } from './src/config/PrivacyFirst';

export default function App() {
  useEffect(() => {
    // Validate privacy compliance on app start
    const compliance = validatePrivacyCompliance();

    if (compliance.isCompliant) {
      privacyLog('Privacy compliance validated - all systems local');
    } else {
      privacyLog('Privacy violations detected', compliance.violations);
    }
  }, []);

  return <SubscriptionVault />;
}
