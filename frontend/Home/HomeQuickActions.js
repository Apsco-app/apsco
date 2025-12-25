import React from 'react';
import { View, StyleSheet } from 'react-native';
import HomeCard from './HomeCard';

const HomeQuickActions = ({ onNavigate }) => {
  const actions = [
    { id: 1, title: 'Apply Now', icon: 'school', route: 'ApplyIntro' },
    { id: 2, title: 'Browse Schools', icon: 'search', route: 'Search' },
    { id: 3, title: 'Pay Fees', icon: 'card', route: 'PayFees' }, // Should route to Pay Tab logic
    { id: 4, title: 'Track Status', icon: 'analytics', route: 'Status' },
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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 10,
  },
});

export default HomeQuickActions;