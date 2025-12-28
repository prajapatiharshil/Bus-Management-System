import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';

export interface ButtonProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  children?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  loading?: boolean;
}

const Button = React.forwardRef<any, ButtonProps>(
  ({ variant = 'default', size = 'default', children, disabled = false, onPress, style, loading = false, ...props }, ref) => {
    const getVariantStyles = (): ViewStyle => {
      switch (variant) {
        case 'default':
          return { backgroundColor: '#3b82f6', borderColor: '#3b82f6' };
        case 'destructive':
          return { backgroundColor: '#ef4444', borderColor: '#ef4444' };
        case 'outline':
          return { backgroundColor: 'transparent', borderColor: '#64748b', borderWidth: 1 };
        case 'secondary':
          return { backgroundColor: '#475569', borderColor: '#475569' };
        case 'ghost':
          return { backgroundColor: 'transparent' };
        case 'link':
          return { backgroundColor: 'transparent' };
        default:
          return { backgroundColor: '#3b82f6', borderColor: '#3b82f6' };
      }
    };

    const getSizeStyles = (): { view: ViewStyle; text: TextStyle } => {
      switch (size) {
        case 'sm':
          return { view: { height: 36, paddingHorizontal: 12 }, text: { fontSize: 14 } };
        case 'lg':
          return { view: { height: 44, paddingHorizontal: 32 }, text: { fontSize: 16 } };
        case 'icon':
          return { view: { height: 40, width: 40, paddingHorizontal: 0 }, text: { fontSize: 14 } };
        default:
          return { view: { height: 40, paddingHorizontal: 16 }, text: { fontSize: 14 } };
      }
    };

    const getTextColor = (): string => {
      if (variant === 'link') return '#3b82f6';
      if (variant === 'outline' || variant === 'ghost') return '#fff';
      return '#fff';
    });

    const variantStyles = getVariantStyles();
    const sizeStyles = getSizeStyles();

    return (
      <TouchableOpacity
        ref={ref}
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.button,
          variantStyles,
          sizeStyles.view,
          {
            opacity: (disabled || loading) ? 0.5 : 1,
          },
          style,
        ]}
        activeOpacity={0.8}
        {...props}
      >
        {loading ? (
          <ActivityIndicator size="small" color={getTextColor()} />
        ) : (
          <>
            {typeof children === 'string' ? (
              <Text style={[styles.text, sizeStyles.text, { color: getTextColor() }]}>
                {children}
              </Text>
            ) : (
              children
            )}
          </>
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 8,
    borderWidth: 0,
  },
  text: {
    fontWeight: '500',
  },
});

export { Button };
