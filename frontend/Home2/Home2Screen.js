/**
 * APSCO - Home2Screen (Admin/School Dashboard)
 * 
 * Primary admin dashboard for school management.
 * Routes to school creation if no school exists, otherwise displays admin dashboard.
 * 
 * Features:
 * - School status monitoring
 * - Payment tracking
 * - Quick action navigation
 * - Dark mode support
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  useColorScheme,
  RefreshControl,
  Dimensions,
  Alert,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { ChatButton } from '../ChatButton';
import AdmissionsSetup from './AdmissionsSetup';
import CreateAdvert from './CreateAdvert';

const { width } = Dimensions.get('window');

const MOCK_PAYMENT_STATUS = {
    status: 'paid',
    expiryDate: '2025-12-31',
};

const Home2Screen = ({ navigation }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [school, setSchool] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  
  // Local state
  const [refreshing, setRefreshing] = useState(false);
  const [showCreateSchool, setShowCreateSchool] = useState(false);
  const [showAdmissions, setShowAdmissions] = useState(false);
  const [showCreateAdvert, setShowCreateAdvert] = useState(false);

  // Color theme
  const colors = {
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
    shadow: isDark ? '#000000' : '#00000020',
  };

  useEffect(() => {
    // Load school data on mount
    loadSchoolData();
  }, [school]);

  const loadSchoolData = async () => {
    try {
      console.log('Loading school data...');
      if (school) {
        setPaymentStatus(MOCK_PAYMENT_STATUS);
      }
    } catch (error) {
      console.error('Error loading school data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSchoolData();
    setRefreshing(false);
  };

  const toggleSchoolStatus = () => {
    Alert.alert(
      'Toggle School Status',
      `Are you sure you want to ${school?.isActive ? 'deactivate' : 'activate'} your school?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            setSchool(prevSchool => ({...prevSchool, isActive: !prevSchool.isActive}));
            console.log('Toggling school status...');
          },
        },
      ]
    );
  };

  const navigateToPayment = () => {
    // Navigate to payment renewal screen
    navigation.navigate('PaymentRenewal', { schoolId: school?.id });
  };

  // If no school exists, show creation flow
  if (!school && showCreateSchool) {
    return (
      <CreateSchool
        onComplete={(newSchoolData) => {
          setShowCreateSchool(false);
          const newSchool = {
              id: `school_${Date.now()}`,
              name: newSchoolData.name,
              motto: newSchoolData.motto,
              logoUrl: newSchoolData.logo?.uri,
              isActive: true,
              totalStudents: 0,
              activeAdmissions: 0,
              activeAdverts: 0,
              profileViews: 0,
              feeBreakdown: newSchoolData.feeBreakdown,
          };
          setSchool(newSchool);
        }}
        onCancel={() => setShowCreateSchool(false)}
      />
    );
  }

  // Show child screens
  if (showAdmissions && school) {
    return (
      <AdmissionsSetup
        school={school}
        onClose={() => setShowAdmissions(false)}
      />
    );
  }

  if (showCreateAdvert && school) {
    return (
      <CreateAdvert
        school={school}
        onClose={() => setShowCreateAdvert(false)}
      />
    );
  }

  // No school exists - show welcome screen
  if (!school) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={colors.background}
        />
        
        <ScrollView
          contentContainerStyle={styles.welcomeContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* APSCO Logo/Brand */}
          <View style={styles.brandContainer}>
            <View style={[styles.logoBadge, { backgroundColor: colors.primary }]}>
              <Icon name="school" size={64} color="#FFFFFF" />
            </View>
            <Text style={[styles.welcomeTitle, { color: colors.text }]}>
              Welcome to APSCO
            </Text>
            <Text style={[styles.welcomeSubtitle, { color: colors.textSecondary }]}>
              Africa's Premier School Connection Platform
            </Text>
          </View>

          {/* Feature Highlights */}
          <View style={styles.featuresContainer}>
            <FeatureCard
              icon="account-multiple"
              title="Reach Parents Nationwide"
              description="Connect with thousands of parents searching for the perfect school"
              colors={colors}
            />
            <FeatureCard
              icon="chart-line"
              title="Boost Enrollment"
              description="Showcase your school's strengths and increase admissions"
              colors={colors}
            />
            <FeatureCard
              icon="shield-check"
              title="Verified Platform"
              description="AI-powered verification ensures trust and credibility"
              colors={colors}
            />
          </View>

          {/* CTA Button */}
          <TouchableOpacity
            style={[styles.ctaButton, { backgroundColor: colors.primary }]}
            onPress={() => setShowCreateSchool(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaButtonText}>Create Your School Profile</Text>
            <Icon name="arrow-right" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Info Section */}
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <Icon name="information" size={24} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              Annual listing fee: UGX 150,000 (Secondary) • UGX 200,000 (University)
            </Text>
          </View>
        </ScrollView>
        <ChatButton />
      </View>
    );
  }

  // School exists - show admin dashboard
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              School Admin Dashboard
            </Text>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              {school.name}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.notificationButton, { backgroundColor: colors.card }]}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Icon name="bell" size={24} color={colors.text} />
            <View style={[styles.badge, { backgroundColor: colors.error }]} />
          </TouchableOpacity>
        </View>

        {/* School Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
          <View style={styles.summaryHeader}>
            <View style={styles.schoolInfo}>
              {school.logoUrl ? (
                <Image
                  source={{ uri: school.logoUrl }}
                  style={styles.schoolLogo}
                />
              ) : (
                <View style={[styles.logoPlaceholder, { backgroundColor: colors.primary }]}>
                  <Icon name="school" size={32} color="#FFFFFF" />
                </View>
              )}
              <View style={styles.schoolDetails}>
                <Text style={[styles.schoolName, { color: colors.text }]}>
                  {school.name}
                </Text>
                <Text style={[styles.schoolMotto, { color: colors.textSecondary }]}>
                  {school.motto}
                </Text>
                <View style={styles.statusRow}>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: school.isActive
                          ? `${colors.success}20`
                          : `${colors.error}20`,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.statusDot,
                        {
                          backgroundColor: school.isActive
                            ? colors.success
                            : colors.error,
                        },
                      ]}
                    />
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color: school.isActive ? colors.success : colors.error,
                        },
                      ]}
                    >
                      {school.isActive ? 'Active' : 'Inactive'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.toggleButton}
                    onPress={toggleSchoolStatus}
                  >
                    <Icon
                      name={school.isActive ? 'pause-circle' : 'play-circle'}
                      size={20}
                      color={colors.primary}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Payment Status */}
          <View style={[styles.paymentSection, { borderTopColor: colors.border }]}>
            <View style={styles.paymentInfo}>
              <Icon
                name={
                  paymentStatus?.status === 'paid'
                    ? 'check-circle'
                    : paymentStatus?.status === 'expiring'
                    ? 'alert-circle'
                    : 'close-circle'
                }
                size={24}
                color={
                  paymentStatus?.status === 'paid'
                    ? colors.success
                    : paymentStatus?.status === 'expiring'
                    ? colors.warning
                    : colors.error
                }
              />
              <View style={styles.paymentText}>
                <Text style={[styles.paymentLabel, { color: colors.textSecondary }]}>
                  Annual Listing Fee
                </Text>
                <Text style={[styles.paymentValue, { color: colors.text }]}>
                  {paymentStatus?.status === 'paid'
                    ? `Valid until ${paymentStatus?.expiryDate}`
                    : paymentStatus?.status === 'expiring'
                    ? `Expiring on ${paymentStatus?.expiryDate}`
                    : 'Payment Required'}
                </Text>
              </View>
            </View>
            {paymentStatus?.status !== 'paid' && (
              <TouchableOpacity
                style={[styles.payButton, { backgroundColor: colors.primary }]}
                onPress={navigateToPayment}
              >
                <Text style={styles.payButtonText}>Pay Now</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="account-group"
            label="Total Students"
            value={school.totalStudents || '0'}
            colors={colors}
          />
          <StatCard
            icon="clipboard-check"
            label="Active Admissions"
            value={school.activeAdmissions || '0'}
            colors={colors}
          />
          <StatCard
            icon="bullhorn"
            label="Running Adverts"
            value={school.activeAdverts || '0'}
            colors={colors}
          />
          <StatCard
            icon="eye"
            label="Profile Views"
            value={school.profileViews || '0'}
            colors={colors}
          />
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Quick Actions
        </Text>
        <View style={styles.actionsGrid}>
          <ActionCard
            icon="clipboard-text"
            label="Set Admissions"
            description="Configure class admissions"
            colors={colors}
            onPress={() => setShowAdmissions(true)}
          />
          <ActionCard
            icon="bullhorn"
            label="Create Advert"
            description="Promote your school"
            colors={colors}
            onPress={() => setShowCreateAdvert(true)}
          />
          <ActionCard
            icon="account-edit"
            label="Edit Profile"
            description="Update school details"
            colors={colors}
            onPress={() => navigation.navigate('EditSchool', { school })}
          />
          <ActionCard
            icon="chart-bar"
            label="Analytics"
            description="View performance metrics"
            colors={colors}
            onPress={() => navigation.navigate('Analytics')}
          />
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 32 }} />
      </ScrollView>
      <ChatButton />
    </View>
  );
};

