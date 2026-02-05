// ============================================================================
// ApplicationsStatus.js - PRODUCTION READY (Real-time Integrated)
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import StatusModal from './StatusModal';
import { styles, COLORS } from './StatusStyles';
import { supabase } from '../src/config/supabase'; // Adjust path if necessary
import { subscribeToUserApplications } from '../api/RealtimeService';

const ApplicationsStatus = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    setupSync();
  }, []);

  /**
   * Initial Data Load & Realtime Subscription Setup
   */
  const setupSync = async () => {
    try {
      setIsLoading(true);

      // 1. Get Current User Session
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsLoading(false);
        return;
      }

      // 2. Initial Fetch from Database
      await loadApplications(user.id);

      // 3. Subscribe to Realtime Updates from Admin Web App
      const unsubscribe = subscribeToUserApplications(user.id, (payload) => {
        handleRealtimeUpdate(payload);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error("Sync Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadApplications = async (userId) => {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      Alert.alert("Sync Error", "Could not fetch your applications.");
    } else {
      setApplications(data || []);
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }
  };

  /**
   * Handles incoming changes from the apsco-admin web app
   */
  const handleRealtimeUpdate = (payload) => {
    const updatedApp = payload.new;
    
    setApplications(currentApps => {
      const exists = currentApps.find(a => a.id === updatedApp.id);
      if (exists) {
        // Notify user if status changed
        if (exists.status !== updatedApp.status) {
          Alert.alert(
            "Application Update", 
            `Your application to ${updatedApp.school_name} is now ${updatedApp.status.toUpperCase()}.`
          );
        }
        return currentApps.map(app => app.id === updatedApp.id ? updatedApp : app);
      }
      return [updatedApp, ...currentApps];
    });
  };

  const handleApplicationPress = (application) => {
    setSelectedApplication(application);
    setShowModal(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Pending';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'accepted': return COLORS.success;
      case 'pending': return COLORS.warning;
      case 'rejected': return COLORS.error;
      default: return COLORS.textSecondary;
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'accepted': return '✓';
      case 'pending': return '⏳';
      case 'rejected': return '✕';
      default: return '•';
    }
  };

  // --- Inline Sub-Components ---

  const SkeletonLoader = () => (
    <View style={styles.applicationsContainer}>
      {[1, 2, 3].map((_, idx) => (
        <View key={idx} style={[styles.skeletonApplicationCard, { opacity: 0.5 }]} />
      ))}
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyApplicationsContainer}>
      <Text style={styles.emptyStateIconText}>📝</Text>
      <Text style={styles.emptyStateTitle}>No Applications Yet</Text>
      <Text style={styles.emptyStateSubtitle}>Start your journey by applying to schools.</Text>
    </View>
  );

  const ApplicationCard = ({ application, index }) => {
    const anim = useState(new Animated.Value(0))[0];
    useEffect(() => {
      Animated.spring(anim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true, delay: index * 50 }).start();
    }, []);

    return (
      <Animated.View style={[styles.applicationCard, { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }] }]}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => handleApplicationPress(application)}>
          <View style={styles.applicationCardHeader}>
            <View style={styles.applicationLogoContainer}>
              <Text style={styles.applicationLogoPlaceholder}>{application.school_name?.charAt(0)}</Text>
            </View>
            <View style={styles.applicationHeaderContent}>
              <Text style={styles.applicationSchoolName}>{application.school_name}</Text>
              <Text style={styles.applicationClass}>{application.class_applied}</Text>
            </View>
            <View style={[styles.applicationStatusBadge, { backgroundColor: getStatusColor(application.status) + '20' }]}>
              <Text style={[styles.applicationStatusIcon, { color: getStatusColor(application.status) }]}>
                {getStatusIcon(application.status)}
              </Text>
            </View>
          </View>

          <View style={styles.applicationCardBody}>
            <View style={styles.applicationInfoRow}>
              <View style={styles.applicationInfoItem}>
                <Text style={styles.applicationInfoLabel}>Student</Text>
                <Text style={styles.applicationInfoValue}>{application.student_name}</Text>
              </View>
              <View style={styles.applicationInfoItem}>
                <Text style={styles.applicationInfoLabel}>Applied</Text>
                <Text style={styles.applicationInfoValue}>{formatDate(application.created_at)}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.applicationCardBottomBar}>
            <Text style={styles.applicationSubmissionId}>{application.submission_id || `ID: ${application.id.slice(0,8)}`}</Text>
            <Text style={styles.applicationViewDetails}>Details →</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const StatusSummary = () => {
    const stats = {
      accepted: applications.filter(a => a.status === 'accepted').length,
      pending: applications.filter(a => a.status === 'pending').length,
      rejected: applications.filter(a => a.status === 'rejected').length,
    };

    return (
      <View style={styles.applicationsSummaryContainer}>
        {Object.entries(stats).map(([key, val]) => (
          <View key={key} style={styles.summaryItem}>
            <View style={[styles.summaryItemDot, { backgroundColor: getStatusColor(key) }]} />
            <Text style={styles.summaryItemText}>{val} {key.charAt(0).toUpperCase() + key.slice(1)}</Text>
          </View>
        ))}
      </View>
    );
  };

  if (isLoading) return <SkeletonLoader />;
  if (applications.length === 0) return <EmptyState />;

  return (
    <View style={styles.applicationsContainer}>
      <StatusSummary />
      <ScrollView 
        style={styles.applicationsScrollView} 
        contentContainerStyle={styles.applicationsScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {applications.map((app, index) => (
            <ApplicationCard key={app.id} application={app} index={index} />
          ))}
        </Animated.View>
      </ScrollView>

      <StatusModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        type="application"
        data={selectedApplication}
      />
    </View>
  );
};

export default ApplicationsStatus;