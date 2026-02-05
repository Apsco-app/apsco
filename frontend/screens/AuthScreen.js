import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Animated,
  Image,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { isSupabaseConfigured, supabase, supabaseConfigErrorMessage } from '../src/config/supabase';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

// --- Brand Constants ---
const APSCO_BLUE = '#1E88E5';
const APSCO_DARK_BLUE = '#1565C0';

// --- Reusable Components ---
const InputField = ({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  secureTextEntry,
  showToggle,
  onTogglePress,
  keyboardType = 'default',
  inputRef,
  returnKeyType = 'done',
  onSubmitEditing,
}) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <View style={styles.inputWrapper}>
      {icon && <Ionicons name={icon} size={20} color={APSCO_BLUE} style={styles.inputIcon} />}
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#98A2B3"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        autoCapitalize="none"
      />
      {showToggle && (
        <TouchableOpacity onPress={onTogglePress} style={styles.eyeButton}>
          <Ionicons name={secureTextEntry ? 'eye-outline' : 'eye-off-outline'} size={20} color="#667085" />
        </TouchableOpacity>
      )}
    </View>
  </View>
);

const SocialButton = ({ platform, logo, onPress, loading }) => (
  <TouchableOpacity
    style={styles.socialButton}
    onPress={onPress}
    activeOpacity={0.8}
    disabled={loading}
  >
    <View style={styles.socialContent}>
      {loading ? (
        <ActivityIndicator size="small" color={APSCO_BLUE} />
      ) : (
        <>
          <Image source={logo} style={styles.socialLogo} resizeMode="contain" />
          <Text style={styles.socialButtonText}>Continue with {platform}</Text>
        </>
      )}
    </View>
  </TouchableOpacity>
);


