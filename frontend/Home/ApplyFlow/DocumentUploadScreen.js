// frontend/ApplyFlow/DocumentUploadScreen.js

import React, { useState, useEffect } from 'react';
import { 
  View, Text, TouchableOpacity, TextInput, ActivityIndicator, Alert, 
  ScrollView, KeyboardAvoidingView, Platform 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
import { COLORS } from '../HomeStyles'; 

const DocumentUpload = ({ navigation, route }) => {
  const { school, selectedClass, feeStatus } = route.params; 
  
  // --- Fee Status Logic ---
  const feeRequired = feeStatus?.isActive || false;
  // Use 'fee_amount' from API response, defaulting to 0
  const feeAmount = feeStatus?.fee_amount || 0; 
  const feeCurrency = feeStatus?.currency || 'UGX';
  
  // --- State ---
  const [name, setName] = useState('');
  const [guardianEmail, setGuardianEmail] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [slipUploaded, setSlipUploaded] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  
  // Initial paymentMade is true if feeRequired is false, otherwise it's false
  const [paymentMade, setPaymentMade] = useState(!feeRequired); 

  // --- Dynamic Conditions ---
  const allConditionsMet = name.trim().length > 3 && verified && paymentMade;

  // --- Mock Upload & AI Verification ---
  const handleUpload = () => {
    if (slipUploaded) {
      Alert.alert("Document already uploaded", "To re-upload, you would need to implement an un-do feature or simple re-upload.");
      return;
    }
    
    // 1. Simulate Upload
    setVerifying(true);
    // 2. Simulate AI verification (takes 3 seconds)
    setTimeout(() => {
      setVerifying(false);
      setSlipUploaded(true);
      setVerified(true); // Always pass verification for now, as we're mocking
      Alert.alert("Success", "PLE/UCE Slip uploaded and verified successfully.");
    }, 3000);
  };
  
  // --- Mock Payment Handler ---
  // In a real app, this would navigate to a dedicated payment screen 
  // which handles the Beyonic API call and returns a success/fail status.
  const handlePayment = () => {
      Alert.alert(
        "Initiate Payment",
        `You will now proceed to pay ${feeCurrency} ${Number(feeAmount).toLocaleString()} using Mobile Money.`,
        [
          {
            text: "Cancel",
            style: "cancel"
          },
          {
            text: "Proceed to Pay",
            onPress: () => {
                // MOCKING: Simulates a successful payment after a delay
                Alert.alert("Payment Initiated", "Check your phone for the Mobile Money prompt.");
                setTimeout(() => {
                    setPaymentMade(true);
                    Alert.alert("Payment Success", "Your application fee has been confirmed!");
                }, 4000); 
            }
          }
        ]
      );
  };

  const handleSubmit = () => {
    if (!allConditionsMet) {
      Alert.alert("Incomplete Application", "Please ensure your name is entered, documents are verified, and fees are paid (if required).");
      return;
    }

    navigation.navigate('ReviewAndSubmitScreen', {
      school,
      selectedClass,
      feeStatus,
      documentVerified: verified,
      paymentStatus: paymentMade, // true/false
      name: name.trim(),
      guardianEmail: guardianEmail.trim() || null,
      guardianPhone: guardianPhone.trim() || null,
    });
  };

  // --- UI Components ---

  const RenderUploadStatus = () => {
    let iconName = 'cloud-upload-outline';
    let text = 'Upload PLE/UCE Pass Slip (Tap to upload)';
    let color = COLORS.primary;

    if (verifying) {
      iconName = 'hourglass-outline';
      text = 'Verifying Document via AI...';
    } else if (verified) {
      iconName = 'checkmark-circle';
      text = 'Verified! (Ready for Submission)';
      color = COLORS.success;
    } else if (slipUploaded && !verified) {
      // Should not happen with mock, but good for real app
      iconName = 'warning-outline';
      text = 'Uploaded, Verification Failed';
      color = COLORS.error;
    }

    return (
      <TouchableOpacity 
        style={[styles.uploadBox, verified && {borderColor: COLORS.success}]}
        onPress={handleUpload}
        disabled={verifying || verified}
      >
        {verifying ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : (
          <Ionicons name={iconName} size={40} color={color} />
        )}
        <Text style={{ marginTop: 10, color: color, fontWeight: '600' }}>{text}</Text>
      </TouchableOpacity>
    );
  };

  const RenderPaymentStatus = () => {
      if (!feeRequired) return null;

      // Card style for the payment section
      const paymentCardStyle = {
        padding: 20,
        backgroundColor: COLORS.background,
        borderRadius: 16,
        marginTop: 20,
        borderWidth: 1,
        borderColor: paymentMade ? COLORS.success : COLORS.warning,
      };

      return (
          <View style={paymentCardStyle}>
              <Text style={{fontWeight: 'bold', fontSize: 16, color: COLORS.textDark}}>
                Admission Fee Required
              </Text>
              
              <Text style={{fontSize: 22, fontWeight: 'bold', color: COLORS.textDark, marginVertical: 8}}>
                  {feeCurrency} {Number(feeAmount).toLocaleString()}
              </Text>
              
              <Text style={{color: COLORS.textGrey, marginBottom: 15, fontSize: 13}}>
                  Your application will be marked as complete only upon payment confirmation.
              </Text>
              
              <TouchableOpacity 
                  style={[
                    styles.btn, 
                    paymentMade ? {backgroundColor: COLORS.success, shadowColor: COLORS.success} : null,
                    // If not paid, ensure it uses primary color defined in styles.btn
                  ]}
                  onPress={handlePayment} 
                  disabled={paymentMade}
              >
                  <Text style={styles.btnText}>
                      {paymentMade ? 'Payment Confirmed' : 'Proceed to Payment'}
                  </Text>
              </TouchableOpacity>
          </View>
      );
  };
  
  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <Text style={styles.header}>Application Details</Text>
        <Text style={styles.subHeader}>
          {school.name} - Applying for {selectedClass}
        </Text>

        <View style={styles.content}>
          {/* Applicant Name */}
          <Text style={styles.label}>Applicant Full Name</Text>
          <TextInput 
            style={styles.input}
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          {/* Document Upload */}
          <Text style={styles.label}>Required Document (PLE/UCE Slip)</Text>
          <RenderUploadStatus />
          
          {/* Guardian Contact (Optional but helpful) */}
          <Text style={styles.label}>Guardian Email (Optional)</Text>
          <TextInput 
            style={styles.input}
            placeholder="guardian@example.com"
            value={guardianEmail}
            onChangeText={setGuardianEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <Text style={styles.label}>Guardian Phone Number (Optional)</Text>
          <TextInput 
            style={styles.input}
            placeholder="+256 7XXXXXXXX"
            value={guardianPhone}
            onChangeText={setGuardianPhone}
            keyboardType="phone-pad"
          />

          {/* Fee Payment Section */}
          <RenderPaymentStatus />
          
        </View>
      </ScrollView>

      {/* Footer with Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.btn, !allConditionsMet && styles.btnDisabled]}
          disabled={!allConditionsMet}
          onPress={handleSubmit}
        >
          <Text style={styles.btnText}>Review & Submit Application</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default DocumentUpload;