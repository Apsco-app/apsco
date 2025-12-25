import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { auth } from '../src/config/firebase'; 
import { Alert, ActivityIndicator } from 'react-native';

const { width, height } = Dimensions.get('window');

const ChooseScreen = ({ navigation, route }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const selectedOptions = route?.params?.selectedOptions || [];
  
  const [studentScale] = useState(new Animated.Value(1));
  const [adminScale] = useState(new Animated.Value(1));

  const roles = [
    {
      id: 'student',
      title: 'Student/Parent',
      description: 'Access learning materials, track progress, and connect with educators',
      icon: '👨‍🎓',
      targetScreen: 'StudentHomeScreen',
      scaleAnim: studentScale,
    },
    {
      id: 'admin',
      title: 'Administrator/School',
      description: 'Manage students, courses, and monitor institutional performance',
      icon: '🏫',
      targetScreen: 'AdminHomeScreen',
      scaleAnim: adminScale,
    },
  ];

  const handleRolePress = (roleId, scaleAnim) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setSelectedRole(roleId);
  };

  const [isSyncing, setIsSyncing] = useState(false);

const syncRoleToBackend = async (roleId) => {
  try {
    const user = auth.currentUser;
    if (!user) return;
    const token = await user.getIdToken();

    const url = "http://192.168.177.2:8000/auth/sync-user0"; // or your Render URL
    
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      // Ensure this matches the Pydantic model in FastAPI
      body: JSON.stringify({ role: roleId }), 
    });
  } catch (e) {
    console.log("Sync failed:", e.message);
  }
};
const handleFinish = async () => {
  if (!selectedRole) return;

  const selectedRoleData = roles.find((role) => role.id === selectedRole);
  
  if (selectedRoleData) {
    // 1. Start syncing in the background (Don't use 'await' here)
    syncRoleToBackend(selectedRole).catch(e => console.log("Background sync error:", e));
    
    // 2. Navigate IMMEDIATELY
    const targetScreen = selectedRole === 'admin' ? 'AdminHome' : 'Home';
    navigation.navigate(targetScreen, {
      role: selectedRoleData.title,
      roleId: selectedRole,
      selectedOptions,
    });
  }
};
  const isSelected = (roleId) => selectedRole === roleId;

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Continue as</Text>
          <Text style={styles.headerSubtitle}>
            Select the option that best describes you
          </Text>
        </View>

        {/* Role Cards Container */}
        <View style={styles.cardsContainer}>
          {roles.map((role) => (
            <Animated.View
              key={role.id}
              style={[
                styles.cardWrapper,
                { transform: [{ scale: role.scaleAnim }] },
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.roleCard,
                  isSelected(role.id) && styles.roleCardSelected,
                ]}
                onPress={() => handleRolePress(role.id, role.scaleAnim)}
                activeOpacity={0.9}
              >
                <View style={styles.iconContainer}>
                  <Text style={styles.iconText}>{role.icon}</Text>
                </View>

                <View style={styles.roleInfo}>
                  <Text
                    style={[
                      styles.roleTitle,
                      isSelected(role.id) && styles.roleTitleSelected,
                    ]}
                  >
                    {role.title}
                  </Text>
                  <Text style={styles.roleDescription}>{role.description}</Text>
                </View>

                {isSelected(role.id) && (
                  <View style={styles.selectedIndicator}>
                    <View style={styles.checkmarkContainer}>
                      <Text style={styles.checkmark}>✓</Text>
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <Text style={styles.helperText}>
          You can change your role anytime in settings
        </Text>
      </ScrollView>

      {/* Bottom Finish Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.finishButton,
            !selectedRole && styles.finishButtonDisabled,
          ]}
          onPress={handleFinish}
          disabled={!selectedRole}
          activeOpacity={0.8}
        >
          <Text style={styles.finishButtonText}>Finish</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  // 🛠️ DEV BACK BUTTON STYLE
  devBackButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40, // Adjust for status bar
    left: 20,
    zIndex: 999,
    padding: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    // Shadow for Android/iOS
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 100, // Increased to avoid back button
    paddingBottom: 120,
  },
  headerContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E88E5',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  cardsContainer: {
    gap: 20,
  },
  cardWrapper: {
    width: '100%',
  },
  roleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  roleCardSelected: {
    borderColor: '#1E88E5',
    borderWidth: 3,
    backgroundColor: '#E3F2FD',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 36,
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  roleTitleSelected: {
    color: '#1E88E5',
  },
  roleDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  checkmarkContainer: {
    backgroundColor: '#1E88E5',
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  helperText: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    marginTop: 30,
    fontStyle: 'italic',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  finishButton: {
    backgroundColor: '#1E88E5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E88E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  finishButtonDisabled: {
    backgroundColor: '#BDBDBD',
    shadowOpacity: 0,
    elevation: 0,
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default ChooseScreen;