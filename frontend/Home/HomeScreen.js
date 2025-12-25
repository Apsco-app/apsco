import React, { useState, useRef } from 'react';
import { 
  SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, 
  FlatList, Modal, Dimensions, Animated
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../Header'; 
import styles, { COLORS } from './HomeStyles';
import HomeCard from './HomeCard';
import HomeQuickActions from './HomeQuickActions'; // Add this line
import { ChatButton } from '../ChatButton';

const { width } = Dimensions.get('window');

// --- DUMMY DATA ---
const SCHOOLS_DATA = [
  { id: '1', name: 'Gayaza High School', location: 'Wakiso', type: 'Girls', tuition: '2.5M UGX', isOpen: true, category: 'Boarding' },
  { id: '2', name: 'St. Mary’s Kitende', location: 'Entebbe Rd', type: 'Mixed', tuition: '2.8M UGX', isOpen: true, category: 'Boarding' },
  { id: '3', name: 'King’s College Budo', location: 'Kampala', type: 'Mixed', tuition: '2.6M UGX', isOpen: false, category: 'Boarding' },
  { id: '4', name: 'Greenhill Academy', location: 'Kibuli', type: 'Mixed', tuition: '1.8M UGX', isOpen: true, category: 'Day' },
  { id: '5', name: 'Nabisunsa Girls', location: 'Kampala', type: 'Girls', tuition: '2.2M UGX', isOpen: true, category: 'Boarding' },
];

const SCHOLARSHIPS_DATA = [
  { id: '6', name: 'Kampala Intl School', location: 'Bukoto', type: 'Mixed', tuition: 'Full Ride', isOpen: true, category: 'Day' },
  { id: '7', name: 'Light Academy', location: 'Lweza', type: 'Boys', tuition: '50% Off', isOpen: true, category: 'Boarding' },
];

// Slideshow Data
const FEATURED_ADS = [
  { id: 'ad1', name: 'Uganda Martyrs SS Namugongo', msg: 'Admissions Open', imageColor: '#1A237E' },
  { id: 'ad2', name: 'Taibah International', msg: 'Now offering 20% Early Bird Discount', imageColor: '#004D40' },
  { id: 'ad3', name: 'Hillside Primary', msg: 'Top performing school in PLE 2024', imageColor: '#3E2723' },
];

const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleSchoolPress = (school) => {
    navigation.navigate('ApplyIntroScreen', { school });
  };

  // --- SUB-COMPONENTS ---

  const RenderSlideshow = () => (
    <View style={{ marginTop: 20 }}>
      <Animated.FlatList
        data={FEATURED_ADS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.9} style={styles.slideshowCard}>
            <View style={[styles.slideshowImage, { backgroundColor: item.imageColor }]}>
               <Ionicons name="star" size={40} color="rgba(255,255,255,0.3)" />
               <View style={styles.slideshowOverlay}>
                  <Text style={styles.slideshowBadge}>FEATURED</Text>
                  <Text style={styles.slideshowTitle}>{item.name}</Text>
                  <Text style={styles.slideshowSub}>{item.msg}</Text>
               </View>
            </View>
          </TouchableOpacity>
        )}
      />
      {/* Dot Indicators */}
      <View style={styles.dotContainer}>
        {FEATURED_ADS.map((_, i) => {
          const widthDot = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [8, 20, 8],
            extrapolate: 'clamp',
          });
          return <Animated.View key={i} style={[styles.dot, { width: widthDot }]} />;
        })}
      </View>
    </View>
  );

  const RenderVideoSpotlight = () => (
    <View style={{ marginBottom: 30 }}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>School Spotlights</Text>
        <Ionicons name="videocam" size={20} color={COLORS.primary} />
      </View>
      <TouchableOpacity activeOpacity={0.9} style={styles.videoCard}>
        <View style={styles.videoThumbnail}>
          <View style={styles.playButton}>
            <Ionicons name="play" size={30} color="#FFF" />
          </View>
          <View style={styles.videoOverlay}>
             <Text style={styles.videoText}>Campus Tour: St. Mary's Kitende</Text>
             <Text style={styles.videoDuration}>02:45</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header onNotificationPress={() => {}} onProfilePress={() => {}} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={COLORS.textGrey} />
            <TextInput 
              style={styles.input}
              placeholder="Search schools..."
              value={search}
              onChangeText={setSearch}
            />
            <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
              <Ionicons name="options-outline" size={20} color={COLORS.textDark} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Most Applied */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Most Applied</Text>
          <TouchableOpacity><Text style={styles.linkText}>See All</Text></TouchableOpacity>
        </View>
        <FlatList
          data={SCHOOLS_DATA}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <HomeCard variant="school" data={item} onPress={() => handleSchoolPress(item)} />
          )}
          keyExtractor={item => item.id}
        />
        {/* Add Quick Actions here */}
         <HomeQuickActions onNavigate={(route) => navigation.navigate(route)} />
        {/* ... Most Applied ... */} 

        {/* Scholarship Schools */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Scholarships</Text>
          <TouchableOpacity><Text style={styles.linkText}>See All</Text></TouchableOpacity>
        </View>
        <FlatList
          data={SCHOLARSHIPS_DATA}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <HomeCard variant="school" data={item} onPress={() => handleSchoolPress(item)} />
          )}
          keyExtractor={item => item.id}
        />

        {/* --- NEW SECTIONS --- */}
        <Text style={[styles.sectionTitle, { marginLeft: 20, marginTop: 24 }]}>Featured Schools</Text>
        <RenderSlideshow />

        <RenderVideoSpotlight />

      </ScrollView>

      {/* Re-using FilterModal logic from previous code */}
      <Modal visible={filterVisible} animationType="slide" transparent>
          {/* ... Filter Modal UI ... */}
      </Modal>
      <ChatButton />
    </SafeAreaView>
  );
};

export default HomeScreen;