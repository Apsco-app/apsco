import React, { useRef, useEffect } from 'react';
import { View, Animated, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { HomeScreen } from './Home/index';
import { StatusScreen } from './Status/index';
import {SettingsScreen} from './Settings/index';
import PayFeesScreen from './PayFees/PayFeesScreen';
import { useApp } from './context/AppContext';
import { translations } from './constants/Translations';



// Placeholder Screens
const Placeholder = () => <View style={{flex:1, backgroundColor:'#F8F9FE'}} />;

const Tab = createBottomTabNavigator();

// Custom Tab Button Component for Animation
const TabButton = ({ children, onPress, accessibilityState }) => {
  const focused = accessibilityState.selected;
  const viewRef = useRef(null);
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (focused) {
      Animated.spring(translateY, {
        toValue: -10, // Moves up
        useNativeDriver: true,
        tension: 50,
        friction: 5,
      }).start();
    } else {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  }, [focused]);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={styles.tabBtnContainer}
    >
      <Animated.View style={{ transform: [{ translateY }] }}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

const Bottom = () => {
  const { isDarkMode, language } = useApp();
  const t = translations[language] || translations.English;

  const theme = {
    bg: isDarkMode ? '#121212' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#000000',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: [styles.tabBar, { backgroundColor: theme.bg }],
        tabBarShowLabel: false, // Clean look, icons only
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={26} color={focused ? "#1E88E5" : theme.textSecondary} />
          ),
          tabBarButton: (props) => <TabButton {...props} />
        }} 
      />
      <Tab.Screen 
        name="Status" 
        component={StatusScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? "stats-chart" : "stats-chart-outline"} size={26} color={focused ? "#1E88E5" : theme.textSecondary} />
          ),
          tabBarButton: (props) => <TabButton {...props} />
        }} 
      />
      
      <Tab.Screen 
        name="PayFees" 
        component={PayFeesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? "card" : "card-outline"} size={26} color={focused ? "#1E88E5" : theme.textSecondary} />
          ),
          tabBarButton: (props) => <TabButton {...props} />
        }} 
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? "settings" : "settings-outline"} size={26} color={focused ? "#1E88E5" : theme.textSecondary} />
          ),
          tabBarButton: (props) => <TabButton {...props} />
        }} 
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: Platform.OS === 'ios' ? 85 : 70,
    borderTopWidth: 0,
    elevation: 20, // High shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    position: 'absolute', // Floating effect
  },
  tabBtnContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default Bottom;