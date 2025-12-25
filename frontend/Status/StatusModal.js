// ============================================================================
// StatusModal.js
// Reusable Modal for Payment Receipts & Application Details
// ============================================================================

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { styles, COLORS } from './StatusStyles'

const { height } = Dimensions.get('window');

const StatusModal = ({ visible, onClose, type, data }) => {
  const slideAnim = useState(new Animated.Value(height))[0];
  const backdropAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          friction: 9,
          tension: 50,
        }),
        Animated.timing(backdropAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  };

  const handleDownloadPDF = () => {
    // TODO: Implement actual PDF download
    Alert.alert(
      'Download',
      'PDF download functionality will be implemented',
      [{ text: 'OK' }]
    );
  };

  const formatCurrency = (amount) => {
    return `UGX ${amount.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'successful':
      case 'accepted':
        return COLORS.success;
      case 'pending':
        return COLORS.warning;
      case 'failed':
      case 'rejected':
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  if (!data) return null;

  // Payment Receipt Content
  const PaymentReceiptContent = () => (
    <View style={styles.modalContentContainer}>
      <View style={styles.modalHeader}>
        <View style={styles.modalIconContainer}>
          <Text style={styles.modalIcon}>🧾</Text>
        </View>
        <Text style={styles.modalTitle}>Payment Receipt</Text>
        <Text style={styles.modalSubtitle}>Transaction Details</Text>
      </View>

      <View style={styles.modalDivider} />

      <View
        style={[
          styles.modalStatusBanner,
          { backgroundColor: getStatusColor(data.status) + '15' },
        ]}
      >
        <View
          style={[
            styles.modalStatusDot,
            { backgroundColor: getStatusColor(data.status) },
          ]}
        />
        <Text
          style={[
            styles.modalStatusText,
            { color: getStatusColor(data.status) },
          ]}
        >
          {data.status === 'successful' ? 'Payment Successful' : 
           data.status === 'pending' ? 'Payment Pending' : 'Payment Failed'}
        </Text>
      </View>

      <View style={styles.modalAmountSection}>
        <Text style={styles.modalAmountLabel}>Amount Paid</Text>
        <Text style={styles.modalAmountValue}>
          {formatCurrency(data.amount)}
        </Text>
      </View>

      <View style={styles.modalDetailsSection}>
        <DetailRow label="School" value={data.schoolName} />
        <DetailRow label="Student" value={data.studentName} />
        <DetailRow label="Class" value={data.class} />
        <DetailRow label="Term" value={data.term} />
        <DetailRow label="Payment Method" value={data.paymentMethod} />
        <DetailRow label="Transaction ID" value={data.transactionId} />
        <DetailRow label="Reference" value={data.reference} />
        <DetailRow label="Date & Time" value={formatDate(data.date)} />
      </View>

      <View style={styles.modalFooterNote}>
        <Text style={styles.modalFooterNoteIcon}>ℹ️</Text>
        <Text style={styles.modalFooterNoteText}>
          Keep this receipt for your records. You can download a PDF version below.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.modalDownloadButton}
        onPress={handleDownloadPDF}
        activeOpacity={0.8}
      >
        <Text style={styles.modalDownloadButtonIcon}>📥</Text>
        <Text style={styles.modalDownloadButtonText}>Download PDF Receipt</Text>
      </TouchableOpacity>
    </View>
  );

  // Application Details Content
  const ApplicationDetailsContent = () => (
    <View style={styles.modalContentContainer}>
      <View style={styles.modalHeader}>
        <View style={styles.modalIconContainer}>
          <Text style={styles.modalIcon}>📋</Text>
        </View>
        <Text style={styles.modalTitle}>Application Details</Text>
        <Text style={styles.modalSubtitle}>{data.schoolName}</Text>
      </View>

      <View style={styles.modalDivider} />

      <View
        style={[
          styles.modalStatusBanner,
          { backgroundColor: getStatusColor(data.status) + '15' },
        ]}
      >
        <View
          style={[
            styles.modalStatusDot,
            { backgroundColor: getStatusColor(data.status) },
          ]}
        />
        <Text
          style={[
            styles.modalStatusText,
            { color: getStatusColor(data.status) },
          ]}
        >
          {data.status === 'accepted' ? 'Application Accepted' :
           data.status === 'pending' ? 'Under Review' : 'Application Rejected'}
        </Text>
      </View>

      <View style={styles.modalDetailsSection}>
        <DetailRow label="Student Name" value={data.studentName} />
        <DetailRow label="Class Applied" value={data.classApplied} />
        <DetailRow label="Submission ID" value={data.submissionId} />
        <DetailRow label="Application Date" value={formatDate(data.applicationDate)} />
        <DetailRow
          label="Application Fee"
          value={formatCurrency(data.applicationFee)}
        />
        {data.decisionDate && (
          <DetailRow label="Decision Date" value={formatDate(data.decisionDate)} />
        )}
      </View>

      <View style={styles.modalDocumentsSection}>
        <Text style={styles.modalSectionTitle}>Submitted Documents</Text>
        {data.documents.map((doc, index) => (
          <View key={index} style={styles.modalDocumentItem}>
            <Text style={styles.modalDocumentIcon}>✓</Text>
            <Text style={styles.modalDocumentText}>{doc}</Text>
          </View>
        ))}
      </View>

      {data.notes && (
        <View style={styles.modalNotesSection}>
          <Text style={styles.modalSectionTitle}>
            {data.status === 'rejected' ? 'Rejection Reason' : 'Additional Notes'}
          </Text>
          <View
            style={[
              styles.modalNotesBox,
              { backgroundColor: getStatusColor(data.status) + '10' },
            ]}
          >
            <Text style={styles.modalNotesText}>{data.notes}</Text>
          </View>
        </View>
      )}

      {data.status === 'accepted' && (
        <TouchableOpacity
          style={styles.modalDownloadButton}
          onPress={handleDownloadPDF}
          activeOpacity={0.8}
        >
          <Text style={styles.modalDownloadButtonIcon}>📄</Text>
          <Text style={styles.modalDownloadButtonText}>
            Download Admission Letter
          </Text>
        </TouchableOpacity>
      )}

      {data.status === 'pending' && (
        <View style={styles.modalFooterNote}>
          <Text style={styles.modalFooterNoteIcon}>⏱️</Text>
          <Text style={styles.modalFooterNoteText}>
            Your application is being reviewed. You will be notified once a decision is made.
          </Text>
        </View>
      )}
    </View>
  );

  // Detail Row Component (Inline)
  const DetailRow = ({ label, value }) => (
    <View style={styles.modalDetailRow}>
      <Text style={styles.modalDetailLabel}>{label}</Text>
      <Text style={styles.modalDetailValue}>{value}</Text>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={handleClose}
        >
          <Animated.View
            style={[
              styles.modalBackdropAnimated,
              { opacity: backdropAnim },
            ]}
          />
        </TouchableOpacity>

        <Animated.View
          style={[
            styles.modalContainer,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.modalHandle}>
            <View style={styles.modalHandleBar} />
          </View>

          <ScrollView
            style={styles.modalScrollView}
            contentContainerStyle={styles.modalScrollContent}
            showsVerticalScrollIndicator={false}
          >
            {type === 'payment' ? (
              <PaymentReceiptContent />
            ) : (
              <ApplicationDetailsContent />
            )}
          </ScrollView>

          <View style={styles.modalCloseButtonContainer}>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={handleClose}
              activeOpacity={0.8}
            >
              <Text style={styles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default StatusModal;