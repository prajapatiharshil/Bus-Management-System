import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '@/theme';

interface GlassCardProps {
  variant?: 'light' | 'dark' | 'gradient';
  hover?: boolean;
  glow?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  children: React.ReactNode;
}

const paddingValues = {
  none: 0,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
};

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  variant = 'light',
  padding = 'md',
  ...props
}) => {
  const baseStyle: ViewStyle = {
    borderRadius: borderRadius.lg,
    padding: paddingValues[padding],
    backgroundColor: variant === 'light' 
      ? colors.background.glass 
      : variant === 'dark'
      ? 'rgba(10, 22, 40, 0.7)'
      : colors.background.glass,
    borderWidth: 1,
    borderColor: variant === 'light'
      ? colors.border.light
      : variant === 'dark'
      ? 'rgba(255, 255, 255, 0.1)'
      : colors.border.light,
    overflow: 'hidden',
  };

  return (
    <View style={[baseStyle, style]} {...props}>
      {children}
    </View>
  );
};

export default GlassCard;

