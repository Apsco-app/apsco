// ============================================================================
// ApplicationsStatus.js
// School Application Tracking with Status & Actions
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

// Mock application data - Replace with API
const MOCK_APPLICATIONS = [
  {
    id: 'app_001',
    schoolName: 'St. Mary\'s College Kisubi',
    schoolLogo: null,
    classApplied: 'Senior 4',
    studentName: 'John Mukasa',
    applicationDate: '2025-11-15T10:00:00',
    status: 'accepted',
    submissionId: 'APP-SMCK-2025-001',
    documents: ['Birth Certificate', 'PLE Certificate', 'Recommendation Letter'],
    applicationFee: 50000,
    decisionDate: '2025-12-10T14:30:00',
    admissionLetterUrl: 'https://example.com/admission-letter.pdf',
    notes: 'Congratulations! Your application has been successful.',
  },
  {
    id: 'app_002',
    schoolName: 'King\'s College Budo',
    schoolLogo: null,
    classApplied: 'Senior 1',
    studentName: 'David Okello',
    applicationDate: '2025-12-01T09:30:00',
    status: 'pending',
    submissionId: 'APP-KCB-2025-045',
    documents: ['Birth Certificate', 'PLE Certificate'],
    applicationFee: 75000,
    decisionDate: null,
    admissionLetterUrl: null,
    notes: 'Your application is under review. Decision expected by December 20, 2025.',
  },
  {
    id: 'app_003',
    schoolName: 'Gayaza High School',
    schoolLogo: null,
    classApplied: 'Senior 2',
    studentName: 'Sarah Nakato',
    applicationDate: '2025-11-20T14:15:00',
    status: 'accepted',
    submissionId: 'APP-GHS-2025-078',
    documents: ['Birth Certificate', 'UCE Certificate', 'Transfer Letter'],
    applicationFee: 60000,
    decisionDate: '2025-12-05T16:00:00',
    admissionLetterUrl: 'https://example.com/admission-letter-ghs.pdf',
    notes: 'Admission granted. Please report on January 15, 2026.',
  },
  {
    id: 'app_004',
    schoolName: 'Mengo Senior School',
    schoolLogo: null,
    classApplied: 'Senior 3',
    studentName: 'James Mutumba',
    applicationDate: '2025-10-25T11:45:00',
    status: 'rejected',
    submissionId: 'APP-MSS-2025-112',
    documents: ['Birth Certificate', 'UCE Certificate'],
    applicationFee: 40000,
    decisionDate: '2025-11-15T10:30:00',
    admissionLetterUrl: null,
    notes: 'Unfortunately, we are unable to offer admission at this time due to limited space.',
    rejectionReason: 'Limited space available. All slots have been filled.',
  },
  {
    id: 'app_005',
    schoolName: 'Namilyango College',
    schoolLogo: null,
    classApplied: 'Senior 1',
    studentName: 'Peter Ssemakula',
    applicationDate: '2025-12-12T08:20:00',
    status: 'pending',
    submissionId: 'APP-NC-2025-203',
    documents: ['Birth Certificate', 'PLE Certificate', 'Medical Report'],
    applicationFee: 80000,
    decisionDate: null,
    admissionLetterUrl: null,
    notes: 'Application received. Documents are being verified.',
  },
];

