import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Review } from '@/types';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

interface ReviewCardProps {
    review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, index) => (
            <Text key={index} style={styles.star}>
                {index < rating ? '⭐' : '☆'}
            </Text>
        ));
    };

    const formatDate = (date: Date) => {
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Hari ini';
        if (diffDays === 1) return 'Kemarin';
        if (diffDays < 7) return `${diffDays} hari lalu`;
        return date.toLocaleDateString('id-ID');
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={{ uri: review.userAvatar }}
                    style={styles.avatar}
                />
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>{review.userName}</Text>
                    <Text style={styles.date}>{formatDate(review.createdAt)}</Text>
                </View>
                <View style={styles.stars}>
                    {renderStars(review.rating)}
                </View>
            </View>

            <Text style={styles.shoeName}>{review.shoeName}</Text>
            <Text style={styles.content}>{review.content}</Text>

            <View style={styles.performanceContainer}>
                <View style={styles.performanceItem}>
                    <Text style={styles.performanceLabel}>Traction</Text>
                    <Text style={styles.performanceValue}>{review.performance.traction}/5</Text>
                </View>
                <View style={styles.performanceItem}>
                    <Text style={styles.performanceLabel}>Cushion</Text>
                    <Text style={styles.performanceValue}>{review.performance.cushioning}/5</Text>
                </View>
                <View style={styles.performanceItem}>
                    <Text style={styles.performanceLabel}>Support</Text>
                    <Text style={styles.performanceValue}>{review.performance.support}/5</Text>
                </View>
                <View style={styles.performanceItem}>
                    <Text style={styles.performanceLabel}>Durability</Text>
                    <Text style={styles.performanceValue}>{review.performance.durability}/5</Text>
                </View>
            </View>

            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>❤️</Text>
                    <Text style={styles.actionText}>{review.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>💬</Text>
                    <Text style={styles.actionText}>{review.comments}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderRadius: Layout.borderRadius.lg,
        padding: Layout.spacing.md,
        marginBottom: Layout.spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Layout.spacing.md,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: Layout.spacing.sm,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.black,
    },
    date: {
        fontSize: 11,
        color: Colors.gray[500],
        marginTop: 2,
    },
    stars: {
        flexDirection: 'row',
    },
    star: {
        fontSize: 12,
    },
    shoeName: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.primary,
        marginBottom: Layout.spacing.sm,
    },
    content: {
        fontSize: 13,
        color: Colors.gray[700],
        lineHeight: 20,
        marginBottom: Layout.spacing.md,
    },
    performanceContainer: {
        flexDirection: 'row',
        backgroundColor: Colors.gray[50],
        borderRadius: Layout.borderRadius.md,
        padding: Layout.spacing.md,
        marginBottom: Layout.spacing.md,
    },
    performanceItem: {
        flex: 1,
        alignItems: 'center',
    },
    performanceLabel: {
        fontSize: 10,
        color: Colors.gray[600],
        marginBottom: 4,
    },
    performanceValue: {
        fontSize: 13,
        fontWeight: 'bold',
        color: Colors.black,
    },
    actions: {
        flexDirection: 'row',
        gap: Layout.spacing.md,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    actionIcon: {
        fontSize: 14,
    },
    actionText: {
        fontSize: 13,
        color: Colors.gray[600],
    },
});