// ===== PreferencesScreen.js =====
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileCard } from './ProfileComponents';
import { useApp } from '../context/AppContext'; // Importing the Global Brain
import { translations } from '../constants/Translations'; // Importing the dictionary

export default function PreferencesScreen({ navigation }) {
  // Use Global State instead of local useState
  const { 
    isDarkMode, setIsDarkMode, 
    language, setLanguage, 
    notifications, setNotifications 
  } = useApp();

  // Translation Helper - Use an empty object as a final fallback to prevent "undefined" errors
  const t = translations[language] || translations.English || {};

  const theme = {
    bg: isDarkMode ? '#121212' : '#F8F9FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#1F2937',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
    border: isDarkMode ? '#2D2D2D' : '#E5E7EB',
  };

  const languages = [
    { name: 'English', native: 'English' },
    { name: 'Swahili', native: 'Kiswahili' },
    { name: 'Luganda', native: 'Oluganda' }
  ];

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  // Change this in your PreferencesScreen.js
const handleLanguageChange = (langName) => {
  // Ensure the language key exists in your translations file
  if (translations[langName]) {
    setLanguage(langName);
  } else {
    console.warn(`Translation for ${langName} not found, defaulting to English`);
    setLanguage('English');
  }
};

// Update the toggle UI to use Ionicons instead of emojis
{languages.map((lang) => (
  <TouchableOpacity 
    key={lang.name}
    style={styles.languageOption}
    onPress={() => handleLanguageChange(lang.name)}
  >
    <Text style={{ color: theme.text }}>{lang.native}</Text>
    {language === lang.name && (
      <Ionicons name="checkmark-circle" size={24} color="#0A84FF" />
    )}
  </TouchableOpacity>
))}
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>{t.settings}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            {language === 'Swahili' ? 'MUONEKANO' : language === 'Luganda' ? 'ENDABIKA' : 'APPEARANCE'}
          </Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="moon-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>{t.dark_mode}</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    {isDarkMode ? 'Using dark theme' : 'Using light theme'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={(value) => setIsDarkMode(value)}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={isDarkMode ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>
          </ProfileCard>
        </View>

        {/* Real-time Language Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.language}</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            {languages.map((lang, index) => (
              <View key={lang.name}>
                <TouchableOpacity 
                  style={styles.preferenceRow} 
                  onPress={() => handleLanguageChange(lang.name)}
                >
                  <View style={styles.preferenceLeft}>
                    <Ionicons name="language-outline" size={22} color={theme.text} />
                    <View style={styles.preferenceText}>
                      <Text style={[styles.preferenceLabel, { color: theme.text }]}>{lang.native}</Text>
                    </View>
                  </View>
                  {language === lang.name && (
                    <Ionicons name="checkmark-circle" size={22} color="#8B5CF6" />
                  )}
                </TouchableOpacity>
                {index < languages.length - 1 && <View style={[styles.divider, { backgroundColor: theme.border }]} />}
              </View>
            ))}
          </ProfileCard>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>NOTIFICATIONS</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            {[
              { id: 'assignments', label: 'Assignments', icon: 'document-text-outline' },
              { id: 'grades', label: 'Grades', icon: 'trending-up-outline' },
              { id: 'announcements', label: 'Announcements', icon: 'megaphone-outline' }
            ].map((item, index, array) => (
              <View key={item.id}>
                <View style={styles.preferenceRow}>
                  <View style={styles.preferenceLeft}>
                    <Ionicons name={item.icon} size={22} color={theme.text} />
                    <View style={styles.preferenceText}>
                      <Text style={[styles.preferenceLabel, { color: theme.text }]}>{item.label}</Text>
                    </View>
                  </View>
                  <Switch
                    value={notifications[item.id]}
                    onValueChange={() => toggleNotification(item.id)}
                    trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                    thumbColor={notifications[item.id] ? '#8B5CF6' : '#F3F4F6'}
                  />
                </View>
                {index < array.length - 1 && <View style={[styles.divider, { backgroundColor: theme.border }]} />}
              </View>
            ))}
          </ProfileCard>
        </View>

        <View style={[styles.infoBox, { backgroundColor: isDarkMode ? '#1E293B' : '#EFF6FF' }]}>
          <Ionicons name="information-circle-outline" size={20} color="#3B82F6" />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            Settings updated in real-time. Notification permissions are managed via device system settings.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  backBtn: { width: 40 },
  headerTitle: { fontSize: 18, fontWeight: '600' },
  placeholder: { width: 40 },
  section: { paddingHorizontal: 20, marginTop: 24 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  preferenceLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  preferenceText: { marginLeft: 16, flex: 1 },
  preferenceLabel: { fontSize: 15, fontWeight: '500', marginBottom: 2 },
  preferenceDesc: { fontSize: 13 },
  divider: { height: 1, marginVertical: 8 },
  infoBox: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    marginBottom: 40,
  },
  infoText: { flex: 1, fontSize: 13, lineHeight: 18, marginLeft: 12 },
});