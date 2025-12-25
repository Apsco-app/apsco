// ===== PreferencesScreen.js =====
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileCard } from './ProfileComponents';

export default function PreferencesScreen({ navigation }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [preferences, setPreferences] = useState({
    darkMode: isDark,
    language: 'English',
    notifications: {
      assignments: true,
      grades: true,
      announcements: true,
      messages: false,
      reminders: true,
    },
  });

  const theme = {
    bg: isDark ? '#121212' : '#F8F9FA',
    card: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#1F2937',
    textSecondary: isDark ? '#9CA3AF' : '#6B7280',
    border: isDark ? '#2D2D2D' : '#E5E7EB',
  };

  const languages = ['English', 'Luganda', 'Swahili'];

  const toggleNotification = (key) => {
    setPreferences({
      ...preferences,
      notifications: {
        ...preferences.notifications,
        [key]: !preferences.notifications[key],
      },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Preferences</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Appearance</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="moon-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>Dark Mode</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    Switch between light and dark theme
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.darkMode}
                onValueChange={(value) => setPreferences({ ...preferences, darkMode: value })}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={preferences.darkMode ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>
          </ProfileCard>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Language</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <TouchableOpacity style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="language-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>App Language</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    {preferences.language}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          </ProfileCard>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Notifications</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="document-text-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>Assignments</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    New assignments and deadlines
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.notifications.assignments}
                onValueChange={() => toggleNotification('assignments')}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={preferences.notifications.assignments ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="trending-up-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>Grades</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    When grades are posted
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.notifications.grades}
                onValueChange={() => toggleNotification('grades')}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={preferences.notifications.grades ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="megaphone-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>Announcements</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    School and class announcements
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.notifications.announcements}
                onValueChange={() => toggleNotification('announcements')}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={preferences.notifications.announcements ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="chatbubbles-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>Messages</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    Direct messages from teachers
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.notifications.messages}
                onValueChange={() => toggleNotification('messages')}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={preferences.notifications.messages ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="alarm-outline" size={22} color={theme.text} />
                <View style={styles.preferenceText}>
                  <Text style={[styles.preferenceLabel, { color: theme.text }]}>Reminders</Text>
                  <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                    Upcoming deadlines and events
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.notifications.reminders}
                onValueChange={() => toggleNotification('reminders')}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={preferences.notifications.reminders ? '#8B5CF6' : '#F3F4F6'}
              />
            </View>
          </ProfileCard>
        </View>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={20} color="#3B82F6" />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            You can manage notification permissions in your device settings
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
  backBtn: {
    width: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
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
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  preferenceText: {
    marginLeft: 16,
    flex: 1,
  },
  preferenceLabel: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
  },
  preferenceDesc: {
    fontSize: 13,
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    marginHorizontal: 20,
    marginTop: 24,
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