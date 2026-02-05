// PayFees/PayFeesScreen.js - Final Modern Version with App Logo (Fixed)

import React from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { translations } from '../constants/Translations';

// Assuming Apsco.png is located at '../../assets/Apsco.png'
const AppLogo = require('../../assets/Apsco.png');


// --- MODERN "COMING SOON" COMPONENT ---
const ComingSoonContent = () => (
  <View style={localStyles.comingSoonContainer}>
    
    <View style={localStyles.contentCard}> {/* Main Content Card */}
      
      {/* App Logo */}
      <Image 
        source={AppLogo} 
        style={localStyles.logo}
        resizeMode="contain"
      />

      {/* Main Headline */}
      <Text style={localStyles.soonTitle}>
        {/* FIX APPLIED HERE: "School Fees, " is now explicitly wrapped in <Text> */}
        <Text>School Fees, </Text>
        <Text style={{ color: '#000' }}>Simplified.</Text>
      </Text>
      
      {/* Subtitle / Status */}
      <Text style={localStyles.soonSubtitle}>
        This feature is launching soon!
      </Text>
      
      {/* Feature List (More professional styling) */}
      <View style={localStyles.featureList}>
        <Text style={localStyles.listHeader}>Expect a game-changing way to pay:</Text>

        <View style={localStyles.featureItem}>
          <Text style={localStyles.featureIcon}>✓</Text>
          <Text style={localStyles.featureText}>Instant, one-tap payments on the go.</Text>
        </View>
        <View style={localStyles.featureItem}>
          <Text style={localStyles.featureIcon}>✓</Text>
          <Text style={localStyles.featureText}>Secure processing with instant verification.</Text>
        </View>
        <View style={localStyles.featureItem}>
          <Text style={localStyles.featureIcon}>✓</Text>
          <Text style={localStyles.featureText}>Verifiable receipts delivered instantly.</Text>
        </View>
      </View>

      {/* Encouragement/CTA */}
      <View style={localStyles.ctaContainer}>
          <Text style={localStyles.ctaText}>
            Keep your app updated—this major upgrade is worth the wait!
          </Text>
      </View>
    </View>
  </View>
);
// --- END NEW COMPONENT ---


const PayFeesScreen = () => {
  return (
    <KeyboardAvoidingView 
      style={localStyles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView 
        // Ensures content stays centered vertically
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} 
        showsVerticalScrollIndicator={false}
      >
        <ComingSoonContent />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default PayFeesScreen;


// --- STYLESHEET ---
const localStyles = StyleSheet.create({
  // Main Container
  container: {
    flex: 1,
    backgroundColor: '#EBF2F7', 
  },
  scrollView: {
    flex: 1,
  },

  // --- STYLES FOR COMING SOON ---
  comingSoonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  
  // New Card Style for Professional Look
  contentCard: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#1E88E5',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    borderTopWidth: 5,
    borderTopColor: '#1E88E5',
  },

  // Logo Style
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },

  soonTitle: {
    fontSize: 32,
    fontWeight: '800', 
    color: '#1E88E5', 
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  soonSubtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  
  listHeader: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  
  featureList: {
    alignItems: 'flex-start',
    width: '100%', 
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 18,
    color: '#4CAF50', 
    marginRight: 10,
    fontWeight: 'bold',
  },
  featureText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
    lineHeight: 24,
  },
  
  // CTA container
  ctaContainer: {
    width: '100%',
    padding: 15,
    backgroundColor: '#F7F7F7',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1E88E5',
  },
  ctaText: {
    fontSize: 14,
    color: '#1E88E5',
    fontWeight: '700',
    textAlign: 'center',
  },
});