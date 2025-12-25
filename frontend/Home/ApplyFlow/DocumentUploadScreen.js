import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
import { COLORS } from '../HomeStyles';

const DocumentUpload = ({ navigation, route }) => {
  const { school, selectedClass } = route.params;
  const [name, setName] = useState('');
  const [slipUploaded, setSlipUploaded] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  // Mock Upload & AI Verification
  const handleUpload = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setSlipUploaded(true);
      setVerified(true);
      Alert.alert("AI Verification", "Original Pass Slip Detected.");
    }, 2000);
  };

  const handleSubmit = () => {
    navigation.navigate('ReviewAndSubmitScreen', { school, name, selectedClass });
  };
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.headerTitle}>Student Details</Text>
        <Text style={styles.subTitle}>Applying for {selectedClass}</Text>

        <Text style={styles.label}>Student Full Name</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. John Doe" 
          value={name} 
          onChangeText={setName} 
        />

        <Text style={styles.label}>Upload PLE/UCE Pass Slip</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={handleUpload} disabled={slipUploaded}>
          {verifying ? (
            <View style={{alignItems:'center'}}>
              <ActivityIndicator color={COLORS.primary} />
              <Text style={{marginTop: 8, color: COLORS.primary}}>AI Verifying Authenticity...</Text>
            </View>
          ) : slipUploaded ? (
            <View style={{alignItems:'center'}}>
               <Ionicons name="checkmark-done-circle" size={40} color={COLORS.success} />
               <Text style={{color: COLORS.success, fontWeight: 'bold'}}>Verified Original</Text>
            </View>
          ) : (
            <View style={{alignItems:'center'}}>
              <Ionicons name="cloud-upload-outline" size={32} color={COLORS.primary} />
              <Text style={{marginTop: 8, color: COLORS.textGrey}}>Tap to Upload Image</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.btn, (!verified || name.length < 3) && styles.btnDisabled]}
          disabled={!verified || name.length < 3}
          onPress={handleSubmit}
        >
          <Text style={styles.btnText}>Submit Application</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DocumentUpload;