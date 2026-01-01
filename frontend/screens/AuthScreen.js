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
import { auth } from '../src/config/firebase'; 
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithCredential,
  GoogleAuthProvider
} from 'firebase/auth'; 

// ✅ FIX 1: Only ONE import statement (Includes statusCodes)
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

// ✅ FIX 2: Configuration is OUTSIDE the component (Global Scope)
// This runs once when the file loads, preventing memory leaks and loops.
GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  offlineAccess: true,
});

// --- Brand Constants ---
const APSCO_BLUE = '#1E88E5'; 
const APSCO_DARK_BLUE = '#1565C0'; 
const APSCO_SOFT_BLUE = '#F1F8FE';

const syncUserToBackend = async () => {
  try {
    const user = auth.currentUser;
    if (!user) return;

    const token = await user.getIdToken();

    // Use AbortController to stop the 5-minute wait
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second limit

    // Replace 192.168.x.x with your IPv4 from ipconfig
    const url = "http://192.168.177.2:8000/auth/sync-user";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    console.log("Sync Status:", response.status);
  } catch (e) {
    console.log("Supabase sync failed (Connection Error):", e.message);
  }
};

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
        placeholderTextColor="#B0B0B0"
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
          <Ionicons name={secureTextEntry ? 'eye-outline' : 'eye-off-outline'} size={20} color="#999" />
        </TouchableOpacity>
      )}
    </View>
  </View>
);
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPhoneNumber, setIsPhoneNumber] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Sign up states
  const [fullName, setFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [isSignUpPhoneNumber, setIsSignUpPhoneNumber] = useState(false);

  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    // ✅ FIX 3: Removed GoogleSignin.configure() from here.
    // It is already handled globally at the top of the file.

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 40, friction: 7, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    setIsPhoneNumber(/^[\d\s\-\+\(\)]+$/.test(email) || email.startsWith('+'));
  }, [email]);

  useEffect(() => {
    setIsSignUpPhoneNumber(/^[\d\s\-\+\(\)]+$/.test(signUpEmail) || signUpEmail.startsWith('+'));
  }, [signUpEmail]);

  // Logic: Removed Special Characters
  useEffect(() => {
    setPasswordValidation({
      minLength: signUpPassword.length >= 8,
      hasUpperCase: /[A-Z]/.test(signUpPassword),
      hasLowerCase: /[a-z]/.test(signUpPassword),
      hasNumber: /\d/.test(signUpPassword),
    });
  }, [signUpPassword]);

  const getPasswordStrength = () => {
    const validCount = Object.values(passwordValidation).filter((v) => v).length;
    if (signUpPassword.length === 0) return { label: '', color: '#E1E9F6', width: '0%' };
    if (validCount <= 1) return { label: 'Weak', color: '#FF5252', width: '33%' };
    if (validCount <= 3) return { label: 'Good', color: '#FFB300', width: '66%' };
    return { label: 'Strong', color: '#00C853', width: '100%' };
  };
  const passwordStrength = getPasswordStrength();

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true); 
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      await GoogleSignin.signOut(); 
      const response = await GoogleSignin.signIn();
      const idToken = response.data.idToken;
      const credential = GoogleAuthProvider.credential(idToken);
      await signInWithCredential(auth, credential);
      await syncUserToBackend();
      setIsGoogleLoading(false);
      navigation.navigate('Home'); 
    } catch (error) {
      setIsGoogleLoading(false);
      if (error.code !== statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert("Google Login Error", error.message);
      }
    }
  };

  const handleSignIn = async () => {
    try {
      if (!email) return Alert.alert('Error', 'Please enter email or phone number');
      setIsLoading(true);
      if (isPhoneNumber) {
        navigation.navigate('Verification', { contact: email });
        setIsLoading(false); 
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        await syncUserToBackend(); 
        setIsLoading(false);
    
        // Returning users go straight to the home screen
        navigation.navigate('Home');
      }
    } catch (error) {
      setIsLoading(false);
      Alert.alert('Sign in failed', error.message);
    }
  };

  const handleSignUp = async () => {
    // 1. Basic Field Check
    if (!fullName || !signUpEmail || !signUpPassword) {
      return Alert.alert('Error', 'Please fill in all fields');
    }

    // 2. Email Validation (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signUpEmail)) {
      return Alert.alert('Invalid Email', 'Please enter a valid email address (e.g. name@mail.com)');
    }

    // 3. Password Requirement Check
    const isPasswordValid = Object.values(passwordValidation).every(val => val === true);
    if (!isPasswordValid) {
      return Alert.alert('Weak Password', 'Please satisfy all password requirements shown in the list.');
    }
    
    // Logic updated to prevent double creation
    try {
      setIsLoading(true);
      if (isSignUpPhoneNumber) {
        navigation.navigate('Verification', { contact: signUpEmail });
        setIsLoading(false);
      } else {
        // Create user in Firebase
        const userCredential = await createUserWithEmailAndPassword(auth, signUpEmail, signUpPassword);
        await updateProfile(userCredential.user, { displayName: fullName });
        
        // SYNC TO SUPABASE (The Bridge)
        await syncUserToBackend(); 
        
        setIsLoading(false);
        // NEW users go to the QuestionScreen to set up their profile/role
        navigation.navigate('QuestionScreen');
      }
    } catch (error) {
      setIsLoading(false);
      Alert.alert('Sign up failed', error.message);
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
              <TouchableOpacity key={tab} style={styles.tabButton} onPress={() => setActiveTab(tab)}>
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab === 'signin' ? 'Sign In' : 'Sign Up'}
                </Text>
                {activeTab === tab && <View style={styles.tabUnderline} />}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.card}>
            {activeTab === 'signin' ? (
              <>
                <InputField label="Email or Phone Number" value={email} onChangeText={setEmail} placeholder="e.g. 07xx xxxxxx" icon={isPhoneNumber ? 'call' : 'mail'} />
                {!isPhoneNumber && (
                  <InputField label="Password" value={password} onChangeText={setPassword} placeholder="Your password" icon="lock-closed" secureTextEntry={!showPassword} showToggle onTogglePress={() => setShowPassword(!showPassword)} />
                )}
                <TouchableOpacity style={styles.primaryButton} onPress={handleSignIn} disabled={isLoading}>
                  <LinearGradient colors={[APSCO_BLUE, APSCO_DARK_BLUE]} style={styles.buttonGradient}>
                    {isLoading ? <ActivityIndicator color="#FFF" /> : (
                      <Text style={styles.primaryButtonText}>{isPhoneNumber ? 'Send Code' : 'Sign In'}</Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <InputField label="Full Name" value={fullName} onChangeText={setFullName} placeholder="Enter your name" icon="person" />
                <InputField label="Email or Phone" value={signUpEmail} onChangeText={setSignUpEmail} placeholder="Enter email or phone" icon={isSignUpPhoneNumber ? 'call' : 'mail'} />
                
                {!isSignUpPhoneNumber && (
                  <>
                    <InputField label="Password" value={signUpPassword} onChangeText={setSignUpPassword} placeholder="Create password" icon="lock-closed" secureTextEntry={!showSignUpPassword} showToggle onTogglePress={() => setShowSignUpPassword(!showSignUpPassword)} />
                    
                    {/* ✅ HORIZONTAL STRENGTH METER */}
                    <View style={styles.strengthMeterContainer}>
                      <View style={styles.strengthBarBackground}>
                        <View style={[styles.strengthBarFill, { width: passwordStrength.width, backgroundColor: passwordStrength.color }]} />
                      </View>
                      <Text style={[styles.strengthLabel, { color: passwordStrength.color }]}>{passwordStrength.label}</Text>
                    </View>

                    {/* ✅ VERTICAL REQUIREMENTS LIST */}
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
                )}

                <TouchableOpacity style={styles.primaryButton} onPress={handleSignUp} disabled={isLoading}>
                  <LinearGradient colors={[APSCO_BLUE, APSCO_DARK_BLUE]} style={styles.buttonGradient}>
                    {isLoading ? <ActivityIndicator color="#FFF" /> : (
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
  container: { flex: 1, backgroundColor: '#F8FAFF' },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 60, paddingBottom: 40 },
  headerSection: { alignItems: 'center', marginBottom: 25 },
  logo: { width: 90, height: 90, marginBottom: 15 },
  welcomeTitle: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  welcomeSubtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  tabContainer: { flexDirection: 'row', justifyContent: 'center', marginVertical: 25 },
  tabButton: { marginHorizontal: 20, alignItems: 'center' },
  tabText: { fontSize: 16, fontWeight: '600', color: '#B0B0B0', paddingBottom: 4 },
  tabTextActive: { color: APSCO_BLUE },
  tabUnderline: { height: 3, width: 22, backgroundColor: APSCO_BLUE, borderRadius: 2 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 28, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 15, elevation: 5 },
  inputContainer: { marginBottom: 16 },
  inputLabel: { fontSize: 13, fontWeight: '700', color: '#444', marginBottom: 6, marginLeft: 2 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: APSCO_SOFT_BLUE, borderRadius: 16, paddingHorizontal: 16, height: 58, borderWidth: 1, borderColor: '#E3F2FD' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: '#1A1A1A' },
  
  // Horizontal Strength Meter
  strengthMeterContainer: { flexDirection: 'row', alignItems: 'center', marginTop: -8, marginBottom: 15, paddingHorizontal: 2 },
  strengthBarBackground: { flex: 1, height: 6, backgroundColor: '#E1E9F6', borderRadius: 10, overflow: 'hidden', marginRight: 12 },
  strengthBarFill: { height: '100%', borderRadius: 10 },
  strengthLabel: { fontSize: 11, fontWeight: '900', width: 55, textAlign: 'right', textTransform: 'uppercase' },
  
  // Vertical Requirements List
  verticalRequirementsList: { marginBottom: 20, paddingLeft: 4 },
  requirementRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  requirementText: { fontSize: 12, color: '#999', marginLeft: 10, fontWeight: '500' },
  requirementMet: { color: '#00C853', fontWeight: '700' },

  primaryButton: { borderRadius: 18, overflow: 'hidden', marginTop: 10, shadowColor: APSCO_BLUE, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  buttonGradient: { paddingVertical: 18, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 22 },
  divider: { flex: 1, height: 1, backgroundColor: '#E1E9F6' },
  dividerText: { fontSize: 10, color: '#9DB2CE', fontWeight: '800', paddingHorizontal: 12 },
  socialButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E1E9F6', borderRadius: 18, paddingVertical: 15 },
  socialContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  socialButtonText: { fontSize: 15, fontWeight: '600', color: '#444' },
  socialLogo: { width: 20, height: 20, marginRight: 10 },
  footerTerms: { textAlign: 'center', color: '#999', fontSize: 11, marginTop: 25 },
  footerLink: { color: APSCO_BLUE, fontWeight: '700' },
});