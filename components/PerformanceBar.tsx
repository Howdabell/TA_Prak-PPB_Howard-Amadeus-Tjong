import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Layout } from '@/constants/Layout';

interface PerformanceBarProps {
    label: string;
    value: number;
    maxValue?: number;
}

export default function PerformanceBar({ label, value, maxValue = 5 }: PerformanceBarProps) {
    const percentage = (value / maxValue) * 100;

    return (
        <View style={styles.container}>
            <View style={styles.labelRow}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.value}>{value}/{maxValue}</Text>
            </View>
            <View style={styles.barBackground}>
                <View style={[styles.barFill, { width: `${percentage}%` }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: Layout.spacing.md,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Layout.spacing.xs,
    },
    label: {
        fontSize: 13,
        color: Colors.gray[700],
        fontWeight: '500',
    },
    value: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '600',
    },
    barBackground: {
        height: 8,
        backgroundColor: Colors.gray[200],
        borderRadius: 4,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 4,
    },
});