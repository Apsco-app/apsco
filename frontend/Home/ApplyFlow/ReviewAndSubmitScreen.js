// frontend/ApplyFlow/ReviewAndSubmitScreen.js

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
import { COLORS } from '../HomeStyles'; 
import { submitApplication } from '../../api/APIService';
import { supabase } from '../../src/config/supabase';

const ReviewAndSubmitScreen = ({ navigation }) => {
  const route = useRoute();
  const { 
    school, 
    name, 
    selectedClass, 
    feeStatus,
    documentVerified,
    paymentStatus,
    guardianEmail,
    guardianPhone
  } = route.params || {};
  
  const [isLoading, setIsLoading] = useState(false);

  // --- Derive Fee and Payment Status ---
  const feeRequired = feeStatus?.isActive || false;
  const feeAmount = feeStatus?.fee_amount || 0;
  const feeCurrency = feeStatus?.currency || 'UGX';
  
  // Payment is considered complete if it was made AND required, or if it was NOT required.
  const paymentCompleted = paymentStatus || !feeRequired; 
  
  // Clean up statuses for display
  const finalDocStatus = documentVerified ? 'Verified' : 'Pending Upload/Verification';
  const paymentText = paymentCompleted ? 'PAID' : 'PENDING';
  
  // Application payload mapped to the Supabase applicants table
  const applicationPayload = {
    school_id: school?.id,
    class_id: selectedClass?.id,
    full_name: name,
    student_email: guardianEmail,
    phone: guardianPhone,
    documents: {
      verified: documentVerified,
      fee_paid: paymentCompleted,
    },
  };
  
  // --- Submission Handler ---
  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Insert directly into Supabase applicants table
      const { data: { user } } = await supabase.auth.getUser();
      const payloadWithUser = {
        ...applicationPayload,
        applicant_user_id: user?.id || null,
      };

      const result = await submitApplication(payloadWithUser);
      
      Alert.alert(
        "Application Submitted!",
        `Your application for ${school.name} has been successfully submitted. Your application ID is: ${result.application_id}`,
        [
          { text: "OK", onPress: () => navigation.navigate('Home') } // Go back to Home
        ]
      );
    } catch (error) {
      console.error("Submission Error:", error);
      Alert.alert(
        "Submission Failed",
        `Could not submit application. Please check your network or try again. Details: ${error.message || 'Unknown error'}`
      );
    } finally {
      setIsLoading(false);
    }
  };


  // --- UI Layouts ---
  const RenderSummaryRow = ({ label, value, color }) => (
    <View style={localStyles.summaryRow}>
      <Text style={localStyles.summaryLabel}>{label}</Text>
      <Text style={[localStyles.summaryValue, { color: color || COLORS.textDark }]}>
        {value}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 20 }}>
        
        <Text style={[styles.headerTitle, {marginBottom: 8}]}>Review & Submit</Text>
        <Text style={styles.subTitle}>
            Please review the details below before finalizing your application.
        </Text>

        {/* --- Main Summary Card --- */}
        <View style={localStyles.summaryCard}>
          
          <Text style={localStyles.cardHeader}>Target School & Class</Text>
          <RenderSummaryRow label="School" value={school?.name || 'N/A'} />
          <RenderSummaryRow label="Class/Course" value={selectedClass?.name || 'N/A'} />
          
          <View style={localStyles.separator} />
          
          <Text style={localStyles.cardHeader}>Applicant Details</Text>
          <RenderSummaryRow label="Applicant Name" value={name || 'N/A'} />
          <RenderSummaryRow label="Guardian Email" value={guardianEmail || 'Not Provided'} color={COLORS.textGrey} />
          <RenderSummaryRow label="Guardian Phone" value={guardianPhone || 'Not Provided'} color={COLORS.textGrey} />

          <View style={localStyles.separator} />
          
          <Text style={localStyles.cardHeader}>Verification Status</Text>
          
          {/* Document Status */}
          <View style={localStyles.summaryRow}>
            <Text style={localStyles.summaryLabel}>Document Slip</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons 
                name={documentVerified ? "checkmark-circle" : "alert-circle"} 
                size={16} 
                color={documentVerified ? COLORS.success : COLORS.warning} 
                style={{marginRight: 4}}
              />
              <Text style={{ fontWeight: '700', color: documentVerified ? COLORS.success : COLORS.warning }}>
                {finalDocStatus}
              </Text>
            </View>
          </View>
          
          {/* Fee Summary */}
          <View style={localStyles.summaryRow}>
            <Text style={localStyles.summaryLabel}>Admission Fee</Text>
            {feeRequired ? (
                <Text style={{ fontWeight: '700', color: paymentCompleted ? COLORS.success : COLORS.error }}>
                    {feeCurrency} {Number(feeAmount).toLocaleString()} - {paymentText}
                </Text>
            ) : (
                <Text style={{ fontWeight: '700', color: COLORS.success }}>
                    Free
                </Text>
            )}
          </View>
          
        </View>

        <Text style={{ fontSize: 13, color: COLORS.textGrey, marginTop: 30, textAlign: 'center' }}>
          By clicking submit, you confirm that all details are accurate and you agree to the terms of service of APSCO and the selected school.
        </Text>

      </ScrollView>

      <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.btn, isLoading && styles.btnDisabled]}
            onPress={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? (
                <ActivityIndicator color={COLORS.card} />
            ) : (
                <Text style={styles.btnText}>Submit Application</Text>
            )}
          </TouchableOpacity>
      </View>
    </View>
  );
};


// Local styles specific to the review screen
const localStyles = StyleSheet.create({
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    marginTop: 25,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...styles.classCard, // Reusing shadow style
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
    marginBottom: 10,
    marginTop: 5,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryLabel: {
    color: COLORS.textGrey,
    fontSize: 14,
    flex: 1,
  },
  summaryValue: {
    fontWeight: '700',
    fontSize: 14,
    flexShrink: 0,
    marginLeft: 10,
    textAlign: 'right',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 15,
  }
});

export default ReviewAndSubmitScreen;
