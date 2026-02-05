import React from 'react';
import { View } from 'react-native';
import AppNavigator from './frontend/navigation/AppNavigator';
import { AppProvider } from './frontend/context/AppContext';
import { ChatButton } from './frontend/ChatButton'; // Import from the folder index

export default function App() {
  return (
    <AppProvider>
      <View style={{ flex: 1 }}>
        <AppNavigator />
        {/* This places the button globally over all screens */}
        <ChatButton />
      </View>
    </AppProvider>
  );
}