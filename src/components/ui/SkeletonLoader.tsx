import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface SkeletonLoaderProps {
  variant?: 'card' | 'text' | 'avatar' | 'chart' | 'table-row';
  lines?: number;
  style?: ViewStyle;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  variant = 'text',
  lines = 3,
  style,
}) => {
  if (variant === 'card') {
    return (
      <View style={[styles.cardContainer, style]}>
        <View style={styles.cardContent}>
          <View style={styles.cardLine1} />
          <View style={styles.cardLine2} />
          <View style={styles.cardRow}>
            <View style={styles.cardAvatar} />
            <View style={styles.cardTextContainer}>
              <View style={styles.cardTextLine1} />
              <View style={styles.cardTextLine2} />
            </View>
          </View>
        </View>
      </View>
    );
  }

  if (variant === 'avatar') {
    return (
      <View style={[styles.avatarContainer, style]}>
        <View style={styles.avatar} />
      </View>
    );
  }

  if (variant === 'chart') {
    return (
      <View style={[styles.chartContainer, style]}>
        <View style={styles.chartBars}>
          {[40, 70, 55, 85, 45, 65, 75].map((height, i) => (
            <View
              key={i}
              style={[styles.chartBar, { height: `${height}%` }]}
            />
          ))}
        </View>
      </View>
    );
  }

  if (variant === 'table-row') {
    return (
      <View style={[styles.tableRowContainer, style]}>
        <View style={styles.tableRowAvatar} />
        <View style={styles.tableRowTextContainer}>
          <View style={styles.tableRowLine1} />
          <View style={styles.tableRowLine2} />
        </View>
        <View style={styles.tableRowBadge} />
      </View>
    );
  }

  return (
    <View style={[styles.textContainer, style]}>
      {Array.from({ length: lines }).map((_, i) => (
        <View
          key={i}
          style={[styles.textLine, { width: `${100 - i * 15}%` }]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 24,
    overflow: 'hidden',
  },
  cardContent: {
    gap: 16,
  },
  cardLine1: {
    height: 16,
    width: '33%',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardLine2: {
    height: 32,
    width: '66%',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardRow: {
    flexDirection: 'row',
    gap: 16,
  },
  cardAvatar: {
    height: 80,
    width: 80,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardTextContainer: {
    flex: 1,
    gap: 8,
  },
  cardTextLine1: {
    height: 16,
    width: '100%',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardTextLine2: {
    height: 16,
    width: '75%',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  avatarContainer: {
    overflow: 'hidden',
  },
  avatar: {
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  chartContainer: {
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 24,
    height: 256,
    overflow: 'hidden',
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: '100%',
    gap: 16,
  },
  chartBar: {
    width: 32,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tableRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
  },
  tableRowAvatar: {
    height: 40,
    width: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tableRowTextContainer: {
    flex: 1,
    gap: 8,
  },
  tableRowLine1: {
    height: 16,
    width: '25%',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tableRowLine2: {
    height: 12,
    width: '33%',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tableRowBadge: {
    height: 24,
    width: 80,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  textContainer: {
    gap: 8,
    overflow: 'hidden',
  },
  textLine: {
    height: 16,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default SkeletonLoader;
