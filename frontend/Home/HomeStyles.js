import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// --- 1. ENHANCED COLOR PALETTE ---
export const COLORS = {
  primary: '#1E88E5', // Blue
  secondary: '#FFAB00', // Warning/Highlight (Yellow)
  background: '#F8F9FE', // Modern Off-white for screen background
  card: '#FFFFFF', // Pure White for cards
  textDark: '#172B4D', // Dark Blue/Black for primary text
  textGrey: '#7A869A', // Muted Grey for secondary details
  success: '#36B37E', // Green for success
  error: '#FF5630', // Red for errors/closed
  warning: '#FFAB00', // Yellow/Orange
  border: '#EBECF0', // Light grey for borders
};

// --- 2. UNIVERSAL SHADOW MIXIN ---
const SHADOW = {
  // Softer, deeper shadow for better "floating" effect
  shadowColor: COLORS.textDark,
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.1, 
  shadowRadius: 12,
  elevation: 8, // Higher elevation for Android
};

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    paddingBottom: 120, // Space for bottom tab
    paddingTop: 8,
    paddingHorizontal: 0,
  },
  
  // --- 3. ENHANCED TYPOGRAPHY & SPACING ---
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 30, // Increased vertical space
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 24, // Larger, more impactful title
    fontWeight: '800', // Heavier weight
    color: COLORS.textDark,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '700', // Stronger link text
    fontSize: 14,
  },
  
  // --- 4. SEARCH BAR IMPROVEMENTS ---
  searchContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 10, // Added space below search
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.card, // Pure white background
    paddingHorizontal: 16,
    height: 56, // Slightly taller for better touch target
    borderRadius: 16,
    alignItems: 'center',
    ...SHADOW, // Apply defined shadow
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16, // Slightly larger input text
    color: COLORS.textDark,
  },
  filterBtn: {
    padding: 10,
    backgroundColor: COLORS.background, // Use light background for filter button
    borderRadius: 12, // Matching search bar radius
    marginLeft: 8,
  },
  
  // Layouts
  horizontalList: {
    paddingLeft: 20,
    paddingRight: 10,
    paddingTop: 8,
  },
  
  // --- MODAL (No major changes needed yet) ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 450,
  },
  modalTitle: {
    fontSize: 22, // Slightly larger modal title
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.textDark,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '700', // Heavier label
    marginTop: 16,
    marginBottom: 8,
    color: COLORS.textDark, // Darker color for importance
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.border,
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.textDark,
    fontWeight: '600',
  },
  chipTextActive: {
    color: COLORS.card,
  },

  // --- SLIDESHOW IMPROVEMENTS ---
  slideshowCard: {
    width: width - 40,
    marginHorizontal: 20,
    height: 190, // Slightly taller
    borderRadius: 20, // Increased radius
    overflow: 'hidden',
    ...SHADOW, // Apply shadow for depth
  },
  slideshowImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slideshowOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)', // Slightly more opaque overlay
  },
  slideshowBadge: {
    color: COLORS.secondary, // Use a highlight color
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 5,
  },
  slideshowTitle: {
    color: COLORS.card,
    fontSize: 20, // Larger title
    fontWeight: 'bold',
  },
  slideshowSub: {
    color: COLORS.border,
    fontSize: 14,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  dot: {
    height: 8,
    width: 8, // Initial width
    borderRadius: 4,
    backgroundColor: COLORS.textGrey, // Muted default dot
    marginHorizontal: 4,
  },
  // We rely on animated width/color in HomeScreen for the active dot

  // --- VIDEO SPOTLIGHT IMPROVEMENTS ---
  videoCard: {
    marginHorizontal: 20,
    height: 220, // Taller card
    borderRadius: 20,
    backgroundColor: '#000',
    overflow: 'hidden',
    marginTop: 15,
    ...SHADOW, // Apply shadow
  },
  videoThumbnail: {
    flex: 1,
    backgroundColor: '#37474F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(30, 136, 229, 0.9)', // More opaque background
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.card,
  },
  videoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.6)', // More opaque overlay
  },
  videoText: {
    color: COLORS.card,
    fontWeight: '700',
    fontSize: 14,
  },
  videoDuration: {
    color: COLORS.card,
    fontSize: 12,
    opacity: 0.8,
  },
});