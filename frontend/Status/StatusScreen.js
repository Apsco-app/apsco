// ============================================================================
// StatusScreen.js - PRODUCTION READY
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
import ApplicationsStatus from './ApplicationsStatus';
import { styles, COLORS } from './StatusStyles';
import Header from '../Header';
import { useApp } from '../context/AppContext';
import { translations } from '../constants/Translations'; 
import { supabase } from '../src/config/supabase';
import { fetchUserApplications } from '../api/APIService';
import { subscribeToUserApplications } from '../api/RealtimeService';

const { width } = Dimensions.get('window');

const StatusScreen = () => {
  const { isDarkMode, language } = useApp();
  const t = translations[language] || translations.English;

  const theme = {
    bg: isDarkMode ? '#121212' : '#F8F9FA',
    text: isDarkMode ? '#FFFFFF' : '#1F2937',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
  };

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [applications, setApplications] = useState([]);
  
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    let unsubscribe = null;

    const initialize = async () => {
      await fetchRealtimeData();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        unsubscribe = subscribeToUserApplications(user.id, async () => {
          await fetchRealtimeData();
        });
      }
    };

    initialize();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const fetchRealtimeData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setApplications([]);
        return;
      }

      const data = await fetchUserApplications(user.id);
      setApplications(data || []);
    } catch (err) {
      console.error("Error loading StatusScreen data:", err);
    } finally {
      setIsLoading(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    }
  };

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchRealtimeData();
    setIsRefreshing(false);
  }, []);

  // --- Dynamic Calculations (Replaces MOCK_SUMMARY) ---
  const summary = {
    totalApplications: applications.length,
    pendingApplications: applications.filter(a => a.status === 'pending').length,
    rejectedApplications: applications.filter(a => a.status === 'rejected').length,
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Pending';
    const date = new Date(dateString);
    const today = new Date();
    if (date.toDateString() === today.toDateString()) return 'Today';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const SummaryHeader = () => (
    <View style={styles.summaryContainer}>
      <Text style={styles.summaryMainTitle}>{t.status_overview}</Text>
      <View style={styles.summaryGrid}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryCardIcon}><Text style={styles.summaryCardEmoji}>📝</Text></View>
          <Text style={styles.summaryCardLabel}>{t.applications}</Text>
          <Text style={styles.summaryCardValue}>{summary.totalApplications}</Text>
        </View>
        <View style={[styles.summaryCard, styles.summaryCardHalf]}>
          <View style={styles.summaryCardIcon}><Text style={styles.summaryCardEmoji}>⏳</Text></View>
          <Text style={styles.summaryCardLabel}>{t.pending}</Text>
          <Text style={styles.summaryCardValue}>{summary.pendingApplications}</Text>
        </View>
        <View style={[styles.summaryCard, styles.summaryCardHalf]}>
          <View style={styles.summaryCardIcon}><Text style={styles.summaryCardEmoji}>❌</Text></View>
          <Text style={styles.summaryCardLabel}>{t.rejected}</Text>
          <Text style={styles.summaryCardValue}>{summary.rejectedApplications}</Text>
        </View>
      </View>
    </View>
  );

  const RecentActivity = () => {
    // Show top 3 most recent updates
    const recent = applications.slice(0, 3);
    if (recent.length === 0) return null;

    return (
      <View style={styles.recentActivitySection}>
        <Text style={styles.recentActivityTitle}>{t.recent_activity}</Text>
        {recent.map((item) => (
          <View key={item.id} style={styles.activityItem}>
            <View style={styles.activityIconContainer}>
              <Text style={styles.activityIcon}>📄</Text>
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Application {item.status}</Text>
              <Text style={styles.activitySubtitle}>{item.schools?.name || item.school_name}</Text>
            </View>
            <View style={styles.activityRight}>
              <Text style={styles.activityDate}>{formatDate(item.application_date || item.created_at)}</Text>
              <View style={[styles.activityStatusBadge, { backgroundColor: item.status === 'accepted' ? COLORS.success : COLORS.warning }]}>
                <Text style={styles.activityStatusText}>{item.status === 'accepted' ? '✓' : '⏳'}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  if (isLoading) return <View style={[styles.container, { backgroundColor: theme.bg }]}><Header onNotificationPress={() => {}} onProfilePress={() => {}} /><Text style={{textAlign:'center', marginTop: 20, color: theme.text}}>Loading real-time status...</Text></View>;

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar style={isDarkMode ? "light" : "dark"} />
      <Header onNotificationPress={() => {}} onProfilePress={() => {}} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          <SummaryHeader />
          <RecentActivity />
          {/* Use the live applications state */}
          <ApplicationsStatus applications={applications} isLoading={isLoading} />
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default StatusScreen;