export default function AuthScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('signin');
  // Credentials states
  const [credential, setCredential] = useState('');
  const [isPhoneMode, setIsPhoneMode] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isCredentialLoading, setIsCredentialLoading] = useState(false);

  // Sign up states
  const [fullName, setFullName] = useState('');
  const [signUpCredential, setSignUpCredential] = useState('');
  const [isSignUpPhoneMode, setIsSignUpPhoneMode] = useState(false);
  const [signUpPassword, setSignUpPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    if (googleWebClientId) {
      console.info("[Auth] Initializing Google Sign-In with ClientID:", googleWebClientId);
      GoogleSignin.configure({
        webClientId: googleWebClientId,
        offlineAccess: true,
      });
    } else {
      console.warn('[Auth] Missing EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID. Google login will be disabled.');
    }

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 40, friction: 7, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    setPasswordValidation({
      minLength: signUpPassword.length >= 8,
      hasUpperCase: /[A-Z]/.test(signUpPassword),
      hasLowerCase: /[a-z]/.test(signUpPassword),
      hasNumber: /\d/.test(signUpPassword),
    });
  }, [signUpPassword]);

  const checkIsPhone = (val) => {
    const cleaned = val.replace(/[\s-]/g, '');
    return /^\+?\d{9,15}$/.test(cleaned);
  };

  const handleCredentialChange = (text, isSignUp = false) => {
    let formattedText = text;
    // Prefix logic
    if (/^\d/.test(text) && !text.startsWith('+') && !text.startsWith('0')) {
      formattedText = '+256' + text;
    } else if (text.startsWith('0') && text.length > 1) {
      formattedText = '+256' + text.substring(1);
    }

    const isP = checkIsPhone(formattedText);
    if (isSignUp) {
      setSignUpCredential(formattedText);
      setIsSignUpPhoneMode(isP);
    } else {
      setCredential(formattedText);
      setIsPhoneMode(isP);
    }
  };

  const getPasswordStrength = () => {
    const validCount = Object.values(passwordValidation).filter((v) => v).length;
    if (signUpPassword.length === 0) return { label: '', color: '#E1E9F6', width: '0%' };
    if (validCount <= 1) return { label: 'Weak', color: '#FF5252', width: '33%' };
    if (validCount <= 3) return { label: 'Good', color: '#FFB300', width: '66%' };
    return { label: 'Strong', color: '#00C853', width: '100%' };
  };
  const passwordStrength = getPasswordStrength();

  const handleGoogleLogin = async () => {
    const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    if (!googleWebClientId) {
      Alert.alert('Google Login Error', 'Missing Google web client ID. Set EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID in your environment.');
      return;
    }
    if (!isSupabaseConfigured) {
      Alert.alert('Auth Configuration Error', supabaseConfigErrorMessage);
      return;
    }
    try {
      console.info("[Auth] Starting Google Login Flow...");
      setIsGoogleLoading(true);
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn();
      console.info("[Auth] Google Sign-In response received");

      const idToken = response.idToken || response.data?.idToken;

      if (idToken) {
        console.info("[Auth] Token found, initiating Supabase login...");
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: 'google',
          token: idToken,
        });

        if (error) {
          console.error("[Auth] Supabase Google Login Error:", error.message);
          throw error;
        }

        console.info("[Auth] Google Login Successful. Navigating to QuestionScreen.");
        setIsGoogleLoading(false);
        navigation.navigate('QuestionScreen');
      } else {
        console.error("[Auth] No ID token found in Google response.");
        throw new Error('No ID token found');
      }
    } catch (error) {
      setIsGoogleLoading(false);
      console.error("[Auth] Fatal Google Login Error:", error);
      if (error.code !== statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert("Google Login Error", error.message);
      }
    }
  };

  const handleAuth = async (isSignUp = false) => {
    if (!isSupabaseConfigured) {
      Alert.alert('Auth Configuration Error', supabaseConfigErrorMessage);
      return;
    }
    const input = isSignUp ? signUpCredential : credential;
    const isPhoneNumber = checkIsPhone(input);
    console.info(`[Auth] Starting ${isSignUp ? 'Sign Up' : 'Sign In'} for input: ${input}`);

    try {
      if (!input) return Alert.alert('Error', 'Please enter email or phone number');
      setIsCredentialLoading(true);

      if (isSignUp) {
        if (!fullName) {
          setIsCredentialLoading(false);
          return Alert.alert('Error', 'Please enter your full name');
        }

        if (isPhoneNumber) {
          console.info("[Auth] Initiating Phone Sign Up OTP...");
          const { error } = await supabase.auth.signInWithOtp({ phone: input });
          if (error) throw error;
          console.info("[Auth] Phone OTP sent successfully.");
          setIsCredentialLoading(false);
          navigation.navigate('Verification', { contact: input, flow: 'signup' });
        } else {
          console.info("[Auth] Initiating Email/Password Sign Up...");
          if (!signUpPassword) throw new Error('Please enter a password');
          const { data, error } = await supabase.auth.signUp({
            email: input,
            password: signUpPassword,
            options: { data: { full_name: fullName } }
          });
          if (error) throw error;
          console.info("[Auth] Email Sign Up successful.");

          setIsCredentialLoading(false);
          navigation.navigate('QuestionScreen');
        }
      } else {
        if (isPhoneNumber) {
          console.info("[Auth] Initiating Phone Sign In OTP...");
          const { error } = await supabase.auth.signInWithOtp({ phone: input });
          if (error) throw error;
          console.info("[Auth] Phone OTP sent successfully.");
          setIsCredentialLoading(false);
          navigation.navigate('Verification', { contact: input, flow: 'signin' });
        } else {
          console.info("[Auth] Initiating Email/Password Sign In...");
          if (!password) throw new Error('Please enter your password');
          const { error } = await supabase.auth.signInWithPassword({
            email: input,
            password: password,
          });
          if (error) throw error;
          console.info("[Auth] Email Sign In successful.");
          setIsCredentialLoading(false);
          navigation.navigate('Home');
        }
      }
    } catch (error) {
      setIsCredentialLoading(false);
      console.error("[Auth] Authentication Error:", error.message);
      Alert.alert('Authentication failed', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          <Animated.View style={[styles.headerSection, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <Image source={require('../../assets/Apsco.png')} style={styles.logo} resizeMode="contain" />
            <Text style={styles.welcomeTitle}>{activeTab === 'signup' ? 'Get Started' : 'Welcome Back'}</Text>
            <Text style={styles.welcomeSubtitle}>Experience the best with Apsco</Text>
          </Animated.View>

          <View style={styles.tabContainer}>
            {['signin', 'signup'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab === 'signin' ? 'Sign In' : 'Sign Up'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.card}>
            {activeTab === 'signin' ? (
              <>
                <InputField
                  label="Email or Phone Number"
                  value={credential}
                  onChangeText={(t) => handleCredentialChange(t, false)}
                  placeholder="e.g. your@email.com or +256..."
                  icon={isPhoneMode ? 'call' : 'mail'}
                />

                {!isPhoneMode ? (
                  <InputField
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Your password"
                    icon="lock-closed"
                    secureTextEntry={!showPassword}
                    showToggle
                    onTogglePress={() => setShowPassword(!showPassword)}
                  />
                ) : (
                  <View style={styles.otpNotice}>
                    <Ionicons name="information-circle-outline" size={16} color="#00C853" />
                    <Text style={styles.otpNoticeText}>You will receive a 6-digit verification code via SMS</Text>
                  </View>
                )}

                <TouchableOpacity style={styles.primaryButton} onPress={() => handleAuth(false)} disabled={isCredentialLoading}>
                  <LinearGradient colors={[APSCO_BLUE, APSCO_DARK_BLUE]} style={styles.buttonGradient}>
                    {isCredentialLoading ? <ActivityIndicator color="#FFF" /> : (
                      <Text style={styles.primaryButtonText}>Sign In</Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <InputField label="Full Name" value={fullName} onChangeText={setFullName} placeholder="Enter your name" icon="person" />
                <InputField
                  label="Email or Phone Number"
                  value={signUpCredential}
                  onChangeText={(t) => handleCredentialChange(t, true)}
                  placeholder="Enter email or +256..."
                  icon={isSignUpPhoneMode ? 'call' : 'mail'}
                />

                {!isSignUpPhoneMode ? (
                  <>
                    <InputField
                      label="Password"
                      value={signUpPassword}
                      onChangeText={setSignUpPassword}
                      placeholder="Create password"
                      icon="lock-closed"
                      secureTextEntry={!showSignUpPassword}
                      showToggle
                      onTogglePress={() => setShowSignUpPassword(!showSignUpPassword)}
                    />

                    <View style={styles.strengthMeterContainer}>
                      <View style={styles.strengthBarBackground}>
                        <View style={[styles.strengthBarFill, { width: passwordStrength.width, backgroundColor: passwordStrength.color }]} />
                      </View>
                      <Text style={[styles.strengthLabel, { color: passwordStrength.color }]}>{passwordStrength.label}</Text>
                    </View>

                    <View style={styles.verticalRequirementsList}>
                      {Object.entries(passwordValidation).map(([key, valid]) => (
                        <View key={key} style={styles.requirementRow}>
                          <Ionicons name={valid ? "checkmark-circle" : "ellipse-outline"} size={16} color={valid ? "#00C853" : "#B0B0B0"} />
                          <Text style={[styles.requirementText, valid && styles.requirementMet]}>
                            {key === 'minLength' ? 'At least 8 characters' :
                              key === 'hasUpperCase' ? 'Contains Upper Case' :
                                key === 'hasLowerCase' ? 'Contains Lower Case' : 'Contains a Number'}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </>
                ) : (
                  <View style={[styles.otpNotice, { marginBottom: 20 }]}>
                    <Ionicons name="information-circle-outline" size={16} color="#00C853" />
                    <Text style={styles.otpNoticeText}>Sign up with phone number uses OTP verification</Text>
                  </View>
                )}

                <TouchableOpacity style={styles.primaryButton} onPress={() => handleAuth(true)} disabled={isCredentialLoading}>
                  <LinearGradient colors={[APSCO_BLUE, APSCO_DARK_BLUE]} style={styles.buttonGradient}>
                    {isCredentialLoading ? <ActivityIndicator color="#FFF" /> : (
                      <Text style={styles.primaryButtonText}>Create Account</Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </>
            )}

            <View style={styles.dividerContainer}>
              <View style={styles.divider} /><Text style={styles.dividerText}>SECURE LOGIN</Text><View style={styles.divider} />
            </View>

            <SocialButton platform="Google" logo={require('../../assets/google.png')} onPress={handleGoogleLogin} loading={isGoogleLoading} />
          </View>

          <Text style={styles.footerTerms}>
            By continuing, you agree to our {'\n'}
            <Text style={styles.footerLink}>Terms</Text> and <Text style={styles.footerLink}>Privacy Policy</Text>
          </Text>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 28, paddingTop: 40, paddingBottom: 40 },
  headerSection: { alignItems: 'center', marginBottom: 40 },
  logo: { width: 100, height: 100, marginBottom: 20 },
  welcomeTitle: { fontSize: 32, fontWeight: '900', color: '#1A1C1E', letterSpacing: -0.5 },
  welcomeSubtitle: { fontSize: 16, color: '#667085', marginTop: 8, fontWeight: '500' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#F2F4F7', borderRadius: 20, padding: 6, marginBottom: 32 },
  tabButton: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 14 },
  tabButtonActive: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  tabText: { fontSize: 15, fontWeight: '700', color: '#667085' },
  tabTextActive: { color: '#1A1C1E' },
  card: { gap: 4 },
  inputContainer: { marginBottom: 20 },
  inputLabel: { fontSize: 14, fontWeight: '700', color: '#344054', marginBottom: 8, marginLeft: 4 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 18, paddingHorizontal: 16, height: 64, borderWidth: 1.5, borderColor: '#EAECF0' },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: '#1D2939', fontWeight: '500' },
  eyeButton: { padding: 8 },
  otpNotice: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ECFDF3', padding: 14, borderRadius: 16, marginBottom: 20, borderWidth: 1, borderColor: '#D1FADF' },
  otpNoticeText: { fontSize: 13, color: '#027A48', marginLeft: 10, fontWeight: '600' },

  strengthMeterContainer: { flexDirection: 'row', alignItems: 'center', marginTop: -10, marginBottom: 20, paddingHorizontal: 4 },
  strengthBarBackground: { flex: 1, height: 8, backgroundColor: '#F2F4F7', borderRadius: 10, overflow: 'hidden', marginRight: 12 },
  strengthBarFill: { height: '100%', borderRadius: 10 },
  strengthLabel: { fontSize: 12, fontWeight: '800', width: 60, textAlign: 'right', textTransform: 'uppercase' },

  verticalRequirementsList: { marginBottom: 24, paddingLeft: 8 },
  requirementRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  requirementText: { fontSize: 13, color: '#667085', marginLeft: 12, fontWeight: '500' },
  requirementMet: { color: '#039855', fontWeight: '700' },

  primaryButton: { borderRadius: 20, overflow: 'hidden', marginTop: 12, shadowColor: APSCO_BLUE, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 15, elevation: 8 },
  buttonGradient: { paddingVertical: 20, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFF', fontSize: 18, fontWeight: '800' },

  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 32 },
  divider: { flex: 1, height: 1.5, backgroundColor: '#EAECF0' },
  dividerText: { fontSize: 12, color: '#98A2B3', fontWeight: '800', paddingHorizontal: 16, textTransform: 'uppercase', letterSpacing: 1 },
  socialButton: { backgroundColor: '#FFF', borderWidth: 1.5, borderColor: '#EAECF0', borderRadius: 20, paddingVertical: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  socialContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  socialButtonText: { fontSize: 16, fontWeight: '700', color: '#344054' },
  socialLogo: { width: 24, height: 24, marginRight: 12 },
  footerTerms: { textAlign: 'center', color: '#667085', fontSize: 13, marginTop: 40, lineHeight: 20 },
  footerLink: { color: APSCO_BLUE, fontWeight: '800' },
});
