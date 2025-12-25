import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from '../screens/WelcomeScreen';
import SignInScreen from '../screens/AuthScreen';
import VerificationScreen from '../screens/VerificationScreen';
import QuestionScreen from '../screens/QuestionScreen';
import ChooseScreen from '../screens/ChooseScreen';
import Bottom from '../Bottom';
import AdminBottom from '../AdminBottom';
import { ApplicationsStatus, FeesAndPayments, StatusModal, StatusScreen } from '../Status/index';
import { ApplyIntroScreen, SelectClassOrCourse, DocumentUploadScreen, ReviewAndSubmitScreen } from '../Home/ApplyFlow'; // ApplyFlow screens exported from Home
import { SettingsScreen, AccountSettings, LegalSupport, PreferenceSettings, SecuritySettings} from '../Settings/index';
import { PayFeesScreen, PaymentStatusModal} from '../PayFees/index';
import {NewsScreen, MangaViewer, NewsCard, NewsDetailScreen} from '../News/index';
import {ProfileScreen, PreferencesScreen, ProfileComponents, SecurityScreen, EditProfileScreen} from '../Profile/index';
import { Home2Screen, AdmissionsSetup, CreateAdvert, CreateSchool } from '../Home2/index';
import { StatusDashboard, ApplicationDetail } from '../Status2/index';
import { ChatButton } from '../ChatButton';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Add this

const Stack = createNativeStackNavigator();
const PERSISTENCE_KEY = 'NAVIGATION_STATE_V1';

export default function AppNavigator() {
  const [isReady, setIsReady] = useState(false);
  const [initialState, setInitialState] = useState();

  // 1. Load the last screen from storage when app opens
  useEffect(() => {
    const restoreState = async () => {
      try {
        const savedStateString = await AsyncStorage.getItem(PERSISTENCE_KEY);
        const state = savedStateString ? JSON.parse(savedStateString) : undefined;
        if (state !== undefined) {
          setInitialState(state);
        }
      } catch (e) {
        console.error("Failed to restore navigation state", e);
      } finally {
        setIsReady(true);
      }
    };

    restoreState();
  }, []);

  if (!isReady) return null; // You can show a loading spinner here if you want

  return (
    <SafeAreaProvider>
      <NavigationContainer
        initialState={initialState} // 2. Tell the app where to start
        onStateChange={(state) =>
          // 3. Save the new screen whenever the user moves
          AsyncStorage.setItem(PERSISTENCE_KEY, JSON.stringify(state))
        }
      >
        <Stack.Navigator 
          initialRouteName="Welcome"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen 
    name="SignIn" 
    component={SignInScreen} 
    options={{ gestureEnabled: false }} // Prevents swiping back to Welcome
  />
          <Stack.Screen name="Verification" component={VerificationScreen} />
          <Stack.Screen name="Question" component={QuestionScreen} />
          <Stack.Screen name="Home" component={Bottom} />
          <Stack.Screen name="AdminHome" component={AdminBottom} />
          {/* Apply flow screens registered at root so nested navigation works */}
          <Stack.Screen name="ApplyIntroScreen" component={ApplyIntroScreen} />
          <Stack.Screen name="SelectClassOrCourse" component={SelectClassOrCourse} />
          <Stack.Screen name="DocumentUploadScreen" component={DocumentUploadScreen} />
          <Stack.Screen name="ReviewAndSubmitScreen" component={ReviewAndSubmitScreen} />
          <Stack.Screen name="Choose" component={ChooseScreen} />
          {/* Status screens */}
          <Stack.Screen name="ApplicationStatus" component={ApplicationsStatus} />
          <Stack.Screen name="FeesAndPayments" component={FeesAndPayments} />
          <Stack.Screen name="StatusModal" component={StatusModal} />
          <Stack.Screen name="StatusScreen" component={StatusScreen} />

          {/* Settings Screen */}
          <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
          <Stack.Screen name="AccountSettings" component={AccountSettings} />
          <Stack.Screen name="LegalSupport" component={LegalSupport} />
          <Stack.Screen name="PreferenceSettings" component={PreferenceSettings} />
          <Stack.Screen name="SecuritySettings" component={SecuritySettings} />

          {/* Pay Fees Screen */}
          <Stack.Screen name="PayFeesScreen" component={PayFeesScreen} /> 
          <Stack.Screen name="PaymentStatusModal" component={PaymentStatusModal} />

          {/* News Screens */}
          <Stack.Screen name="NewsScreen" component={NewsScreen} />
          <Stack.Screen name="NewsDetailScreen" component={NewsDetailScreen} />
          <Stack.Screen name="MangaViewer" component={MangaViewer} />
          <Stack.Screen name="NewsCard" component={NewsCard} />

          {/* Profile Screens */}
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Preferences" component={PreferencesScreen} />
          <Stack.Screen name="Security" component={SecurityScreen} />

          {/* Home2 Screens */}
          <Stack.Screen name="Home2Screen" component={Home2Screen} />
          <Stack.Screen name="AdmissionsSetup" component={AdmissionsSetup} />
          <Stack.Screen name="CreateAdvert" component={CreateAdvert} />
          <Stack.Screen name="CreateSchool" component={CreateSchool} />

          {/* Status2 Screens */}
          <Stack.Screen name="StatusDashboard" component={StatusDashboard} />
          <Stack.Screen name="ApplicationDetail" component={ApplicationDetail} />

          {/* Chat Button accessible from all screens */}
          <Stack.Screen 
            name="ChatButton" 
            component={ChatButton} 
            options={{ headerShown: false }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}