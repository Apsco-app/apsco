
// Status2/StatusDashboard.js

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import ApplicantCard from './ApplicantCard';
import ApplicationDetail from './ApplicationDetail';
import { mockApplicants, getApplicantsByStatus } from './statusMockData';

const StatusDashboard = () => {
  const [selectedTab, setSelectedTab] = useState('pending');
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [applicants, setApplicants] = useState(mockApplicants);

  const tabs = [
    { key: 'pending', label: 'Pending' },
    { key: 'accepted', label: 'Accepted' },
    { key: 'rejected', label: 'Rejected' }
  ];

  const getFilteredApplicants = () => {
    return applicants.filter(app => app.applicationStatus === selectedTab);
  };

  const getCounts = () => {
    return {
      pending: applicants.filter(app => app.applicationStatus === 'pending').length,
      accepted: applicants.filter(app => app.applicationStatus === 'accepted').length,
      rejected: applicants.filter(app => app.applicationStatus === 'rejected').length
    };
  };

  const handleApplicantPress = (applicant) => {
    setSelectedApplicant(applicant);
  };

  const handleBackToList = () => {
    setSelectedApplicant(null);
  };

  const handleStatusUpdate = (applicantId, newStatus) => {
    setApplicants(prevApplicants =>
      prevApplicants.map(app =>
        app.id === applicantId ? { ...app, applicationStatus: newStatus } : app
      )
    );
    setSelectedApplicant(null);
  };

  if (selectedApplicant) {
    return (
      <ApplicationDetail
        applicant={selectedApplicant}
        onBack={handleBackToList}
        onStatusUpdate={handleStatusUpdate}
      />
    );
  }

  const counts = getCounts();
  const filteredApplicants = getFilteredApplicants();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Application Status</Text>
        <Text style={styles.headerSubtitle}>Manage student applications</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{counts.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#66BB6A' }]}>{counts.accepted}</Text>
          <Text style={styles.statLabel}>Accepted</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#EF5350' }]}>{counts.rejected}</Text>
          <Text style={styles.statLabel}>Rejected</Text>
        </View>
      </View>

      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              selectedTab === tab.key && styles.tabActive
            ]}
            onPress={() => setSelectedTab(tab.key)}
          >
            <Text style={[
              styles.tabText,
              selectedTab === tab.key && styles.tabTextActive
            ]}>
              {tab.label}
            </Text>
            <View style={[
              styles.tabBadge,
              selectedTab === tab.key && styles.tabBadgeActive
            ]}>
              <Text style={[
                styles.tabBadgeText,
                selectedTab === tab.key && styles.tabBadgeTextActive
              ]}>
                {counts[tab.key]}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {filteredApplicants.length > 0 ? (
        <FlatList
          data={filteredApplicants}
          renderItem={({ item }) => (
            <ApplicantCard
              applicant={item}
              onPress={handleApplicantPress}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>📋</Text>
          <Text style={styles.emptyStateTitle}>No Applications</Text>
          <Text style={styles.emptyStateText}>
            There are no {selectedTab} applications at the moment
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0'
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500'
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E88E5',
    marginBottom: 4
  },
  statLabel: {
    fontSize: 12,
    color: '#757575',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 6
  },
  tabActive: {
    backgroundColor: '#1E88E5'
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#757575'
  },
  tabTextActive: {
    color: '#FFFFFF'
  },
  tabBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 24,
    alignItems: 'center'
  },
  tabBadgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)'
  },
  tabBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#757575'
  },
  tabBadgeTextActive: {
    color: '#FFFFFF'
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 24
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 8
  },
  emptyStateText: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
    lineHeight: 20
  }
});

export default StatusDashboard;
