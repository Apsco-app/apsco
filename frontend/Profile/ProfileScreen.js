// ===== ProfileScreen.js =====
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileCard, MenuItem, StatCard } from './ProfileComponents';
import Header from '../Header';

export default function ProfileScreen({ navigation }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [user] = useState({
    name: 'Nakato Sarah',
    role: 'Student',
    email: 'sarah.nakato@student.apsco.ug',
    phone: '+256 700 123 456',
    school: 'Kampala International School',
    class: 'Senior 4',
    photo: 'https://i.pravatar.cc/300?img=25',
    joinedDate: 'January 2024',
  });

  const stats = [
    { label: 'Attendance', value: '94%', icon: 'calendar-outline', color: '#10B981' },
    { label: 'Assignments', value: '18/20', icon: 'document-text-outline', color: '#3B82F6' },
    { label: 'Performance', value: 'B+', icon: 'trending-up-outline', color: '#F59E0B' },
  ];

  const menuSections = [
    {
      title: 'Account',
      items: [
        { label: 'Edit Profile', icon: 'person-outline', onPress: () => navigation.navigate('EditProfile') },
        { label: 'Preferences', icon: 'settings-outline', onPress: () => navigation.navigate('Preferences') },
        { label: 'Security', icon: 'shield-checkmark-outline', onPress: () => navigation.navigate('Security') },
      ],
    },
    {
      title: 'Support',
      items: [
        { label: 'Help Center', icon: 'help-circle-outline', onPress: () => {} },
        { label: 'Contact Support', icon: 'chatbubble-outline', onPress: () => {} },
        { label: 'About Apsco', icon: 'information-circle-outline', onPress: () => {} },
      ],
    },
  ];

  const theme = {
    bg: isDark ? '#121212' : '#F8F9FA',
    card: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#1F2937',
    textSecondary: isDark ? '#9CA3AF' : '#6B7280',
    border: isDark ? '#2D2D2D' : '#E5E7EB',
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
    <Header onNotificationPress={() => {}} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
        </View>

        <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: user.photo }} style={styles.avatar} />
              <TouchableOpacity style={styles.editAvatarBtn}>
                <Ionicons name="camera" size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: theme.text }]}>{user.name}</Text>
              <View style={styles.roleContainer}>
                <Ionicons name="school-outline" size={14} color="#8B5CF6" />
                <Text style={styles.roleText}>{user.role}</Text>
              </View>
              <Text style={[styles.profileDetail, { color: theme.textSecondary }]}>
                {user.school}
              </Text>
              <Text style={[styles.profileDetail, { color: theme.textSecondary }]}>
                {user.class}
              </Text>
            </View>
          </View>

          <View style={styles.contactInfo}>
            <View style={styles.contactRow}>
              <Ionicons name="mail-outline" size={16} color={theme.textSecondary} />
              <Text style={[styles.contactText, { color: theme.textSecondary }]}>{user.email}</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="call-outline" size={16} color={theme.textSecondary} />
              <Text style={[styles.contactText, { color: theme.textSecondary }]}>{user.phone}</Text>
            </View>
          </View>
        </ProfileCard>

        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              label={stat.label}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              bgColor={theme.card}
              textColor={theme.text}
              borderColor={theme.border}
            />
          ))}
        </View>

        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.menuSection}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
              {section.title}
            </Text>
            <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
              {section.items.map((item, itemIndex) => (
                <MenuItem
                  key={itemIndex}
                  label={item.label}
                  icon={item.icon}
                  onPress={item.onPress}
                  showDivider={itemIndex < section.items.length - 1}
                  textColor={theme.text}
                  dividerColor={theme.border}
                />
              ))}
            </ProfileCard>
          </View>
        ))}

        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          Joined {user.joinedDate}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E5E7EB',
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#8B5CF6',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFF',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B5CF6',
    marginLeft: 4,
  },
  profileDetail: {
    fontSize: 14,
    marginBottom: 2,
  },
  contactInfo: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    marginLeft: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  menuSection: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    marginBottom: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
    marginLeft: 8,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 40,
  },
});