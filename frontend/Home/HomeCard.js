import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from './HomeStyles';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.5 - 30; // 200px equivalent, but dynamic: (Screen Width - Padding)/2

// Universal Shadow Mixin (Re-defining for self-contained component styling)
const SHADOW = {
  shadowColor: COLORS.textDark,
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.1, 
  shadowRadius: 12,
  elevation: 8, 
};

const HomeCard = ({ 
  variant, 
  data, 
  onPress,
  title, // Used for 'action' variant
  iconName, // Used for 'action' variant
}) => {

  // --- 1. School Card (Vertical - for lists) ---
  if (variant === 'school') {
    return (
      <TouchableOpacity 
        onPress={() => onPress(data)} // Ensure onPress is passed the data
        activeOpacity={0.9} 
        style={styles.schoolCard}
      >
        {/* Image Placeholder */}
        <View style={styles.imagePlaceholder}>
           {/* Use a simple placeholder color/icon for now */}
           <Ionicons name="school" size={45} color={COLORS.card} />
           
           {/* Status Badge */}
           <View style={[styles.statusBadge, { 
             backgroundColor: data.isOpen ? COLORS.success : COLORS.error 
           }]}>
             <Text style={styles.statusText}>{data.isOpen ? 'OPEN' : 'CLOSED'}</Text>
           </View>
        </View>
        
        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>{data.name}</Text>
          <Text style={styles.subtitle}>{data.location}</Text>
          
          {/* Tags & Tuition */}
          <View style={styles.row}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{data.type}</Text>
            </View>
            <Text style={styles.categoryText}>{data.category}</Text> 
          </View>
        </View>
        
        {/* Footer */}
        <View style={styles.cardFooter}>
          <Text style={styles.price}>{data.tuition}</Text>
          {data.isOpen ? (
            <TouchableOpacity style={styles.applyBtn} onPress={() => onPress(data)}>
              <Text style={styles.applyBtnText}>Apply</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ paddingHorizontal: 12 }}>
              <Text style={{ color: COLORS.error, fontWeight: '700', fontSize: 13 }}>Closed</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  // --- 2. Action Card (For Quick Actions Grid) ---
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
    width: CARD_WIDTH, // Use the dynamic width
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginRight: 16,
    marginBottom: 10,
    overflow: 'hidden',
    ...SHADOW, // Apply the custom shadow
  },
  imagePlaceholder: {
    height: 120, // Slightly taller image area
    backgroundColor: COLORS.primary, // Use primary color for placeholder background
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    opacity: 0.8, // Slight opacity adjustment
  },
  statusBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  statusText: { color: COLORS.card, fontSize: 10, fontWeight: '800' },
  content: { padding: 12 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginBottom: 2 }, // Bolder Title
  subtitle: { fontSize: 13, color: COLORS.textGrey, marginBottom: 8 }, // Muted Subtitle
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  
  tag: { 
    backgroundColor: COLORS.border, 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 8, // More rounded tag
    alignSelf: 'flex-start'
  },
  tagText: { fontSize: 11, color: COLORS.textDark, fontWeight: '600' },
  categoryText: { fontSize: 12, fontWeight: '600', color: COLORS.textGrey },
  
  price: { fontSize: 13, fontWeight: '800', color: COLORS.primary }, // Stronger price text
  
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border, // Use defined border color
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card, // Match card background
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14, // Increased padding
    paddingVertical: 8,
    borderRadius: 12, // Increased radius
    ...SHADOW, // Subtle shadow on button
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  applyBtnText: { color: COLORS.card, fontWeight: '700', fontSize: 13 },

  // --- Action Card Styles (For HomeQuickActions) ---
  actionCard: {
    width: '48%', // Take up half the space minus margins
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    ...SHADOW, // Apply shadow
    shadowOffset: { width: 0, height: 3 }, // Slightly less dramatic shadow
    shadowRadius: 6,
    elevation: 4,
    alignItems: 'flex-start',
  },
  actionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E3F2FD', // Light blue background
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  
  // --- Ad Card Styles (Removed as we moved to RenderSlideshow in HomeScreen) ---
  // You can safely delete the original adCard styles here.
});

export default HomeCard;