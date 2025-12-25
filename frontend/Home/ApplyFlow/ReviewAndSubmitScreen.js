import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import styles from './ApplyFlowStyles';

const ReviewAndSubmitScreen = ({ navigation }) => {
  const handleSubmit = () => {
    Alert.alert("Success", "Application Submitted Successfully!", [
      { text: "OK", onPress: () => navigation.popToTop() }
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Review</Text>
      <Text style={styles.subHeader}>Please confirm your details.</Text>

      <View style={{ backgroundColor: '#FFF', borderRadius: 8, padding: 16, elevation: 1 }}>
        <View style={styles.summaryRow}>
          <Text style={{ color: '#757575' }}>School</Text>
          <Text style={{ fontWeight: '600' }}>Gayaza High</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={{ color: '#757575' }}>Class</Text>
          <Text style={{ fontWeight: '600' }}>Senior One</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={{ color: '#757575' }}>Documents</Text>
          <Text style={{ fontWeight: '600', color: 'green' }}>3 Uploaded</Text>
        </View>
      </View>

      <Text style={{ fontSize: 12, color: '#777', marginTop: 20, textAlign: 'center' }}>
        By clicking submit, you agree to the terms of service of APSCO and the selected school.
      </Text>

      <TouchableOpacity style={styles.btnPrimary} onPress={handleSubmit}>
        <Text style={styles.btnText}>Submit Application</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ReviewAndSubmitScreen;
