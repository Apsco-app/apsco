// ==============================
// File: SettingsScreen.js
// ==============================

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Switch,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../Header'; 

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const user = { name: 'Juliet', role: 'Student', phone: '+256 XXX XXX XXX' }; // Placeholder
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [language, setLanguage] = useState('English');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [localBiometric, setLocalBiometric] = useState(biometricEnabled);
  const [localNotifications, setLocalNotifications] = useState(notificationsEnabled);

  const theme = {
    background: isDarkMode ? '#121212' : '#F5F7FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2C3E50',
    subtext: isDarkMode ? '#B0B0B0' : '#7F8C8D',
    border: isDarkMode ? '#333333' : '#E0E6ED',
    primary: '#1E88E5',
    danger: '#E74C3C',
  };

  const handleDarkModeToggle = (value) => {
    setIsDarkMode(value);
  };

  const handleBiometricToggle = (value) => {
    setLocalBiometric(value);
    setBiometricEnabled(value);
    Alert.alert(
      'Biometric Authentication',
      value ? 'Biometric login has been enabled.' : 'Biometric login has been disabled.',
      [{ text: 'OK' }]
    );
  };

  const handleNotificationToggle = (value) => {
    setLocalNotifications(value);
    setNotificationsEnabled(value);
  };

  const handleLanguageChange = () => {
    const languages = ['English', 'Luganda', 'Kiswahili'];
    const currentIndex = languages.indexOf(language);
    const nextLanguage = languages[(currentIndex + 1) % languages.length];
    setLanguage(nextLanguage);
    Alert.alert('Language Changed', `Language set to ${nextLanguage}`, [{ text: 'OK' }]);
  };

  const handleChangePassword = () => {
    navigation.navigate('ChangePassword');
  };

  const handleEditProfile = () => {
    navigation.navigate('EditProfile');
  };

  const handlePrivacyPolicy = () => {
    navigation.navigate('LegalSupport', { section: 'privacy' });
  };

  const handleTermsConditions = () => {
    navigation.navigate('LegalSupport', { section: 'terms' });
  };

  const handleHelpCenter = () => {
    navigation.navigate('LegalSupport', { section: 'help' });
  };

  const handleFAQs = () => {
    navigation.navigate('LegalSupport', { section: 'faqs' });
  };

  const handleContactSupport = () => {
    const email = 'support@apsco.ug';
    const subject = 'APSCO Support Request';
    const body = `Hello APSCO Support Team,\n\nI need assistance with:\n\n[Describe your issue here]\n\nUser: ${user.name || 'N/A'}\nPhone: ${user.phone || 'N/A'}`;
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Contact Support', `Please email us at ${email}`, [{ text: 'OK' }]);
      }
    });
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear temporary data and may improve app performance. Your account data will remain safe.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Cache',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Cache cleared successfully.', [{ text: 'OK' }]);
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from APSCO?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
          },
        },
      ]
    );
  };

  const MenuItem = ({ icon, title, subtitle, onPress, rightComponent, showBorder = true }) => (
    <TouchableOpacity
      style={[styles.menuItem, { borderBottomColor: theme.border, borderBottomWidth: showBorder ? 1 : 0 }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuLeft}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + '15' }]}>
          <Text style={[styles.iconText, { color: theme.primary }]}>{icon}</Text>
        </View>
        <View style={styles.menuTextContainer}>
          <Text style={[styles.menuTitle, { color: theme.text }]}>{title}</Text>
          {subtitle && <Text style={[styles.menuSubtitle, { color: theme.subtext }]}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || <Text style={[styles.arrow, { color: theme.subtext }]}>›</Text>}
    </TouchableOpacity>
  );

  const SectionHeader = ({ title }) => (
    <Text style={[styles.sectionHeader, { color: theme.subtext }]}>{title}</Text>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      <Header onNotificationPress={() => {}} onProfilePress={() => {}} />
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Summary Card */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={styles.profileHeader}>
            <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
              <Text style={styles.avatarText}>
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: theme.text }]}>
                {user.name || 'User Name'}
              </Text>
              <Text style={[styles.profileRole, { color: theme.subtext }]}>
                {user.role || 'Student'}
              </Text>
              <Text style={[styles.profileContact, { color: theme.subtext }]}>
                {user.phone || '+256 XXX XXX XXX'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.editButton, { borderColor: theme.primary }]}
            onPress={handleEditProfile}
            activeOpacity={0.7}
          >
            <Text style={[styles.editButtonText, { color: theme.primary }]}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <SectionHeader title="ACCOUNT" />
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon="👤"
            title="Personal Information"
            subtitle="Update your name, email, and contact details"
            onPress={handleEditProfile}
          />
          <MenuItem
            icon="🎓"
            title="Account Type"
            subtitle={user.role || 'Student'}
            onPress={() => {}}
            rightComponent={<View />}
            showBorder={false}
          />
        </View>

        {/* Security Settings */}
        <SectionHeader title="SECURITY" />
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon="🔒"
            title="Change Password"
            subtitle="Update your account password"
            onPress={handleChangePassword}
          />
          <MenuItem
            icon="👆"
            title="Biometric Login"
            subtitle="Use fingerprint or face recognition"
            onPress={() => {}}
            rightComponent={
              <Switch
                value={localBiometric}
                onValueChange={handleBiometricToggle}
                trackColor={{ false: theme.border, true: theme.primary + '60' }}
                thumbColor={localBiometric ? theme.primary : '#f4f3f4'}
              />
            }
            showBorder={false}
          />
        </View>

        {/* App Preferences */}
        <SectionHeader title="PREFERENCES" />
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon="🌙"
            title="Dark Mode"
            subtitle="Reduce eye strain in low light"
            onPress={() => {}}
            rightComponent={
              <Switch
                value={isDarkMode}
                onValueChange={handleDarkModeToggle}
                trackColor={{ false: theme.border, true: theme.primary + '60' }}
                thumbColor={isDarkMode ? theme.primary : '#f4f3f4'}
              />
            }
          />
          <MenuItem
            icon="🌍"
            title="Language"
            subtitle={language}
            onPress={handleLanguageChange}
          />
          <MenuItem
            icon="🔔"
            title="Notifications"
            subtitle="Push notifications and alerts"
            onPress={() => {}}
            rightComponent={
              <Switch
                value={localNotifications}
                onValueChange={handleNotificationToggle}
                trackColor={{ false: theme.border, true: theme.primary + '60' }}
                thumbColor={localNotifications ? theme.primary : '#f4f3f4'}
              />
            }
            showBorder={false}
          />
        </View>

        {/* Help & Support */}
        <SectionHeader title="HELP & SUPPORT" />
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon="❓"
            title="Help Center"
            subtitle="Guides and tutorials"
            onPress={handleHelpCenter}
          />
          <MenuItem
            icon="💬"
            title="FAQs"
            subtitle="Frequently asked questions"
            onPress={handleFAQs}
          />
          <MenuItem
            icon="📧"
            title="Contact Support"
            subtitle="Get help from our team"
            onPress={handleContactSupport}
            showBorder={false}
          />
        </View>

        {/* Legal */}
        <SectionHeader title="LEGAL" />
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon="🔐"
            title="Privacy Policy"
            subtitle="How we protect your data"
            onPress={handlePrivacyPolicy}
          />
          <MenuItem
            icon="📄"
            title="Terms & Conditions"
            subtitle="User agreement and policies"
            onPress={handleTermsConditions}
            showBorder={false}
          />
        </View>

        {/* System */}
        <SectionHeader title="SYSTEM" />
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <MenuItem
            icon="🗑️"
            title="Clear Cache"
            subtitle="Free up storage space"
            onPress={handleClearCache}
            showBorder={false}
          />
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: theme.danger }]}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.subtext }]}>
            APSCO v1.0.0
          </Text>
          <Text style={[styles.footerText, { color: theme.subtext }]}>
            © 2025 APSCO. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 20,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  profileContact: {
    fontSize: 13,
  },
  editButton: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    minHeight: 72,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  menuTextContainer: {
    flex: 1,
    marginLeft: 14,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  arrow: {
    fontSize: 28,
    fontWeight: '300',
    marginLeft: 8,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 12,
    marginBottom: 4,
  },
});

export default SettingsScreen;