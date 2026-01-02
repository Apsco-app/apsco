// frontend/Home/HomeScreen.js

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, 
  FlatList, Modal, Dimensions, Animated, RefreshControl, ActivityIndicator 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { fetchSchools, fetchFeaturedAds } from '../api/APIService';

import Header from '../Header'; 
import styles, { COLORS } from './HomeStyles';
import HomeCard from './HomeCard';
import HomeQuickActions from './HomeQuickActions'; 
import { ChatButton } from '../ChatButton';

const { width } = Dimensions.get('window');

// --- DUMMY FILTER DATA (To be replaced by API calls later) ---
const FILTER_OPTIONS = {
    Type: ['Boarding', 'Day', 'Mixed'],
    Category: ['Government', 'Private', 'Community'],
    Region: ['Central', 'Eastern', 'Northern', 'Western']
};

const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;

  // State for live data and filtering
  const [schools, setSchools] = useState([]);
  const [featuredAds, setFeaturedAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // State for active filters
  const [activeFilters, setActiveFilters] = useState({
      Type: null,
      Category: null,
      Region: null,
  });


  // --- Data Fetching Logic ---
  const loadData = async () => {
    if (!refreshing) setLoading(true); 
    try {
      const [schoolsData, adsData] = await Promise.all([
        fetchSchools(),
        fetchFeaturedAds()
      ]);
      
      setSchools(schoolsData);
      setFeaturedAds(adsData);
    } catch (error) {
      console.error("Failed to load home data:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSchoolPress = (school) => {
    navigation.navigate('ApplyIntroScreen', { school });
  };
  
  // --- Search and Filter Logic (CORE UPDATE) ---
  const filteredSchools = useMemo(() => {
    let filtered = schools;
    const lowerSearch = search.toLowerCase();
    
    // 1. Apply Search Filter
    if (lowerSearch) {
      filtered = filtered.filter(school => 
        school.name.toLowerCase().includes(lowerSearch) || 
        school.location.toLowerCase().includes(lowerSearch) ||
        school.category.toLowerCase().includes(lowerSearch)
      );
    }
    
    // 2. Apply Categorical Filters
    filtered = filtered.filter(school => {
        // Check Type Filter
        if (activeFilters.Type && school.type !== activeFilters.Type) return false;
        // Check Category Filter
        if (activeFilters.Category && school.category !== activeFilters.Category) return false;
        // Check Region Filter (Assuming location field contains region data)
        if (activeFilters.Region && !school.location.includes(activeFilters.Region)) return false;
        
        return true;
    });

    return filtered;
  }, [schools, search, activeFilters]);

  // --- Filter Modal Handlers ---
  const toggleFilter = (key, value) => {
    setActiveFilters(prev => ({
        ...prev,
        [key]: prev[key] === value ? null : value, // Toggle logic
    }));
  };

  const clearFilters = () => {
      setActiveFilters({ Type: null, Category: null, Region: null });
      setFilterVisible(false);
  };

  // --- SUB-COMPONENTS ---
  const RenderSlideshow = () => (
    <View style={{ marginTop: 20 }}>
      <Animated.FlatList
        data={featuredAds}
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
            <View style={[styles.slideshowImage, { backgroundColor: item.imageColor || COLORS.primary }]}>
               <Ionicons name="star" size={40} color="rgba(255,255,255,0.3)" />
               <View style={styles.slideshowOverlay}>
                  <Text style={styles.slideshowBadge}>FEATURED</Text>
                  <Text style={styles.slideshowTitle}>{item.title}</Text>
                  <Text style={styles.slideshowSub}>{item.desc}</Text>
               </View>
            </View>
          </TouchableOpacity>
        )}
      />
      {/* Dot Indicators */}
      <View style={styles.dotContainer}>
        {featuredAds.map((_, i) => {
          const widthDot = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [8, 20, 8],
            extrapolate: 'clamp',
          });
          const backgroundColor = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [COLORS.textGrey, COLORS.primary, COLORS.textGrey],
            extrapolate: 'clamp',
          });
          return <Animated.View key={i} style={[styles.dot, { width: widthDot, backgroundColor }]} />;
        })}
      </View>
    </View>
  );

  // --- RENDER FILTER MODAL ---
  const RenderFilterModal = () => (
    <Modal visible={filterVisible} animationType="slide" transparent>
        <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1} 
            onPress={() => setFilterVisible(false)} // Close when tapping outside
        >
            <View style={styles.modalContent} onStartShouldSetResponder={() => true}>
                <Text style={styles.modalTitle}>Filter Schools</Text>

                <ScrollView style={{flexGrow: 1}}>
                    {Object.entries(FILTER_OPTIONS).map(([key, options]) => (
                        <View key={key}>
                            <Text style={styles.filterLabel}>{key}</Text>
                            <View style={styles.chipContainer}>
                                {options.map(option => (
                                    <TouchableOpacity
                                        key={option}
                                        style={[
                                            styles.chip,
                                            activeFilters[key] === option && styles.chipActive
                                        ]}
                                        onPress={() => toggleFilter(key, option)}
                                    >
                                        <Text 
                                            style={[
                                                styles.chipText,
                                                activeFilters[key] === option && styles.chipTextActive
                                            ]}
                                        >
                                            {option}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    ))}
                </ScrollView>
                
                <View style={{ flexDirection: 'row', marginTop: 20 }}>
                    <TouchableOpacity 
                        style={[styles.btn, { flex: 1, backgroundColor: COLORS.textGrey, marginRight: 10 }]}
                        onPress={clearFilters}
                    >
                        <Text style={styles.btnText}>Clear All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.btn, { flex: 2 }]}
                        onPress={() => setFilterVisible(false)}
                    >
                        <Text style={styles.btnText}>Show Results</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    </Modal>
  );


  if (loading) {
      return (
          <SafeAreaView style={[styles.safeArea, {justifyContent: 'center', alignItems: 'center'}]}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={{marginTop: 10, color: COLORS.textDark}}>Loading Schools...</Text>
          </SafeAreaView>
      );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header onNotificationPress={() => {}} onProfilePress={() => {}} />
      <ScrollView 
        contentContainerStyle={styles.container} 
        showsVerticalScrollIndicator={false}
        refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }
      >
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={COLORS.textGrey} />
            <TextInput 
              style={styles.input}
              placeholder="Search schools..."
              value={search}
              onChangeText={setSearch} // Updates search state for filtering
            />
            <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
              <Ionicons name="options-outline" size={20} color={COLORS.textDark} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Most Applied Schools List (Now uses filteredSchools) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Most Applied</Text>
          <TouchableOpacity><Text style={styles.linkText}>See All</Text></TouchableOpacity>
        </View>
        <FlatList
          data={filteredSchools} // <-- IMPORTANT: Using the filtered list
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <HomeCard variant="school" data={item} onPress={() => handleSchoolPress(item)} />
          )}
          keyExtractor={item => item.id}
          ListEmptyComponent={
            <Text style={{marginLeft: 20, color: COLORS.textGrey}}>
                {search || Object.values(activeFilters).some(f => f) 
                    ? 'No schools match your search or filters.' 
                    : 'No schools found in the database.'
                }
            </Text>
          }
        />
        
        {/* Quick Actions */}
         <HomeQuickActions onNavigate={(route) => navigation.navigate(route)} /> 
        
        {/* Featured Schools (Slideshow) */}
        <Text style={[styles.sectionTitle, { marginLeft: 20, marginTop: 30 }]}>Featured Schools</Text>
        <RenderSlideshow />

        {/* School Spotlights REMOVED */}

      </ScrollView>

      {/* Render the Filter Modal */}
      <RenderFilterModal />
      <ChatButton />
    </SafeAreaView>
  );
};

export default HomeScreen;