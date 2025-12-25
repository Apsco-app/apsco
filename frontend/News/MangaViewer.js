import React, { useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const MangaViewer = ({ mangaData, onClose, isDark }) => {
  const scrollViewRef = useRef(null);

  // Render individual manga panel
  const renderPanel = (panel, index) => {
    const isEven = index % 2 === 0;
    
    return (
      <View
        key={panel.id}
        style={[
          styles.panel,
          isDark && styles.panelDark,
          isEven ? styles.panelLeft : styles.panelRight,
        ]}
      >
        {/* Panel number indicator */}
        <View style={styles.panelNumber}>
          <Text style={styles.panelNumberText}>{index + 1}</Text>
        </View>

        {/* Manga Image - Placeholder with visual indicator */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: panel.imageUrl }}
            style={styles.panelImage}
            resizeMode="cover"
          />
          {/* AI Generated Badge */}
          <View style={styles.aiBadge}>
            <Text style={styles.aiBadgeText}>✨ AI Generated</Text>
          </View>
        </View>

        {/* Dialogue/Narration Box */}
        <View style={[styles.dialogueBox, isDark && styles.dialogueBoxDark]}>
          {/* Speaker indicator if present */}
          {panel.speaker && (
            <Text style={[styles.speaker, isDark && styles.speakerDark]}>
              {panel.speaker}
            </Text>
          )}
          <Text style={[styles.dialogue, isDark && styles.dialogueDark]}>
            {panel.text}
          </Text>
        </View>

        {/* Scene indicator */}
        {panel.sceneType && (
          <View style={styles.sceneIndicator}>
            <Text style={styles.sceneText}>{panel.sceneType}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeIcon}>✕</Text>
          <Text style={[styles.closeText, isDark && styles.closeTextDark]}>
            Close
          </Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>
          Manga Story
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Article Title Banner */}
      <View style={[styles.titleBanner, isDark && styles.titleBannerDark]}>
        <Text style={[styles.bannerTitle, isDark && styles.bannerTitleDark]}>
          {mangaData.title}
        </Text>
        <Text style={[styles.panelCount, isDark && styles.panelCountDark]}>
          {mangaData.panels.length} Panels
        </Text>
      </View>

      {/* Manga Panels - Vertical Scroll */}
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* AI Disclaimer at top */}
        <View style={[styles.aiDisclaimer, isDark && styles.aiDisclaimerDark]}>
          <Text style={styles.disclaimerIcon}>🤖</Text>
          <Text style={[styles.disclaimerText, isDark && styles.disclaimerTextDark]}>
            This manga story was AI-generated from the news article. 
            Characters and scenes are fictional interpretations.
          </Text>
        </View>

        {/* Render all panels */}
        {mangaData.panels.map((panel, index) => renderPanel(panel, index))}

        {/* End Banner */}
        <View style={[styles.endBanner, isDark && styles.endBannerDark]}>
          <Text style={styles.endIcon}>⭐</Text>
          <Text style={[styles.endText, isDark && styles.endTextDark]}>
            End of Story
          </Text>
          <Text style={[styles.endSubtext, isDark && styles.endSubtextDark]}>
            Based on: {mangaData.source}
          </Text>
        </View>
      </ScrollView>

      {/* Floating Share Button (Future Feature) */}
      <TouchableOpacity style={styles.floatingButton}>
        <Text style={styles.floatingIcon}>📤</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  containerDark: {
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerDark: {
    backgroundColor: '#1C1C1E',
    borderBottomColor: '#38383A',
  },
  closeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  closeIcon: {
    fontSize: 20,
    color: '#007AFF',
  },
  closeText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  closeTextDark: {
    color: '#0A84FF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
  },
  headerTitleDark: {
    color: '#FFFFFF',
  },
  placeholder: {
    width: 60,
  },
  titleBanner: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  titleBannerDark: {
    backgroundColor: '#0A84FF',
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bannerTitleDark: {
    color: '#FFFFFF',
  },
  panelCount: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  panelCountDark: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  scrollContent: {
    paddingVertical: 16,
  },
  aiDisclaimer: {
    backgroundColor: '#FFF3CD',
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderWidth: 1,
    borderColor: '#FFE69C',
  },
  aiDisclaimerDark: {
    backgroundColor: '#2C2416',
    borderColor: '#4A3A1A',
  },
  disclaimerIcon: {
    fontSize: 20,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 13,
    color: '#856404',
    lineHeight: 18,
  },
  disclaimerTextDark: {
    color: '#FFD60A',
  },
  panel: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  panelDark: {
    backgroundColor: '#1C1C1E',
  },
  panelLeft: {
    marginRight: 40,
  },
  panelRight: {
    marginLeft: 40,
  },
  panelNumber: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF2D55',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  panelNumberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  imageContainer: {
    position: 'relative',
  },
  panelImage: {
    width: '100%',
    height: 280,
    backgroundColor: '#F2F2F7',
  },
  aiBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  aiBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  dialogueBox: {
    backgroundColor: '#F9F9FB',
    padding: 16,
    borderTopWidth: 3,
    borderTopColor: '#007AFF',
  },
  dialogueBoxDark: {
    backgroundColor: '#2C2C2E',
    borderTopColor: '#0A84FF',
  },
  speaker: {
    fontSize: 14,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  speakerDark: {
    color: '#0A84FF',
  },
  dialogue: {
    fontSize: 15,
    lineHeight: 22,
    color: '#000000',
  },
  dialogueDark: {
    color: '#E5E5EA',
  },
  sceneIndicator: {
    position: 'absolute',
    bottom: 100,
    right: 16,
    backgroundColor: 'rgba(255, 45, 85, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  sceneText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  endBanner: {
    alignItems: 'center',
    paddingVertical: 32,
    marginTop: 20,
  },
  endBannerDark: {
    backgroundColor: 'transparent',
  },
  endIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  endText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  endTextDark: {
    color: '#FFFFFF',
  },
  endSubtext: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  endSubtextDark: {
    color: '#8E8E93',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  floatingIcon: {
    fontSize: 24,
  },
});

export default MangaViewer;