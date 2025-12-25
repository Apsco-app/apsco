// ==============================
// File: AccountSettings.js
// ==============================

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  TextInput,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
// Redux imports removed

const AccountSettings = ({ route }) => {
  const navigation = useNavigation();
  // Redux hooks removed

  // Placeholder for user data (since Redux is removed)
  const user = {
    name: 'Juliet',
    email: 'juliet@example.com',
    phone: '123-456-7890',
    school: 'Gemini High School',
    studentId: 'GMN-123',
    role: 'Student',
    memberSince: 'January 2024',
  };

  // Placeholder for dark mode (since Redux is removed)
  const isDarkMode = false; // Default to light mode

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    school: user.school || '',
    studentId: user.studentId || '',
  });

  const theme = {
    background: isDarkMode ? '#121212' : '#F5F7FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2C3E50',
    subtext: isDarkMode ? '#B0B0B0' : '#7F8C8D',
    border: isDarkMode ? '#333333' : '#E0E6ED',
    input: isDarkMode ? '#2A2A2A' : '#F8F9FA',
    primary: '#1E88E5',
    success: '#27AE60',
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Name is required.', [{ text: 'OK' }]);
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address.', [{ text: 'OK' }]);
      return;
    }

    if (!formData.phone.trim()) {
      Alert.alert('Error', 'Phone number is required.', [{ text: 'OK' }]);
      return;
    }

    // dispatch call removed
    // For now, changes are not persisted globally since Redux is removed.
    // The form will simply exit editing mode.

    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully (local changes only).', [{ text: 'OK' }]);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      school: user.school || '',
      studentId: user.studentId || '',
    });
    setIsEditing(false);
  };

  const InfoField = ({ label, value, editable = true }) => (
    <View style={styles.fieldContainer}>
      <Text style={[styles.label, { color: theme.subtext }]}>{label}</Text>
      {isEditing && editable ? (
        <TextInput
          style={[styles.input, { backgroundColor: theme.input, color: theme.text, borderColor: theme.border }]}
          value={value}
          onChangeText={(text) => setFormData({ ...formData, [label.toLowerCase().replace(' ', '')]: text })}
          placeholder={`Enter ${label.toLowerCase()}`}
          placeholderTextColor={theme.subtext}
          autoCapitalize={label === 'Email' ? 'none' : 'words'}
          keyboardType={label === 'Email' ? 'email-address' : label === 'Phone' ? 'phone-pad' : 'default'}
        />
      ) : (
        <Text style={[styles.value, { color: theme.text }]}>{value || 'Not provided'}</Text>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.backText, { color: theme.primary }]}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Account Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Picture Section */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Text style={styles.avatarText}>
              {formData.name ? formData.name.charAt(0).toUpperCase() : 'U'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.changePhotoButton, { backgroundColor: theme.primary + '15' }]}
            onPress={() => Alert.alert('Change Photo', 'Photo upload feature coming soon.', [{ text: 'OK' }])}
            activeOpacity={0.7}
          >
            <Text style={[styles.changePhotoText, { color: theme.primary }]}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Personal Information */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Personal Information</Text>
          
          <InfoField
            label="Name"
            value={formData.name}
          />
          
          <InfoField
            label="Email"
            value={formData.email}
          />
          
          <InfoField
            label="Phone"
            value={formData.phone}
          />
        </View>

        {/* Academic Information */}
        {(user.role === 'Student' || user.role === 'Parent') && (
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Academic Information</Text>
            
            <InfoField
              label="School"
              value={formData.school}
            />
            
            {user.role === 'Student' && (
              <InfoField
                label="StudentId"
                value={formData.studentId}
                editable={false}
              />
            )}
          </View>
        )}

        {/* Account Type (Read-Only) */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Account Information</Text>
          
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: theme.subtext }]}>Account Type</Text>
            <View style={[styles.roleTag, { backgroundColor: theme.primary + '20' }]}>
              <Text style={[styles.roleText, { color: theme.primary }]}>{user.role || 'Student'}</Text>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: theme.subtext }]}>Member Since</Text>
            <Text style={[styles.value, { color: theme.text }]}>
              {user.memberSince || 'January 2024'}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        {isEditing ? (
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton, { borderColor: theme.border }]}
              onPress={handleCancel}
              activeOpacity={0.7}
            >
              <Text style={[styles.cancelButtonText, { color: theme.text }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton, { backgroundColor: theme.success }]}
              onPress={handleSave}
              activeOpacity={0.8}
            >
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={[styles.editButton, { backgroundColor: theme.primary }]}
            onPress={() => setIsEditing(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  backButton: {
    paddingRight: 8,
  },
  backText: {
    fontSize: 32,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  changePhotoButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '600',
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  roleTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  roleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 8,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1.5,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  saveButton: {
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  editButton: {
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 40,
  },
});

export default AccountSettings;