// Feature Card Component (Welcome Screen)
const FeatureCard = ({ icon, title, description, colors }) => (
  <View style={[styles.featureCard, { backgroundColor: colors.card }]}>
    <View style={[styles.featureIcon, { backgroundColor: `${colors.primary}15` }]}>
      <Icon name={icon} size={32} color={colors.primary} />
    </View>
    <Text style={[styles.featureTitle, { color: colors.text }]}>
      {title}
    </Text>
    <Text style={[styles.featureDescription, { color: colors.textSecondary }]}>
      {description}
    </Text>
  </View>
);

// Stat Card Component
const StatCard = ({ icon, label, value, colors }) => (
  <View style={[styles.statCard, { backgroundColor: colors.card }]}>
    <Icon name={icon} size={28} color={colors.primary} />
    <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
    <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
  </View>
);

// Action Card Component
const ActionCard = ({ icon, label, description, colors, onPress }) => (
  <TouchableOpacity
    style={[styles.actionCard, { backgroundColor: colors.card }]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={[styles.actionIconContainer, { backgroundColor: `${colors.primary}15` }]}>
      <Icon name={icon} size={28} color={colors.primary} />
    </View>
    <View style={styles.actionContent}>
      <Text style={[styles.actionLabel, { color: colors.text }]}>{label}</Text>
      <Text style={[styles.actionDescription, { color: colors.textSecondary }]}>
        {description}
      </Text>
    </View>
    <Icon name="chevron-right" size={24} color={colors.textSecondary} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  welcomeContainer: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#1E88E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    marginBottom: 32,
  },
  featureCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#1E88E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 24,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  summaryCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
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
  summaryHeader: {
    padding: 20,
  },
  schoolInfo: {
    flexDirection: 'row',
  },
  schoolLogo: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 16,
  },
  logoPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  schoolDetails: {
    flex: 1,
  },
  schoolName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  schoolMotto: {
    fontSize: 13,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  toggleButton: {
    padding: 4,
  },
  paymentSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentText: {
    marginLeft: 12,
    flex: 1,
  },
  paymentLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  paymentValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  payButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: (width - 72) / 2,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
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
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  actionsGrid: {
    paddingHorizontal: 24,
    gap: 12,
  },
  actionCard: {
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
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionContent: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 13,
  },
});

export default Home2Screen;