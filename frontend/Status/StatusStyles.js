// ============================================================================
// statusStyles.js
// Centralized Styles, Colors, and Design System for Status Module
// ============================================================================

import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// ============================================================================
// COLOR SYSTEM
// ============================================================================

export const COLORS = {
  // Primary Colors
  primary: '#1E88E5',
  primaryDark: '#1565C0',
  primaryLight: '#42A5F5',

  // Status Colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',

  // Neutral Colors
  white: '#FFFFFF',
  black: '#000000',
  background: '#F5F7FA',
  backgroundDark: '#121212',

  // Text Colors
  textPrimary: '#1A1A1A',
  textSecondary: '#757575',
  textTertiary: '#9E9E9E',
  textLight: '#BDBDBD',

  // Grey Scale
  grey50: '#FAFAFA',
  grey100: '#F5F5F5',
  grey200: '#EEEEEE',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
  grey500: '#9E9E9E',
  grey600: '#757575',
  grey700: '#616161',
  grey800: '#424242',
  grey900: '#212121',

  // Semantic Colors
  border: '#E0E0E0',
  divider: '#EEEEEE',
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

// ============================================================================
// SHARED STYLES
// ============================================================================

const SHARED = {
  shadow: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  shadowLarge: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
  },
  cardLarge: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
  },
};

// ============================================================================
// MAIN STYLES
// ============================================================================

