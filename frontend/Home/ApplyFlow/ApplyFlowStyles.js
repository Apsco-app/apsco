import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../HomeStyles'; // Import the unified colors

const { width } = Dimensions.get('window');

// Re-defining the unified shadow for consistency across files
const SHADOW_CARD = {
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1, 
    shadowRadius: 6,
    elevation: 4, 
};

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card, // Pure white background for flow screens
  },
  content: { 
    padding: 20, 
    flexGrow: 1,
  },
  
  // --- Typography ---
  headerTitle: { 
    fontSize: 26, // Larger title
    fontWeight: '800', 
    color: COLORS.textDark,
  },
  subTitle: { 
    fontSize: 16, 
    color: COLORS.textGrey, 
    marginTop: 4 
  },
  
  // Section Header for Form
  header: { 
    fontSize: 24, // Matches section title on Home Screen
    fontWeight: '800', 
    color: COLORS.textDark, 
    paddingHorizontal: 20, 
    marginTop: 20 
  },
  subHeader: { 
    fontSize: 15, 
    color: COLORS.textGrey, 
    paddingHorizontal: 20, 
    marginBottom: 20 
  },
  
  // Form Labels
  label: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: COLORS.textDark, 
    marginTop: 24, // Increased top margin
    marginBottom: 8 
  },
  
  // --- Form Input ---
  input: {
    borderWidth: 1, 
    borderColor: COLORS.border, 
    borderRadius: 12, 
    padding: 16, // Increased padding for better touch target
    fontSize: 16, 
    color: COLORS.textDark, 
    backgroundColor: COLORS.background // Light grey input background
  },
  
  // --- Class Selection Cards ---
  classCard: {
    padding: 16, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    borderRadius: 16, // Softer corners
    marginBottom: 12,
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: COLORS.card,
    ...SHADOW_CARD, // Add shadow to make options pop
    shadowOpacity: 0.05, // Very subtle shadow
    shadowRadius: 5,
    elevation: 2,
  },
  classCardSelected: { 
    borderColor: COLORS.primary, 
    backgroundColor: '#E3F2FD' 
  },
  
  // --- Fee Indicator ---
  feeIndicatorContainer: {
    padding: 20,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background, // Light background for this section
  },
  feeIndicatorText: {
      fontSize: 16,
      fontWeight: '700',
      color: COLORS.textDark,
  },
  
  // --- Document Upload ---
  uploadBox: {
    height: 140, // Slightly taller
    borderWidth: 2, // Thicker dashed border
    borderColor: COLORS.primary, 
    borderStyle: 'dashed',
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#F8F9FE',
    marginTop: 8
  },
  
  // --- Footer & Buttons ---
  footer: { 
    padding: 20, // More padding
    borderTopWidth: 1, 
    borderColor: COLORS.border, // Use defined border color
    backgroundColor: COLORS.card,
  },
  btn: {
    backgroundColor: COLORS.primary, 
    height: 56, // Standard height for buttons
    borderRadius: 16, // Matching all other elements
    justifyContent: 'center', 
    alignItems: 'center', 
    // Apply bold button shadow
    shadowColor: COLORS.primary, 
    shadowOpacity: 0.35, 
    shadowRadius: 10, 
    shadowOffset: { width:0, height:6 }, 
    elevation: 6
  },
  btnDisabled: { 
    backgroundColor: COLORS.textGrey, 
    elevation: 0, 
    shadowOpacity: 0,
  },
  btnText: { 
    color: COLORS.card, 
    fontSize: 17, 
    fontWeight: 'bold' 
  },
});