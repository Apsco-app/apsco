import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './ApplyFlowStyles';

const SelectClassOrCourse = ({ navigation, route }) => {
  const [selected, setSelected] = useState(null);
  const isUniversity = false; 

  const options = isUniversity 
    ? ['Bachelor of Computer Science', 'Bachelor of Education', 'BBA']
    : ['Senior One', 'Senior Two', 'Senior Three', 'Senior Five'];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Select {isUniversity ? 'Course' : 'Class'}</Text>
      <Text style={styles.subHeader}>Which level are you applying for?</Text>

      <FlatList
        data={options}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[
              styles.dropdown, 
              selected === item && { borderColor: '#1E88E5', backgroundColor: '#E3F2FD' }
            ]}
            onPress={() => setSelected(item)}
          >
            <Text style={{ color: '#333' }}>{item}</Text>
            {selected === item && <Ionicons name="checkmark-circle" size={20} color="#1E88E5" />}
          </TouchableOpacity>
        )}
      />


          <TouchableOpacity 
            style={[styles.btnPrimary, { opacity: selected ? 1 : 0.5 }]}
            disabled={!selected}
            onPress={() => navigation.navigate('DocumentUploadScreen', { 
              school: route?.params?.school,
              selectedClass: selected 
            })}
     >
  <Text style={styles.btnText}>Next Step</Text>
</TouchableOpacity>
    </View>
  );
};

export default SelectClassOrCourse;
