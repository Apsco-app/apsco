import React from 'react';
import { View, StyleSheet } from 'react-native';
import HomeCard from './HomeCard';
import { useApp } from '../context/AppContext';
import { translations } from '../constants/Translations';

const HomeQuickActions = ({ onNavigate }) => {
  const { language } = useApp();
  const t = translations[language] || translations.English;

  const actions = [
    // Ensure these routes match your React Navigation setup
    { id: 1, title: t.apply_now, icon: 'school', route: 'SearchScreen' },
    { id: 2, title: t.browse_schools, icon: 'search', route: 'SearchScreen' },
    { id: 3, title: t.pay_fees, icon: 'card', route: 'PayFeesScreen' },
    { id: 4, title: t.track_status, icon: 'analytics', route: 'StatusScreen' },
  ];

  return (
    <View style={styles.gridContainer}>
      {actions.map((action) => (
        <HomeCard
          key={action.id}
          variant="action"
          title={action.title}
          iconName={action.icon}
          onPress={() => onNavigate(action.route)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  // Use 20px padding to match HomeStyles.js for consistent edge-to-edge look
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20, // Increased spacing from the list above
    marginBottom: 10,
  },
});

export default HomeQuickActions;