/**
 * APSCO - AdmissionsSetup Component
 * 
 * Allows school admins to configure admissions per class level.
 * Features:
 * - Per-class admission configuration
 * - Academic document requirements
 * - Fee breakdown display
 * - Health information toggle
 * - Admission timeline setting
 * - Bulk activation/deactivation
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  useColorScheme,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';

const ACADEMIC_DOCS = [
  { value: 'ple', label: 'PLE (Primary Leaving Examination)' },
  { value: 'uce', label: 'UCE (Uganda Certificate of Education)' },
  { value: 'uace', label: 'UACE (Uganda Advanced Certificate of Education)' },
  { value: 'none', label: 'None Required' },
];

const AdmissionsSetup = ({ school, onClose }) => {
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

  // State
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [admissions, setAdmissions] = useState([]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [datePickerConfig, setDatePickerConfig] = useState({
    index: null,
    field: null,
    date: new Date(),
  });

  useEffect(() => {
    loadAdmissions();
  }, []);

  const loadAdmissions = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const data = await fetchSchoolAdmissions(school.id);
      
      // Mock data based on fee breakdown
      const mockAdmissions = (school.feeBreakdown || []).map((fee, index) => ({
        id: `adm_${index}`,
        classLevel: fee.class,
        isActive: false,
        requiredDoc: 'ple',
        feeAmount: fee.total,
        requiresHealth: false,
        additionalNotes: '',
        openingDate: new Date(),
        closingDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
      }));
      
      setAdmissions(mockAdmissions);
    } catch (error) {
      console.error('Error loading admissions:', error);
      Alert.alert('Error', 'Failed to load admissions data');
    } finally {
      setLoading(false);
    }
  };

  const updateAdmission = (index, field, value) => {
    const updated = [...admissions];
    updated[index][field] = value;
    setAdmissions(updated);
  };

  const toggleAllAdmissions = (active) => {
    const updated = admissions.map(adm => ({ ...adm, isActive: active }));
    setAdmissions(updated);
  };

  const openDatePicker = (index, field, currentDate) => {
    setDatePickerConfig({
      index,
      field,
      date: currentDate || new Date(),
    });
    setShowDatePicker(true);
  };

  const handleDateConfirm = (date) => {
    if (datePickerConfig.index !== null && datePickerConfig.field) {
      updateAdmission(datePickerConfig.index, datePickerConfig.field, date);
    }
    setShowDatePicker(false);
  };

  const saveAdmissions = async () => {
    // Validate
    const activeAdmissions = admissions.filter(a => a.isActive);
    if (activeAdmissions.length === 0) {
      Alert.alert('Validation Error', 'Please activate at least one admission');
      return;
    }

    // Check dates
    for (const adm of activeAdmissions) {
      if (adm.closingDate <= adm.openingDate) {
        Alert.alert('Validation Error', `Closing date must be after opening date for ${adm.classLevel}`);
        return;
      }
    }

    setSaving(true);
    try {
      // TODO: Replace with actual API call
      // await saveSchoolAdmissions(school.id, admissions);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      Alert.alert(
        'Success',
        'Admissions configuration saved successfully!',
        [{ text: 'OK', onPress: onClose }]
      );
    } catch (error) {
      console.error('Error saving admissions:', error);
      Alert.alert('Error', 'Failed to save admissions');
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Not set';
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
          Loading admissions...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Set Admissions
        </Text>
        <TouchableOpacity
          onPress={saveAdmissions}
          disabled={saving}
          style={styles.saveButton}
        >
          {saving ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Text style={[styles.saveButtonText, { color: colors.primary }]}>
              Save
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* School Info */}
        <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
          <Icon name="school" size={24} color={colors.primary} />
          <View style={styles.infoContent}>
            <Text style={[styles.infoTitle, { color: colors.text }]}>
              {school.name}
            </Text>
            <Text style={[styles.infoSubtitle, { color: colors.textSecondary }]}>
              Configure admissions for each class level
            </Text>
          </View>
        </View>

        {/* Bulk Actions */}
        <View style={styles.bulkActions}>
          <TouchableOpacity
            style={[styles.bulkButton, { backgroundColor: `${colors.success}15`, borderColor: colors.success }]}
            onPress={() => toggleAllAdmissions(true)}
          >
            <Icon name="check-all" size={20} color={colors.success} />
            <Text style={[styles.bulkButtonText, { color: colors.success }]}>
              Activate All
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.bulkButton, { backgroundColor: `${colors.error}15`, borderColor: colors.error }]}
            onPress={() => toggleAllAdmissions(false)}
          >
            <Icon name="close-circle" size={20} color={colors.error} />
            <Text style={[styles.bulkButtonText, { color: colors.error }]}>
              Deactivate All
            </Text>
          </TouchableOpacity>
        </View>

        {/* Admission Cards */}
        {admissions.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="clipboard-text-off" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No Classes Found
            </Text>
            <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
              Please add fee breakdown entries in your school profile first
            </Text>
          </View>
        ) : (
          admissions.map((admission, index) => (
            <View
              key={admission.id}
              style={[
                styles.admissionCard,
                {
                  backgroundColor: colors.card,
                  borderColor: admission.isActive ? colors.primary : colors.border,
                  borderWidth: admission.isActive ? 2 : 1,
                },
              ]}
            >
              {/* Card Header */}
              <View style={styles.cardHeader}>
                <View style={styles.cardTitleRow}>
                  <Text style={[styles.classLabel, { color: colors.text }]}>
                    {admission.classLevel}
                  </Text>
                  <Switch
                    value={admission.isActive}
                    onValueChange={value => updateAdmission(index, 'isActive', value)}
                    trackColor={{ true: colors.primary, false: colors.border }}
                    thumbColor="#FFFFFF"
                  />
                </View>
                <Text style={[styles.feeAmount, { color: colors.textSecondary }]}>
                  Fee: UGX {parseFloat(admission.feeAmount || 0).toLocaleString()}
                </Text>
              </View>

              {admission.isActive && (
                <View style={styles.cardContent}>
                  {/* Academic Document */}
                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: colors.text }]}>
                      Required Academic Document *
                    </Text>
                    <View style={styles.docOptions}>
                      {ACADEMIC_DOCS.map(doc => (
                        <TouchableOpacity
                          key={doc.value}
                          style={[
                            styles.docOption,
                            {
                              backgroundColor: admission.requiredDoc === doc.value
                                ? `${colors.primary}15`
                                : colors.surface,
                              borderColor: admission.requiredDoc === doc.value
                                ? colors.primary
                                : colors.border,
                            },
                          ]}
                          onPress={() => updateAdmission(index, 'requiredDoc', doc.value)}
                        >
                          <Text
                            style={[
                              styles.docOptionText,
                              {
                                color: admission.requiredDoc === doc.value
                                  ? colors.primary
                                  : colors.text,
                              },
                            ]}
                          >
                            {doc.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Timeline */}
                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: colors.text }]}>
                      Admission Timeline
                    </Text>
                    <View style={styles.dateRow}>
                      <TouchableOpacity
                        style={[styles.dateButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => openDatePicker(index, 'openingDate', admission.openingDate)}
                      >
                        <Icon name="calendar" size={20} color={colors.primary} />
                        <View style={styles.dateContent}>
                          <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>
                            Opens
                          </Text>
                          <Text style={[styles.dateValue, { color: colors.text }]}>
                            {formatDate(admission.openingDate)}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.dateButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => openDatePicker(index, 'closingDate', admission.closingDate)}
                      >
                        <Icon name="calendar" size={20} color={colors.error} />
                        <View style={styles.dateContent}>
                          <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>
                            Closes
                          </Text>
                          <Text style={[styles.dateValue, { color: colors.text }]}>
                            {formatDate(admission.closingDate)}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Health Information Toggle */}
                  <View style={[styles.toggleRow, { backgroundColor: colors.surface }]}>
                    <View style={styles.toggleContent}>
                      <Icon name="heart-pulse" size={24} color={colors.primary} />
                      <View style={styles.toggleText}>
                        <Text style={[styles.toggleLabel, { color: colors.text }]}>
                          Require Health Information
                        </Text>
                        <Text style={[styles.toggleDescription, { color: colors.textSecondary }]}>
                          Students must provide health records
                        </Text>
                      </View>
                    </View>
                    <Switch
                      value={admission.requiresHealth}
                      onValueChange={value => updateAdmission(index, 'requiresHealth', value)}
                      trackColor={{ true: colors.primary, false: colors.border }}
                      thumbColor="#FFFFFF"
                    />
                  </View>

                  {/* Additional Notes */}
                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: colors.text }]}>
                      Additional Requirements (Optional)
                    </Text>
                    <TextInput
                      style={[
                        styles.textArea,
                        {
                          backgroundColor: colors.surface,
                          color: colors.text,
                          borderColor: colors.border,
                        },
                      ]}
                      placeholder="e.g., Interview required, Entrance exam on specific date..."
                      placeholderTextColor={colors.textSecondary}
                      multiline
                      numberOfLines={3}
                      value={admission.additionalNotes}
                      onChangeText={text => updateAdmission(index, 'additionalNotes', text)}
                    />
                  </View>
                </View>
              )}
            </View>
          ))
        )}

        {/* Info Box */}
        <View style={[styles.tipCard, { backgroundColor: `${colors.primary}10` }]}>
          <Icon name="lightbulb" size={24} color={colors.primary} />
          <Text style={[styles.tipText, { color: colors.text }]}>
            <Text style={{ fontWeight: '600' }}>Tip:</Text> Activate admissions when you're ready to 
            receive applications. You can toggle them on/off anytime without losing your configuration.
          </Text>
        </View>
      </ScrollView>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <DatePicker
          modal
          open={showDatePicker}
          date={datePickerConfig.date}
          mode="date"
          minimumDate={new Date()}
          onConfirm={handleDateConfirm}
          onCancel={() => setShowDatePicker(false)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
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
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 24,
  },
  infoCard: {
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
  infoContent: {
    flex: 1,
    marginLeft: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  bulkActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  bulkButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  bulkButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 32,
  },
  admissionCard: {
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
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
  cardHeader: {
    padding: 16,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  classLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  feeAmount: {
    fontSize: 14,
  },
  cardContent: {
    padding: 16,
    paddingTop: 0,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  docOptions: {
    gap: 8,
  },
  docOption: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  docOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  dateContent: {
    marginLeft: 12,
    flex: 1,
  },
  dateLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  dateValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  toggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  toggleText: {
    marginLeft: 12,
    flex: 1,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  toggleDescription: {
    fontSize: 12,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  tipCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  tipText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    lineHeight: 18,
  },
});

export default AdmissionsSetup;