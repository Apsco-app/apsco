// frontend/ApplyFlow/DocumentUploadScreen.js (MODIFIED)

import React, { useState } from 'react';
import { 
  View, Text, TouchableOpacity, TextInput, ActivityIndicator, Alert, 
  ScrollView, KeyboardAvoidingView, Platform 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
import { COLORS } from '../HomeStyles'; 
import DocumentPickerModal from './DocumentPickerModal'; // <-- NEW IMPORT
import { uploadAndVerifyDocument } from '../../api/DocumentService'; // <-- NEW IMPORT

const DocumentUpload = ({ navigation, route }) => {
  const { school, selectedClass, feeStatus } = route.params; 
  
  // --- Fee Status Logic ---
  const feeRequired = feeStatus?.isActive || false;
  const feeAmount = feeStatus?.fee_amount || 0; 
  const feeCurrency = feeStatus?.currency || 'UGX';
  
  // --- State ---
  const [name, setName] = useState('');
  const [guardianEmail, setGuardianEmail] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [documentUri, setDocumentUri] = useState(null); // The URI of the selected file
  const [slipUploaded, setSlipUploaded] = useState(false); // True if a file has been selected
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [showPickerModal, setShowPickerModal] = useState(false); // State for the new modal
  
  // Initial paymentMade is true if feeRequired is false, otherwise it's false
  const [paymentMade, setPaymentMade] = useState(!feeRequired); 

  // --- Dynamic Conditions ---
  const allConditionsMet = name.trim().length > 3 && verified && paymentMade;


  // --- Document Selection Handler (Called by the Modal) ---
  const handleDocumentSelected = async (source, uri, error) => {
    if (error || !uri) {
        Alert.alert("Selection Failed", "Could not get document from " + source);
        return;
    }
    
    setDocumentUri(uri);
    setSlipUploaded(true);
    setVerified(false); // Reset verification status
    
    // Immediately start the verification process
    await handleVerification(uri);
  };
  
  // --- Core Upload & AI Verification Handler ---
  const handleVerification = async (uri) => {
  if (!uri) return;

  setVerifying(true);
  try {
    const result = await uploadAndVerifyDocument(uri);

    // BACKEND RETURNS "status"
    if (result.status === 'verified') {
      setVerified(true); 
      Alert.alert("Success", result.message);
    } 
    else if (result.status === 'fake') {
      setVerified(false);
      Alert.alert(
        "Fake Document Detected",
        result.reasons?.join('\n') || result.message
      );
    } 
    else {
      setVerified(false);
      Alert.alert("Verification Failed", result.message);
    }

  } catch (error) {
    setVerified(false);
    Alert.alert(
      "Verification Failed", 
      error.message || "AI verification error."
    );
  } finally {
    setVerifying(false);
  }
};


  // --- Mock Payment Handler (unchanged) ---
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
      // Pass the document URI (optional, for review screen if needed)
      documentUri: documentUri, 
    });
  };

  // --- UI Components ---

  const RenderUploadStatus = () => {
    let iconName = 'cloud-upload-outline';
    let text = 'Tap to Upload/Capture PLE/UCE Pass Slip';
    let color = COLORS.primary;

    if (verifying) {
      iconName = 'hourglass-outline';
      text = 'Verifying Document via AI...';
    } else if (verified) {
      iconName = 'checkmark-circle';
      text = 'Verified! (Ready for Submission)';
      color = COLORS.success;
    } else if (slipUploaded && !verified && !verifying) {
      iconName = 'warning-outline';
      text = 'Verification Failed. Tap to re-upload.';
      color = COLORS.error;
    }

    return (
      // Open the picker modal on press
      <TouchableOpacity 
        style={[styles.uploadBox, verified && {borderColor: COLORS.success}, slipUploaded && !verified && !verifying && {borderColor: COLORS.error}]}
        onPress={() => {
            // If already verified, pressing it re-opens the picker for potential re-upload
            setShowPickerModal(true)
        }} 
        disabled={verifying}
      >
        {verifying ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : (
          <Ionicons name={iconName} size={40} color={color} />
        )}
        <Text style={{ marginTop: 10, color: color, fontWeight: '600', textAlign: 'center' }}>
            {text}
        </Text>
        {documentUri && !verifying && (
            <Text style={{ fontSize: 10, color: COLORS.textGrey, marginTop: 5 }}>
                File Selected: {documentUri.split('/').pop()}
            </Text>
        )}
      </TouchableOpacity>
    );
  };

  // RenderPaymentStatus remains the same...

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* 1. The Picker Modal */}
      <DocumentPickerModal 
        isVisible={showPickerModal}
        onClose={() => setShowPickerModal(false)}
        onDocumentSelected={handleDocumentSelected}
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <Text style={styles.header}>Application Details</Text>
        <Text style={styles.subHeader}>
          {school.name} - Applying for {selectedClass?.name || 'Selected Class'}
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
          <RenderPaymentStatus
            feeRequired={feeRequired}
            feeCurrency={feeCurrency}
            feeAmount={feeAmount}
            paymentMade={paymentMade}
            handlePayment={handlePayment}
          />
          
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

// NOTE: The RenderPaymentStatus function should be kept in DocumentUploadScreen.js 
// as it was in the original file, or defined globally before it is called.
const RenderPaymentStatus = ({ feeRequired, feeCurrency, feeAmount, paymentMade, handlePayment }) => {
    if (!feeRequired) return null;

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
