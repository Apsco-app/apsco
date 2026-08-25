import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  SafeAreaView, ScrollView, View, Text, TouchableOpacity,
  FlatList, Image, TouchableWithoutFeedback, ActivityIndicator, RefreshControl
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { fetchSchools } from '../api/APIService';
import { subscribeToSchools } from '../api/RealtimeService';
import styles, { COLORS } from './HomeStyles';
import Header from '../Header';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // --- 1. REAL-TIME DATA FETCHING ---
  const loadData = useCallback(async () => {
    try {
      if (!refreshing) setLoading(true);
      const data = await fetchSchools();
      setSchools(data || []);
    } catch (error) {
      console.error("Home Data Error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [refreshing]);

  useEffect(() => {
    loadData();
    const unsubscribe = subscribeToSchools(() => {
      loadData();
    });

    return () => {
      unsubscribe();
    };
  }, [loadData]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  // --- 2. DATA PROCESSING (Real Data) ---
  const stats = useMemo(() => {
    const addresses = schools.map(s => s.address).filter(Boolean);
    const districts = new Set(addresses);
    const openAdmissions = schools.filter(s => s.is_admissions_open).length;
    const verifiedCount = schools.filter(s => s.status === 'approved' || s.status === 'verified').length;

    return {
      schoolsCount: schools.length,
      districtsCount: districts.size,
      openCount: openAdmissions,
      verifiedCount
    };
  }, [schools]);

  // --- 3. RICH SCHOOL CARD (Content-First: Cards Feel Rich) ---
  const SchoolCard = ({ item }) => {
    const isVerified = item.status === 'approved' || item.status === 'verified';
    const isOpen = item.is_admissions_open;

    return (
      <TouchableWithoutFeedback onPress={() => navigation.navigate('ApplyIntroScreen', { school: item })}>
        <View style={styles.card}>
          {/* Image Container */}
          <View style={styles.cardImageContainer}>
            {item.logo_url ? (
              <Image source={{ uri: item.logo_url }} style={styles.cardImage} />
            ) : (
              <View style={styles.cardImagePlaceholder}>
                <Ionicons name="school" size={48} color="rgba(255,255,255,0.8)" />
              </View>
            )}

            {/* Badges Overlay */}
            <View style={styles.cardOverlay}>
              {isVerified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="shield-checkmark" size={12} color="#FFF" />
                  <Text style={styles.verifiedText}>VERIFIED</Text>
                </View>
              )}
              {isOpen && (
                <View style={styles.openBadge}>
                  <Text style={styles.openBadgeText}>OPEN</Text>
                </View>
              )}
            </View>
          </View>

          {/* Content */}
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>

            <View style={styles.cardDetailRow}>
              <Ionicons name="location-outline" size={16} color={COLORS.textBody} />
              <Text style={styles.cardDetailText} numberOfLines={1}>
                {item.address || 'Location not specified'}
              </Text>
            </View>

            {item.contact_email && (
              <View style={styles.cardDetailRow}>
                <Ionicons name="mail-outline" size={16} color={COLORS.textBody} />
                <Text style={styles.cardDetailText} numberOfLines={1}>{item.contact_email}</Text>
              </View>
            )}

            {/* Footer */}
            <View style={styles.cardFooter}>
              <View style={styles.cardTypeTag}>
                <Text style={styles.cardTypeText}>{item.type || 'School'}</Text>
              </View>
              <View style={styles.cardAction}>
                <Text style={styles.cardActionText}>View</Text>
                <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
              </View>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  };

  // --- 4. EMPTY STATE (Nothing Looks Unfinished) ---
  const EmptyCard = () => (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIcon}>
        <Ionicons name="school-outline" size={32} color="#FFF" />
      </View>
      <Text style={styles.emptyTitle}>Schools Coming Soon</Text>
      <Text style={styles.emptyText}>
        We're partnering with top schools across Uganda. Pull down to refresh and check for updates.
      </Text>
    </View>
  );

  // --- 5. HERO SECTION (Search is the Hero) ---
  const RenderHero = () => (
    <View style={styles.heroContainer}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroGradient}
      />

      <View style={styles.heroContent}>
        <View style={styles.heroBadge}>
          <Ionicons name="shield-checkmark" size={14} color="#FFF" style={{ marginRight: 6 }} />
          <Text style={styles.heroBadgeText}>Trusted by 500+ Parents</Text>
        </View>

        <Text style={styles.heroTitle}>Find the perfect{"\n"}school for your child</Text>
        <Text style={styles.heroSubtitle}>
          Discover, compare, and apply to the best schools across Uganda — all in one place.
        </Text>

        {/* SEARCH IS THE HERO - Prominent Search Bar */}
        <TouchableWithoutFeedback onPress={() => navigation.navigate('SearchScreen')}>
          <View style={styles.searchContainer}>
            <View style={styles.searchIconContainer}>
              <Ionicons name="search" size={24} color="#FFF" />
            </View>
            <View style={styles.searchInputContainer}>
              <Text style={styles.searchLabel}>Search schools</Text>
              <Text style={styles.searchPlaceholder}>By name, location, or type...</Text>
            </View>
            <View style={styles.filterButton}>
              <Ionicons name="options-outline" size={20} color={COLORS.textTitle} />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </View>
  );

  // --- 6. MAIN RENDER ---
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header transparent={false} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
      >
        {/* HERO: Search is prominent */}
        <RenderHero />

        {/* CONTENT BEFORE ACTIONS: Featured Schools First */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Featured Schools</Text>
              {schools.length > 0 && (
                <Text style={styles.sectionSubtitle}>
                  {stats.verifiedCount} verified • {stats.openCount} accepting applications
                </Text>
              )}
            </View>
            {schools.length > 0 && (
              <TouchableOpacity onPress={() => navigation.navigate('SearchScreen')}>
                <Text style={styles.seeAllText}>See all →</Text>
              </TouchableOpacity>
            )}
          </View>

          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40, marginBottom: 40 }} />
          ) : schools.length === 0 ? (
            <EmptyCard />
          ) : (
            <FlatList
              data={schools}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => <SchoolCard item={item} />}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingRight: 24 }}
            />
          )}
        </View>

        {/* SOCIAL PROOF (Only if data exists - Nothing Looks Unfinished) */}
        {(stats.schoolsCount > 0 || stats.districtsCount > 0 || stats.openCount > 0) && (
          <View style={styles.socialProofContainer}>
            {stats.schoolsCount > 0 && (
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{stats.schoolsCount}</Text>
                <Text style={styles.statLabel}>Schools</Text>
              </View>
            )}
            {stats.districtsCount > 0 && (
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{stats.districtsCount}+</Text>
                <Text style={styles.statLabel}>Districts</Text>
              </View>
            )}
            {stats.openCount > 0 && (
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{stats.openCount}</Text>
                <Text style={styles.statLabel}>Accepting</Text>
              </View>
            )}
          </View>
        )}

        {/* EVERY SECTION ANSWERS A QUESTION: How does this work? */}
        <View style={styles.howToContainer}>
          <Text style={[styles.sectionTitle, { marginBottom: 28 }]}>How APSCO Works</Text>

          <View style={styles.stepCard}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Search & Compare</Text>
              <Text style={styles.stepDesc}>Browse verified schools. Filter by location, fees, curriculum, and admission status.</Text>
            </View>
          </View>

          <View style={styles.stepCard}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Apply Online</Text>
              <Text style={styles.stepDesc}>Submit your application with documents. One profile, multiple schools.</Text>
            </View>
          </View>

          <View style={[styles.stepCard, { marginBottom: 0 }]}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Get Admitted</Text>
              <Text style={styles.stepDesc}>Receive admission offers and updates directly in your dashboard.</Text>
            </View>
          </View>
        </View>

        {/* CLEAR CTAs */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => navigation.navigate('SearchScreen')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaButtonText}>Browse All Schools</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.ctaButtonSecondary}
          onPress={() => navigation.navigate('StatusScreen')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaButtonSecondaryText}>Track My Applications</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
