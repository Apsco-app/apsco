import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { translations } from '../constants/Translations';

const SettingsScreen = ({ navigation }) => {
  const { isDarkMode, language, profile } = useApp();
  const t = translations[language] || translations.English;

  const theme = {
    bg: isDarkMode ? '#000000' : '#F2F2F7', // Pure black for modern OLED dark mode
    card: isDarkMode ? '#1C1C1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#000000',
    subtext: isDarkMode ? '#8E8E93' : '#8E8E93',
    border: isDarkMode ? '#38383A' : '#C6C6C8',
    accent: '#0A84FF', // San Francisco Blue
  };

  const SettingItem = ({ icon, label, value, onPress, isLast }) => (
    <TouchableOpacity 
      style={[styles.item, { borderBottomColor: theme.border, borderBottomWidth: isLast ? 0 : 0.5 }]} 
      onPress={onPress}
    >
      <View style={styles.itemLeft}>
        <View style={[styles.iconBg, { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' }]}>
          <Ionicons name={icon} size={22} color={theme.accent} />
        </View>
        <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      </View>
      <View style={styles.itemRight}>
        {value && <Text style={[styles.value, { color: theme.subtext }]}>{value}</Text>}
        <Ionicons name="chevron-forward" size={18} color={theme.border} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Text style={[styles.headerTitle, { color: theme.text }]}>{t.settings || 'Settings'}</Text>

        {/* Profile Section */}
        <TouchableOpacity 
          style={[styles.profileCard, { backgroundColor: theme.card }]}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <View style={styles.avatarPlaceholder}>
             <Text style={styles.avatarText}>{profile?.full_name?.charAt(0) || 'U'}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={[styles.userName, { color: theme.text }]}>{profile?.full_name || 'User'}</Text>
            <Text style={[styles.userEmail, { color: theme.subtext }]}>{profile?.email}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.border} />
        </TouchableOpacity>

        {/* Account Group */}
        <View style={[styles.group, { backgroundColor: theme.card }]}>
          <SettingItem icon="person-outline" label="Personal Information" onPress={() => navigation.navigate('AccountSettings')} />
          <SettingItem icon="shield-checkmark-outline" label="Login & Security" onPress={() => navigation.navigate('Security')} />
          <SettingItem icon="notifications-outline" label="Notifications" onPress={() => navigation.navigate('Preferences')} isLast />
        </View>

        {/* Preferences Group */}
        <View style={[styles.group, { backgroundColor: theme.card }]}>
          <SettingItem icon="globe-outline" label="Language" value={language} onPress={() => navigation.navigate('Preferences')} />
          <SettingItem icon="moon-outline" label="Display & Appearance" onPress={() => navigation.navigate('Preferences')} isLast />
        </View>

        {/* Support Group */}
        <View style={[styles.group, { backgroundColor: theme.card }]}>
          <SettingItem icon="help-circle-outline" label="Help Center" onPress={() => {}} />
          <SettingItem icon="document-text-outline" label="Terms of Service" onPress={() => {}} isLast />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContent: { padding: 16 },
  headerTitle: { fontSize: 34, fontWeight: '800', marginBottom: 20, letterSpacing: -0.5 },
  profileCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 30 },
  avatarPlaceholder: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#0A84FF', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  userName: { fontSize: 20, fontWeight: '600' },
  userEmail: { fontSize: 14, marginTop: 2 },
  group: { borderRadius: 12, marginBottom: 20, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 16 },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBg: { width: 36, height: 36, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  label: { fontSize: 17, fontWeight: '400' },
  itemRight: { flexDirection: 'row', alignItems: 'center' },
  value: { fontSize: 17, marginRight: 8 }
});

export default SettingsScreen;