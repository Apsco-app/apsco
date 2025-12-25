import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MangaViewer from './MangaViewer';
import { generateMangaFromArticle } from './NewsService';

const NewsDetailScreen = ({ route, navigation }) => {
  const { article } = route.params;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [showManga, setShowManga] = useState(false);
  const [mangaData, setMangaData] = useState(null);
  const [convertingToManga, setConvertingToManga] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatFullDate = (dateString) => {
    if (!dateString) return 'Recently published';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleOpenOriginal = () => {
    if (article.url) {
      Linking.openURL(article.url).catch(() => {
        Alert.alert('Error', 'Unable to open the article link.');
      });
    } else {
      Alert.alert('No Link', 'Original article link not available.');
    }
  };

  const handleConvertToManga = async () => {
    // Show feature flag disclaimer
    Alert.alert(
      'AI Manga Generator',
      'This feature uses AI to convert news articles into manga-style stories. The content is AI-generated and may not be 100% accurate.\n\nContinue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Continue',
          onPress: async () => {
            setConvertingToManga(true);
            try {
              // Simulate AI processing (frontend mock)
              const manga = await generateMangaFromArticle(article);
              setMangaData(manga);
              setShowManga(true);
            } catch (error) {
              Alert.alert('Error', 'Failed to generate manga. Please try again.');
            } finally {
              setConvertingToManga(false);
            }
          },
        },
      ]
    );
  };

  const handleCloseManga = () => {
    setShowManga(false);
  };

  if (showManga && mangaData) {
    return (
      <MangaViewer
        mangaData={mangaData}
        onClose={handleCloseManga}
        isDark={isDark}
      />
    );
  }

  const hasImage = article.image && !imageError;

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with back button */}
        <View style={[styles.header, isDark && styles.headerDark]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
            <Text style={[styles.backText, isDark && styles.backTextDark]}>
              Back
            </Text>
          </TouchableOpacity>
        </View>

        {/* Hero Image */}
        {hasImage && (
          <Image
            source={{ uri: article.image }}
            style={styles.heroImage}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}

        {/* Article Content */}
        <View style={styles.contentContainer}>
          {/* Category Badge */}
          {article.category && (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{article.category}</Text>
            </View>
          )}

          {/* Title */}
          <Text style={[styles.title, isDark && styles.titleDark]}>
            {article.title}
          </Text>

          {/* Meta Info */}
          <View style={styles.metaContainer}>
            <Text style={[styles.source, isDark && styles.sourceDark]}>
              {article.source || 'Education News'}
            </Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={[styles.date, isDark && styles.dateDark]}>
              {formatFullDate(article.publishedAt || article.date)}
            </Text>
          </View>

          {/* Summary Section */}
          <View style={[styles.summaryBox, isDark && styles.summaryBoxDark]}>
            <Text style={[styles.summaryLabel, isDark && styles.summaryLabelDark]}>
              Summary
            </Text>
            <Text style={[styles.summaryText, isDark && styles.summaryTextDark]}>
              {article.summary || article.description || 'No summary available.'}
            </Text>
          </View>

          {/* Full Article Text */}
          {article.content && (
            <Text style={[styles.content, isDark && styles.contentDark]}>
              {article.content}
            </Text>
          )}

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            {/* Manga Conversion Button - FEATURED */}
            <TouchableOpacity
              style={[
                styles.mangaButton,
                convertingToManga && styles.mangaButtonDisabled,
              ]}
              onPress={handleConvertToManga}
              disabled={convertingToManga}
            >
              <Text style={styles.mangaIcon}>📚</Text>
              <Text style={styles.mangaButtonText}>
                {convertingToManga ? 'Generating...' : 'Convert to Manga'}
              </Text>
            </TouchableOpacity>

            {/* Open Original Link */}
            <TouchableOpacity
              style={[styles.linkButton, isDark && styles.linkButtonDark]}
              onPress={handleOpenOriginal}
            >
              <Text style={styles.linkIcon}>🔗</Text>
              <Text style={[styles.linkButtonText, isDark && styles.linkButtonTextDark]}>
                Read Full Article
              </Text>
            </TouchableOpacity>
          </View>

          {/* AI Disclaimer */}
          <View style={[styles.disclaimer, isDark && styles.disclaimerDark]}>
            <Text style={[styles.disclaimerText, isDark && styles.disclaimerTextDark]}>
              💡 The Manga feature uses AI to create educational stories. 
              Always verify facts from the original source.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  containerDark: {
    backgroundColor: '#000000',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#007AFF',
    marginRight: 4,
  },
  backText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  backTextDark: {
    color: '#0A84FF',
  },
  heroImage: {
    width: '100%',
    height: 240,
    backgroundColor: '#F2F2F7',
  },
  contentContainer: {
    padding: 16,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    lineHeight: 32,
    marginBottom: 12,
  },
  titleDark: {
    color: '#FFFFFF',
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  source: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  sourceDark: {
    color: '#0A84FF',
  },
  metaDot: {
    fontSize: 14,
    color: '#8E8E93',
    marginHorizontal: 8,
  },
  date: {
    fontSize: 14,
    color: '#8E8E93',
  },
  dateDark: {
    color: '#8E8E93',
  },
  summaryBox: {
    backgroundColor: '#F9F9FB',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    marginBottom: 20,
  },
  summaryBoxDark: {
    backgroundColor: '#1C1C1E',
    borderLeftColor: '#0A84FF',
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#007AFF',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  summaryLabelDark: {
    color: '#0A84FF',
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3C3C43',
  },
  summaryTextDark: {
    color: '#AEAEB2',
  },
  content: {
    fontSize: 16,
    lineHeight: 26,
    color: '#000000',
    marginBottom: 24,
  },
  contentDark: {
    color: '#E5E5EA',
  },
  actionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  mangaButton: {
    backgroundColor: '#FF2D55',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  mangaButtonDisabled: {
    opacity: 0.6,
  },
  mangaIcon: {
    fontSize: 20,
  },
  mangaButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  linkButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#007AFF',
    gap: 8,
  },
  linkButtonDark: {
    backgroundColor: '#1C1C1E',
    borderColor: '#0A84FF',
  },
  linkIcon: {
    fontSize: 18,
  },
  linkButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkButtonTextDark: {
    color: '#0A84FF',
  },
  disclaimer: {
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFE69C',
  },
  disclaimerDark: {
    backgroundColor: '#2C2416',
    borderColor: '#4A3A1A',
  },
  disclaimerText: {
    fontSize: 13,
    color: '#856404',
    lineHeight: 18,
  },
  disclaimerTextDark: {
    color: '#FFD60A',
  },
});

export default NewsDetailScreen;