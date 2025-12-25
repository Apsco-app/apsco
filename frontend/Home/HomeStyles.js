import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const COLORS = {
  primary: '#1E88E5',
  background: '#F8F9FE', // Modern Off-white
  card: '#FFFFFF',
  textDark: '#172B4D',
  textGrey: '#7A869A',
  success: '#36B37E',
  error: '#FF5630',
  warning: '#FFAB00',
  border: '#EBECF0',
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
  // Typography
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  // Search
  searchContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    // Soft Shadow
    shadowColor: '#32325D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: COLORS.textDark,
  },
  filterBtn: {
    padding: 8,
    backgroundColor: '#F4F5F7',
    borderRadius: 10,
    marginLeft: 8,
  },
  // Layouts
  horizontalList: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 8,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.textDark,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    color: COLORS.textGrey,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F4F5F7',
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.textDark,
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#FFF',
  },
  // Add to Home1/HomeStyles.js

  // Slideshow
  slideshowCard: {
    width: width - 40,
    marginHorizontal: 20,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  // Card footer / CTA
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    elevation: 2,
  },
  applyBtnText: { color: '#FFF', fontWeight: '700' },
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
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  slideshowBadge: {
    color: '#FFD700',
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 5,
  },
  slideshowTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  slideshowSub: {
    color: '#E0E0E0',
    fontSize: 13,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginHorizontal: 4,
  },

  // Video Spotlight
  videoCard: {
    marginHorizontal: 20,
    height: 200,
    borderRadius: 20,
    backgroundColor: '#000',
    overflow: 'hidden',
    marginTop: 10,
  },
  videoThumbnail: {
    flex: 1,
    backgroundColor: '#37474F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(30, 136, 229, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  videoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  videoText: {
    color: '#FFF',
    fontWeight: '600',
  },
  videoDuration: {
    color: '#FFF',
    fontSize: 12,
    opacity: 0.8,
  },
});
