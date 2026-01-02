import React from 'react';
import { View, StyleSheet } from 'react-native';
import HomeCard from './HomeCard';

const HomeQuickActions = ({ onNavigate }) => {
  const actions = [
    // Ensure these routes match your React Navigation setup
    { id: 1, title: 'Apply Now', icon: 'school', route: 'ApplyIntro' },
    { id: 2, title: 'Browse Schools', icon: 'search', route: 'Search' },
    { id: 3, title: 'Pay Fees', icon: 'card', route: 'PayFees' }, // Route to the Payments flow
    { id: 4, title: 'Track Status', icon: 'analytics', route: 'Status' }, // Route to Application Status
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