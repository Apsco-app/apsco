// Status2/ApplicationDetail.js

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import PdfUploadModal from './PdfUploadModal';
import { updateApplicantStatus } from './statusMockData';

const ApplicationDetail = ({ applicant, onBack, onStatusUpdate }) => {
  const [currentStatus, setCurrentStatus] = useState(applicant.applicationStatus);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [admissionLetter, setAdmissionLetter] = useState(applicant.admissionLetter);

  const handleAccept = async () => {
    Alert.alert(
      'Accept Application',
      `Are you sure you want to accept ${applicant.studentName}'s application?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          style: 'default',
          onPress: async () => {
            try {
              await updateApplicantStatus(applicant.id, 'accepted');
              setCurrentStatus('accepted');
              onStatusUpdate && onStatusUpdate(applicant.id, 'accepted');
              Alert.alert('Success', 'Application accepted successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to accept application');
            }
          }
        }
      ]
    );
  };

  const handleReject = async () => {
    Alert.alert(
      'Reject Application',
      `Are you sure you want to reject ${applicant.studentName}'s application?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: async () => {
            try {
              await updateApplicantStatus(applicant.id, 'rejected');
              setCurrentStatus('rejected');
              onStatusUpdate && onStatusUpdate(applicant.id, 'rejected');
              Alert.alert('Success', 'Application rejected');
            } catch (error) {
              Alert.alert('Error', 'Failed to reject application');
            }
          }
        }
      ]
    );
  };

  const handleUploadComplete = (fileData) => {
    setAdmissionLetter(fileData);
    Alert.alert('Success', 'Admission letter uploaded successfully');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FFA726';
      case 'accepted': return '#66BB6A';
      case 'rejected': return '#EF5350';
      default: return '#9E9E9E';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Application Details</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.statusContainer}>
          <Text style={styles.sectionLabel}>Application Status</Text>
          <View style={[styles.statusBadgeLarge, { backgroundColor: getStatusColor(currentStatus) }]}>
            <Text style={styles.statusBadgeText}>
              {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Full Name</Text>
            <Text style={styles.infoValue}>{applicant.studentName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Class Applied</Text>
            <Text style={styles.infoValue}>{applicant.classApplied}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Age</Text>
            <Text style={styles.infoValue}>{applicant.studentAge} years</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Previous School</Text>
            <Text style={styles.infoValue}>{applicant.previousSchool}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Application Date</Text>
            <Text style={styles.infoValue}>{formatDate(applicant.applicationDate)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Guardian Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Guardian Name</Text>
            <Text style={styles.infoValue}>{applicant.guardianName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoValue}>{applicant.guardianPhone}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email Address</Text>
            <Text style={styles.infoValue}>{applicant.guardianEmail}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Submitted Documents</Text>
          {applicant.documents.map((doc) => (
            <View key={doc.id} style={styles.documentRow}>
              <View style={styles.documentInfo}>
                <Text style={styles.documentName}>{doc.name}</Text>
                <Text style={styles.documentType}>{doc.type.toUpperCase()}</Text>
              </View>
              <View style={[styles.documentStatus, doc.uploaded ? styles.documentUploaded : styles.documentMissing]}>
                <Text style={styles.documentStatusText}>
                  {doc.uploaded ? '✓ Uploaded' : '✗ Missing'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {admissionLetter && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admission Letter</Text>
            <View style={styles.admissionLetterCard}>
              <Text style={styles.admissionLetterName}>{admissionLetter.name}</Text>
              <Text style={styles.admissionLetterDate}>
                Uploaded: {formatDate(admissionLetter.uploadedDate)}
              </Text>
            </View>
          </View>
        )}

        {applicant.rejectionReason && currentStatus === 'rejected' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rejection Reason</Text>
            <Text style={styles.rejectionReason}>{applicant.rejectionReason}</Text>
          </View>
        )}

        {currentStatus === 'pending' && (
          <View style={styles.actionSection}>
            <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
              <Text style={styles.acceptButtonText}>Accept Application</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rejectButton} onPress={handleReject}>
              <Text style={styles.rejectButtonText}>Reject Application</Text>
            </TouchableOpacity>
          </View>
        )}

        {currentStatus === 'accepted' && (
          <View style={styles.actionSection}>
            <TouchableOpacity 
              style={styles.uploadButton} 
              onPress={() => setUploadModalVisible(true)}
            >
              <Text style={styles.uploadButtonText}>
                {admissionLetter ? 'Update Admission Letter' : 'Upload Admission Letter'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      <PdfUploadModal
        visible={uploadModalVisible}
        onClose={() => setUploadModalVisible(false)}
        onUpload={handleUploadComplete}
        applicantId={applicant.id}
        applicantName={applicant.studentName}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0'
  },
  backButton: {
    marginBottom: 8
  },
  backButtonText: {
    fontSize: 16,
    color: '#1E88E5',
    fontWeight: '600'
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212121'
  },
  scrollView: {
    flex: 1
  },
  statusContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center'
  },
  sectionLabel: {
    fontSize: 12,
    color: '#757575',
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  statusBadgeLarge: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20
  },
  statusBadgeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF'
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 16
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5'
  },
  infoLabel: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500',
    flex: 1
  },
  infoValue: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right'
  },
  documentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5'
  },
  documentInfo: {
    flex: 1
  },
  documentName: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '600',
    marginBottom: 4
  },
  documentType: {
    fontSize: 11,
    color: '#9E9E9E',
    fontWeight: '500'
  },
  documentStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12
  },
  documentUploaded: {
    backgroundColor: '#E8F5E9'
  },
  documentMissing: {
    backgroundColor: '#FFEBEE'
  },
  documentStatusText: {
    fontSize: 12,
    fontWeight: '600'
  },
  admissionLetterCard: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1E88E5'
  },
  admissionLetterName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4
  },
  admissionLetterDate: {
    fontSize: 12,
    color: '#757575'
  },
  rejectionReason: {
    fontSize: 14,
    color: '#D32F2F',
    fontWeight: '500',
    lineHeight: 20
  },
  actionSection: {
    marginTop: 16,
    marginHorizontal: 16
  },
  acceptButton: {
    backgroundColor: '#66BB6A',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12
  },
  acceptButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF'
  },
  rejectButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EF5350'
  },
  rejectButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EF5350'
  },
  uploadButton: {
    backgroundColor: '#1E88E5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center'
  },
  uploadButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF'
  }
});

export default ApplicationDetail;