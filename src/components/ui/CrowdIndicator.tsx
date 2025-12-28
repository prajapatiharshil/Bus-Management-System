import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

type CrowdLevel = 'low' | 'medium' | 'high';

interface CrowdIndicatorProps {
  level: CrowdLevel;
  currentPassengers?: number;
  capacity?: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

const crowdConfig: Record<CrowdLevel, { bg: string; fill: string; label: string; color: string }> = {
  low: { bg: colors.success[500], fill: colors.success[500], label: 'Low Crowd', color: colors.success[600] },
  medium: { bg: colors.warning[500], fill: colors.warning[500], label: 'Medium Crowd', color: colors.warning[600] },
  high: { bg: colors.error[500], fill: colors.error[500], label: 'High Crowd', color: colors.error[600] },
};

const sizeConfig = {
  sm: { barHeight: 6, containerWidth: 64, iconSize: 14, fontSize: fontSize.xs },
  md: { barHeight: 8, containerWidth: 80, iconSize: 16, fontSize: fontSize.sm },
  lg: { barHeight: 10, containerWidth: 96, iconSize: 18, fontSize: fontSize.base },
};

export const CrowdIndicator: React.FC<CrowdIndicatorProps> = ({
  level,
  currentPassengers,
  capacity,
  showLabel = true,
  size = 'md',
  style,
}) => {
  const config = crowdConfig[level];
  const sizeStyles = sizeConfig[size];
  const fillPercentage = capacity && currentPassengers 
    ? (currentPassengers / capacity) * 100 
    : level === 'low' ? 30 : level === 'medium' ? 60 : 90;

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  };

  const barContainerStyle: ViewStyle = {
    width: sizeStyles.containerWidth,
    height: sizeStyles.barHeight,
    borderRadius: borderRadius.full,
    backgroundColor: `${config.bg}20`,
    overflow: 'hidden',
  };

  const barFillStyle: ViewStyle = {
    height: '100%',
    width: `${fillPercentage}%`,
    backgroundColor: config.fill,
    borderRadius: borderRadius.full,
  };

  const labelStyle: TextStyle = {
    fontSize: sizeStyles.fontSize,
    fontWeight: fontWeight.medium,
    color: config.color,
  };

  return (
    <View style={[containerStyle, style]}>
      <MaterialCommunityIcons name="account-group" size={sizeStyles.iconSize} color={config.color} />
      <View style={{ gap: spacing.xs }}>
        {showLabel && (
          <Text style={labelStyle}>
            {config.label}
            {currentPassengers !== undefined && capacity && (
              <Text style={{ color: colors.text.muted, marginLeft: spacing.xs }}>
                ({currentPassengers}/{capacity})
              </Text>
            )}
          </Text>
        )}
        <View style={barContainerStyle}>
          <View style={barFillStyle} />
        </View>
      </View>
    </View>
  );
};

export default CrowdIndicator;
