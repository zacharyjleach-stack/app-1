/**
 * SubscriptionCard Component
 *
 * Displays a single subscription with service name, cost, last used date,
 * and a prominent cancel button. Uses the Cold/Tech theme.
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Subscription } from '../../types';
import Theme from '../../theme/Theme';

interface SubscriptionCardProps {
  subscription: Subscription;
  onCancel: (id: string) => void;
  onPress?: (subscription: Subscription) => void;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  subscription,
  onCancel,
  onPress,
}) => {
  const { serviceName, monthlyCost, lastUsedDate, status, confidence } = subscription;

  const formatDate = (date: Date): string => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number): string => {
    return `$${amount.toFixed(2)}`;
  };

  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return Theme.colors.success.main;
      case 'cancelled':
        return Theme.colors.text.tertiary;
      case 'pending':
        return Theme.colors.warning.main;
      default:
        return Theme.colors.text.secondary;
    }
  };

  const handleCancel = () => {
    onCancel(subscription.id);
  };

  const handlePress = () => {
    if (onPress) {
      onPress(subscription);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.8}
      disabled={!onPress}
    >
      {/* Glow effect border */}
      <View style={styles.glowBorder} />

      {/* Main content */}
      <View style={styles.content}>
        {/* Header row */}
        <View style={styles.header}>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceName}>{serviceName}</Text>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
              <Text style={styles.statusText}>{status}</Text>
            </View>
          </View>
          <Text style={styles.cost}>{formatCurrency(monthlyCost)}</Text>
        </View>

        {/* Details row */}
        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Last used</Text>
            <Text style={styles.detailValue}>{formatDate(lastUsedDate)}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Per month</Text>
            <Text style={styles.detailValue}>{subscription.billingCycle}</Text>
          </View>
          {confidence !== undefined && (
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Match</Text>
              <Text style={styles.detailValue}>{Math.round(confidence * 100)}%</Text>
            </View>
          )}
        </View>

        {/* Cancel button */}
        {status === 'active' && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancel}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelButtonText}>Cancel Subscription</Text>
          </TouchableOpacity>
        )}

        {status === 'cancelled' && (
          <View style={styles.cancelledBadge}>
            <Text style={styles.cancelledText}>Cancelled</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.surface.card,
    borderRadius: Theme.borderRadius.lg,
    marginHorizontal: Theme.spacing.md,
    marginVertical: Theme.spacing.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Theme.colors.surface.border,
    ...Theme.shadows.md,
  },
  glowBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Theme.colors.primary.main,
    opacity: 0.6,
  },
  content: {
    padding: Theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.md,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: Theme.typography.fontSize.xl,
    fontWeight: Theme.typography.fontWeight.bold,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.xs,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Theme.spacing.xs,
  },
  statusText: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.secondary,
    textTransform: 'capitalize',
  },
  cost: {
    fontSize: Theme.typography.fontSize.xxl,
    fontWeight: Theme.typography.fontWeight.bold,
    color: Theme.colors.primary.main,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.xl,
  },
  detailItem: {
    minWidth: 80,
  },
  detailLabel: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.tertiary,
    marginBottom: Theme.spacing.xs,
  },
  detailValue: {
    fontSize: Theme.typography.fontSize.md,
    color: Theme.colors.text.secondary,
    fontWeight: Theme.typography.fontWeight.medium,
    textTransform: 'capitalize',
  },
  cancelButton: {
    backgroundColor: Theme.colors.danger.main,
    paddingVertical: Theme.spacing.sm + 4,
    paddingHorizontal: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.md,
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  cancelButtonText: {
    color: Theme.colors.text.primary,
    fontSize: Theme.typography.fontSize.md,
    fontWeight: Theme.typography.fontWeight.semibold,
  },
  cancelledBadge: {
    backgroundColor: Theme.colors.background.elevated,
    paddingVertical: Theme.spacing.sm + 4,
    paddingHorizontal: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.surface.border,
  },
  cancelledText: {
    color: Theme.colors.text.tertiary,
    fontSize: Theme.typography.fontSize.md,
    fontWeight: Theme.typography.fontWeight.medium,
  },
});

export default SubscriptionCard;
