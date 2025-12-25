// ==============================
// File: SecuritySettings.js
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

const SecuritySettings = ({ route }) => {
  const navigation = useNavigation();
  const isDarkMode = false; // Placeholder for dark mode
  const isChangePassword = route?.params?.action === 'changePassword';

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const theme = {
    background: isDarkMode ? '#121212' : '#F5F7FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2C3E50',
    subtext: isDarkMode ? '#B0B0B0' : '#7F8C8D',
    border: isDarkMode ? '#333333' : '#E0E6ED',
    input: isDarkMode ? '#2A2A2A' : '#F8F9FA',
    primary: '#1E88E5',
    success: '#27AE60',
    danger: '#E74C3C',
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(password)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(password)) {
      return 'Password must contain at least one number';
    }
    return null;
  };

  const handleChangePassword = () => {
    if (!currentPassword.trim()) {
      Alert.alert('Error', 'Please enter your current password.', [{ text: 'OK' }]);
      return;
    }

    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      Alert.alert('Invalid Password', passwordError, [{ text: 'OK' }]);
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New password and confirmation do not match.', [{ text: 'OK' }]);
      return;
    }

    if (currentPassword === newPassword) {
      Alert.alert('Error', 'New password must be different from current password.', [{ text: 'OK' }]);
      return;
    }

    Alert.alert(
      'Success',
      'Your password has been changed successfully.',
      [
        {
          text: 'OK',
          onPress: () => {
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Reset Password',
      'A password reset link will be sent to your registered email address.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Link',
          onPress: () => {
            Alert.alert('Check Your Email', 'Password reset instructions have been sent to your email.', [{ text: 'OK' }]);
          },
        },
      ]
    );
  };

  const handleLogoutAllDevices = () => {
    Alert.alert(
      'Logout All Devices',
      'This will log you out from all devices except this one. You will need to login again on other devices.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout All',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Logged out from all other devices.', [{ text: 'OK' }]);
          },
        },
      ]
    );
  };

  const PasswordInput = ({ label, value, onChangeText, placeholder, showPassword, setShowPassword }) => (
    <View style={styles.inputContainer}>
      <Text style={[styles.inputLabel, { color: theme.subtext }]}>{label}</Text>
      <View style={styles.passwordWrapper}>
        <TextInput
          style={[styles.passwordInput, { backgroundColor: theme.input, color: theme.text, borderColor: theme.border }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.subtext}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity
          style={styles.eyeButton}
          onPress={() => setShowPassword(!showPassword)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const SecurityTip = ({ icon, text }) => (
    <View style={styles.tipContainer}>
      <Text style={styles.tipIcon}>{icon}</Text>
      <Text style={[styles.tipText, { color: theme.subtext }]}>{text}</Text>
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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Change Password</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Change Password Form */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Update Your Password</Text>
          <Text style={[styles.cardSubtitle, { color: theme.subtext }]}>
            Create a strong password to keep your account secure
          </Text>

          <PasswordInput
            label="Current Password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Enter current password"
            showPassword={showCurrentPassword}
            setShowPassword={setShowCurrentPassword}
          />

          <PasswordInput
            label="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Enter new password"
            showPassword={showNewPassword}
            setShowPassword={setShowNewPassword}
          />

          <PasswordInput
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Re-enter new password"
            showPassword={showConfirmPassword}
            setShowPassword={setShowConfirmPassword}
          />

          <TouchableOpacity
            style={styles.forgotLink}
            onPress={handleForgotPassword}
            activeOpacity={0.7}
          >
            <Text style={[styles.forgotText, { color: theme.primary }]}>Forgot your password?</Text>
          </TouchableOpacity>
        </View>

        {/* Password Requirements */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Password Requirements</Text>
          <SecurityTip icon="✓" text="At least 8 characters long" />
          <SecurityTip icon="✓" text="Contains uppercase and lowercase letters" />
          <SecurityTip icon="✓" text="Contains at least one number" />
          <SecurityTip icon="✓" text="Different from previous passwords" />
        </View>

        {/* Security Tips */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Security Best Practices</Text>
          <SecurityTip icon="🔒" text="Never share your password with anyone" />
          <SecurityTip icon="🔄" text="Change your password regularly" />
          <SecurityTip icon="📱" text="Enable biometric authentication for quick access" />
          <SecurityTip icon="⚠️" text="Use unique passwords for different accounts" />
        </View>

        {/* Additional Security Actions */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Additional Actions</Text>
          
          <TouchableOpacity
            style={[styles.actionButton, { borderColor: theme.border }]}
            onPress={handleLogoutAllDevices}
            activeOpacity={0.7}
          >
            <View style={styles.actionContent}>
              <Text style={styles.actionIcon}>📱</Text>
              <View style={styles.actionTextContainer}>
                <Text style={[styles.actionTitle, { color: theme.text }]}>Logout All Devices</Text>
                <Text style={[styles.actionSubtitle, { color: theme.subtext }]}>
                  Sign out from all other devices
                </Text>
              </View>
            </View>
            <Text style={[styles.actionArrow, { color: theme.subtext }]}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: theme.success }]}
          onPress={handleChangePassword}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>Change Password</Text>
        </TouchableOpacity>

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
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  passwordWrapper: {
    position: 'relative',
  },
  passwordInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    paddingRight: 50,
    fontSize: 16,
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    top: 14,
  },
  eyeIcon: {
    fontSize: 20,
  },
  forgotLink: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '600',
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 14,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 13,
  },
  actionArrow: {
    fontSize: 24,
    fontWeight: '300',
    marginLeft: 8,
  },
  saveButton: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 40,
  },
});

export default SecuritySettings;