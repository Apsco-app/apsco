import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

// --- PREMIUM BLUE DESIGN TOKENS ---
export const COLORS = {
  primary: '#1E88E5', // Original corporate blue
  primaryDark: '#1565C0',
  primaryLight: '#E3F2FD', // Light blue for backgrounds
  secondary: '#00897B', // Teal for verified badges
  background: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceAlt: '#F8FAFC', // Very subtle blue-grey
  textTitle: '#1A1A2E', // Deep navy for headers
  textBody: '#64748B', // Slate grey for body
  border: '#E2E8F0',
  success: '#10B981', // Green
  error: '#EF4444',
  overlay: 'rgba(0,0,0,0.4)',
};

// --- SOPHISTICATED SHADOWS ---
const SHADOW_SM = {
  shadowColor: '#1E88E5',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 4,
  elevation: 2,
};

const SHADOW_MD = {
  shadowColor: '#1E88E5',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.12,
  shadowRadius: 16,
  elevation: 6,
};

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // --- HERO SECTION (Blue Gradient) ---
  heroContainer: {
    position: 'relative',
    height: 380,
    width: '100%',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 44,
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    zIndex: 10,
  },
  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    alignSelf: 'flex-start',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroBadgeText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 13,
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 28,
    lineHeight: 24,
    maxWidth: '95%',
  },

  // --- FLOATING SEARCH BAR (Airbnb-Style: Search is the Hero) ---
  searchContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    paddingVertical: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW_MD,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  searchIconContainer: {
    width: 52,
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchInputContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textTitle,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: COLORS.textBody,
    marginTop: 2,
  },
  filterButton: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 26,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  // --- SECTIONS ---
  section: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textTitle,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.textBody,
    marginTop: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // --- RICH CARDS (Content-First: Cards Feel Rich) ---
  card: {
    width: width * 0.80,
    marginRight: 16,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    ...SHADOW_SM,
    marginBottom: 8,
    overflow: 'hidden',
  },
  cardImageContainer: {
    height: 200,
    backgroundColor: COLORS.primaryLight,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    gap: 8,
  },
  verifiedBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  openBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  openBadgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textTitle,
    marginBottom: 8,
  },
  cardDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardDetailText: {
    fontSize: 14,
    color: COLORS.textBody,
    marginLeft: 8,
  },
  cardFooter: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  cardTypeTag: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  cardTypeText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  cardAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardActionText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
    marginRight: 4,
  },

  // --- HOW IT WORKS (Every Section Answers a Question) ---
  howToContainer: {
    backgroundColor: COLORS.surfaceAlt,
    paddingVertical: 40,
    marginTop: 32,
    paddingHorizontal: 24,
  },
  stepCard: {
    flexDirection: 'row',
    marginBottom: 28,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 14,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textTitle,
    marginBottom: 6,
  },
  stepDesc: {
    fontSize: 14,
    color: COLORS.textBody,
    lineHeight: 22,
  },

  // --- SOCIAL PROOF (Nothing Looks Unfinished) ---
  socialProofContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 32,
    marginVertical: 32,
    marginHorizontal: 24,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textBody,
    marginTop: 6,
    fontWeight: '600',
  },

  // --- CTA BUTTON ---
  ctaButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 24,
    ...SHADOW_SM,
  },
  ctaButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  ctaButtonSecondary: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 40,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  ctaButtonSecondaryText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
  },

  // --- SCROLL CONTAINER ---
  scrollContent: {
    paddingBottom: 100,
  },

  // --- EMPTY STATE (Nothing Looks Unfinished) ---
  emptyCard: {
    width: width * 0.80,
    height: 280,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    padding: 24,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textTitle,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textBody,
    textAlign: 'center',
    lineHeight: 22,
  },

  // --- SKELETON LOADER ---
  skeleton: {
    backgroundColor: COLORS.border,
    borderRadius: 8,
  },
});