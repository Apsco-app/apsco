// ===== ProfileComponents.js =====
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const ProfileCard = ({ children, style }) => {
  // Defensive: if children is a raw string, wrap in <Text> to avoid RN errors
  const content = typeof children === 'string' ? <Text>{children}</Text> : children;
  return <View style={[styles.card, style]}>{content}</View>;
};

export const MenuItem = ({ label, icon, onPress, showDivider, textColor, dividerColor }) => {
  return (
    <>
      <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.menuLeft}>
          <Ionicons name={icon} size={20} color={textColor} />
          <Text style={[styles.menuLabel, { color: textColor }]}>{label}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      </TouchableOpacity>
      {showDivider && <View style={[styles.divider, { backgroundColor: dividerColor }]} />}
    </>
  );
};

export const StatCard = ({ label, value, icon, color, bgColor, textColor, borderColor }) => {
  return (
    <View style={[styles.statCard, { backgroundColor: bgColor, borderColor }]}>
      <View style={[styles.statIcon, { backgroundColor: `${color}15` }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={[styles.statValue, { color: textColor }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: textColor, opacity: 0.6 }]}>{label}</Text>
    </View>
  );
};

export const InputField = ({
  label,
  value,
  onChangeText,
  error,
  placeholder,
  editable = true,
  keyboardType,
  bgColor,
  textColor,
  borderColor,
  rightIcon,
}) => {
  return (
    <View style={styles.inputFieldContainer}>
      <Text style={[styles.inputLabel, { color: textColor }]}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: bgColor,
              color: textColor,
              borderColor: error ? '#EF4444' : borderColor,
            },
            !editable && styles.inputDisabled,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          editable={editable}
          keyboardType={keyboardType}
        />
        {rightIcon && (
          <View style={styles.inputRightIcon}>
            {typeof rightIcon === 'string' ? <Text>{rightIcon}</Text> : rightIcon}
          </View>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 16,
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  inputFieldContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  inputDisabled: {
    opacity: 0.6,
  },
  inputRightIcon: {
    position: 'absolute',
    right: 16,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 6,
  },
});