import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Shoe } from '@/types';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

interface ShoeCardProps {
    shoe: Shoe;
    onPress: () => void;
}

export default function ShoeCard({ shoe, onPress }: ShoeCardProps) {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Image
                source={{ uri: shoe.imageUrl }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.content}>
                <Text style={styles.name} numberOfLines={1}>{shoe.name}</Text>
                <Text style={styles.brand}>{shoe.brand}</Text>

                <View style={styles.ratingRow}>
                    <Text style={styles.star}>⭐</Text>
                    <Text style={styles.rating}>{shoe.rating.toFixed(1)}</Text>
                    <Text style={styles.reviewCount}>({shoe.reviewCount})</Text>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.price}>{shoe.price}</Text>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{shoe.category}</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderRadius: Layout.borderRadius.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: Layout.spacing.md,
    },
    image: {
        width: '100%',
        height: 150,
        borderTopLeftRadius: Layout.borderRadius.lg,
        borderTopRightRadius: Layout.borderRadius.lg,
    },
    content: {
        padding: Layout.spacing.md,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.black,
        marginBottom: Layout.spacing.xs,
    },
    brand: {
        fontSize: 12,
        color: Colors.gray[500],
        marginBottom: Layout.spacing.sm,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Layout.spacing.sm,
    },
    star: {
        fontSize: 14,
        marginRight: 4,
    },
    rating: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.black,
        marginRight: 4,
    },
    reviewCount: {
        fontSize: 12,
        color: Colors.gray[500],
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    categoryBadge: {
        backgroundColor: Colors.gray[100],
        paddingHorizontal: Layout.spacing.sm,
        paddingVertical: Layout.spacing.xs,
        borderRadius: Layout.borderRadius.sm,
    },
    categoryText: {
        fontSize: 10,
        color: Colors.gray[600],
        fontWeight: '600',
    },
});