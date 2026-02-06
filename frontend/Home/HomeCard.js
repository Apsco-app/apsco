import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from './HomeStyles';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.5 - 30;

// Universal Shadow
const SHADOW = {
  shadowColor: COLORS.primary,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 4,
};

const HomeCard = ({
  variant,
  data,
  onPress,
  title,
  iconName,
}) => {

  // --- 1. School Card ---
  if (variant === 'school') {
    const isVerified = data.status === 'approved' || data.status === 'verified';
    const isOpen = data.is_admissions_open;

    return (
      <TouchableOpacity
        onPress={() => onPress(data)}
        activeOpacity={0.9}
        style={styles.schoolCard}
      >
        {/* Image */}
        <View style={styles.imagePlaceholder}>
          {data.logo_url ? (
            <Image source={{ uri: data.logo_url }} style={styles.cardImage} />
          ) : (
            <Ionicons name="school" size={45} color="#FFF" />
          )}

          {/* Badges */}
          <View style={styles.badgeContainer}>
            {isVerified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="shield-checkmark" size={10} color="#FFF" />
                <Text style={styles.badgeText}>Verified</Text>
              </View>
            )}
            {isOpen && (
              <View style={styles.openBadge}>
                <Text style={styles.badgeText}>Open</Text>
              </View>
            )}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>{data.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={COLORS.textBody} />
            <Text style={styles.subtitle} numberOfLines={1}>
              {data.address || 'Location not set'}
            </Text>
          </View>

          <View style={styles.row}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{data.type || 'School'}</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.cardFooter}>
          <Text style={styles.actionText}>View Details</Text>
          <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
        </View>
      </TouchableOpacity>
    );
  }

  // --- 2. Action Card ---
  if (variant === 'action') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={styles.actionCard}
      >
        <View style={styles.actionIconContainer}>
          <Ionicons name={iconName} size={24} color={COLORS.primary} />
        </View>
        <Text style={styles.actionTitle} numberOfLines={2}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  // --- School Card Styles ---
  schoolCard: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginRight: 16,
    marginBottom: 10,
    overflow: 'hidden',
    ...SHADOW,
  },
  imagePlaceholder: {
    height: 110,
    backgroundColor: COLORS.primary,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    gap: 6,
  },
  verifiedBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  openBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 3,
  },
  content: { padding: 12 },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textTitle,
    marginBottom: 4
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textBody,
    marginLeft: 4,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  tag: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start'
  },
  tagText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600'
  },

  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // --- Action Card Styles ---
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    ...SHADOW,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
    alignItems: 'flex-start',
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textTitle,
  },
});

export default HomeCard;