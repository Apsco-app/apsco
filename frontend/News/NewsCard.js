import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const NewsCard = ({ article, onPress, isDark }) => {
  const [imageError, setImageError] = useState(false);

  // Format date to be human-readable
  const formatDate = (dateString) => {
    if (!dateString) return 'Recently';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  // Truncate description to 2-3 lines max
  const truncateText = (text, maxLength = 120) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const hasImage = article.image && !imageError;

  return (
    <TouchableOpacity
      style={[styles.card, isDark && styles.cardDark]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text 
            style={[styles.title, isDark && styles.titleDark]}
            numberOfLines={2}
          >
            {article.title}
          </Text>
          
          <Text 
            style={[styles.description, isDark && styles.descriptionDark]}
            numberOfLines={3}
          >
            {truncateText(article.description || article.summary)}
          </Text>
          
          {/* Source and Date */}
          <View style={styles.meta}>
            <Text style={[styles.source, isDark && styles.sourceDark]}>
              {article.source || 'Education News'}
            </Text>
            <Text style={styles.dot}>•</Text>
            <Text style={[styles.date, isDark && styles.dateDark]}>
              {formatDate(article.publishedAt || article.date)}
            </Text>
          </View>
        </View>

        {/* Thumbnail - Only show if image exists */}
        {hasImage && (
          <Image
            source={{ uri: article.image }}
            style={styles.thumbnail}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}
      </View>

      {/* Category Badge */}
      {article.category && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{article.category}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#1C1C1E',
    shadowColor: '#FFFFFF',
    shadowOpacity: 0.1,
  },
  content: {
    flexDirection: 'row',
    gap: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    lineHeight: 22,
    marginBottom: 6,
  },
  titleDark: {
    color: '#FFFFFF',
  },
  description: {
    fontSize: 14,
    color: '#3C3C43',
    lineHeight: 20,
    marginBottom: 8,
  },
  descriptionDark: {
    color: '#AEAEB2',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  source: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
  },
  sourceDark: {
    color: '#0A84FF',
  },
  dot: {
    fontSize: 12,
    color: '#8E8E93',
    marginHorizontal: 6,
  },
  date: {
    fontSize: 12,
    color: '#8E8E93',
  },
  dateDark: {
    color: '#8E8E93',
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#007AFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
});

export default NewsCard;