// frontend/screens/SearchScreen.js
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
    SafeAreaView, View, Text, TextInput, FlatList, TouchableOpacity,
    Image, StyleSheet, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { fetchSchools } from '../api/APIService';
import { subscribeToSchools } from '../api/RealtimeService';

const COLORS = {
    primary: '#1E88E5',
    primaryLight: '#E3F2FD',
    background: '#FFFFFF',
    surfaceAlt: '#F8FAFC',
    textTitle: '#1A1A2E',
    textBody: '#64748B',
    border: '#E2E8F0',
    success: '#10B981',
    secondary: '#00897B',
};

const SearchScreen = () => {
    const navigation = useNavigation();
    const [schools, setSchools] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const loadSchools = useCallback(async () => {
        try {
            const data = await fetchSchools();
            setSchools(data || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSchools();
        const unsubscribe = subscribeToSchools(() => {
            loadSchools();
        });

        return () => {
            unsubscribe();
        };
    }, [loadSchools]);

    const filteredSchools = useMemo(() => {
        if (!searchQuery.trim()) return schools;
        const lowerQuery = searchQuery.toLowerCase();
        return schools.filter(s =>
            s.name?.toLowerCase().includes(lowerQuery) ||
            s.address?.toLowerCase().includes(lowerQuery) ||
            s.type?.toLowerCase().includes(lowerQuery)
        );
    }, [schools, searchQuery]);

    const SchoolRow = ({ item }) => {
        const isVerified = item.status === 'approved' || item.status === 'verified';
        const isOpen = item.is_admissions_open;

        return (
            <TouchableOpacity
                style={styles.schoolRow}
                onPress={() => navigation.navigate('ApplyIntroScreen', { school: item })}
                activeOpacity={0.7}
            >
                <View style={styles.schoolImageContainer}>
                    {item.logo_url ? (
                        <Image source={{ uri: item.logo_url }} style={styles.schoolImage} />
                    ) : (
                        <View style={styles.schoolImagePlaceholder}>
                            <Ionicons name="school" size={24} color="#FFF" />
                        </View>
                    )}
                </View>

                <View style={styles.schoolInfo}>
                    <Text style={styles.schoolName} numberOfLines={1}>{item.name}</Text>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-outline" size={12} color={COLORS.textBody} />
                        <Text style={styles.schoolLocation} numberOfLines={1}>
                            {item.address || 'Location not set'}
                        </Text>
                    </View>
                    <View style={styles.tagRow}>
                        {isOpen && (
                            <View style={styles.openBadge}>
                                <Text style={styles.openBadgeText}>Accepting</Text>
                            </View>
                        )}
                        {isVerified && (
                            <View style={styles.verifiedBadge}>
                                <Ionicons name="shield-checkmark" size={10} color="#FFF" />
                                <Text style={styles.verifiedText}>Verified</Text>
                            </View>
                        )}
                        {item.type && (
                            <View style={styles.typeBadge}>
                                <Text style={styles.typeText}>{item.type}</Text>
                            </View>
                        )}
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textBody} />
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.textTitle} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Browse Schools</Text>
                    <Text style={styles.headerSubtitle}>Find verified schools across Uganda</Text>
                </View>
                <View style={{ width: 40 }} />
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={COLORS.textBody} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search by name, location, or type..."
                    placeholderTextColor={COLORS.textBody}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    autoFocus
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={20} color={COLORS.textBody} />
                    </TouchableOpacity>
                )}
            </View>

            {/* Results Count */}
            {!loading && (
                <View style={styles.resultsHeader}>
                    <Text style={styles.resultsCount}>
                        {filteredSchools.length} {filteredSchools.length === 1 ? 'school' : 'schools'} found
                    </Text>
                </View>
            )}

            {/* Results */}
            {loading ? (
                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
            ) : (
                <FlatList
                    data={filteredSchools}
                    renderItem={({ item }) => <SchoolRow item={item} />}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIcon}>
                                <Ionicons name="search-outline" size={32} color="#FFF" />
                            </View>
                            <Text style={styles.emptyTitle}>No Schools Found</Text>
                            <Text style={styles.emptyText}>
                                Try adjusting your search or check back later for new schools.
                            </Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.background,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.textTitle,
    },
    headerSubtitle: {
        fontSize: 12,
        color: COLORS.textBody,
        marginTop: 2,
        fontWeight: '500',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceAlt,
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 8,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: COLORS.border,
        shadowColor: '#1E88E5',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        color: COLORS.textTitle,
    },
    resultsHeader: {
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    resultsCount: {
        fontSize: 14,
        color: COLORS.textBody,
        fontWeight: '500',
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    schoolRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        paddingVertical: 16,
        paddingHorizontal: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: 12,
        shadowColor: '#1E88E5',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.06,
        shadowRadius: 14,
        elevation: 2,
    },
    schoolImageContainer: {
        width: 64,
        height: 64,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: COLORS.primaryLight,
    },
    schoolImage: {
        width: '100%',
        height: '100%',
    },
    schoolImagePlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    schoolInfo: {
        flex: 1,
        marginLeft: 16,
    },
    schoolName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textTitle,
        marginBottom: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    schoolLocation: {
        fontSize: 13,
        color: COLORS.textBody,
        marginLeft: 4,
        flex: 1,
    },
    tagRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 6,
    },
    openBadge: {
        backgroundColor: '#D1FAE5',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    openBadgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.success,
    },
    verifiedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.secondary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    verifiedText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#FFF',
        marginLeft: 3,
    },
    typeBadge: {
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    typeText: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.primary,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
        paddingHorizontal: 40,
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
    },
    emptyText: {
        fontSize: 14,
        color: COLORS.textBody,
        textAlign: 'center',
        lineHeight: 22,
    },
});

export default SearchScreen;
