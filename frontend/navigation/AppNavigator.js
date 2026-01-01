import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from '../screens/WelcomeScreen';
import SignInScreen from '../screens/AuthScreen';
import VerificationScreen from '../screens/VerificationScreen';
import QuestionScreen from '../screens/QuestionScreen';
import Bottom from '../Bottom';
import { ApplicationsStatus, FeesAndPayments, StatusModal, StatusScreen } from '../Status/index';
import { ApplyIntroScreen, SelectClassOrCourse, DocumentUploadScreen, ReviewAndSubmitScreen } from '../Home/ApplyFlow'; // ApplyFlow screens exported from Home
import { SettingsScreen, AccountSettings, LegalSupport, PreferenceSettings, SecuritySettings} from '../Settings/index';
import { PayFeesScreen, PaymentStatusModal} from '../PayFees/index';
import {NewsScreen, MangaViewer, NewsCard, NewsDetailScreen} from '../News/index';
import {ProfileScreen, PreferencesScreen, ProfileComponents, SecurityScreen, EditProfileScreen} from '../Profile/index';
import { ChatButton } from '../ChatButton';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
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
          {/* Apply flow screens registered at root so nested navigation works */}
          <Stack.Screen name="ApplyIntroScreen" component={ApplyIntroScreen} />
          <Stack.Screen name="SelectClassOrCourse" component={SelectClassOrCourse} />
          <Stack.Screen name="DocumentUploadScreen" component={DocumentUploadScreen} />
          <Stack.Screen name="ReviewAndSubmitScreen" component={ReviewAndSubmitScreen} />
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