// PayFees/PayFeesScreen.js

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { styles } from './payFeesStyles';
import PaymentProcessor from './PaymentProcessor';
import PaymentStatusModal from './PaymentStatusModal';
import ReceiptGenerator from './ReceiptGenerator';
import Header from '../Header';

const MTN=require('../../assets/MTN.png');
const Airtel=require('../../assets/Airtel.png');
const VISA=require('../../assets/Visa.png');
const PayFeesScreen = () => {
  const [payCode, setPayCode] = useState('');
  const [schoolData, setSchoolData] = useState(null);
  const [loadingSchool, setLoadingSchool] = useState(false);
  const [amount, setAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(''); // New state for Beyonic
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  const paymentMethods = [
    { id: 'mtn', name: 'MTN Mobile Money', image: MTN },
    { id: 'airtel', name: 'Airtel Money', image: Airtel },
    { id: 'visa', name: 'Visa', image: VISA }
  ];

  // Auto-fetch student/school data when pay code changes
  useEffect(() => {
    const fetchSchoolData = async () => {
      if (payCode.length >= 6) {
        setLoadingSchool(true);
        try {
          // REPLACE WITH YOUR BACKEND IP
          const API_BASE = "http://192.168.177.2:8000"; 
          const response = await fetch(`${API_BASE}/payments/verify/${payCode}`);
          const data = await response.json();
          
          if (response.ok) {
            setSchoolData({
              schoolName: data.school_name,
              feeAccount: data.class,
              studentId: data.student_id,
              schoolId: data.school_id,
              studentName: data.student_name,
              outstandingBalance: data.balance
            });
          } else {
            setSchoolData(null);
          }
        } catch (error) {
          console.error("Verification error:", error);
          setSchoolData(null);
        } finally {
          setLoadingSchool(false);
        }
      } else {
        setSchoolData(null);
      }
    };

    const debounceTimer = setTimeout(fetchSchoolData, 500);
    return () => clearTimeout(debounceTimer);
  }, [payCode]);

  const handlePayment = async () => {
    // Validation
    if (!schoolData) {
      Alert.alert('Error', 'Please enter a valid School Pay Code');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid mobile money number');
      return;
    }
    if (!selectedMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }

    setProcessing(true);
    setShowStatusModal(true);

    try {
      const result = await PaymentProcessor.initiatePayment({
        studentId: schoolData.studentId,
        schoolId: schoolData.schoolId,
        amount: parseFloat(amount),
        paymentMethod: selectedMethod,
        phoneNumber: phoneNumber // Sent to Beyonic via Backend
      });

      setPaymentResult(result);

      // If initiation is successful, generate a temporary receipt
      if (result.status === 'success') {
        await ReceiptGenerator.generateReceipt({
          schoolName: schoolData.schoolName,
          payCode,
          amount: parseFloat(amount),
          transactionId: result.transactionId,
          timestamp: result.timestamp,
          paymentMethod: selectedMethod
        });
      }
    } catch (error) {
      setPaymentResult({
        status: 'failed',
        message: error.message || 'Payment failed. Please try again.'
      });
    } finally {
      setProcessing(false);
    }
  };

  const formatCurrency = (value) => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleAmountChange = (text) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    setAmount(cleaned);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header onNotificationPress={() => {}} onProfilePress={() => {}} />
      <ScrollView 
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Pay School Fees</Text>
            <Text style={styles.subtitle}>Enter the Student Pay Code to begin</Text>
          </View>

          {/* Pay Code Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Student Pay Code</Text>
            <TextInput
              style={styles.input}
              value={payCode}
              onChangeText={setPayCode}
              placeholder="e.g. KPS001"
              placeholderTextColor="#999"
              autoCapitalize="characters"
              maxLength={15}
            />
          </View>

          {/* Loading State */}
          {loadingSchool && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#1E88E5" />
              <Text style={styles.loadingText}>Verifying student...</Text>
            </View>
          )}

          {/* Student Info Card */}
          {schoolData && !loadingSchool && (
            <View style={styles.schoolCard}>
              <View style={styles.schoolHeader}>
                <Text style={styles.schoolIcon}>👤</Text>
                <View style={styles.schoolInfo}>
                  <Text style={styles.schoolName}>{schoolData.studentName}</Text>
                  <Text style={styles.schoolAccount}>{schoolData.schoolName} • {schoolData.feeAccount}</Text>
                  <Text style={[styles.schoolAccount, {color: '#1E88E5', fontWeight: 'bold'}]}>
                    Balance: UGX {formatCurrency(schoolData.outstandingBalance)}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {schoolData && (
            <>
              {/* Amount Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Amount to Pay (UGX)</Text>
                <View style={styles.amountInputContainer}>
                  <Text style={styles.currencyPrefix}>UGX</Text>
                  <TextInput
                    style={styles.amountInput}
                    value={amount ? formatCurrency(amount) : ''}
                    onChangeText={handleAmountChange}
                    placeholder="0"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                  />
                </View>
              </View>

              {/* Phone Number Input for Beyonic */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Mobile Money Number</Text>
                <TextInput
                  style={styles.input}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="2567..."
                  placeholderTextColor="#999"
                  keyboardType="phone-pad"
                />
                <Text style={styles.helperText}>The PIN prompt will be sent to this number</Text>
              </View>

              {/* Payment Methods */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Select Network</Text>
                <View style={styles.methodsContainer}>
                  {paymentMethods.map((method) => (
                    <TouchableOpacity
                      key={method.id}
                      style={[
                        styles.methodCard,
                        selectedMethod === method.id && styles.methodCardSelected
                      ]}
                      onPress={() => setSelectedMethod(method.id)}
                    >
                      <Text style={styles.methodIcon}>{method.icon}</Text>
                      <Text style={[
                        styles.methodName,
                        selectedMethod === method.id && styles.methodNameSelected
                      ]}>
                        {method.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Action Button */}
              <TouchableOpacity
                style={[
                  styles.payButton,
                  (!amount || !selectedMethod || !phoneNumber) && styles.payButtonDisabled
                ]}
                onPress={handlePayment}
                disabled={!amount || !selectedMethod || processing}
              >
                {processing ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <Text style={styles.payButtonText}>
                    Confirm Payment {amount ? `(UGX ${formatCurrency(amount)})` : ''}
                  </Text>
                )}
              </TouchableOpacity>
            </>
          )}
        </View>

        <PaymentStatusModal
          visible={showStatusModal}
          status={paymentResult?.status || 'processing'}
          message={paymentResult?.message}
          transactionId={paymentResult?.transactionId}
          onClose={() => {
            setShowStatusModal(false);
            if (paymentResult?.status === 'success') {
              setPayCode('');
              setSchoolData(null);
              setAmount('');
              setPhoneNumber('');
              setSelectedMethod(null);
              setPaymentResult(null);
            }
          }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default PayFeesScreen;