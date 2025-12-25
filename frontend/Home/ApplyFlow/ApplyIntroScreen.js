import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';
import { COLORS } from '../HomeStyles';

const ApplyIntroScreen = ({ navigation, route }) => {
  const { school } = route.params;

  return (
    <View style={styles.container}>
      <View style={{height: 200, backgroundColor: '#E3F2FD', justifyContent:'center', alignItems:'center'}}>
        <Ionicons name="school" size={80} color={COLORS.primary} />
      </View>
      
      <View style={styles.content}>
        <Text style={styles.headerTitle}>{school.name}</Text>
        <Text style={styles.subTitle}>{school.location} • {school.type}</Text>

        <View style={{marginTop: 20, padding: 16, backgroundColor: '#F4F5F7', borderRadius: 12}}>
          <Text style={{fontWeight: 'bold', color: COLORS.textDark}}>Admission Status</Text>
          <Text style={{
            marginTop: 4, fontWeight: '900', fontSize: 18, 
            color: school.isOpen ? COLORS.success : COLORS.error
          }}>
            {school.isOpen ? "OPEN FOR APPLICATIONS" : "CLOSED"}
          </Text>
        </View>

        <Text style={styles.label}>Requirements</Text>
        <Text style={{color: '#555'}}>• PLE/UCE Pass Slip{'\n'}• Student Full Name{'\n'}• Registration Fee</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.btn, !school.isOpen && styles.btnDisabled]}
          disabled={!school.isOpen}
          onPress={() => navigation.navigate('SelectClassOrCourse', { school })}
        >
          <Text style={styles.btnText}>{school.isOpen ? 'Apply Now' : 'Admissions Closed'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ApplyIntroScreen;