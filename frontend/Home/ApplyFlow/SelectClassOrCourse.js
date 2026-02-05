// frontend/ApplyFlow/SelectClassOrCourse.js (MODIFIED to include Realtime)

import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Alert, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
import { checkAdmissionFee, getSchoolOptions } from '../../api/APIService'; // Assuming getSchoolOptions is an API call
import { subscribeToSchoolConfig } from '../../api/RealtimeService'; // <-- NEW IMPORT
import { COLORS } from '../HomeStyles';

const SelectClassOrCourse = ({ navigation, route }) => {
  const school = route?.params?.school;
  const [selected, setSelected] = useState(null);
  const [feeStatus, setFeeStatus] = useState(null); 
  const [isCheckingFee, setIsCheckingFee] = useState(false);
  const [isFetchingOptions, setIsFetchingOptions] = useState(true); // New state for initial load
  const [options, setOptions] = useState([]); // Now an actual state variable
  const [error, setError] = useState(null);
  
  // --- Data Fetching Functions ---

  // Fetches classes/courses from the server (e.g., /api/v1/school/{id}/options)
  const fetchOptions = useCallback(async () => {
    setIsFetchingOptions(true);
    try {
        // In a real application, this API call would return the current list of available classes
        const result = await getSchoolOptions(school.id); // Assuming APIService has this function
        setOptions(result.classes || []); // Update options based on admin setting
        setError(null);
    } catch (e) {
        setError("Could not load class options. Check admin settings.");
        setOptions([]);
    } finally {
        setIsFetchingOptions(false);
    }
  }, [school.id]);

  // --- Realtime Subscription Effect ---
  useEffect(() => {
    fetchOptions(); // Initial fetch

    // The handler for the Realtime update
    const handleRealtimeUpdate = (payload) => {
        // Since we don't know exactly what changed, re-fetch all dynamic data
        console.log("Admin change detected. Re-fetching admission data...");
        fetchOptions(); 
        
        // OPTIONAL: If the fee status might change independently of options, re-check the fee
        if (selected) {
            fetchFeeStatus(selected); 
        }
    };
    
    // Subscribe to changes for this specific school
    const unsubscribe = subscribeToSchoolConfig(school.id, handleRealtimeUpdate);

    // Clean up the subscription when the component unmounts
    return () => {
        unsubscribe();
    };
  }, [school.id, fetchOptions]); 
  // Dependency array includes fetchOptions to ensure the latest version is used
  // fetchOptions is stable because of useCallback


  // --- Fee Checking Logic (remains largely the same) ---
  const fetchFeeStatus = useCallback(async (className) => {
    setIsCheckingFee(true);
    // ... (rest of the fee logic remains the same)
    // NOTE: Ensure checkAdmissionFee handles the case where the admin switches it OFF
    try {
        const result = await checkAdmissionFee(school.id, className);
        setFeeStatus(result); // { isActive: boolean, fee_amount: number, currency: string }
        setError(null);
    } catch (e) {
        setError("Could not retrieve fee status.");
        setFeeStatus({ isActive: false, fee_amount: 0, currency: 'UGX' }); 
    } finally {
        setIsCheckingFee(false);
    }
  }, [school.id]);
    
  // ... (rest of the component logic: handleClassSelect, handleNextStep, RenderFeeIndicator)
    
  const handleClassSelect = (item) => {
    setSelected(item);
    setFeeStatus(null); 
    fetchFeeStatus(item);
  };

  const handleNextStep = () => {
    navigation.navigate('DocumentUploadScreen', {
        school,
        selectedClass: selected,
        feeStatus,
    });
  };

  const RenderFeeIndicator = () => {
    // ... (rest of RenderFeeIndicator is unchanged)
    if (!feeStatus) return null;

    return (
        <View style={styles.feeIndicatorContainer}>
            <Text style={styles.feeIndicatorText}>
                {feeStatus.isActive ? 'Registration Fee Required:' : 'No Registration Fee'}
            </Text>
            {feeStatus.isActive && (
                <Text style={{fontSize: 20, fontWeight: '900', color: COLORS.primary}}>
                    {feeStatus.currency} {Number(feeStatus.fee_amount).toLocaleString()}
                </Text>
            )}
        </View>
    );
  };
  
  // If loading options initially, show a spinner
  if (isFetchingOptions) {
      return (
        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={{ marginTop: 10, color: COLORS.textGrey }}>Fetching available classes...</Text>
        </View>
      );
  }
  
  // If no options are returned (Admin has closed admissions or an error occurred)
  if (options.length === 0) {
      return (
        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', padding: 40 }]}>
            <Ionicons name="alert-circle-outline" size={50} color={COLORS.warning} />
            <Text style={styles.headerTitle}>Admissions Closed</Text>
            <Text style={{ textAlign: 'center', marginTop: 10, color: COLORS.textGrey }}>
                {error || "The school has not made any classes available for application at this time."}
            </Text>
        </View>
      );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}>
        <Text style={styles.header}>Select Class or Course</Text>
        <Text style={styles.subHeader}>
          Select the program you wish to apply for at {school.name}.
        </Text>
        
        <View style={styles.content}>
          <Text style={styles.label}>Available Options</Text>
          <FlatList
            data={options}
            keyExtractor={(item) => item}
            scrollEnabled={false} 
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