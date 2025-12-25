import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';


// ASSUMPTION: You have placed the image in your assets folder (project root)
// If not, replace require with a URI or placeholder
const APSCO_LOGO = require('../assets/Apsco.png');

const Header = ({ onNotificationPress }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Left: Logo & Brand Name */}
      <View style={styles.brandContainer}>
        <Image 
          source={APSCO_LOGO} 
          style={styles.logoImage} 
          resizeMode="contain" 
        />
        <Text style={styles.brandText}>Apsco</Text>
      </View>

      {/* Right: Actions */}
      <View style={styles.rightContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('ProfileScreen')} style={styles.iconButton}>
           <Ionicons name="person-circle-outline" size={32} color="#9E9E9E" />
        </TouchableOpacity>

        <TouchableOpacity onPress={onNotificationPress} style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={26} color="#333" />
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
    backgroundColor: 'white',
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
    color: '#1E88E5', // APSCO Blue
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