const ApplicationsStatus = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    // TODO: Replace with actual API call
    // const response = await fetchApplications();
    
    setTimeout(() => {
      setApplications(MOCK_APPLICATIONS);
      setIsLoading(false);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 800);
  };

  const handleApplicationPress = (application) => {
    setSelectedApplication(application);
    setShowModal(true);
  };

  const handleDownloadAdmissionLetter = (application) => {
    // TODO: Implement actual download functionality
    Alert.alert(
      'Download Admission Letter',
      `Downloading admission letter for ${application.schoolName}...`,
      [{ text: 'OK' }]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return COLORS.success;
      case 'pending':
        return COLORS.warning;
      case 'rejected':
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'accepted':
        return 'Accepted';
      case 'pending':
        return 'Pending Review';
      case 'rejected':
        return 'Rejected';
      default:
        return status;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return '✓';
      case 'pending':
        return '⏳';
      case 'rejected':
        return '✕';
      default:
        return '•';
    }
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
      <View style={styles.applicationsContainer}>
        {[1, 2, 3].map((_, idx) => (
          <Animated.View
            key={idx}
            style={[styles.skeletonApplicationCard, { opacity }]}
          />
        ))}
      </View>
    );
  };

  // Inline Empty State
  const EmptyState = () => (
    <View style={styles.emptyApplicationsContainer}>
      <View style={styles.emptyStateIcon}>
        <Text style={styles.emptyStateIconText}>📝</Text>
      </View>
      <Text style={styles.emptyStateTitle}>No Applications Yet</Text>
      <Text style={styles.emptyStateSubtitle}>
        Start your education journey by applying to schools
      </Text>
      <TouchableOpacity style={styles.emptyStateCTA}>
        <Text style={styles.emptyStateCTAText}>Browse Schools</Text>
      </TouchableOpacity>
    </View>
  );

  // Application Card Component (Inline)
  const ApplicationCard = ({ application, index }) => {
    const animValue = useState(new Animated.Value(0))[0];

    useEffect(() => {
      Animated.timing(animValue, {
        toValue: 1,
        duration: 300,
        delay: index * 60,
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
          styles.applicationCard,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleApplicationPress(application)}
        >
          <View style={styles.applicationCardHeader}>
            <View style={styles.applicationLogoContainer}>
              <Text style={styles.applicationLogoPlaceholder}>
                {application.schoolName.charAt(0)}
              </Text>
            </View>

            <View style={styles.applicationHeaderContent}>
              <Text style={styles.applicationSchoolName}>
                {application.schoolName}
              </Text>
              <Text style={styles.applicationClass}>
                {application.classApplied}
              </Text>
            </View>

            <View
              style={[
                styles.applicationStatusBadge,
                { backgroundColor: getStatusColor(application.status) + '20' },
              ]}
            >
              <Text
                style={[
                  styles.applicationStatusIcon,
                  { color: getStatusColor(application.status) },
                ]}
              >
                {getStatusIcon(application.status)}
              </Text>
            </View>
          </View>

          <View style={styles.applicationCardBody}>
            <View style={styles.applicationInfoRow}>
              <View style={styles.applicationInfoItem}>
                <Text style={styles.applicationInfoLabel}>Student</Text>
                <Text style={styles.applicationInfoValue}>
                  {application.studentName}
                </Text>
              </View>

              <View style={styles.applicationInfoItem}>
                <Text style={styles.applicationInfoLabel}>Applied</Text>
                <Text style={styles.applicationInfoValue}>
                  {formatDate(application.applicationDate)}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.applicationStatusLabel,
                { backgroundColor: getStatusColor(application.status) + '10' },
              ]}
            >
              <View
                style={[
                  styles.applicationStatusDot,
                  { backgroundColor: getStatusColor(application.status) },
                ]}
              />
              <Text
                style={[
                  styles.applicationStatusText,
                  { color: getStatusColor(application.status) },
                ]}
              >
                {getStatusLabel(application.status)}
              </Text>
            </View>

            {application.status === 'rejected' && application.rejectionReason && (
              <View style={styles.applicationRejectionContainer}>
                <Text style={styles.applicationRejectionLabel}>Reason:</Text>
                <Text style={styles.applicationRejectionReason}>
                  {application.rejectionReason}
                </Text>
              </View>
            )}
          </View>

          {application.status === 'accepted' && (
            <View style={styles.applicationCardFooter}>
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleDownloadAdmissionLetter(application);
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.downloadButtonIcon}>📄</Text>
                <Text style={styles.downloadButtonText}>
                  Download Admission Letter
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {application.status === 'pending' && (
            <View style={styles.applicationCardFooter}>
              <View style={styles.pendingNotice}>
                <Text style={styles.pendingNoticeIcon}>⏱️</Text>
                <Text style={styles.pendingNoticeText}>
                  Decision expected soon
                </Text>
              </View>
            </View>
          )}

          <View style={styles.applicationCardBottomBar}>
            <Text style={styles.applicationSubmissionId}>
              {application.submissionId}
            </Text>
            <Text style={styles.applicationViewDetails}>Tap for details →</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  // Status Summary Component (Inline)
  const StatusSummary = () => {
    const accepted = applications.filter(app => app.status === 'accepted').length;
    const pending = applications.filter(app => app.status === 'pending').length;
    const rejected = applications.filter(app => app.status === 'rejected').length;

    return (
      <View style={styles.applicationsSummaryContainer}>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryItemDot, { backgroundColor: COLORS.success }]} />
          <Text style={styles.summaryItemText}>
            {accepted} Accepted
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <View style={[styles.summaryItemDot, { backgroundColor: COLORS.warning }]} />
          <Text style={styles.summaryItemText}>
            {pending} Pending
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <View style={[styles.summaryItemDot, { backgroundColor: COLORS.error }]} />
          <Text style={styles.summaryItemText}>
            {rejected} Rejected
          </Text>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return <SkeletonLoader />;
  }

  if (applications.length === 0) {
    return <EmptyState />;
  }

  return (
    <View style={styles.applicationsContainer}>
      <StatusSummary />

      <ScrollView
        style={styles.applicationsScrollView}
        contentContainerStyle={styles.applicationsScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {applications.map((application, index) => (
            <ApplicationCard
              key={application.id}
              application={application}
              index={index}
            />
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