/**
 * Subscription Vault Screen
 *
 * Main dashboard showing all detected subscriptions with total spend.
 * High-contrast, clean design following the Cold/Tech aesthetic.
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Subscription } from '../../types';
import { mockSubscriptions, mockTransactions } from '../../data/mockData';
import { scanForSubscriptions, sortSubscriptions } from '../../engine/SubscriptionLogic';
import { SubscriptionCard } from '../components/SubscriptionCard';
import Theme from '../../theme/Theme';
import { validatePrivacyCompliance, privacyLog } from '../../config/PrivacyFirst';

type SortOption = 'cost' | 'name' | 'lastUsed';

export const SubscriptionVault: React.FC = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [totalSpend, setTotalSpend] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('cost');

  // Initialize with mock data and validate privacy compliance
  useEffect(() => {
    const compliance = validatePrivacyCompliance();
    if (!compliance.isCompliant) {
      privacyLog('Privacy violations detected:', compliance.violations);
    }

    // Demonstrate the scanner with mock data
    const scanResult = scanForSubscriptions(mockTransactions);
    privacyLog('Scan completed', { count: scanResult.subscriptions.length });

    // Use pre-processed mock data for cleaner demo
    loadSubscriptions();
  }, []);

  const loadSubscriptions = useCallback(() => {
    const sorted = sortSubscriptions(mockSubscriptions, sortBy);
    setSubscriptions(sorted);

    const total = mockSubscriptions
      .filter((sub) => sub.status === 'active')
      .reduce((sum, sub) => sum + sub.monthlyCost, 0);
    setTotalSpend(total);
  }, [sortBy]);

  useEffect(() => {
    loadSubscriptions();
  }, [loadSubscriptions]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    privacyLog('Refreshing subscription data (local only)');

    // Simulate local scan
    setTimeout(() => {
      loadSubscriptions();
      setIsRefreshing(false);
    }, 1000);
  }, [loadSubscriptions]);

  const handleCancel = useCallback((id: string) => {
    const subscription = subscriptions.find((s) => s.id === id);
    if (!subscription) return;

    Alert.alert(
      'Cancel Subscription',
      `Are you sure you want to mark ${subscription.serviceName} as cancelled?\n\nNote: This app helps you track subscriptions. You'll need to cancel directly with ${subscription.serviceName}.`,
      [
        { text: 'Keep Active', style: 'cancel' },
        {
          text: 'Mark Cancelled',
          style: 'destructive',
          onPress: () => {
            setSubscriptions((prev) =>
              prev.map((sub) =>
                sub.id === id ? { ...sub, status: 'cancelled' } : sub
              )
            );
            // Update total spend
            setTotalSpend((prev) => prev - subscription.monthlyCost);
            privacyLog('Subscription marked as cancelled', { serviceName: subscription.serviceName });
          },
        },
      ]
    );
  }, [subscriptions]);

  const handleSort = useCallback((option: SortOption) => {
    setSortBy(option);
  }, []);

  const renderHeader = () => (
    <View style={styles.header}>
      {/* Title section */}
      <View style={styles.titleSection}>
        <Text style={styles.title}>SubZero</Text>
        <Text style={styles.subtitle}>Subscription Vault</Text>
      </View>

      {/* Total spend card */}
      <View style={styles.totalCard}>
        <View style={styles.totalGlow} />
        <Text style={styles.totalLabel}>Monthly Spend</Text>
        <Text style={styles.totalAmount}>${totalSpend.toFixed(2)}</Text>
        <Text style={styles.totalSubtext}>
          {subscriptions.filter((s) => s.status === 'active').length} active subscriptions
        </Text>
      </View>

      {/* Sort options */}
      <View style={styles.sortSection}>
        <Text style={styles.sortLabel}>Sort by:</Text>
        <View style={styles.sortButtons}>
          {(['cost', 'name', 'lastUsed'] as SortOption[]).map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.sortButton,
                sortBy === option && styles.sortButtonActive,
              ]}
              onPress={() => handleSort(option)}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  sortBy === option && styles.sortButtonTextActive,
                ]}
              >
                {option === 'lastUsed' ? 'Recent' : option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Privacy badge */}
      <View style={styles.privacyBadge}>
        <View style={styles.privacyDot} />
        <Text style={styles.privacyText}>All data processed locally</Text>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>No Subscriptions Found</Text>
      <Text style={styles.emptyText}>
        Pull down to scan for subscriptions in your local data.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Theme.colors.background.primary} />

      <FlatList
        data={subscriptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SubscriptionCard subscription={item} onCancel={handleCancel} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={Theme.colors.primary.main}
            colors={[Theme.colors.primary.main]}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background.primary,
  },
  listContent: {
    paddingBottom: Theme.spacing.xxl,
  },
  header: {
    padding: Theme.spacing.lg,
    paddingTop: Theme.spacing.xl,
  },
  titleSection: {
    marginBottom: Theme.spacing.lg,
  },
  title: {
    fontSize: Theme.typography.fontSize.xxxl,
    fontWeight: Theme.typography.fontWeight.bold,
    color: Theme.colors.primary.main,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: Theme.typography.fontSize.lg,
    color: Theme.colors.text.secondary,
    marginTop: Theme.spacing.xs,
  },
  totalCard: {
    backgroundColor: Theme.colors.surface.card,
    borderRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.xl,
    marginBottom: Theme.spacing.lg,
    borderWidth: 1,
    borderColor: Theme.colors.primary.dark,
    overflow: 'hidden',
    ...Theme.shadows.glow,
  },
  totalGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Theme.colors.accent.glow,
    opacity: 0.5,
  },
  totalLabel: {
    fontSize: Theme.typography.fontSize.md,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.xs,
  },
  totalAmount: {
    fontSize: Theme.typography.fontSize.display,
    fontWeight: Theme.typography.fontWeight.bold,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.xs,
  },
  totalSubtext: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.tertiary,
  },
  sortSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  sortLabel: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.secondary,
    marginRight: Theme.spacing.md,
  },
  sortButtons: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  sortButton: {
    paddingVertical: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Theme.colors.background.tertiary,
    borderWidth: 1,
    borderColor: Theme.colors.surface.border,
  },
  sortButtonActive: {
    backgroundColor: Theme.colors.primary.dark,
    borderColor: Theme.colors.primary.main,
  },
  sortButtonText: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  sortButtonTextActive: {
    color: Theme.colors.text.primary,
    fontWeight: Theme.typography.fontWeight.medium,
  },
  privacyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background.secondary,
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.borderRadius.full,
    alignSelf: 'flex-start',
  },
  privacyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.success.main,
    marginRight: Theme.spacing.sm,
  },
  privacyText: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.success.main,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl * 2,
    paddingHorizontal: Theme.spacing.xl,
  },
  emptyTitle: {
    fontSize: Theme.typography.fontSize.xl,
    fontWeight: Theme.typography.fontWeight.semibold,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.md,
  },
  emptyText: {
    fontSize: Theme.typography.fontSize.md,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default SubscriptionVault;
