/**
 * APSCO - CreateSchool Component
 * 
 * Multi-step school creation flow with payment integration.
 * Steps:
 * 1. Basic Information
 * 2. School Details & Media
 * 3. Fee Breakdown
 * 4. License Upload & Verification
 * 5. Annual Listing Payment
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  useColorScheme,
  Alert,
  Platform,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

const SCHOOL_TYPES = [
  { value: 'secondary', label: 'Secondary School', fee: 150000 },
  { value: 'university', label: 'University', fee: 200000 },
  { value: 'both', label: 'Both', fee: 200000 },
];

const GENDER_OPTIONS = [
  { value: 'boys', label: 'Boys Only', icon: 'gender-male' },
  { value: 'girls', label: 'Girls Only', icon: 'gender-female' },
  { value: 'mixed', label: 'Mixed', icon: 'gender-male-female' },
];

const CLASS_LEVELS = [
  'S1', 'S2', 'S3', 'S4', 'S5', 'S6',
  'Year 1', 'Year 2', 'Year 3', 'Year 4',
];

const PAYMENT_METHODS = [
  { value: 'mtn', label: 'MTN Mobile Money', icon: 'cellphone', color: '#FFCB05' },
  { value: 'airtel', label: 'Airtel Money', icon: 'cellphone', color: '#ED1C24' },
  { value: 'visa', label: 'Visa Card', icon: 'credit-card', color: '#1A1F71' },
];

const CreateSchool = ({ onComplete, onCancel }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Color theme
  const colors = {
    primary: '#1E88E5',
    background: isDark ? '#121212' : '#FFFFFF',
    surface: isDark ? '#1E1E1E' : '#F5F5F5',
    card: isDark ? '#2C2C2C' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#000000',
    textSecondary: isDark ? '#B0B0B0' : '#666666',
    border: isDark ? '#3C3C3C' : '#E0E0E0',
    success: '#4CAF50',
    error: '#F44336',
  };

  // Form state
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    motto: '',
    location: '',
    type: '',
    gender: '',
    logo: null,
    license: null,
    feeBreakdown: [],
    paymentMethod: '',
    phoneNumber: '',
  });

  const [errors, setErrors] = useState({});

  const totalSteps = 5;

  // Update form data
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  // Image picker for logo
  const pickLogo = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      updateField('logo', result.assets[0]);
    }
  };

  // Document picker for license
  const pickLicense = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
      });
      if (!result.canceled) {
        updateField('license', result.assets[0]);
      }
    } catch (err) {
        Alert.alert('Error', 'Failed to pick document');
        console.error('Error picking document: ', err);
    }
  };

  // Add fee breakdown entry
  const addFeeEntry = () => {
    updateField('feeBreakdown', [
      ...formData.feeBreakdown,
      { class: '', tuitionFee: '', otherFees: '', total: '' },
    ]);
  };

  // Update fee entry
  const updateFeeEntry = (index, field, value) => {
    const updated = [...formData.feeBreakdown];
    updated[index][field] = value;
    
    // Auto-calculate total
    if (field === 'tuitionFee' || field === 'otherFees') {
      const tuition = parseFloat(updated[index].tuitionFee) || 0;
      const other = parseFloat(updated[index].otherFees) || 0;
      updated[index].total = (tuition + other).toString();
    }
    
    updateField('feeBreakdown', updated);
  };

  // Remove fee entry
  const removeFeeEntry = index => {
    const updated = formData.feeBreakdown.filter((_, i) => i !== index);
    updateField('feeBreakdown', updated);
  };

  // Validate current step
  const validateStep = () => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'School name is required';
        if (!formData.motto.trim()) newErrors.motto = 'Motto is required';
        if (!formData.location.trim()) newErrors.location = 'Location is required';
        break;
      case 2:
        if (!formData.type) newErrors.type = 'School type is required';
        if (!formData.gender) newErrors.gender = 'Gender selection is required';
        if (!formData.logo) newErrors.logo = 'School logo is required';
        break;
      case 3:
        if (formData.feeBreakdown.length === 0) {
          newErrors.feeBreakdown = 'Add at least one fee breakdown entry';
        }
        break;
      case 4:
        if (!formData.license) newErrors.license = 'School license is required';
        break;
      case 5:
        if (!formData.paymentMethod) newErrors.paymentMethod = 'Payment method is required';
        if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Navigate to next step
  const nextStep = () => {
    if (validateStep()) {
      if (step < totalSteps) {
        setStep(step + 1);
      }
    }
  };

  // Navigate to previous step
  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Submit school creation
  const handleSubmit = async () => {
    if (!validateStep()) return;

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await createSchoolAPI(formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Success!',
        'Your school has been created and payment processed. Your profile is now active!',
        [{ text: 'Continue', onPress: () => onComplete(formData) }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create school. Please try again.');
      console.error('School creation error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get annual fee based on school type
  const getAnnualFee = () => {
    const type = SCHOOL_TYPES.find(t => t.value === formData.type);
    return type ? type.fee : 0;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onCancel} style={styles.backButton}>
          <Icon name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Create School Profile
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Progress Indicator */}
      <View style={[styles.progressContainer, { backgroundColor: colors.surface }]}>
        <View style={styles.progressBar}>
          {[...Array(totalSteps)].map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                {
                  backgroundColor:
                    index < step ? colors.primary : colors.border,
                },
              ]}
            />
          ))}
        </View>
        <Text style={[styles.stepText, { color: colors.textSecondary }]}>
          Step {step} of {totalSteps}
        </Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <View style={styles.stepContainer}>
              <Icon name="school" size={64} color={colors.primary} style={styles.stepIcon} />
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Basic Information
              </Text>
              <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                Let's start with your school's essential details
              </Text>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>School Name *</Text>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: colors.card, color: colors.text, borderColor: errors.name ? colors.error : colors.border },
                  ]}
                  placeholder="e.g., St. Mary's Secondary School"
                  placeholderTextColor={colors.textSecondary}
                  value={formData.name}
                  onChangeText={text => updateField('name', text)}
                />
                {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>School Motto *</Text>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: colors.card, color: colors.text, borderColor: errors.motto ? colors.error : colors.border },
                  ]}
                  placeholder="e.g., Knowledge is Power"
                  placeholderTextColor={colors.textSecondary}
                  value={formData.motto}
                  onChangeText={text => updateField('motto', text)}
                />
                {errors.motto && <Text style={styles.errorText}>{errors.motto}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>Location *</Text>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: colors.card, color: colors.text, borderColor: errors.location ? colors.error : colors.border },
                  ]}
                  placeholder="e.g., Kampala, Uganda"
                  placeholderTextColor={colors.textSecondary}
                  value={formData.location}
                  onChangeText={text => updateField('location', text)}
                />
                {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}
              </View>
            </View>
          )}

          {/* Step 2: School Details & Media */}
          {step === 2 && (
            <View style={styles.stepContainer}>
              <Icon name="image" size={64} color={colors.primary} style={styles.stepIcon} />
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                School Details
              </Text>
              <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                Tell us more about your institution
              </Text>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>School Type *</Text>
                <View style={styles.optionsGrid}>
                  {SCHOOL_TYPES.map(type => (
                    <TouchableOpacity
                      key={type.value}
                      style={[
                        styles.optionCard,
                        {
                          backgroundColor: colors.card,
                          borderColor: formData.type === type.value ? colors.primary : colors.border,
                          borderWidth: 2,
                        },
                      ]}
                      onPress={() => updateField('type', type.value)}
                    >
                      <Text style={[styles.optionLabel, { color: colors.text }]}>
                        {type.label}
                      </Text>
                      <Text style={[styles.optionFee, { color: colors.textSecondary }]}>
                        UGX {type.fee.toLocaleString()}/year
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.type && <Text style={styles.errorText}>{errors.type}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>Gender Allowed *</Text>
                <View style={styles.optionsGrid}>
                  {GENDER_OPTIONS.map(option => (
                    <TouchableOpacity
                      key={option.value}
                      style={[
                        styles.genderCard,
                        {
                          backgroundColor: colors.card,
                          borderColor: formData.gender === option.value ? colors.primary : colors.border,
                          borderWidth: 2,
                        },
                      ]}
                      onPress={() => updateField('gender', option.value)}
                    >
                      <Icon name={option.icon} size={32} color={formData.gender === option.value ? colors.primary : colors.textSecondary} />
                      <Text style={[styles.genderLabel, { color: colors.text }]}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>School Logo *</Text>
                <TouchableOpacity
                  style={[
                    styles.uploadButton,
                    { backgroundColor: colors.card, borderColor: errors.logo ? colors.error : colors.border },
                  ]}
                  onPress={pickLogo}
                >
                  {formData.logo ? (
                    <View style={styles.uploadPreview}>
                      <Image source={{ uri: formData.logo.uri }} style={styles.logoPreview} />
                      <View style={styles.uploadInfo}>
                        <Text style={[styles.uploadFileName, { color: colors.text }]}>
                          {formData.logo.fileName}
                        </Text>
                        <Text style={[styles.uploadFileSize, { color: colors.textSecondary }]}>
                          {(formData.logo.fileSize / 1024).toFixed(0)} KB
                        </Text>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.uploadPlaceholder}>
                      <Icon name="cloud-upload" size={40} color={colors.textSecondary} />
                      <Text style={[styles.uploadText, { color: colors.text }]}>
                        Upload Logo
                      </Text>
                      <Text style={[styles.uploadHint, { color: colors.textSecondary }]}>
                        JPG, PNG (Max 2MB)
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
                {errors.logo && <Text style={styles.errorText}>{errors.logo}</Text>}
              </View>
            </View>
          )}

          {/* Step 3: Fee Breakdown */}
          {step === 3 && (
            <View style={styles.stepContainer}>
              <Icon name="cash" size={64} color={colors.primary} style={styles.stepIcon} />
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Fee Breakdown
              </Text>
              <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                Add fee structure for each class level
              </Text>

              {formData.feeBreakdown.map((entry, index) => (
                <View key={index} style={[styles.feeCard, { backgroundColor: colors.card }]}>
                  <View style={styles.feeHeader}>
                    <Text style={[styles.feeCardTitle, { color: colors.text }]}>
                      Entry {index + 1}
                    </Text>
                    <TouchableOpacity onPress={() => removeFeeEntry(index)}>
                      <Icon name="delete" size={24} color={colors.error} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.feeRow}>
                    <View style={styles.feeInput}>
                      <Text style={[styles.feeLabel, { color: colors.textSecondary }]}>
                        Class *
                      </Text>
                      <TextInput
                        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="e.g., S1"
                        placeholderTextColor={colors.textSecondary}
                        value={entry.class}
                        onChangeText={text => updateFeeEntry(index, 'class', text)}
                      />
                    </View>
                  </View>

                  <View style={styles.feeRow}>
                    <View style={[styles.feeInput, { flex: 1, marginRight: 8 }]}>
                      <Text style={[styles.feeLabel, { color: colors.textSecondary }]}>
                        Tuition Fee (UGX)
                      </Text>
                      <TextInput
                        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="0"
                        placeholderTextColor={colors.textSecondary}
                        keyboardType="numeric"
                        value={entry.tuitionFee}
                        onChangeText={text => updateFeeEntry(index, 'tuitionFee', text)}
                      />
                    </View>
                    <View style={[styles.feeInput, { flex: 1, marginLeft: 8 }]}>
                      <Text style={[styles.feeLabel, { color: colors.textSecondary }]}>
                        Other Fees (UGX)
                      </Text>
                      <TextInput
                        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="0"
                        placeholderTextColor={colors.textSecondary}
                        keyboardType="numeric"
                        value={entry.otherFees}
                        onChangeText={text => updateFeeEntry(index, 'otherFees', text)}
                      />
                    </View>
                  </View>

                  <View style={[styles.totalRow, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>
                      Total:
                    </Text>
                    <Text style={[styles.totalValue, { color: colors.text }]}>
                      UGX {entry.total ? parseFloat(entry.total).toLocaleString() : '0'}
                    </Text>
                  </View>
                </View>
              ))}

              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: `${colors.primary}15`, borderColor: colors.primary }]}
                onPress={addFeeEntry}
              >
                <Icon name="plus" size={24} color={colors.primary} />
                <Text style={[styles.addButtonText, { color: colors.primary }]}>
                  Add Fee Entry
                </Text>
              </TouchableOpacity>
              {errors.feeBreakdown && <Text style={styles.errorText}>{errors.feeBreakdown}</Text>}
            </View>
          )}

          {/* Step 4: License Upload */}
          {step === 4 && (
            <View style={styles.stepContainer}>
              <Icon name="file-document" size={64} color={colors.primary} style={styles.stepIcon} />
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                School License
              </Text>
              <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                Upload your official school license for verification
              </Text>

              <TouchableOpacity
                style={[
                  styles.uploadButton,
                  { backgroundColor: colors.card, borderColor: errors.license ? colors.error : colors.border },
                ]}
                onPress={pickLicense}
              >
                {formData.license ? (
                  <View style={styles.uploadPreview}>
                    <Icon name="file-check" size={48} color={colors.success} />
                    <View style={styles.uploadInfo}>
                      <Text style={[styles.uploadFileName, { color: colors.text }]}>
                        {formData.license.name}
                      </Text>
                      <Text style={[styles.uploadFileSize, { color: colors.textSecondary }]}>
                        {(formData.license.size / 1024).toFixed(0)} KB
                      </Text>
                    </View>
                  </View>
                ) : (
                  <View style={styles.uploadPlaceholder}>
                    <Icon name="cloud-upload" size={40} color={colors.textSecondary} />
                    <Text style={[styles.uploadText, { color: colors.text }]}>
                      Upload License Document
                    </Text>
                    <Text style={[styles.uploadHint, { color: colors.textSecondary }]}>
                      PDF, JPG, PNG (Max 5MB)
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              {errors.license && <Text style={styles.errorText}>{errors.license}</Text>}

              <View style={[styles.verificationCard, { backgroundColor: `${colors.primary}10` }]}>
                <Icon name="shield-check" size={32} color={colors.primary} />
                <View style={styles.verificationInfo}>
                  <Text style={[styles.verificationTitle, { color: colors.text }]}>
                    AI Verification
                  </Text>
                  <Text style={[styles.verificationText, { color: colors.textSecondary }]}>
                    Your license will be automatically verified using our AI system. 
                    This typically takes 2-5 minutes.
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Step 5: Payment */}
          {step === 5 && (
            <View style={styles.stepContainer}>
              <Icon name="credit-card" size={64} color={colors.primary} style={styles.stepIcon} />
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Annual Listing Fee
              </Text>
              <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                Complete payment to activate your school profile
              </Text>

              <View style={[styles.amountCard, { backgroundColor: colors.card }]}>
                <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>
                  Total Amount Due
                </Text>
                <Text style={[styles.amountValue, { color: colors.primary }]}>
                  UGX {getAnnualFee().toLocaleString()}
                </Text>
                <Text style={[styles.amountPeriod, { color: colors.textSecondary }]}>
                  Valid for 1 year
                </Text>
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>Payment Method *</Text>
                <View style={styles.paymentGrid}>
                  {PAYMENT_METHODS.map(method => (
                    <TouchableOpacity
                      key={method.value}
                      style={[
                        styles.paymentCard,
                        {
                          backgroundColor: colors.card,
                          borderColor: formData.paymentMethod === method.value ? colors.primary : colors.border,
                          borderWidth: 2,
                        },
                      ]}
                      onPress={() => updateField('paymentMethod', method.value)}
                    >
                      <Icon name={method.icon} size={32} color={method.color} />
                      <Text style={[styles.paymentLabel, { color: colors.text }]}>
                        {method.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.paymentMethod && <Text style={styles.errorText}>{errors.paymentMethod}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: colors.text }]}>Phone Number *</Text>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: colors.card, color: colors.text, borderColor: errors.phoneNumber ? colors.error : colors.border },
                  ]}
                  placeholder="e.g., 0700123456"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="phone-pad"
                  value={formData.phoneNumber}
                  onChangeText={text => updateField('phoneNumber', text)}
                />
                {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}
                <Text style={[styles.hint, { color: colors.textSecondary }]}>
                  You will receive a payment prompt on this number
                </Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Navigation Buttons */}
        <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          {step > 1 && (
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton, { borderColor: colors.border }]}
              onPress={prevStep}
            >
              <Icon name="arrow-left" size={20} color={colors.text} />
              <Text style={[styles.buttonText, { color: colors.text }]}>Back</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={[
              styles.button,
              styles.primaryButton,
              { backgroundColor: colors.primary, marginLeft: step > 1 ? 12 : 0 },
            ]}
            onPress={step === totalSteps ? handleSubmit : nextStep}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.primaryButtonText}>
                  {step === totalSteps ? 'Submit & Pay' : 'Continue'}
                </Text>
                {step < totalSteps && <Icon name="arrow-right" size={20} color="#FFFFFF" />}
              </>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  progressContainer: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressDot: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 2,
  },
  stepText: {
    fontSize: 13,
    textAlign: 'center',
  },
  scrollContent: {
    padding: 24,
  },
  stepContainer: {
    alignItems: 'center',
  },
  stepIcon: {
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
  },
  errorText: {
    color: '#F44336',
    fontSize: 12,
    marginTop: 4,
  },
  hint: {
    fontSize: 12,
    marginTop: 4,
  },
  optionsGrid: {
    gap: 12,
  },
  optionCard: {
    padding: 16,
    borderRadius: 12,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  optionFee: {
    fontSize: 13,
  },
  genderCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  genderLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  uploadButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  uploadPlaceholder: {
    alignItems: 'center',
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
  },
  uploadHint: {
    fontSize: 13,
    marginTop: 4,
  },
  uploadPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  logoPreview: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
  },
  uploadInfo: {
    flex: 1,
  },
  uploadFileName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  uploadFileSize: {
    fontSize: 13,
  },
  feeCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  feeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  feeCardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  feeRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  feeInput: {
    flex: 1,
  },
  feeLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  verificationCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  verificationInfo: {
    flex: 1,
    marginLeft: 16,
  },
  verificationTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  verificationText: {
    fontSize: 13,
    lineHeight: 18,
  },
  amountCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  amountLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  amountValue: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 4,
  },
  amountPeriod: {
    fontSize: 13,
  },
  paymentGrid: {
    gap: 12,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  paymentLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 16,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  secondaryButton: {
    borderWidth: 1,
  },
  primaryButton: {
    ...Platform.select({
      ios: {
        shadowColor: '#1E88E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginRight: 8,
  },
});

export default CreateSchool;