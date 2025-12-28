import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

interface ETACountdownProps {
  minutes: number;
  label?: string;
  showIcon?: boolean;
  variant?: 'default' | 'compact' | 'large';
  style?: ViewStyle;
}

export const ETACountdown: React.FC<ETACountdownProps> = ({
  minutes,
  label = 'ETA',
  showIcon = true,
  variant = 'default',
  style,
}) => {
  const [displayMinutes, setDisplayMinutes] = useState(minutes);
  const [displaySeconds, setDisplaySeconds] = useState(0);

  useEffect(() => {
    setDisplayMinutes(minutes);
    setDisplaySeconds(0);
  }, [minutes]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplaySeconds((prev) => {
        if (prev === 0) {
          if (displayMinutes > 0) {
            setDisplayMinutes((m) => m - 1);
            return 59;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [displayMinutes]);

  const isUrgent = displayMinutes < 2;
  const textColor = isUrgent ? colors.warning[500] : colors.primary[500];

  if (variant === 'compact') {
    return (
      <Text style={[styles.compactText, { color: textColor }, style]}>
        {displayMinutes} min
      </Text>
    );
  }

  if (variant === 'large') {
    return (
      <View style={[styles.largeContainer, { backgroundColor: isUrgent ? `${colors.warning[500]}20` : `${colors.primary[500]}20` }, style]}>
        {showIcon && (
          <MaterialCommunityIcons 
            name="bus" 
            size={32} 
            color={textColor}
            style={{ marginBottom: spacing.sm }}
          />
        )}
        <View style={styles.largeTimeContainer}>
          <Text style={[styles.largeTime, { color: textColor }]}>
            {displayMinutes.toString().padStart(2, '0')}
          </Text>
          <Text style={[styles.largeTimeSeparator, { color: textColor }]}>:</Text>
          <Text style={[styles.largeTime, { color: textColor }]}>
            {displaySeconds.toString().padStart(2, '0')}
          </Text>
        </View>
        <Text style={styles.largeLabel}>{label}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.defaultContainer, style]}>
      {showIcon && (
        <Feather 
          name="clock" 
          size={16} 
          color={isUrgent ? colors.warning[500] : colors.text.muted}
        />
      )}
      <Text style={styles.defaultLabel}>{label}:</Text>
      <Text style={[styles.defaultTime, { color: textColor }]}>
        {displayMinutes} min {displaySeconds}s
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  compactText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  largeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    gap: spacing.sm,
  },
  largeTimeContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.xs,
  },
  largeTime: {
    fontSize: 48,
    fontWeight: fontWeight.bold,
  },
  largeTimeSeparator: {
    fontSize: 32,
    fontWeight: fontWeight.bold,
  },
  largeLabel: {
    fontSize: fontSize.sm,
    color: colors.text.muted,
    marginTop: spacing.sm,
  },
  defaultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  defaultLabel: {
    fontSize: fontSize.sm,
    color: colors.text.muted,
  },
  defaultTime: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
});

export default ETACountdown;
