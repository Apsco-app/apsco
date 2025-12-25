/**
 * APSCO - AdminWidgets Component
 * 
 * Reusable UI components for the Admin/School dashboard.
 * Provides consistent, scalable widgets used across Home2 screens.
 * 
 * Components:
 * - StatusBadge: Display active/inactive states
 * - PaymentStatusCard: Show payment info and actions
 * - QuickActionButton: Floating action buttons
 * - StatisticsWidget: Display metrics
 * - EmptyState: Placeholder for empty data
 * - LoadingOverlay: Full-screen loading states
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  useColorScheme,
  Platform,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

// Get color theme based on color scheme
export const useThemeColors = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return {
    primary: '#1E88E5',
    background: isDark ? '#121212' : '#FFFFFF',
    surface: isDark ? '#1E1E1E' : '#F5F5F5',
    card: isDark ? '#2C2C2C' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#000000',
    textSecondary: isDark ? '#B0B0B0' : '#666666',
    border: isDark ? '#3C3C3C' : '#E0E0E0',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3',
    shadow: isDark ? '#000000' : '#00000020',
  };
};

/**
 * StatusBadge - Display status with colored indicator
 */
export const StatusBadge = ({ status, label, size = 'medium' }) => {
  const colors = useThemeColors();

  const statusColors = {
    active: colors.success,
    inactive: colors.error,
    pending: colors.warning,
    verified: colors.info,
  };

  const sizes = {
    small: { fontSize: 11, padding: 4, dotSize: 6 },
    medium: { fontSize: 13, padding: 6, dotSize: 8 },
    large: { fontSize: 15, padding: 8, dotSize: 10 },
  };

  const currentSize = sizes[size];
  const statusColor = statusColors[status] || colors.textSecondary;

  return (
    <View
      style={[
        styles.statusBadge,
        {
          backgroundColor: `${statusColor}20`,
          paddingHorizontal: currentSize.padding * 2,
          paddingVertical: currentSize.padding,
        },
      ]}
    >
      <View
        style={[
          styles.statusDot,
          {
            width: currentSize.dotSize,
            height: currentSize.dotSize,
            borderRadius: currentSize.dotSize / 2,
            backgroundColor: statusColor,
          },
        ]}
      />
      <Text
        style={[
          styles.statusText,
          { fontSize: currentSize.fontSize, color: statusColor },
        ]}
      >
        {label || status}
      </Text>
    </View>
  );
};

/**
 * PaymentStatusCard - Display payment information with action button
 */
