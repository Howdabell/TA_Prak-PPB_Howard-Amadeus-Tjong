import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import ShoeCard from '@/components/ShoeCard';
import ReviewCard from '@/components/ReviewCard';
import SearchBar from '@/components/SearchBar';
import { sampleShoes, sampleReviews } from '@/data/sampleData';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

export default function HomeScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredShoes = sampleShoes.filter(shoe =>
        shoe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shoe.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                style={styles.header}
            >
                <Text style={styles.title}>SoleHub</Text>
                <Text style={styles.subtitle}>Platform Review Sepatu Basket Terpercaya</Text>
                <SearchBar
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Sepatu Populer</Text>
                        <Text style={styles.filterButton}>Filter</Text>
                    </View>

                    <FlatList
                        data={filteredShoes}
                        keyExtractor={(item) => item.id}
                        numColumns={2}
                        columnWrapperStyle={styles.row}
                        scrollEnabled={false}
                        renderItem={({ item }) => (
                            <View style={styles.cardWrapper}>
                                <ShoeCard
                                    shoe={item}
                                    onPress={() => router.push(`/shoe/${item.id}`)}
                                />
                            </View>
                        )}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Review Terbaru</Text>
                    {sampleReviews.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        padding: Layout.spacing.lg,
        paddingTop: Layout.spacing.xl,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.white,
        marginBottom: Layout.spacing.xs,
    },
    subtitle: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.8)',
        marginBottom: Layout.spacing.lg,
    },
    content: {
        flex: 1,
    },
    section: {
        padding: Layout.spacing.md,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Layout.spacing.md,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.black,
    },
    filterButton: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '600',
    },
    row: {
        justifyContent: 'space-between',
    },
    cardWrapper: {
        width: '48%',
    },
});