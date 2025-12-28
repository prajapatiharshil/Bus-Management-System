import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export interface PremiumButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'success' | 'glass' | 'hero';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'icon-sm' | 'icon-lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  children,
  disabled = false,
  onPress,
  style,
}) => {
  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: '#3b82f6', borderColor: '#3b82f6' };
      case 'secondary':
        return { backgroundColor: '#475569', borderColor: '#475569' };
      case 'accent':
        return { backgroundColor: '#06b6d4', borderColor: '#06b6d4' };
      case 'outline':
        return { backgroundColor: 'transparent', borderColor: '#64748b', borderWidth: 2 };
      case 'ghost':
        return { backgroundColor: 'transparent' };
      case 'danger':
        return { backgroundColor: '#ef4444', borderColor: '#ef4444' };
      case 'success':
        return { backgroundColor: '#10b981', borderColor: '#10b981' };
      case 'glass':
        return { backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: 'rgba(255, 255, 255, 0.2)', borderWidth: 1 };
      case 'hero':
        return { backgroundColor: '#3b82f6', borderColor: '#14b8a6' };
      default:
        return { backgroundColor: '#3b82f6', borderColor: '#3b82f6' };
    }
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return { height: 36, paddingHorizontal: 16, fontSize: 14 };
      case 'md':
        return { height: 44, paddingHorizontal: 24, fontSize: 14 };
      case 'lg':
        return { height: 52, paddingHorizontal: 32, fontSize: 16 };
      case 'xl':
        return { height: 56, paddingHorizontal: 40, fontSize: 18 };
      case 'icon':
        return { height: 40, width: 40, paddingHorizontal: 0 };
      case 'icon-sm':
        return { height: 32, width: 32, paddingHorizontal: 0 };
      case 'icon-lg':
        return { height: 48, width: 48, paddingHorizontal: 0 };
      default:
        return { height: 44, paddingHorizontal: 24, fontSize: 14 };
    }
  };

  const getTextColor = (): string => {
    if (variant === 'outline' || variant === 'ghost') {
      return '#fff';
    }
    return '#fff';
  };

  const sizeStyles = getSizeStyles();
  const variantStyles = getVariantStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        variantStyles,
        {
          height: sizeStyles.height,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          opacity: (disabled || loading) ? 0.5 : 1,
        },
        style,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <>
          {leftIcon}
          {children && (
            <Text style={[styles.text, { color: getTextColor(), fontSize: sizeStyles.fontSize }]}>
              {children}
            </Text>
          )}
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    borderWidth: 0,
  },
  text: {
    fontWeight: '600',
  },
});

export default PremiumButton;
