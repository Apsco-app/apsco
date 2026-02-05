// ===== SecurityScreen.js =====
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
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileCard } from './ProfileComponents';

export default function SecurityScreen({ navigation }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = {
    bg: isDark ? '#121212' : '#F8F9FA',
    card: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#1F2937',
    textSecondary: isDark ? '#9CA3AF' : '#6B7280',
    border: isDark ? '#2D2D2D' : '#E5E7EB',
  };

  const handleChangePassword = () => {
    Alert.alert(
      'Change Password',
      'You will be sent a verification code to your email address.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => {} },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
        await supabase.auth.signOut();
         navigation.replace('Auth');
        },
      },
    ]);
  };
  
  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.from('profiles').delete().eq('id', profile.id);
            if (!error) {
              await supabase.auth.signOut();
              navigation.navigate('Auth');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Security</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Authentication
          </Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <TouchableOpacity style={styles.securityRow} onPress={handleChangePassword}>
              <View style={styles.securityLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#EFF6FF' }]}>
                  <Ionicons name="key-outline" size={20} color="#3B82F6" />
                </View>
                <View style={styles.securityText}>
                  <Text style={[styles.securityLabel, { color: theme.text }]}>
                    Change Password
                  </Text>
                  <Text style={[styles.securityDesc, { color: theme.textSecondary }]}>
                    Update your password regularly
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>


            <View style={[styles.divider, { backgroundColor: theme.border }]} />

          </ProfileCard>
        </View>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Privacy</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <TouchableOpacity style={styles.securityRow}>
              <View style={styles.securityLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#EFF6FF' }]}>
                  <Ionicons name="eye-outline" size={20} color="#3B82F6" />
                </View>
                <View style={styles.securityText}>
                  <Text style={[styles.securityLabel, { color: theme.text }]}>
                    Privacy Settings
                  </Text>
                  <Text style={[styles.securityDesc, { color: theme.textSecondary }]}>
                    Control who can see your information
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <TouchableOpacity style={styles.securityRow}>
              <View style={styles.securityLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#F3F4F6' }]}>
                  <Ionicons name="document-text-outline" size={20} color="#6B7280" />
                </View>
                <View style={styles.securityText}>
                  <Text style={[styles.securityLabel, { color: theme.text }]}>
                    Download My Data
                  </Text>
                  <Text style={[styles.securityDesc, { color: theme.textSecondary }]}>
                    Get a copy of your information
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          </ProfileCard>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Danger Zone</Text>
          <ProfileCard style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <TouchableOpacity style={styles.securityRow} onPress={handleLogout}>
              <View style={styles.securityLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#FEE2E2' }]}>
                  <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                </View>
                <View style={styles.securityText}>
                  <Text style={[styles.securityLabel, { color: '#EF4444' }]}>Sign Out</Text>
                  <Text style={[styles.securityDesc, { color: theme.textSecondary }]}>
                    Sign out of your account
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <TouchableOpacity style={styles.securityRow} onPress={handleDeleteAccount}>
              <View style={styles.securityLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#FEE2E2' }]}>
                  <Ionicons name="trash-outline" size={20} color="#EF4444" />
                </View>
                <View style={styles.securityText}>
                  <Text style={[styles.securityLabel, { color: '#EF4444' }]}>
                    Delete Account
                  </Text>
                  <Text style={[styles.securityDesc, { color: theme.textSecondary }]}>
                    Permanently delete your account
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          </ProfileCard>
        </View>

        <View style={styles.infoBox}>
          <Ionicons name="shield-outline" size={20} color="#10B981" />
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            Your account is secured with industry-standard encryption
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
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  securityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  securityText: {
    marginLeft: 16,
    flex: 1,
  },
  securityLabel: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
  },
  securityDesc: {
    fontSize: 13,
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  sessionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sessionInfo: {
    marginLeft: 16,
    flex: 1,
  },
  sessionLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  sessionDesc: {
    fontSize: 12,
  },
  activeBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
  },
  revokeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#EF4444',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#DCFCE7',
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