export const styles = StyleSheet.create({
  // =========================================================================
  // STATUSSCREEN STYLES
  // =========================================================================
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  // Summary Header
  summaryContainer: {
    padding: 20,
    backgroundColor: COLORS.white,
  },
  summaryMainTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  summaryCard: {
    width: (width - 52) / 2,
    backgroundColor: COLORS.grey50,
    borderRadius: 16,
    padding: 16,
    margin: 6,
    ...SHARED.shadow,
  },
  summaryCardHalf: {
    width: (width - 52) / 2,
  },
  summaryCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summaryCardEmoji: {
    fontSize: 24,
  },
  summaryCardLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  summaryCardValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  // Tabs
  tabsContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  tabsWrapper: {
    flexDirection: 'row',
    backgroundColor: COLORS.grey100,
    borderRadius: 12,
    padding: 4,
    position: 'relative',
  },
  tabIndicator: {
    position: 'absolute',
    left: 4,
    top: 4,
    bottom: 4,
    width: (width - 40) / 2,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    ...SHARED.shadow,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.primary,
  },

  // Tab Content
  tabContent: {
    flex: 1,
  },

  // Recent Activity
  recentActivitySection: {
    padding: 20,
    backgroundColor: COLORS.white,
    marginTop: 8,
  },
  recentActivityTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  activityIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.grey100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityIcon: {
    fontSize: 20,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  activityAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityDate: {
    fontSize: 11,
    color: COLORS.textTertiary,
    marginBottom: 6,
  },
  activityStatusBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityStatusText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: '700',
  },

  // Skeleton Loaders
  skeletonContainer: {
    padding: 20,
  },
  skeletonSummary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 20,
  },
  skeletonCard: {
    width: (width - 52) / 2,
    height: 120,
    backgroundColor: COLORS.grey200,
    borderRadius: 16,
    margin: 6,
  },
  skeletonTabs: {
    height: 48,
    backgroundColor: COLORS.grey200,
    borderRadius: 12,
    marginBottom: 20,
  },
  skeletonList: {
    gap: 12,
  },
  skeletonItem: {
    height: 100,
    backgroundColor: COLORS.grey200,
    borderRadius: 16,
  },

  // Empty State
  emptyStateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    minHeight: height * 0.6,
  },
  emptyStateIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.grey100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyStateIconText: {
    fontSize: 48,
  },
  emptyStateTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  emptyStateCTA: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    ...SHARED.shadow,
  },
  emptyStateCTAText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },

  // =========================================================================
  // FEESANDPAYMENTS STYLES
  // =========================================================================
  feesContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  feesScrollView: {
    flex: 1,
  },
  feesScrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  // Filters
  filtersContainer: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  filterRow: {
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  filterScrollContent: {
    paddingRight: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.grey100,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterButtonTextActive: {
    color: COLORS.white,
  },

  // Payment Card
  paymentCard: {
    ...SHARED.cardLarge,
    marginBottom: 16,
    ...SHARED.shadow,
  },
  paymentCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  paymentCardLeft: {
    flex: 1,
    marginRight: 12,
  },
  paymentSchoolName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  paymentStudentName: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  paymentStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  paymentStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  paymentStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  paymentCardDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 12,
  },
  paymentCardBody: {
    marginBottom: 12,
  },
  paymentAmountContainer: {
    marginBottom: 12,
  },
  paymentAmountLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  paymentAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  paymentDetailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  paymentDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 8,
  },
  paymentDetailIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  paymentDetailText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  paymentTermContainer: {
    backgroundColor: COLORS.grey100,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  paymentTermText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  paymentCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  paymentReferenceText: {
    fontSize: 11,
    color: COLORS.textTertiary,
  },
  paymentViewDetails: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // Empty Payments
  emptyPaymentsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    minHeight: height * 0.5,
  },

  // Skeleton - Fees
  skeletonFilters: {
    height: 120,
    backgroundColor: COLORS.grey200,
    borderRadius: 12,
    marginBottom: 16,
  },
  skeletonPaymentCard: {
    height: 200,
    backgroundColor: COLORS.grey200,
    borderRadius: 20,
    marginBottom: 16,
  },

  // =========================================================================
  // APPLICATIONSSTATUS STYLES
  // =========================================================================
  applicationsContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  applicationsScrollView: {
    flex: 1,
  },
  applicationsScrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  // Applications Summary
  applicationsSummaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.white,
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryItemDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  summaryItemText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  // Application Card
  applicationCard: {
    ...SHARED.cardLarge,
    marginBottom: 16,
    ...SHARED.shadow,
  },
  applicationCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  applicationLogoContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  applicationLogoPlaceholder: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.white,
  },
  applicationHeaderContent: {
    flex: 1,
  },
  applicationSchoolName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  applicationClass: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  applicationStatusBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applicationStatusIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  applicationCardBody: {
    marginBottom: 12,
  },
  applicationInfoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  applicationInfoItem: {
    flex: 1,
  },
  applicationInfoLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  applicationInfoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  applicationStatusLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  applicationStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 8,
  },
  applicationStatusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  applicationRejectionContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: COLORS.error + '10',
    borderRadius: 8,
  },
  applicationRejectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.error,
    marginBottom: 4,
  },
  applicationRejectionReason: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  applicationCardFooter: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success,
    paddingVertical: 12,
    borderRadius: 12,
    ...SHARED.shadow,
  },
  downloadButtonIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  downloadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
  },
  pendingNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.warning + '15',
    paddingVertical: 10,
    borderRadius: 12,
  },
  pendingNoticeIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  pendingNoticeText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.warning,
  },
  applicationCardBottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  applicationSubmissionId: {
    fontSize: 11,
    color: COLORS.textTertiary,
  },
  applicationViewDetails: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // Empty Applications
  emptyApplicationsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    minHeight: height * 0.5,
  },

  // Skeleton - Applications
  skeletonApplicationCard: {
    height: 180,
    backgroundColor: COLORS.grey200,
    borderRadius: 20,
    marginBottom: 16,
  },

  // =========================================================================
  // STATUSMODAL STYLES
  // =========================================================================
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalBackdropAnimated: {
    flex: 1,
    backgroundColor: COLORS.overlay,
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: height * 0.9,
    ...SHARED.shadowLarge,
  },
  modalHandle: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  modalHandleBar: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.grey300,
    borderRadius: 2,
  },
  modalScrollView: {
    flex: 1,
  },
  modalScrollContent: {
    paddingBottom: 24,
  },
  modalContentContainer: {
    padding: 24,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.grey100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  modalIcon: {
    fontSize: 40,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  modalDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 20,
  },
  modalStatusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  modalStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  modalStatusText: {
    fontSize: 15,
    fontWeight: '700',
  },
  modalAmountSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  modalAmountLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  modalAmountValue: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  modalDetailsSection: {
    marginBottom: 24,
  },
  modalDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  modalDetailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    flex: 1,
  },
  modalDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  modalDocumentsSection: {
    marginBottom: 24,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  modalDocumentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  modalDocumentIcon: {
    fontSize: 16,
    color: COLORS.success,
    marginRight: 10,
  },
  modalDocumentText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  modalNotesSection: {
    marginBottom: 24,
  },
  modalNotesBox: {
    padding: 16,
    borderRadius: 12,
  },
  modalNotesText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  modalFooterNote: {
    flexDirection: 'row',
    backgroundColor: COLORS.info + '10',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  modalFooterNoteIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  modalFooterNoteText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  modalDownloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    ...SHARED.shadow,
  },
  modalDownloadButtonIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  modalDownloadButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  modalCloseButtonContainer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  modalCloseButton: {
    backgroundColor: COLORS.grey200,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalCloseButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export const helpers = {
  formatCurrency: (amount) => {
    return `UGX ${amount.toLocaleString()}`;
  },

  formatDate: (dateString, format = 'full') => {
    const date = new Date(dateString);
    
    if (format === 'short') {
      const options = { month: 'short', day: 'numeric' };
      return date.toLocaleDateString('en-US', options);
    }
    
    if (format === 'full') {
      const options = { month: 'short', day: 'numeric', year: 'numeric' };
      return date.toLocaleDateString('en-US', options);
    }
    
    if (format === 'long') {
      const options = {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      };
      return date.toLocaleDateString('en-US', options);
    }
    
    return date.toLocaleDateString();
  },

  formatTime: (dateString) => {
    const date = new Date(dateString);
    const options = { hour: '2-digit', minute: '2-digit' };
    return date.toLocaleTimeString('en-US', options);
  },

  getStatusColor: (status) => {
    switch (status.toLowerCase()) {
      case 'successful':
      case 'accepted':
      case 'success':
        return COLORS.success;
      case 'pending':
      case 'review':
        return COLORS.warning;
      case 'failed':
      case 'rejected':
      case 'error':
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  },

  truncateText: (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  },

  isToday: (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  },

  isYesterday: (dateString) => {
    const date = new Date(dateString);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return date.toDateString() === yesterday.toDateString();
  },

  getRelativeDate: (dateString) => {
    if (helpers.isToday(dateString)) return 'Today';
    if (helpers.isYesterday(dateString)) return 'Yesterday';
    return helpers.formatDate(dateString, 'short');
  },
};
//export default StatusStyles;