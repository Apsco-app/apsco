// ===== ProfileScreen.js =====
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileCard, MenuItem, StatCard } from './ProfileComponents';
import Header from '../Header';
import { useApp } from '../context/AppContext';
import { translations } from '../constants/Translations';

export default function ProfileScreen({ navigation }) {
  const { profile, isDarkMode, language } = useApp();
  const t = translations[language] || translations.English;

  const theme = {
    bg: isDarkMode ? '#121212' : '#F8F9FA',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#1F2937',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
    border: isDarkMode ? '#2D2D2D' : '#E5E7EB',
  };

  // Logic to show initials if no photo exists
  const getAvatarInitial = () => {
    if (!profile?.full_name) return 'U';
    return profile.full_name.charAt(0).toUpperCase();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <Header title={t.profile || "Profile"} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={[styles.avatarContainer, { backgroundColor: '#8B5CF6' }]}>
             {profile?.avatar_url ? (
              <Image source={{ uri: profile.avatar_url }} style={styles.avatar} />
            ) : (
              <Text style={styles.avatarText}>{getAvatarInitial()}</Text>
            )}
          </View>
          <Text style={[styles.profileName, { color: theme.text }]}>
            {profile?.full_name || 'Loading...'}
          </Text>
          <View style={styles.roleContainer}>
            <Ionicons name="school" size={14} color="#8B5CF6" />
            <Text style={styles.roleText}>{profile?.is_admin ? 'Staff/Admin' : 'Student'}</Text>
          </View>
        </View>

        {/* Keeping your exact Stats Card Design */}
        <View style={styles.statsContainer}>
          <StatCard 
            label="Attendance" 
            value="--" 
            icon="calendar-outline" 
            color="#10B981" 
            bgColor={isDarkMode ? '#064E3B' : '#ECFDF5'}
            textColor={theme.text}
            borderColor={theme.border}
          />
          <StatCard 
            label="Performance" 
            value="--" 
            icon="trending-up-outline" 
            color="#F59E0B" 
            bgColor={isDarkMode ? '#78350F' : '#FFFBEB'}
            textColor={theme.text}
            borderColor={theme.border}
          />
        </View>

        <View style={styles.menuSection}>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <View style={styles.contactInfo}>
              <View style={styles.contactRow}>
                <Ionicons name="mail-outline" size={18} color={theme.textSecondary} />
                <Text style={[styles.contactText, { color: theme.text }]}>{profile?.email || 'Not set'}</Text>
              </View>
              <View style={styles.contactRow}>
                <Ionicons name="call-outline" size={18} color={theme.textSecondary} />
                <Text style={[styles.contactText, { color: theme.text }]}>{profile?.phone || 'Not set'}</Text>
              </View>
            </View>
          </ProfileCard>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.settings || "Settings"}</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <MenuItem 
              label={t.edit_profile || "Edit Profile"} 
              icon="person-outline" 
              onPress={() => navigation.navigate('EditProfile')}
              textColor={theme.text}
              showDivider 
              dividerColor={theme.border}
            />
            <MenuItem 
              label={t.language || "Language"} 
              icon="language-outline" 
              onPress={() => navigation.navigate('Preferences')}
              textColor={theme.text}
            />
          </ProfileCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 20 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  avatarText: { color: '#FFF', fontSize: 40, fontWeight: 'bold' },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  profileName: { fontSize: 24, fontWeight: '700', marginBottom: 6 },
  roleContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3E8FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginBottom: 8 },
  roleText: { fontSize: 12, fontWeight: '600', color: '#8B5CF6', marginLeft: 4 },
  statsContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 24, gap: 12 },
  menuSection: { marginBottom: 24, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 },
  contactInfo: { padding: 4 },
  contactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  contactText: { fontSize: 14, marginLeft: 10 },
});