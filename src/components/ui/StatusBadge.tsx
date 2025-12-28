import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

type StatusType = 'active' | 'idle' | 'maintenance' | 'breakdown' | 'success' | 'warning' | 'danger' | 'info';

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  pulse?: boolean;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

const statusConfig: Record<StatusType, { bg: string; text: string; dot: string }> = {
  active: { bg: colors.success[500], text: colors.success[600], dot: colors.success[500] },
  idle: { bg: colors.text.muted, text: colors.text.secondary, dot: colors.text.muted },
  maintenance: { bg: colors.warning[500], text: colors.warning[600], dot: colors.warning[500] },
  breakdown: { bg: colors.error[500], text: colors.error[600], dot: colors.error[500] },
  success: { bg: colors.success[500], text: colors.success[600], dot: colors.success[500] },
  warning: { bg: colors.warning[500], text: colors.warning[600], dot: colors.warning[500] },
  danger: { bg: colors.error[500], text: colors.error[600], dot: colors.error[500] },
  info: { bg: colors.info[500], text: colors.info[600], dot: colors.info[500] },
};

const sizeConfig = {
  sm: { paddingHorizontal: spacing.xs, paddingVertical: spacing.xs / 2, fontSize: fontSize.xs, dotSize: 6 },
  md: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, fontSize: fontSize.xs, dotSize: 8 },
  lg: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, fontSize: fontSize.sm, dotSize: 10 },
};

const statusLabels: Record<StatusType, string> = {
  active: 'Active',
  idle: 'Idle',
  maintenance: 'Maintenance',
  breakdown: 'Breakdown',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
  info: 'Info',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  pulse = true,
  size = 'md',
  style,
}) => {
  const config = statusConfig[status];
  const sizeStyles = sizeConfig[size];

  const badgeStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: sizeStyles.paddingHorizontal,
    paddingVertical: sizeStyles.paddingVertical,
    borderRadius: borderRadius.full,
    backgroundColor: `${config.bg}20`,
  };

  const textStyle: TextStyle = {
    fontSize: sizeStyles.fontSize,
    fontWeight: fontWeight.medium,
    color: config.text,
  };

  const dotStyle: ViewStyle = {
    width: sizeStyles.dotSize,
    height: sizeStyles.dotSize,
    borderRadius: borderRadius.full,
    backgroundColor: config.dot,
  };

  return (
    <View style={[badgeStyle, style]}>
      <View style={{ position: 'relative' }}>
        <View style={dotStyle} />
        {pulse && (status === 'active' || status === 'danger') && (
          <View
            style={[
              dotStyle,
              {
                position: 'absolute',
                opacity: 0.5,
              },
            ]}
          />
        )}
      </View>
      <Text style={textStyle}>{label || statusLabels[status]}</Text>
    </View>
  );
};

export default StatusBadge;
