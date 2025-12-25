// ============================================================================
// FeesAndPayments.js
// School Fees & Payment History with Filters
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Modal,
} from 'react-native';
import StatusModal from './StatusModal';
import { styles, COLORS } from './StatusStyles';

// Mock payment data - Replace with API
const MOCK_PAYMENTS = [
  {
    id: 'pay_001',
    schoolName: 'St. Mary\'s College Kisubi',
    studentName: 'John Mukasa',
    amount: 850000,
    paymentMethod: 'MTN MoMo',
    date: '2025-12-15T10:30:00',
    status: 'successful',
    reference: 'MTN-2025-12-15-0001',
    transactionId: 'TXN8493021',
    term: 'Term 1, 2025',
    class: 'Senior 4',
  },
  {
    id: 'pay_002',
    schoolName: 'Gayaza High School',
    studentName: 'Sarah Nakato',
    amount: 1200000,
    paymentMethod: 'Airtel Money',
    date: '2025-12-14T15:45:00',
    status: 'successful',
    reference: 'ATL-2025-12-14-0003',
    transactionId: 'TXN8492910',
    term: 'Term 1, 2025',
    class: 'Senior 2',
  },
  {
    id: 'pay_003',
    schoolName: 'King\'s College Budo',
    studentName: 'David Okello',
    amount: 450000,
    paymentMethod: 'Bank Card',
    date: '2025-12-13T09:20:00',
    status: 'pending',
    reference: 'CARD-2025-12-13-0012',
    transactionId: 'TXN8492801',
    term: 'Term 1, 2025',
    class: 'Senior 1',
  },
  {
    id: 'pay_004',
    schoolName: 'Namilyango College',
    studentName: 'Peter Ssemakula',
    amount: 750000,
    paymentMethod: 'MTN MoMo',
    date: '2025-12-10T11:15:00',
    status: 'successful',
    reference: 'MTN-2025-12-10-0008',
    transactionId: 'TXN8491702',
    term: 'Term 1, 2025',
    class: 'Senior 3',
  },
  {
    id: 'pay_005',
    schoolName: 'Nabisunsa Girls School',
    studentName: 'Grace Namukasa',
    amount: 320000,
    paymentMethod: 'MTN MoMo',
    date: '2025-11-28T14:30:00',
    status: 'failed',
    reference: 'MTN-2025-11-28-0021',
    transactionId: 'TXN8488503',
    term: 'Term 1, 2025',
    class: 'Senior 2',
  },
  {
    id: 'pay_006',
    schoolName: 'St. Mary\'s College Kisubi',
    studentName: 'John Mukasa',
    amount: 50000,
    paymentMethod: 'MTN MoMo',
    date: '2025-11-20T08:45:00',
    status: 'successful',
    reference: 'MTN-2025-11-20-0005',
    transactionId: 'TXN8485204',
    term: 'Application Fee',
    class: 'Senior 4',
  },
];

