// Theme configuration for React Native
export const colors = {
  // Primary colors
  primary: {
    50: '#e6f7f4',
    100: '#b3e8de',
    200: '#80d9c8',
    300: '#4dcab2',
    400: '#1abb9c',
    500: '#00a686',
    600: '#00856c',
    700: '#006452',
    800: '#004338',
    900: '#00221e',
  },
  // Info/Blue colors
  info: {
    50: '#e0f2fe',
    100: '#bae6fd',
    200: '#7dd3fc',
    300: '#38bdf8',
    400: '#0ea5e9',
    500: '#0284c7',
    600: '#0369a1',
    700: '#075985',
    800: '#0c4a6e',
    900: '#082f49',
  },
  // Success/Green colors
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  // Warning/Amber colors
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  // Error/Red colors
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  // Text colors
  text: {
    primary: '#0a1628',
    secondary: '#4a5568',
    muted: '#718096',
  },
  // Background colors
  background: {
    primary: '#ffffff',
    secondary: '#f7fafc',
    glass: 'rgba(255, 255, 255, 0.8)',
  },
  // Border colors
  border: {
    light: 'rgba(0, 0, 0, 0.1)',
    medium: 'rgba(0, 0, 0, 0.2)',
    dark: 'rgba(0, 0, 0, 0.3)',
  },
  // Input colors
  input: {
    background: '#ffffff',
    border: 'rgba(0, 0, 0, 0.1)',
    focus: '#0284c7',
    text: '#0a1628',
    placeholder: '#718096',
  },
  // Role-specific colors
  role: {
    passenger: '#0284c7',
    driver: '#22c55e',
    conductor: '#f59e0b',
    depot: '#8b5cf6',
    authority: '#ef4444',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

export const borderRadius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  sm2: 13,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

export const fontWeight = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

