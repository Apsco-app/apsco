// ==============================
// File: PreferenceSettings.js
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
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const PreferenceSettings = () => {
  const navigation = useNavigation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');
  const [localNotifications, setLocalNotifications] = useState({
    payments: true,
    applications: true,
    announcements: true,
    reminders: true,
    marketing: false,
  });

  const theme = {
    background: isDarkMode ? '#121212' : '#F5F7FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2C3E50',
    subtext: isDarkMode ? '#B0B0B0' : '#7F8C8D',
    border: isDarkMode ? '#333333' : '#E0E6ED',
    primary: '#1E88E5',
  };

  const handleDarkModeToggle = (value) => {
    setIsDarkMode(value);
  };

  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    Alert.alert('Language Changed', `Language set to ${selectedLanguage}`, [{ text: 'OK' }]);
  };

  const handleNotificationToggle = (key, value) => {
    const updated = { ...localNotifications, [key]: value };
    setLocalNotifications(updated);
  };

  const LanguageOption = ({ lang, isSelected }) => (
    <TouchableOpacity
      style={[
        styles.languageOption,
        { borderColor: theme.border },
        isSelected && { borderColor: theme.primary, backgroundColor: theme.primary + '10' },
      ]}
      onPress={() => handleLanguageChange(lang)}
      activeOpacity={0.7}
    >
      <View style={styles.languageContent}>
        <Text style={[styles.languageName, { color: theme.text }]}>{lang}</Text>
        {isSelected && (
          <View style={[styles.checkmark, { backgroundColor: theme.primary }]}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const NotificationToggle = ({ icon, title, subtitle, value, onToggle }) => (
    <View style={[styles.notificationItem, { borderBottomColor: theme.border }]}>
      <View style={styles.notificationLeft}>
        <View style={[styles.notificationIcon, { backgroundColor: theme.primary + '15' }]}>
          <Text style={styles.notificationEmoji}>{icon}</Text>
        </View>
        <View style={styles.notificationText}>
          <Text style={[styles.notificationTitle, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.notificationSubtitle, { color: theme.subtext }]}>{subtitle}</Text>
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: theme.border, true: theme.primary + '60' }}
        thumbColor={value ? theme.primary : '#f4f3f4'}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Preferences</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Appearance */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Appearance</Text>
          
          <View style={styles.appearanceItem}>
            <View style={styles.appearanceLeft}>
              <Text style={styles.appearanceIcon}>🌙</Text>
              <View>
                <Text style={[styles.appearanceTitle, { color: theme.text }]}>Dark Mode</Text>
                <Text style={[styles.appearanceSubtitle, { color: theme.subtext }]}>
                  Reduce eye strain in low light
                </Text>
              </View>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={handleDarkModeToggle}
              trackColor={{ false: theme.border, true: theme.primary + '60' }}
              thumbColor={isDarkMode ? theme.primary : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Language */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Language</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.subtext }]}>
            Choose your preferred language for the app
          </Text>
          
          <View style={styles.languageContainer}>
            <LanguageOption lang="English" isSelected={language === 'English'} />
            <LanguageOption lang="Luganda" isSelected={language === 'Luganda'} />
            <LanguageOption lang="Kiswahili" isSelected={language === 'Kiswahili'} />
          </View>
        </View>

        {/* Notifications */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Notifications</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.subtext }]}>
            Manage what notifications you receive
          </Text>

          <NotificationToggle
            icon="💳"
            title="Payment Notifications"
            subtitle="Alerts for fee payments and transactions"
            value={localNotifications.payments}
            onToggle={(val) => handleNotificationToggle('payments', val)}
          />

          <NotificationToggle
            icon="📝"
            title="Application Updates"
            subtitle="Status changes on your applications"
            value={localNotifications.applications}
            onToggle={(val) => handleNotificationToggle('applications', val)}
          />

          <NotificationToggle
            icon="📢"
            title="School Announcements"
            subtitle="Important news from your school"
            value={localNotifications.announcements}
            onToggle={(val) => handleNotificationToggle('announcements', val)}
          />

          <NotificationToggle
            icon="⏰"
            title="Payment Reminders"
            subtitle="Upcoming deadlines and due dates"
            value={localNotifications.reminders}
            onToggle={(val) => handleNotificationToggle('reminders', val)}
          />

          <NotificationToggle
            icon="🎯"
            title="Marketing & Promotions"
            subtitle="Special offers and new features"
            value={localNotifications.marketing}
            onToggle={(val) => handleNotificationToggle('marketing', val)}
          />
        </View>

        {/* Data & Storage */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Data & Storage</Text>
          
          <TouchableOpacity
            style={[styles.dataButton, { borderColor: theme.border }]}
            onPress={() => {
              Alert.alert(
                'Clear Cache',
                'This will clear temporary files and free up storage space. Your account data will remain safe.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: () => {
                      Alert.alert('Success', 'Cache cleared successfully.', [{ text: 'OK' }]);
                    },
                  },
                ]
              );
            }}
            activeOpacity={0.7}
          >
            <View style={styles.dataContent}>
              <Text style={styles.dataIcon}>🗑️</Text>
              <View>
                <Text style={[styles.dataTitle, { color: theme.text }]}>Clear Cache</Text>
                <Text style={[styles.dataSubtitle, { color: theme.subtext }]}>
                  Free up storage space
                </Text>
              </View>
            </View>
            <Text style={[styles.dataArrow, { color: theme.subtext }]}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 20,
  },
  appearanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appearanceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  appearanceIcon: {
    fontSize: 28,
    marginRight: 14,
  },
  appearanceTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  appearanceSubtitle: {
    fontSize: 13,
  },
  languageContainer: {
    gap: 12,
  },
  languageOption: {
    borderWidth: 2,
    borderRadius: 10,
    padding: 16,
  },
  languageContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  languageName: {
    fontSize: 15,
    fontWeight: '600',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  notificationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  notificationEmoji: {
    fontSize: 20,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  notificationSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  dataButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
  },
  dataContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dataIcon: {
    fontSize: 24,
    marginRight: 14,
  },
  dataTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  dataSubtitle: {
    fontSize: 13,
  },
  dataArrow: {
    fontSize: 24,
    fontWeight: '300',
    marginLeft: 8,
  },
  bottomPadding: {
    height: 40,
  },
});

export default PreferenceSettings;