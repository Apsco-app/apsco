// ===== EditProfileScreen.js =====
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  useColorScheme,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileCard, InputField } from './ProfileComponents';

export default function EditProfileScreen({ navigation }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [formData, setFormData] = useState({
    name: 'Nakato Sarah',
    phone: '+256 700 123 456',
    email: 'sarah.nakato@student.apsco.ug',
    school: 'Kampala International School',
    class: 'Senior 4',
  });

  const [errors, setErrors] = useState({});

  const schools = [
    'Kampala International School',
    'Aga Khan High School',
    'Kings College Budo',
    'Gayaza High School',
    'Makerere College School',
  ];

  const classes = ['Senior 1', 'Senior 2', 'Senior 3', 'Senior 4', 'Senior 5', 'Senior 6'];

  const theme = {
    bg: isDark ? '#121212' : '#F8F9FA',
    card: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#1F2937',
    textSecondary: isDark ? '#9CA3AF' : '#6B7280',
    border: isDark ? '#2D2D2D' : '#E5E7EB',
    input: isDark ? '#2D2D2D' : '#F9FAFB',
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    const phoneRegex = /^\+256\s?\d{3}\s?\d{3}\s?\d{3}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Enter a valid Ugandan phone number';
    }

    if (!formData.school) {
      newErrors.school = 'Please select a school';
    }

    if (!formData.class) {
      newErrors.class = 'Please select a class';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }
  };

  const handleCancel = () => {
    Alert.alert('Discard Changes?', 'Are you sure you want to discard your changes?', [
      { text: 'Keep Editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.headerBtn}>
          <Ionicons name="close" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Edit Profile</Text>
        <TouchableOpacity onPress={handleSave} style={styles.headerBtn}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.photoSection}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/300?img=25' }}
            style={styles.profilePhoto}
          />
          <TouchableOpacity style={styles.changePhotoBtn}>
            <Ionicons name="camera-outline" size={18} color="#8B5CF6" />
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Personal Information
          </Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <InputField
              label="Full Name"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              error={errors.name}
              placeholder="Enter your full name"
              bgColor={theme.input}
              textColor={theme.text}
              borderColor={theme.border}
            />
            <InputField
              label="Phone Number"
              value={formData.phone}
              onChangeText={(text) => setFormData({ ...formData, phone: text })}
              error={errors.phone}
              placeholder="+256 700 000 000"
              keyboardType="phone-pad"
              bgColor={theme.input}
              textColor={theme.text}
              borderColor={theme.border}
            />
            <InputField
              label="Email Address"
              value={formData.email}
              editable={false}
              placeholder="email@example.com"
              bgColor={theme.input}
              textColor={theme.textSecondary}
              borderColor={theme.border}
              rightIcon={
                <Ionicons name="lock-closed-outline" size={16} color={theme.textSecondary} />
              }
            />
          </ProfileCard>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Academic Information
          </Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: theme.text }]}>School</Text>
              <TouchableOpacity
                style={[styles.picker, { backgroundColor: theme.input, borderColor: theme.border }]}
              >
                <Text style={[styles.pickerText, { color: theme.text }]}>{formData.school}</Text>
                <Ionicons name="chevron-down" size={20} color={theme.textSecondary} />
              </TouchableOpacity>
              {errors.school && <Text style={styles.errorText}>{errors.school}</Text>}
            </View>

            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: theme.text }]}>Class / Level</Text>
              <TouchableOpacity
                style={[styles.picker, { backgroundColor: theme.input, borderColor: theme.border }]}
              >
                <Text style={[styles.pickerText, { color: theme.text }]}>{formData.class}</Text>
                <Ionicons name="chevron-down" size={20} color={theme.textSecondary} />
              </TouchableOpacity>
              {errors.class && <Text style={styles.errorText}>{errors.class}</Text>}
            </View>
          </ProfileCard>
        </View>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={20} color="#3B82F6" />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            Your email address cannot be changed. Contact support if you need assistance.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerBtn: {
    width: 60,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  saveText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B5CF6',
    textAlign: 'right',
  },
  photoSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3E8FF',
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  pickerText: {
    fontSize: 15,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 6,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    marginBottom: 40,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 12,
  },
});