const FeesAndPayments = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState('all'); // '7days' | '30days' | 'all'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'successful' | 'pending' | 'failed'
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    loadPayments();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [payments, dateFilter, statusFilter]);

  const loadPayments = async () => {
    // TODO: Replace with actual API call
    // const response = await fetchPaymentHistory();
    
    setTimeout(() => {
      setPayments(MOCK_PAYMENTS);
      setIsLoading(false);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 800);
  };

  const applyFilters = () => {
    let filtered = [...payments];

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const daysAgo = dateFilter === '7days' ? 7 : 30;
      const filterDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
      
      filtered = filtered.filter(payment => new Date(payment.date) >= filterDate);
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(payment => payment.status === statusFilter);
    }

    setFilteredPayments(filtered);
  };

  const handlePaymentPress = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  const formatCurrency = (amount) => {
    return `UGX ${amount.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const options = { hour: '2-digit', minute: '2-digit' };
    return date.toLocaleTimeString('en-US', options);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'successful':
        return COLORS.success;
      case 'pending':
        return COLORS.warning;
      case 'failed':
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'successful':
        return 'Successful';
      case 'pending':
        return 'Pending';
      case 'failed':
        return 'Failed';
      default:
        return status;
    }
  };

  const getPaymentMethodIcon = (method) => {
    if (method.includes('MTN')) return '📱';
    if (method.includes('Airtel')) return '📲';
    if (method.includes('Card')) return '💳';
    return '💰';
  };

  // Inline Skeleton Loader
  const SkeletonLoader = () => {
    const shimmerAnim = useState(new Animated.Value(0))[0];

    useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, []);

    const opacity = shimmerAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 0.7],
    });

    return (
      <View style={styles.feesContainer}>
        <Animated.View style={[styles.skeletonFilters, { opacity }]} />
        {[1, 2, 3, 4].map((_, idx) => (
          <Animated.View
            key={idx}
            style={[styles.skeletonPaymentCard, { opacity }]}
          />
        ))}
      </View>
    );
  };

  // Inline Empty State
  const EmptyState = () => (
    <View style={styles.emptyPaymentsContainer}>
      <View style={styles.emptyStateIcon}>
        <Text style={styles.emptyStateIconText}>💸</Text>
      </View>
      <Text style={styles.emptyStateTitle}>No Payments Found</Text>
      <Text style={styles.emptyStateSubtitle}>
        {dateFilter !== 'all' || statusFilter !== 'all'
          ? 'Try adjusting your filters'
          : 'Start by paying school fees to see your payment history'}
      </Text>
      {(dateFilter !== 'all' || statusFilter !== 'all') && (
        <TouchableOpacity
          style={styles.emptyStateCTA}
          onPress={() => {
            setDateFilter('all');
            setStatusFilter('all');
          }}
        >
          <Text style={styles.emptyStateCTAText}>Clear Filters</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  // Filter Buttons Component (Inline)
  const FilterButtons = () => (
    <View style={styles.filtersContainer}>
      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>Period:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          <TouchableOpacity
            style={[
              styles.filterButton,
              dateFilter === 'all' && styles.filterButtonActive,
            ]}
            onPress={() => setDateFilter('all')}
          >
            <Text
              style={[
                styles.filterButtonText,
                dateFilter === 'all' && styles.filterButtonTextActive,
              ]}
            >
              All Time
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              dateFilter === '7days' && styles.filterButtonActive,
            ]}
            onPress={() => setDateFilter('7days')}
          >
            <Text
              style={[
                styles.filterButtonText,
                dateFilter === '7days' && styles.filterButtonTextActive,
              ]}
            >
              Last 7 Days
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              dateFilter === '30days' && styles.filterButtonActive,
            ]}
            onPress={() => setDateFilter('30days')}
          >
            <Text
              style={[
                styles.filterButtonText,
                dateFilter === '30days' && styles.filterButtonTextActive,
              ]}
            >
              Last 30 Days
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>Status:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          <TouchableOpacity
            style={[
              styles.filterButton,
              statusFilter === 'all' && styles.filterButtonActive,
            ]}
            onPress={() => setStatusFilter('all')}
          >
            <Text
              style={[
                styles.filterButtonText,
                statusFilter === 'all' && styles.filterButtonTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              statusFilter === 'successful' && styles.filterButtonActive,
            ]}
            onPress={() => setStatusFilter('successful')}
          >
            <Text
              style={[
                styles.filterButtonText,
                statusFilter === 'successful' && styles.filterButtonTextActive,
              ]}
            >
              Successful
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              statusFilter === 'pending' && styles.filterButtonActive,
            ]}
            onPress={() => setStatusFilter('pending')}
          >
            <Text
              style={[
                styles.filterButtonText,
                statusFilter === 'pending' && styles.filterButtonTextActive,
              ]}
            >
              Pending
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              statusFilter === 'failed' && styles.filterButtonActive,
            ]}
            onPress={() => setStatusFilter('failed')}
          >
            <Text
              style={[
                styles.filterButtonText,
                statusFilter === 'failed' && styles.filterButtonTextActive,
              ]}
            >
              Failed
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );

  // Payment Card Component (Inline)
  const PaymentCard = ({ payment, index }) => {
    const animValue = useState(new Animated.Value(0))[0];

    useEffect(() => {
      Animated.timing(animValue, {
        toValue: 1,
        duration: 300,
        delay: index * 50,
        useNativeDriver: true,
      }).start();
    }, []);

    const opacity = animValue;
    const translateY = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [20, 0],
    });

    return (
      <Animated.View
        style={[
          styles.paymentCard,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handlePaymentPress(payment)}
        >
          <View style={styles.paymentCardHeader}>
            <View style={styles.paymentCardLeft}>
              <Text style={styles.paymentSchoolName}>{payment.schoolName}</Text>
              {payment.studentName && (
                <Text style={styles.paymentStudentName}>
                  {payment.studentName} • {payment.class}
                </Text>
              )}
            </View>
            <View
              style={[
                styles.paymentStatusBadge,
                { backgroundColor: getStatusColor(payment.status) + '20' },
              ]}
            >
              <View
                style={[
                  styles.paymentStatusDot,
                  { backgroundColor: getStatusColor(payment.status) },
                ]}
              />
              <Text
                style={[
                  styles.paymentStatusText,
                  { color: getStatusColor(payment.status) },
                ]}
              >
                {getStatusLabel(payment.status)}
              </Text>
            </View>
          </View>

          <View style={styles.paymentCardDivider} />

          <View style={styles.paymentCardBody}>
            <View style={styles.paymentAmountContainer}>
              <Text style={styles.paymentAmountLabel}>Amount Paid</Text>
              <Text style={styles.paymentAmount}>
                {formatCurrency(payment.amount)}
              </Text>
            </View>

            <View style={styles.paymentDetailsRow}>
              <View style={styles.paymentDetailItem}>
                <Text style={styles.paymentDetailIcon}>
                  {getPaymentMethodIcon(payment.paymentMethod)}
                </Text>
                <Text style={styles.paymentDetailText}>
                  {payment.paymentMethod}
                </Text>
              </View>

              <View style={styles.paymentDetailItem}>
                <Text style={styles.paymentDetailIcon}>📅</Text>
                <Text style={styles.paymentDetailText}>
                  {formatDate(payment.date)}
                </Text>
              </View>

              <View style={styles.paymentDetailItem}>
                <Text style={styles.paymentDetailIcon}>🕐</Text>
                <Text style={styles.paymentDetailText}>
                  {formatTime(payment.date)}
                </Text>
              </View>
            </View>

            <View style={styles.paymentTermContainer}>
              <Text style={styles.paymentTermText}>{payment.term}</Text>
            </View>
          </View>

          <View style={styles.paymentCardFooter}>
            <Text style={styles.paymentReferenceText}>
              Ref: {payment.reference}
            </Text>
            <Text style={styles.paymentViewDetails}>Tap for details →</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  if (isLoading) {
    return <SkeletonLoader />;
  }

  return (
    <View style={styles.feesContainer}>
      <FilterButtons />

      {filteredPayments.length === 0 ? (
        <EmptyState />
      ) : (
        <ScrollView
          style={styles.feesScrollView}
          contentContainerStyle={styles.feesScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={{ opacity: fadeAnim }}>
            {filteredPayments.map((payment, index) => (
              <PaymentCard key={payment.id} payment={payment} index={index} />
            ))}
          </Animated.View>
        </ScrollView>
      )}

      <StatusModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        type="payment"
        data={selectedPayment}
      />
    </View>
  );
};

export default FeesAndPayments;