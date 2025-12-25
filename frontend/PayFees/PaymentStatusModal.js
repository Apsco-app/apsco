// PayFees/PaymentStatusModal.js

import React, { useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
  Animated
} from 'react-native';
import { styles } from './payFeesStyles';
import ReceiptGenerator from './ReceiptGenerator';

const PaymentStatusModal = ({ visible, status, message, transactionId, onClose }) => {
  const scaleAnim = new Animated.Value(0);

  // PayFees/PaymentStatusModal.js

useEffect(() => {
  let pollInterval;

  if (visible && status === 'processing' && transactionId) {
    // Start asking the backend for status every 3 seconds
    pollInterval = setInterval(async () => {
      try {
        const result = await PaymentProcessor.verifyPaymentStatus(transactionId);
        
        if (result.status === 'success') {
          clearInterval(pollInterval);
          // You might need a way to tell PayFeesScreen that status changed
          // For now, simple Alert or logic update
        } else if (result.status === 'failed') {
          clearInterval(pollInterval);
        }
      } catch (e) {
        console.error("Polling error", e);
      }
    }, 3000);
  }

  return () => clearInterval(pollInterval);
}, [visible, status, transactionId]);

  const getStatusIcon = () => {
    switch (status) {
      case 'processing':
        return <ActivityIndicator size="large" color="#1E88E5" />;
      case 'success':
        return <Text style={styles.statusIconSuccess}>✓</Text>;
      case 'failed':
        return <Text style={styles.statusIconFailed}>✕</Text>;
      default:
        return null;
    }
  };

  const getStatusTitle = () => {
    switch (status) {
      case 'processing':
        return 'Processing Payment';
      case 'success':
        return 'Payment Successful';
      case 'failed':
        return 'Payment Failed';
      default:
        return '';
    }
  };

  const getStatusMessage = () => {
    if (message) return message;
    
    switch (status) {
      case 'processing':
        return 'Please wait while we process your payment...';
      case 'success':
        return 'Your school fees payment has been processed successfully.';
      case 'failed':
        return 'We could not process your payment. Please try again.';
      default:
        return '';
    }
  };

  const handleDownloadReceipt = async () => {
    try {
      await ReceiptGenerator.downloadReceipt();
    } catch (error) {
      console.error('Failed to download receipt:', error);
    }
  };

  const handleShareReceipt = async () => {
    try {
      await ReceiptGenerator.shareReceipt();
    } catch (error) {
      console.error('Failed to share receipt:', error);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={status !== 'processing' ? onClose : undefined}
    >
      <View style={styles.modalOverlay}>
        <Animated.View 
          style={[
            styles.modalContent,
            { transform: [{ scale: scaleAnim }] }
          ]}
        >
          {/* Status Icon */}
          <View style={styles.statusIconContainer}>
            {getStatusIcon()}
          </View>

          {/* Status Title */}
          <Text style={styles.statusTitle}>{getStatusTitle()}</Text>

          {/* Status Message */}
          <Text style={styles.statusMessage}>{getStatusMessage()}</Text>

          {/* Transaction ID (if success) */}
          {status === 'success' && transactionId && (
            <View style={styles.transactionIdContainer}>
              <Text style={styles.transactionIdLabel}>Transaction ID</Text>
              <Text style={styles.transactionId}>{transactionId}</Text>
            </View>
          )}

          {/* Action Buttons */}
          {status === 'success' && (
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={handleDownloadReceipt}
                activeOpacity={0.8}
              >
                <Text style={styles.downloadButtonText}>📄 Download Receipt</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareButton}
                onPress={handleShareReceipt}
                activeOpacity={0.8}
              >
                <Text style={styles.shareButtonText}>📤 Share via WhatsApp</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Close Button */}
          {status !== 'processing' && (
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.closeButtonText}>
                {status === 'success' ? 'Done' : 'Try Again'}
              </Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      </View>
    </Modal>
  );
};

export default PaymentStatusModal;