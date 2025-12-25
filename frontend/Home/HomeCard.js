import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from './HomeStyles';

const HomeCard = ({ 
  variant, 
  data, 
  onPress 
}) => {

  // 1. School Card (Vertical - for lists)
  if (variant === 'school') {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.schoolCard}>
        <View style={styles.imagePlaceholder}>
           <Ionicons name="school" size={40} color="#FFF" />
           <View style={[styles.statusBadge, { backgroundColor: data.isOpen ? COLORS.success : COLORS.error }]}>
             <Text style={styles.statusText}>{data.isOpen ? 'OPEN' : 'CLOSED'}</Text>
           </View>
        </View>
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>{data.name}</Text>
          <Text style={styles.subtitle}>{data.location}</Text>
          <View style={styles.row}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{data.type}</Text>
            </View>
            <Text style={styles.price}>{data.tuition}</Text>
          </View>
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.price}>{data.tuition}</Text>
          {data.isOpen ? (
            <TouchableOpacity style={styles.applyBtn} onPress={onPress}>
              <Text style={styles.applyBtnText}>Apply</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ paddingHorizontal: 12 }}>
              <Text style={{ color: COLORS.error, fontWeight: '700' }}>Closed</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  // 2. Ad Card
  if (variant === 'ad') {
    return (
      <View style={styles.adCard}>
        <View style={styles.adLabel}>
          <Text style={styles.adLabelText}>Sponsored</Text>
        </View>
        <View style={styles.adRow}>
          <View style={styles.adIcon}>
            <Ionicons name="megaphone" size={24} color={COLORS.primary} />
          </View>
          <View style={{flex: 1}}>
            <Text style={styles.adTitle}>{data.title}</Text>
            <Text style={styles.adDesc}>{data.desc}</Text>
          </View>
          <TouchableOpacity style={styles.adBtn}>
            <Text style={styles.adBtnText}>Check</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  // School Card
  schoolCard: {
    width: 200,
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginRight: 16,
    shadowColor: '#32325D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 10,
  },
  imagePlaceholder: {
    height: 110,
    backgroundColor: '#BBDEFB',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  statusBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  content: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 4 },
  subtitle: { fontSize: 13, color: COLORS.textGrey, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tag: { backgroundColor: '#F4F5F7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  tagText: { fontSize: 11, color: COLORS.textDark },
  price: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F0F3F7',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  applyBtnText: { color: '#FFF', fontWeight: '700' },

  // Ad Card
  adCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E3F2FD',
  },
  adLabel: {
    backgroundColor: '#E3F2FD',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    borderRadius: 4,
    marginBottom: 8,
  },
  adLabelText: { fontSize: 10, color: COLORS.primary, fontWeight: 'bold' },
  adRow: { flexDirection: 'row', alignItems: 'center' },
  adIcon: { 
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#E3F2FD', 
    justifyContent: 'center', alignItems: 'center', marginRight: 12 
  },
  adTitle: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark },
  adDesc: { fontSize: 12, color: COLORS.textGrey },
  adBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  adBtnText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
});

export default HomeCard;