import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Animated,
  Image,
} from 'react-native';

const { width } = Dimensions.get('window');

const QuestionScreen = ({ navigation }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const options = [
    { id: 'tiktok', label: 'TikTok', image: require('../../assets/tiktok.png') },
    { id: 'youtube', label: 'YouTube', image: require('../../assets/youtube.png') },
    { id: 'x', label: 'X (Twitter)', image: require('../../assets/X.png') },
    { id: 'instagram', label: 'Instagram', image: require('../../assets/instagram.png') },
    { id: 'friends', label: 'Friends & Family', image: require('../../assets/friends.png') },
    { id: 'school', label: 'School', image: require('../../assets/school.png') },
    { id: 'workshop', label: 'Workshop', image: require('../../assets/workshop.png') },
  ];

  const [scaleAnims] = useState(
    options.reduce((acc, option) => {
      acc[option.id] = new Animated.Value(1);
      return acc;
    }, {})
  );

  const handleOptionPress = (optionId) => {
    // Animation
    Animated.sequence([
      Animated.timing(scaleAnims[optionId], {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnims[optionId], {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setSelectedOptions((prev) => {
      if (prev.includes(optionId)) {
        // Deselect if already selected
        return prev.filter((id) => id !== optionId);
      } else if (prev.length < 3) {
        // Select if less than 3 selected
        return [...prev, optionId];
      } else {
        // Already 3 selected, don't add more
        return prev;
      }
    });
  };

  const handleNext = () => {
    // Navigate to Home and pass selected options
    navigation.navigate('Choose', { selectedOptions });
  };

  const isSelected = (optionId) => selectedOptions.includes(optionId);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.title}>How did you hear about APSCO?</Text>
        <Text style={styles.subtitle}>Select up to 3 options</Text>

        {/* Options Grid */}
        <View style={styles.optionsContainer}>
          {options.map((option) => (
            <Animated.View
              key={option.id}
              style={[
                styles.optionWrapper,
                { transform: [{ scale: scaleAnims[option.id] }] },
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  isSelected(option.id) && styles.optionButtonSelected,
                  selectedOptions.length >= 3 && 
                  !isSelected(option.id) && 
                  styles.optionButtonDisabled,
                ]}
                onPress={() => handleOptionPress(option.id)}
                activeOpacity={0.7}
                disabled={selectedOptions.length >= 3 && !isSelected(option.id)}
              >
                <View style={styles.iconContainer}>
                  <Image 
                    source={option.image} 
                    style={styles.icon}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={[
                    styles.optionLabel,
                    isSelected(option.id) && styles.optionLabelSelected,
                  ]}
                  numberOfLines={2}
                >
                  {option.label}
                </Text>
                {isSelected(option.id) && (
                  <View style={styles.checkmarkContainer}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Selection Counter */}
        <Text style={styles.counter}>
          {selectedOptions.length} of 3 selected
        </Text>
      </ScrollView>

      {/* Next Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            selectedOptions.length === 0 && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={selectedOptions.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E88E5',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  optionWrapper: {
    width: width > 400 ? '31%' : '48%',
    marginBottom: 16,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  optionButtonSelected: {
    borderColor: '#1E88E5',
    borderWidth: 3,
    backgroundColor: '#E3F2FD',
  },
  optionButtonDisabled: {
    opacity: 0.4,
  },
  iconContainer: {
    width: 50,
    height: 50,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 50,
    height: 50,
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  optionLabelSelected: {
    color: '#1E88E5',
    fontWeight: '700',
  },
  checkmarkContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#1E88E5',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  counter: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  nextButton: {
    backgroundColor: '#1E88E5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E88E5',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  nextButtonDisabled: {
    backgroundColor: '#BDBDBD',
    shadowOpacity: 0,
    elevation: 0,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default QuestionScreen;