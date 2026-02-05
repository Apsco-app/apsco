import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { isSupabaseConfigured, supabase, supabaseConfigErrorMessage } from '../src/config/supabase';
import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

// --- STYLES PRESERVED ---
const COLORS = {
  primary: '#2979FF',
  purple: '#6200EA',
  gradient: ['#2979FF', '#6200EA'],
  white: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.6)',
  error: '#FF5252',
  success: '#00E676',
  inputBg: 'rgba(255,255,255,0.08)',
  inputBorder: 'rgba(255,255,255,0.12)',
};

const VerificationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const contact = route.params?.contact || 'your contact info';

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef([]);

  const shakeAnimation = useSharedValue(0);
  const successScale = useSharedValue(0);
  const checkmarkScale = useSharedValue(0);
  const loadingRotation = useSharedValue(0);

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
    console.info(`[Verify] Screen loaded for: ${contact}`);
  }, []);

  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const sendOTP = async () => {
    if (!isSupabaseConfigured) {
      Alert.alert('Auth Configuration Error', supabaseConfigErrorMessage);
      return;
    }
    if (!contact) return Alert.alert("Error", "No contact found.");
    console.info(`[Verify] Requesting new OTP for: ${contact}`);
    setIsLoading(true);
    try {
      setError('');
      const isEmail = contact.includes('@');
      const { error } = isEmail
        ? await supabase.auth.signInWithOtp({ email: contact })
        : await supabase.auth.signInWithOtp({ phone: contact });

      if (error) throw error;
      console.info("[Verify] OTP Resent Successfully.");
      Alert.alert('Success', 'Verification code has been sent!');
      setResendTimer(60);
      setCanResend(false);
    } catch (err) {
      console.error("[Verify] Resend OTP Error:", err.message);
      setError('Could not send code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeText = (text, index) => {
    const digit = text.slice(-1);
    if (!/^\d*$/.test(digit)) return;

    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);
    setError('');

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const triggerShakeAnimation = () => {
    shakeAnimation.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const startLoadingAnimation = () => {
    loadingRotation.value = withRepeat(
      withTiming(360, { duration: 1000, easing: Easing.linear }),
      -1
    );
  };

  const triggerSuccessAnimation = () => {
    successScale.value = withSpring(1, { damping: 10 });
    setTimeout(() => {
      checkmarkScale.value = withSequence(
        withSpring(1.2, { damping: 10 }),
        withSpring(1, { damping: 10 })
      );
    }, 200);
  };

  const handleVerify = async () => {
    if (!isSupabaseConfigured) {
      Alert.alert('Auth Configuration Error', supabaseConfigErrorMessage);
      return;
    }
    const enteredCode = code.join('');
    console.info(`[Verify] Initiating verification for code: ${enteredCode}`);

    if (enteredCode.length !== 6) {
      setError('Please enter all 6 digits');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    Keyboard.dismiss();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsLoading(true);
    setError('');
    startLoadingAnimation();

    try {
      const isEmail = contact.includes('@');
      const verifyParams = isEmail
        ? { email: contact, token: enteredCode, type: 'signup' }
        : { phone: contact, token: enteredCode, type: 'sms' };

      console.info("[Verify] Sending request to Supabase...", verifyParams);
      const { data, error } = await supabase.auth.verifyOtp(verifyParams);

      if (error) {
        console.error("[Verify] Supabase response error:", error.message);
        throw error;
      }

      console.info("[Verify] Verification SUCCESS!");
      setIsLoading(false);
      setIsSuccess(true);
      triggerSuccessAnimation();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      const flow = route.params?.flow || 'signin';

      setTimeout(() => {
        console.info(`[Verify] Redirecting to ${flow === 'signup' ? 'QuestionScreen' : 'Home'}`);
        navigation.reset({
          index: 0,
          routes: [{ name: flow === 'signup' ? 'QuestionScreen' : 'Home' }],
        });
      }, 2000);
    } catch (err) {
      setIsLoading(false);
      console.error("[Verify] Verification FAILED:", err.message);
      setError('Invalid code. Please try again.');
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      triggerShakeAnimation();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleResendCode = async () => {
    if (!canResend) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await sendOTP();
  };

  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shakeAnimation.value }] }));
  const successContainerStyle = useAnimatedStyle(() => ({ transform: [{ scale: successScale.value }], opacity: successScale.value }));
  const checkmarkStyle = useAnimatedStyle(() => ({ transform: [{ scale: checkmarkScale.value }] }));
  const loadingStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${loadingRotation.value}deg` }] }));

  return (
    <LinearGradient colors={COLORS.gradient} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>Verification</Text>
            <Text style={styles.subtitle}>
              We've sent a 6-digit code to{'\n'}
              <Text style={styles.contact}>{contact}</Text>
            </Text>

            <Animated.View style={[styles.codeContainer, shakeStyle]}>
              {code.map((digit, index) => (
                <View key={index} style={styles.inputWrapper}>
                  <TextInput
                    ref={(ref) => (inputRefs.current[index] = ref)}
                    style={[styles.input, digit && styles.inputFilled, error && styles.inputError]}
                    value={digit}
                    onChangeText={(text) => handleChangeText(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    editable={!isLoading && !isSuccess}
                    placeholderTextColor="rgba(255,255,255,0.2)"
                    selectionColor={COLORS.primary}
                  />
                </View>
              ))}
            </Animated.View>

            {error ? <Text style={styles.errorText}>{error}</Text> : <View style={styles.errorPlaceholder} />}

            <TouchableOpacity
              style={[styles.verifyButton, (!code.every((d) => d !== '') || isLoading) && styles.verifyButtonDisabled]}
              onPress={handleVerify}
              disabled={!code.every((d) => d !== '') || isLoading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={(!code.every((d) => d !== '') || isLoading) ? ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.1)'] : COLORS.gradient}
                style={styles.buttonGradient}
              >
                <Text style={styles.verifyButtonText}>Verify Account</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.resendContainer}>
              <Text style={styles.resendLabel}>Didn't receive code?</Text>
              <TouchableOpacity onPress={handleResendCode} disabled={!canResend} activeOpacity={0.7}>
                <Text style={[styles.resendButton, !canResend && styles.resendButtonDisabled]}>
                  {canResend ? 'Resend Code' : `Resend in ${resendTimer}s`}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>

        {/* OVERLAYS */}
        {isLoading && (
          <View style={styles.overlay}>
            <View style={styles.loadingContainer}>
              <Animated.View style={[styles.loader, loadingStyle]}>
                <View style={styles.loaderRing} />
              </Animated.View>
              <Text style={styles.loadingText}>Verifying...</Text>
            </View>
          </View>
        )}

        {isSuccess && (
          <View style={styles.overlay}>
            <Animated.View style={[styles.successContainer, successContainerStyle]}>
              <Animated.View style={[styles.checkmarkCircle, checkmarkStyle]}>
                <Ionicons name="checkmark" size={60} color="#FFF" />
              </Animated.View>
              <Text style={styles.successText}>Verified Successfully!</Text>
            </Animated.View>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 20 },
  backButton: { width: 54, height: 54, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 27, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  content: { paddingHorizontal: 28, paddingTop: 40 },
  title: { fontSize: 36, fontWeight: '900', color: '#FFF', marginBottom: 12, letterSpacing: -1 },
  subtitle: { fontSize: 17, color: 'rgba(255,255,255,0.6)', lineHeight: 26, marginBottom: 52, fontWeight: '600' },
  contact: { color: COLORS.primary, fontWeight: '900' },
  codeContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28 },
  inputWrapper: { width: '14%' },
  input: { borderWidth: 2, borderColor: COLORS.inputBorder, borderRadius: 20, backgroundColor: COLORS.inputBg, height: 70, textAlign: 'center', fontSize: 26, fontWeight: '900', color: '#FFF' },
  inputFilled: { borderColor: COLORS.primary, backgroundColor: 'rgba(41, 121, 255, 0.1)', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 12, elevation: 4 },
  inputError: { borderColor: COLORS.error, backgroundColor: 'rgba(255, 82, 82, 0.1)' },
  errorText: { color: COLORS.error, textAlign: 'center', marginTop: 14, fontWeight: '800', fontSize: 15 },
  errorPlaceholder: { height: 36 },
  verifyButton: { borderRadius: 24, overflow: 'hidden', marginTop: 36, shadowColor: '#000', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  verifyButtonDisabled: { shadowOpacity: 0, elevation: 0 },
  buttonGradient: { paddingVertical: 22, alignItems: 'center', justifyContent: 'center' },
  verifyButtonText: { color: COLORS.white, fontSize: 19, fontWeight: '900', letterSpacing: 0.5 },
  resendContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 40 },
  resendLabel: { color: 'rgba(255,255,255,0.5)', marginRight: 10, fontSize: 15, fontWeight: '600' },
  resendButton: { color: COLORS.primary, fontWeight: '900', fontSize: 15 },
  resendButtonDisabled: { color: 'rgba(255,255,255,0.2)' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center' },
  loadingContainer: { alignItems: 'center' },
  loader: { width: 70, height: 70 },
  loaderRing: { width: 70, height: 70, borderRadius: 35, borderWidth: 6, borderColor: COLORS.primary, borderTopColor: 'transparent' },
  loadingText: { marginTop: 24, fontSize: 18, color: '#FFF', fontWeight: '800' },
  successContainer: { alignItems: 'center' },
  checkmarkCircle: { width: 110, height: 110, borderRadius: 55, backgroundColor: COLORS.success, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.success, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 12 },
  successText: { marginTop: 32, fontSize: 24, fontWeight: '900', color: '#FFF' },
});

export default VerificationScreen;
