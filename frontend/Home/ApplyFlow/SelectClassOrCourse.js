// frontend/ApplyFlow/SelectClassOrCourse.js

import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Alert, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
// Assuming checkAdmissionFee is exported from APIService
import { checkAdmissionFee } from '../../api/APIService'; 
import { COLORS } from '../HomeStyles';

const SelectClassOrCourse = ({ navigation, route }) => {
  const school = route?.params?.school;
  const [selected, setSelected] = useState(null);
  // feeStatus will hold the API response: { isActive: boolean, fee_amount: number, currency: string }
  const [feeStatus, setFeeStatus] = useState(null); 
  const [isCheckingFee, setIsCheckingFee] = useState(false);
  const [error, setError] = useState(null);
  
  // Determine if the school is a University based on a simple heuristic (e.g., school type or category)
  // For now, we keep the simple boolean flag, assuming it's a secondary school flow.
  const isUniversity = false; 

  const options = isUniversity 
    ? ['Bachelor of Computer Science', 'Bachelor of Education', 'BBA']
    : ['Senior One', 'Senior Two', 'Senior Three', 'Senior Five'];
    
  // --- Fee Checking Logic ---
  const fetchFeeStatus = useCallback(async (className) => {
    if (!school || !school.id || !className) {
        setFeeStatus(null);
        return;
    }
    
    setIsCheckingFee(true);
    setError(null);
    try {
      // Calls the FastAPI endpoint /api/v1/fees/check
      const fee = await checkAdmissionFee(school.id, className);
      setFeeStatus(fee);
    } catch (e) {
      console.error("Fee Check Error:", e);
      // Fallback in case of API error: assume no fee required to unblock the user
      setFeeStatus({ isActive: false, fee_amount: 0, currency: 'UGX' });
      setError("Could not check fee. Assuming no fee required.");
    } finally {
      setIsCheckingFee(false);
    }
  }, [school]);


  const handleClassSelect = (className) => {
    setSelected(className);
    fetchFeeStatus(className);
  };

  const handleNextStep = () => {
    if (!selected || isCheckingFee) return;

    // Navigate to the next screen, passing necessary data and the fee result
    navigation.navigate('DocumentUploadScreen', { 
        school, 
        selectedClass: selected, 
        feeStatus,
        // We can pass the full feeStatus object for simplicity
    });
  };

  // --- UI Components ---
  const RenderFeeIndicator = () => {
    const feeRequired = feeStatus?.isActive || false;
    const feeAmount = feeStatus?.fee_amount || 0; 
    const feeCurrency = feeStatus?.currency || 'UGX';

    if (!selected) return null; // Only show after selection

    return (
      <View style={styles.feeIndicatorContainer}>
          <Text style={{fontWeight: '700', color: COLORS.textDark, marginBottom: 5}}>
              Application Fee Status
          </Text>
          {error ? (
              <Text style={{color: COLORS.error, fontSize: 13}}>{error}</Text>
          ) : isCheckingFee ? (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <ActivityIndicator size="small" color={COLORS.primary} style={{marginRight: 8}} />
                  <Text style={{ color: COLORS.textGrey }}>Checking fee requirement...</Text>
              </View>
          ) : (
              <View>
                  {feeRequired ? (
                      <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.error }}>
                          {feeCurrency} {Number(feeAmount).toLocaleString()} Required
                      </Text>
                  ) : (
                      <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.success }}>
                          No Admission Fee Required
                      </Text>
                  )}
              </View>
          )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <Text style={styles.header}>Select {isUniversity ? 'Course' : 'Class'}</Text>
          <Text style={styles.subHeader}>
              Choose the academic level or course you wish to apply for at {school.name}.
          </Text>

          <View style={styles.content}>
              <FlatList
                data={options}
                keyExtractor={(item) => item}
                scrollEnabled={false} // Prevent inner scrolling
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={[
                      styles.classCard, 
                      selected === item && styles.classCardSelected
                    ]}
                    onPress={() => handleClassSelect(item)}
                    activeOpacity={0.8}
                  >
                    <Text style={{ color: COLORS.textDark, fontWeight: '600' }}>{item}</Text>
                    {selected === item && (isCheckingFee
                        ? <ActivityIndicator size="small" color={COLORS.primary} />
                        : <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                    )}
                  </TouchableOpacity>
                )}
              />
          </View>
          
          <RenderFeeIndicator />
          
      </ScrollView>

      {/* Footer with Button */}
      <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.btn, (isCheckingFee || !selected) && styles.btnDisabled]}
            disabled={isCheckingFee || !selected}
            onPress={handleNextStep}
          >
            <Text style={styles.btnText}>Proceed to Documents</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelectClassOrCourse;