/**
 * APSCO - CreateAdvert Component
 * 
 * Allows schools to create paid advertisements.
 * Features:
 * - Multi-media upload (images/videos)
 * - Display style selection
 * - Duration-based pricing
 * - Payment integration
 * - Draft management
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
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as ImagePicker from 'expo-image-picker';
import Video from 'react-native-video';

const { width } = Dimensions.get('window');

const DISPLAY_STYLES = [
  {
    value: 'slideshow',
    label: 'Slideshow',
    icon: 'view-carousel',
    description: 'Multiple images rotate automatically',
    priceMultiplier: 1.0,
  },
  {
    value: 'banner',
    label: 'Single Banner',
    icon: 'image',
    description: 'One static image display',
    priceMultiplier: 0.8,
  },
  {
    value: 'video',
    label: 'Video',
    icon: 'video',
    description: 'Engaging video content',
    priceMultiplier: 1.5,
  },
];

const DURATION_OPTIONS = [
  { days: 7, label: '1 Week', basePrice: 50000 },
  { days: 14, label: '2 Weeks', basePrice: 90000 },
  { days: 30, label: '1 Month', basePrice: 150000 },
  { days: 60, label: '2 Months', basePrice: 280000 },
  { days: 90, label: '3 Months', basePrice: 400000 },
];

const PAYMENT_METHODS = [
  { value: 'mtn', label: 'MTN Mobile Money', icon: 'cellphone', color: '#FFCB05' },
  { value: 'airtel', label: 'Airtel Money', icon: 'cellphone', color: '#ED1C24' },
  { value: 'visa', label: 'Visa Card', icon: 'credit-card', color: '#1A1F71' },
];

const CreateAdvert = ({ school, onClose }) => {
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
    warning: '#FF9800',
    error: '#F44336',
  };

  // Form state
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    displayStyle: '',
    media: [],
    duration: null,
    paymentMethod: '',
    phoneNumber: '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  // Media picker
  const pickMedia = async () => {
    const mediaType = formData.displayStyle === 'video' ? ImagePicker.MediaTypeOptions.Videos : ImagePicker.MediaTypeOptions.Images;

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: mediaType,
      quality: 0.8,
      allowsMultipleSelection: formData.displayStyle === 'slideshow',
      selectionLimit: formData.displayStyle === 'slideshow' ? 5 : 1,
    });

    if (!result.canceled) {
      const selectedMedia = result.assets.map(asset => ({
        uri: asset.uri,
        type: asset.type,
        fileName: asset.fileName || asset.uri.split('/').pop(),
        fileSize: asset.fileSize,
      }));
      updateField('media', [...formData.media, ...selectedMedia]);
    }
  };

  const removeMedia = index => {
    const updated = formData.media.filter((_, i) => i !== index);
    updateField('media', updated);
  };

  // Calculate total price
  const calculatePrice = () => {
    if (!formData.duration || !formData.displayStyle) return 0;

    const durationOption = DURATION_OPTIONS.find(d => d.days === formData.duration);
    const styleOption = DISPLAY_STYLES.find(s => s.value === formData.displayStyle);

    if (!durationOption || !styleOption) return 0;

    return Math.round(durationOption.basePrice * styleOption.priceMultiplier);
  };

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.displayStyle) {
      newErrors.displayStyle = 'Select a display style';
    }
    if (formData.media.length === 0) {
      newErrors.media = 'Upload at least one media file';
    }
    if (formData.displayStyle === 'slideshow' && formData.media.length < 2) {
      newErrors.media = 'Slideshow requires at least 2 images';
    }
    if (!formData.duration) {
      newErrors.duration = 'Select advertisement duration';
    }
    if (!formData.paymentMethod) {
      newErrors.paymentMethod = 'Select a payment method';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save as draft
  const saveDraft = async () => {
    if (!formData.description.trim() && formData.media.length === 0) {
      Alert.alert('Empty Draft', 'Please add some content before saving as draft');
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // await saveAdvertDraft(school.id, formData);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Draft Saved', 'Your advertisement has been saved as a draft', [
        { text: 'OK', onPress: onClose },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save draft');
      console.error('Draft save error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Submit and pay
  const submitAdvert = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // await createAdvertAndPay(school.id, formData);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Success!',
        'Your advertisement has been created and payment processed. It will be live soon!',
        [{ text: 'Done', onPress: onClose }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create advertisement');
      console.error('Advert creation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = calculatePrice();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Icon name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Create Advertisement
        </Text>
        <TouchableOpacity
          onPress={saveDraft}
          disabled={loading}
          style={styles.draftButton}
        >
          <Text style={[styles.draftButtonText, { color: colors.primary }]}>
            Save Draft
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* School Info */}
        <View style={[styles.schoolCard, { backgroundColor: colors.card }]}>
          <Icon name="bullhorn" size={24} color={colors.primary} />
          <View style={styles.schoolInfo}>
            <Text style={[styles.schoolName, { color: colors.text }]}>
              {school.name}
            </Text>
            <Text style={[styles.schoolSubtext, { color: colors.textSecondary }]}>
              Boost your school's visibility
            </Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Advertisement Description *
          </Text>
          <TextInput
            style={[
              styles.textArea,
              {
                backgroundColor: colors.card,
                color: colors.text,
                borderColor: errors.description ? colors.error : colors.border,
              },
            ]}
            placeholder="Describe what makes your school special. Highlight achievements, facilities, or unique programs..."
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={5}
            value={formData.description}
            onChangeText={text => updateField('description', text)}
            maxLength={500}
          />
          <View style={styles.charCount}>
            <Text style={[styles.charCountText, { color: colors.textSecondary }]}>
              {formData.description.length}/500 characters
            </Text>
          </View>
          {errors.description && (
            <Text style={styles.errorText}>{errors.description}</Text>
          )}
        </View>

        {/* Display Style */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Display Style *
          </Text>
          <View style={styles.styleGrid}>
            {DISPLAY_STYLES.map(style => (
              <TouchableOpacity
                key={style.value}
                style={[
                  styles.styleCard,
                  {
                    backgroundColor: colors.card,
                    borderColor:
                      formData.displayStyle === style.value
                        ? colors.primary
                        : colors.border,
                    borderWidth: formData.displayStyle === style.value ? 2 : 1,
                  },
                ]}
                onPress={() => {
                  updateField('displayStyle', style.value);
                  updateField('media', []); // Reset media on style change
                }}
              >
                <Icon
                  name={style.icon}
                  size={32}
                  color={
                    formData.displayStyle === style.value
                      ? colors.primary
                      : colors.textSecondary
                  }
                />
                <Text style={[styles.styleLabel, { color: colors.text }]}>
                  {style.label}
                </Text>
                <Text style={[styles.styleDescription, { color: colors.textSecondary }]}>
                  {style.description}
                </Text>
                <View style={[styles.stylePriceTag, { backgroundColor: `${colors.primary}15` }]}>
                  <Text style={[styles.stylePriceText, { color: colors.primary }]}>
                    {style.priceMultiplier}x base price
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          {errors.displayStyle && (
            <Text style={styles.errorText}>{errors.displayStyle}</Text>
          )}
        </View>

        {/* Media Upload */}
        {formData.displayStyle && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Media Files *
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
              {formData.displayStyle === 'slideshow'
                ? 'Upload 2-5 images for slideshow'
                : formData.displayStyle === 'video'
                ? 'Upload one video (max 60 seconds)'
                : 'Upload one banner image'}
            </Text>

            {/* Media Preview */}
            {formData.media.length > 0 && (
              <View style={styles.mediaGrid}>
                {formData.media.map((item, index) => (
                  <View
                    key={index}
                    style={[styles.mediaItem, { backgroundColor: colors.card }]}
                  >
                    {item.type?.startsWith('video') ? (
                      <View style={styles.videoPlaceholder}>
                        <Icon name="video" size={32} color={colors.primary} />
                      </View>
                    ) : (
                      <Image source={{ uri: item.uri }} style={styles.mediaPreview} />
                    )}
                    <TouchableOpacity
                      style={[styles.removeButton, { backgroundColor: colors.error }]}
                      onPress={() => removeMedia(index)}
                    >
                      <Icon name="close" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Upload Button */}
            {(formData.displayStyle !== 'slideshow' ||
              formData.media.length < 5) && (
              <TouchableOpacity
                style={[
                  styles.uploadButton,
                  {
                    backgroundColor: colors.card,
                    borderColor: errors.media ? colors.error : colors.border,
                  },
                ]}
                onPress={pickMedia}
              >
                <Icon name="cloud-upload" size={32} color={colors.primary} />
                <Text style={[styles.uploadText, { color: colors.text }]}>
                  {formData.media.length > 0 ? 'Add More' : 'Upload Media'}
                </Text>
                <Text style={[styles.uploadHint, { color: colors.textSecondary }]}>
                  {formData.displayStyle === 'video'
                    ? 'MP4, MOV (Max 50MB, 60s)'
                    : 'JPG, PNG (Max 5MB each)'}
                </Text>
              </TouchableOpacity>
            )}
            {errors.media && <Text style={styles.errorText}>{errors.media}</Text>}
          </View>
        )}

        {/* Duration */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Advertisement Duration *
          </Text>
          <View style={styles.durationGrid}>
            {DURATION_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.days}
                style={[
                  styles.durationCard,
                  {
                    backgroundColor: colors.card,
                    borderColor:
                      formData.duration === option.days
                        ? colors.primary
                        : colors.border,
                    borderWidth: formData.duration === option.days ? 2 : 1,
                  },
                ]}
                onPress={() => updateField('duration', option.days)}
              >
                <Text style={[styles.durationLabel, { color: colors.text }]}>
                  {option.label}
                </Text>
                <Text style={[styles.durationPrice, { color: colors.textSecondary }]}>
                  UGX {option.basePrice.toLocaleString()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {errors.duration && <Text style={styles.errorText}>{errors.duration}</Text>}
        </View>

        {/* Price Summary */}
        {totalPrice > 0 && (
          <View style={[styles.priceCard, { backgroundColor: colors.card }]}>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>
                Base Price:
              </Text>
              <Text style={[styles.priceValue, { color: colors.text }]}>
                UGX{' '}
                {DURATION_OPTIONS.find(d => d.days === formData.duration)?.basePrice.toLocaleString()}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>
                Style Multiplier:
              </Text>
              <Text style={[styles.priceValue, { color: colors.text }]}>
                {DISPLAY_STYLES.find(s => s.value === formData.displayStyle)?.priceMultiplier}x
              </Text>
            </View>
            <View style={[styles.priceDivider, { backgroundColor: colors.border }]} />
            <View style={styles.priceRow}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>
                Total Amount:
              </Text>
              <Text style={[styles.totalValue, { color: colors.primary }]}>
                UGX {totalPrice.toLocaleString()}
              </Text>
            </View>
          </View>
        )}

        {/* Payment Method */}
        {totalPrice > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Payment Method *
            </Text>
            <View style={styles.paymentGrid}>
              {PAYMENT_METHODS.map(method => (
                <TouchableOpacity
                  key={method.value}
                  style={[
                    styles.paymentCard,
                    {
                      backgroundColor: colors.card,
                      borderColor:
                        formData.paymentMethod === method.value
                          ? colors.primary
                          : colors.border,
                      borderWidth: formData.paymentMethod === method.value ? 2 : 1,
                    },
                  ]}
                  onPress={() => updateField('paymentMethod', method.value)}
                >
                  <Icon name={method.icon} size={28} color={method.color} />
                  <Text style={[styles.paymentLabel, { color: colors.text }]}>
                    {method.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {errors.paymentMethod && (
              <Text style={styles.errorText}>{errors.paymentMethod}</Text>
            )}
          </View>
        )}

        {/* Phone Number */}
        {totalPrice > 0 && formData.paymentMethod && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Phone Number *
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.card,
                  color: colors.text,
                  borderColor: errors.phoneNumber ? colors.error : colors.border,
                },
              ]}
              placeholder="e.g., 0700123456"
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
              value={formData.phoneNumber}
              onChangeText={text => updateField('phoneNumber', text)}
            />
            <Text style={[styles.hint, { color: colors.textSecondary }]}>
              Payment prompt will be sent to this number
            </Text>
            {errors.phoneNumber && (
              <Text style={styles.errorText}>{errors.phoneNumber}</Text>
            )}
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          style={[
            styles.submitButton,
            { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 },
          ]}
          onPress={submitAdvert}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Icon name="check-circle" size={24} color="#FFFFFF" />
              <Text style={styles.submitButtonText}>
                Submit & Pay UGX {totalPrice.toLocaleString()}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
  draftButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  draftButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 24,
  },
  schoolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  schoolInfo: {
    marginLeft: 16,
    flex: 1,
  },
  schoolName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  schoolSubtext: {
    fontSize: 13,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    textAlignVertical: 'top',
    minHeight: 120,
  },
  charCount: {
    alignItems: 'flex-end',
    marginTop: 4,
  },
  charCountText: {
    fontSize: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
  },
  hint: {
    fontSize: 12,
    marginTop: 4,
  },
  errorText: {
    color: '#F44336',
    fontSize: 12,
    marginTop: 8,
  },
  styleGrid: {
    gap: 12,
  },
  styleCard: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  styleLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  styleDescription: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 8,
  },
  stylePriceTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  stylePriceText: {
    fontSize: 12,
    fontWeight: '600',
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  mediaItem: {
    width: (width - 72) / 3,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  mediaPreview: {
    width: '100%',
    height: '100%',
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 24,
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
  durationGrid: {
    gap: 12,
  },
  durationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  durationLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  durationPrice: {
    fontSize: 14,
  },
  priceCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 32,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  priceDivider: {
    height: 1,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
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
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#1E88E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 12,
  },
});

export default CreateAdvert;