// ============================================================================
// StatusScreen.js
// Main Status Screen - Entry point for Fees & Applications tracking
// ============================================================================

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Animated,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import FeesAndPayments from './FeesAndPayments';
import ApplicationsStatus from './ApplicationsStatus';
import { styles, COLORS } from './StatusStyles';
import Header from '../Header'; 

const { width } = Dimensions.get('window');

// Mock data - Replace with API calls
const MOCK_SUMMARY = {
  totalFeesPaid: 2450000,
  totalApplications: 3,
  pendingApplications: 1,
  rejectedApplications: 0,
};

const MOCK_RECENT_ACTIVITY = [
  {
    id: '1',
    type: 'payment',
    title: 'School Fees Payment',
    subtitle: 'St. Mary\'s College Kisubi',
    amount: 850000,
    date: '2025-12-15T10:30:00',
    status: 'successful',
  },
  {
    id: '2',
    type: 'application',
    title: 'Application Submitted',
    subtitle: 'King\'s College Budo - S.1',
    date: '2025-12-14T14:20:00',
    status: 'pending',
  },
  {
    id: '3',
    type: 'payment',
    title: 'Application Fee',
    subtitle: 'Gayaza High School',
    amount: 50000,
    date: '2025-12-13T09:15:00',
    status: 'successful',
  },
];

const StatusScreen = () => {
  const [activeTab, setActiveTab] = useState('fees'); // 'fees' | 'applications'
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [summary, setSummary] = useState(MOCK_SUMMARY);
  const [recentActivity, setRecentActivity] = useState([]);
  
  const tabIndicatorPosition = useState(new Animated.Value(0))[0];
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    Animated.spring(tabIndicatorPosition, {
      toValue: activeTab === 'fees' ? 0 : 1,
      useNativeDriver: true,
      friction: 8,
    }).start();
  }, [activeTab]);

  const loadInitialData = async () => {
    // TODO: Replace with actual API call
    // const response = await fetchStatusSummary();
    
    setTimeout(() => {
      setSummary(MOCK_SUMMARY);
      setRecentActivity(MOCK_RECENT_ACTIVITY);
      setIsLoading(false);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, 1000);
  };

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    // TODO: Replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  }, []);

  const formatCurrency = (amount) => {
    return `UGX ${amount.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    
    const options = { month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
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
      <View style={styles.skeletonContainer}>
        <View style={styles.skeletonSummary}>
          {[1, 2, 3, 4].map((_, idx) => (
            <Animated.View
              key={idx}
              style={[styles.skeletonCard, { opacity }]}
            />
          ))}
        </View>
        <Animated.View style={[styles.skeletonTabs, { opacity }]} />
        <View style={styles.skeletonList}>
          {[1, 2, 3].map((_, idx) => (
            <Animated.View
              key={idx}
              style={[styles.skeletonItem, { opacity }]}
            />
          ))}
        </View>
      </View>
    );
  };

  // Inline Empty State
  const EmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <View style={styles.emptyStateIcon}>
        <Text style={styles.emptyStateIconText}>📊</Text>
      </View>
      <Text style={styles.emptyStateTitle}>No Activity Yet</Text>
      <Text style={styles.emptyStateSubtitle}>
        Start by applying to schools or paying fees to see your status here
      </Text>
      <TouchableOpacity style={styles.emptyStateCTA}>
        <Text style={styles.emptyStateCTAText}>Apply to a School</Text>
      </TouchableOpacity>
    </View>
  );

  // Summary Header Component (Inline)
  const SummaryHeader = () => (
    <View style={styles.summaryContainer}>
      <Text style={styles.summaryMainTitle}>Status Overview</Text>
      
      <View style={styles.summaryGrid}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryCardIcon}>
            <Text style={styles.summaryCardEmoji}>💰</Text>
          </View>
          <Text style={styles.summaryCardLabel}>Total Paid</Text>
          <Text style={styles.summaryCardValue}>
            {formatCurrency(summary.totalFeesPaid)}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryCardIcon}>
            <Text style={styles.summaryCardEmoji}>📝</Text>
          </View>
          <Text style={styles.summaryCardLabel}>Applications</Text>
          <Text style={styles.summaryCardValue}>
            {summary.totalApplications}
          </Text>
        </View>

        <View style={[styles.summaryCard, styles.summaryCardHalf]}>
          <View style={styles.summaryCardIcon}>
            <Text style={styles.summaryCardEmoji}>⏳</Text>
          </View>
          <Text style={styles.summaryCardLabel}>Pending</Text>
          <Text style={styles.summaryCardValue}>
            {summary.pendingApplications}
          </Text>
        </View>

        <View style={[styles.summaryCard, styles.summaryCardHalf]}>
          <View style={styles.summaryCardIcon}>
            <Text style={styles.summaryCardEmoji}>❌</Text>
          </View>
          <Text style={styles.summaryCardLabel}>Rejected</Text>
          <Text style={styles.summaryCardValue}>
            {summary.rejectedApplications}
          </Text>
        </View>
      </View>
    </View>
  );

  // Segmented Tabs Component (Inline)
  const SegmentedTabs = () => {
    const translateX = tabIndicatorPosition.interpolate({
      inputRange: [0, 1],
      outputRange: [0, width / 2 - 32],
    });

    return (
      <View style={styles.tabsContainer}>
        
        <View style={styles.tabsWrapper}>
          <Animated.View
            style={[
              styles.tabIndicator,
              { transform: [{ translateX }] },
            ]}
          />
          
          <TouchableOpacity
            style={styles.tab}
            onPress={() => setActiveTab('fees')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'fees' && styles.tabTextActive,
              ]}
            >
              Fees & Payments
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tab}
            onPress={() => setActiveTab('applications')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'applications' && styles.tabTextActive,
              ]}
            >
              Applications
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Recent Activity Section (Inline)
  const RecentActivity = () => {
    if (recentActivity.length === 0) return null;

    return (
      <View style={styles.recentActivitySection}>
        <Text style={styles.recentActivityTitle}>Recent Activity</Text>
        
        {recentActivity.slice(0, 3).map((item) => (
          <View key={item.id} style={styles.activityItem}>
            <View style={styles.activityIconContainer}>
              <Text style={styles.activityIcon}>
                {item.type === 'payment' ? '💳' : '📄'}
              </Text>
            </View>
            
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activitySubtitle}>{item.subtitle}</Text>
              {item.amount && (
                <Text style={styles.activityAmount}>
                  {formatCurrency(item.amount)}
                </Text>
              )}
            </View>
            
            <View style={styles.activityRight}>
              <Text style={styles.activityDate}>{formatDate(item.date)}</Text>
              <View
                style={[
                  styles.activityStatusBadge,
                  { backgroundColor: item.status === 'successful' ? COLORS.success : COLORS.warning },
                ]}
              >
                <Text style={styles.activityStatusText}>
                  {item.status === 'successful' ? '✓' : '⏳'}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <SkeletonLoader />
      </View>
    );
  }

  if (summary.totalApplications === 0 && summary.totalFeesPaid === 0) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.primary}
            />
          }
        >
          <EmptyState />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Header onNotificationPress={() => {}} onProfilePress={() => {}} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          <SummaryHeader />
          <RecentActivity />
        </Animated.View>
      </ScrollView>

      <SegmentedTabs />

      {/* Tab Content */}
      <View style={styles.tabContent}>
        {activeTab === 'fees' ? (
          <FeesAndPayments />
        ) : (
          <ApplicationsStatus />
        )}
      </View>
    </View>
  );
};

// CRITICAL: Add this export
export default StatusScreen;