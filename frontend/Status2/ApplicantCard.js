// Status2/ApplicantCard.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ApplicantCard = ({ applicant, onPress }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#FFA726';
      case 'accepted':
        return '#66BB6A';
      case 'rejected':
        return '#EF5350';
      default:
        return '#9E9E9E';
    }
  };

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(applicant)}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.studentInfo}>
          <Text style={styles.studentName}>{applicant.studentName}</Text>
          <Text style={styles.classApplied}>{applicant.classApplied}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(applicant.applicationStatus) }]}>
          <Text style={styles.statusText}>{getStatusLabel(applicant.applicationStatus)}</Text>
        </View>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.applicationId}>ID: {applicant.id}</Text>
        <Text style={styles.applicationDate}>{formatDate(applicant.applicationDate)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0'
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  },
  studentInfo: {
    flex: 1,
    marginRight: 12
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4
  },
  classApplied: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500'
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    minWidth: 80,
    alignItems: 'center'
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF'
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5'
  },
  applicationId: {
    fontSize: 12,
    color: '#9E9E9E',
    fontWeight: '500'
  },
  applicationDate: {
    fontSize: 12,
    color: '#9E9E9E',
    fontWeight: '500'
  }
});

export default ApplicantCard;