export const PaymentStatusCard = ({
  status,
  expiryDate,
  amount,
  onPayPress,
}) => {
  const colors = useThemeColors();

  const statusConfig = {
    paid: {
      icon: 'check-circle',
      color: colors.success,
      title: 'Payment Active',
      message: `Valid until ${expiryDate}`,
    },
    expiring: {
      icon: 'alert-circle',
      color: colors.warning,
      title: 'Payment Expiring Soon',
      message: `Expires on ${expiryDate}`,
    },
    expired: {
      icon: 'close-circle',
      color: colors.error,
      title: 'Payment Required',
      message: 'Your listing has expired',
    },
  };

  const config = statusConfig[status] || statusConfig.expired;

  return (
    <View style={[styles.paymentCard, { backgroundColor: colors.card }]}>
      <View style={styles.paymentContent}>
        <Icon name={config.icon} size={32} color={config.color} />
        <View style={styles.paymentInfo}>
          <Text style={[styles.paymentTitle, { color: colors.text }]}>
            {config.title}
          </Text>
          <Text style={[styles.paymentMessage, { color: colors.textSecondary }]}>
            {config.message}
          </Text>
          {amount && (
            <Text style={[styles.paymentAmount, { color: config.color }]}>
              UGX {amount.toLocaleString()}
            </Text>
          )}
        </View>
      </View>
      {status !== 'paid' && (
        <TouchableOpacity
          style={[styles.paymentButton, { backgroundColor: colors.primary }]}
          onPress={onPayPress}
          activeOpacity={0.8}
        >
          <Text style={styles.paymentButtonText}>Pay Now</Text>
          <Icon name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

/**
 * QuickActionButton - Floating action button with icon and label
 */
export const QuickActionButton = ({
  icon,
  label,
  onPress,
  variant = 'primary',
  disabled = false,
}) => {
  const colors = useThemeColors();

  const variants = {
    primary: {
      background: colors.primary,
      textColor: '#FFFFFF',
      iconColor: '#FFFFFF',
    },
    secondary: {
      background: colors.card,
      textColor: colors.text,
      iconColor: colors.primary,
    },
    success: {
      background: colors.success,
      textColor: '#FFFFFF',
      iconColor: '#FFFFFF',
    },
    danger: {
      background: colors.error,
      textColor: '#FFFFFF',
      iconColor: '#FFFFFF',
    },
  };

  const variantStyle = variants[variant];

  return (
    <TouchableOpacity
      style={[
        styles.actionButton,
        {
          backgroundColor: variantStyle.background,
          opacity: disabled ? 0.5 : 1,
        },
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Icon name={icon} size={24} color={variantStyle.iconColor} />
      <Text style={[styles.actionLabel, { color: variantStyle.textColor }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

/**
 * StatisticsWidget - Display metric with icon and trend
 */
export const StatisticsWidget = ({
  icon,
  label,
  value,
  trend,
  trendValue,
  onPress,
}) => {
  const colors = useThemeColors();

  const trendConfig = {
    up: { icon: 'trending-up', color: colors.success },
    down: { icon: 'trending-down', color: colors.error },
    neutral: { icon: 'trending-neutral', color: colors.textSecondary },
  };

  const trendInfo = trend ? trendConfig[trend] : null;

  return (
    <TouchableOpacity
      style={[styles.statWidget, { backgroundColor: colors.card }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
    >
      <View style={[styles.statIconContainer, { backgroundColor: `${colors.primary}15` }]}>
        <Icon name={icon} size={28} color={colors.primary} />
      </View>
      <View style={styles.statContent}>
        <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
          {label}
        </Text>
        {trendInfo && trendValue && (
          <View style={styles.trendContainer}>
            <Icon name={trendInfo.icon} size={16} color={trendInfo.color} />
            <Text style={[styles.trendValue, { color: trendInfo.color }]}>
              {trendValue}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

/**
 * EmptyState - Placeholder for empty data
 */
export const EmptyState = ({
  icon,
  title,
  description,
  actionLabel,
  onActionPress,
}) => {
  const colors = useThemeColors();

  return (
    <View style={styles.emptyState}>
      <View style={[styles.emptyIconContainer, { backgroundColor: colors.surface }]}>
        <Icon name={icon} size={64} color={colors.textSecondary} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
        {description}
      </Text>
      {actionLabel && onActionPress && (
        <TouchableOpacity
          style={[styles.emptyAction, { backgroundColor: colors.primary }]}
          onPress={onActionPress}
          activeOpacity={0.8}
        >
          <Text style={styles.emptyActionText}>{actionLabel}</Text>
          <Icon name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

/**
 * LoadingOverlay - Full-screen loading state
 */
export const LoadingOverlay = ({ visible, message }) => {
  const colors = useThemeColors();

  if (!visible) return null;

  return (
    <View style={[styles.loadingOverlay, { backgroundColor: `${colors.background}E6` }]}>
      <View style={[styles.loadingCard, { backgroundColor: colors.card }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        {message && (
          <Text style={[styles.loadingMessage, { color: colors.text }]}>
            {message}
          </Text>
        )}
      </View>
    </View>
  );
};

/**
 * InfoCard - Display information with icon
 */
export const InfoCard = ({ icon, title, description, variant = 'info' }) => {
  const colors = useThemeColors();

  const variants = {
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
  };

  const variantColor = variants[variant];

  return (
    <View
      style={[
        styles.infoCard,
        { backgroundColor: `${variantColor}10`, borderLeftColor: variantColor },
      ]}
    >
      <Icon name={icon} size={24} color={variantColor} />
      <View style={styles.infoContent}>
        {title && (
          <Text style={[styles.infoTitle, { color: colors.text }]}>{title}</Text>
        )}
        <Text style={[styles.infoDescription, { color: colors.textSecondary }]}>
          {description}
        </Text>
      </View>
    </View>
  );
};

/**
 * ProgressIndicator - Step progress indicator
 */
export const ProgressIndicator = ({ currentStep, totalSteps, labels }) => {
  const colors = useThemeColors();

  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressSteps}>
        {[...Array(totalSteps)].map((_, index) => (
          <React.Fragment key={index}>
            <View
              style={[
                styles.progressStep,
                {
                  backgroundColor:
                    index < currentStep ? colors.primary : colors.border,
                },
              ]}
            >
              {index < currentStep - 1 ? (
                <Icon name="check" size={16} color="#FFFFFF" />
              ) : (
                <Text
                  style={[
                    styles.progressStepText,
                    { color: index < currentStep ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {index + 1}
                </Text>
              )}
            </View>
            {index < totalSteps - 1 && (
              <View
                style={[
                  styles.progressLine,
                  {
                    backgroundColor:
                      index < currentStep - 1 ? colors.primary : colors.border,
                  },
                ]}
              />
            )}
          </React.Fragment>
        ))}
      </View>
      {labels && labels[currentStep - 1] && (
        <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
          {labels[currentStep - 1]}
        </Text>
      )}
    </View>
  );
};

/**
 * ActionSheet - Bottom sheet with actions
 */
export const ActionSheet = ({ visible, title, actions, onClose }) => {
  const colors = useThemeColors();

  if (!visible) return null;

  return (
    <View style={styles.actionSheetOverlay}>
      <TouchableOpacity
        style={styles.actionSheetBackdrop}
        activeOpacity={1}
        onPress={onClose}
      />
      <View style={[styles.actionSheetContainer, { backgroundColor: colors.card }]}>
        {title && (
          <View style={[styles.actionSheetHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.actionSheetTitle, { color: colors.text }]}>
              {title}
            </Text>
          </View>
        )}
        <View style={styles.actionSheetContent}>
          {actions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.actionSheetItem,
                { borderBottomColor: colors.border },
                index === actions.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => {
                action.onPress();
                onClose();
              }}
              disabled={action.disabled}
            >
              {action.icon && (
                <Icon
                  name={action.icon}
                  size={24}
                  color={action.destructive ? colors.error : colors.primary}
                />
              )}
              <Text
                style={[
                  styles.actionSheetItemText,
                  {
                    color: action.destructive
                      ? colors.error
                      : action.disabled
                      ? colors.textSecondary
                      : colors.text,
                  },
                ]}
              >
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // StatusBadge
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  statusDot: {
    marginRight: 6,
  },
  statusText: {
    fontWeight: '600',
  },

  // PaymentStatusCard
  paymentCard: {
    borderRadius: 16,
    padding: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  paymentContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  paymentInfo: {
    flex: 1,
    marginLeft: 16,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  paymentMessage: {
    fontSize: 14,
    marginBottom: 8,
  },
  paymentAmount: {
    fontSize: 18,
    fontWeight: '700',
  },
  paymentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  paymentButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginRight: 8,
  },

  // QuickActionButton
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 12,
  },

  // StatisticsWidget
  statWidget: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  trendValue: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },

  // EmptyState
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 32,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  emptyActionText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginRight: 8,
  },

  // LoadingOverlay
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingCard: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  loadingMessage: {
    marginTop: 16,
    fontSize: 15,
  },

  // InfoCard
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  infoContent: {
    flex: 1,
    marginLeft: 16,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 13,
    lineHeight: 18,
  },

  // ProgressIndicator
  progressContainer: {
    paddingVertical: 16,
  },
  progressSteps: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  progressStep: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressStepText: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressLine: {
    width: 40,
    height: 2,
  },
  progressLabel: {
    fontSize: 13,
    textAlign: 'center',
  },

  // ActionSheet
  actionSheetOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 1000,
  },
  actionSheetBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#00000080',
  },
  actionSheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  actionSheetHeader: {
    padding: 20,
    borderBottomWidth: 1,
  },
  actionSheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  actionSheetContent: {
    paddingBottom: 32,
  },
  actionSheetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  actionSheetItemText: {
    fontSize: 16,
    marginLeft: 16,
  },
});

export default {
  StatusBadge,
  PaymentStatusCard,
  QuickActionButton,
  StatisticsWidget,
  EmptyState,
  LoadingOverlay,
  InfoCard,
  ProgressIndicator,
  ActionSheet,
  useThemeColors,
};