import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from './context/AppContext'; // Add this


// ASSUMPTION: You have placed the image in your assets folder (project root)
// If not, replace require with a URI or placeholder
const APSCO_LOGO = require('../assets/Apsco.png');

const Header = ({ onNotificationPress, onProfilePress }) => {
  const navigation = useNavigation();
  const { isDarkMode } = useApp(); // Add this

  const theme = {
    bg: isDarkMode ? '#121212' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#000000',
    icon: isDarkMode ? '#FFFFFF' : '#333333',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.bg} />
      
      {/* Left: Logo & Brand Name */}
      <View style={styles.brandContainer}>
        <Image 
          source={APSCO_LOGO} 
          style={styles.logoImage} 
          resizeMode="contain" 
        />
        <Text style={[styles.brandText, { color: theme.text }]}>Apsco</Text>
      </View>

      {/* Right: Actions */}
      <View style={styles.rightContainer}>
        <TouchableOpacity onPress={onProfilePress || (() => navigation.navigate('ProfileScreen'))} style={styles.iconButton}>
           <Ionicons name="person-circle-outline" size={32} color={theme.icon} />
        </TouchableOpacity>

        <TouchableOpacity onPress={onNotificationPress} style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={26} color={theme.icon} />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Platform.OS === 'ios' ? 100 : 70,
    paddingTop: Platform.OS === 'ios' ? 40 : 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    // Modern shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
    zIndex: 100,

  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImage: {
    width: 35,
    height: 35,
    marginRight: 8,
  },
  brandText: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 12,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF5252',
  },
});

export default Header;