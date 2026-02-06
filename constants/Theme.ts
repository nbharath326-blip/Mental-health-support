/**
 * Theme: soft, calming, accessible.
 * Supports light, dark, and high-contrast modes.
 */

export type ColorScheme = 'light' | 'dark' | 'highContrast';

export const colors = {
  light: {
    background: '#F5F9FC',
    surface: '#FFFFFF',
    surfaceSecondary: '#E8F4F8',
    primary: '#5B9BD5',
    primaryMuted: '#8BB8E8',
    text: '#2C3E50',
    textSecondary: '#5D6D7E',
    border: '#D5DBDB',
    success: '#27AE60',
    warning: '#F39C12',
    error: '#E74C3C',
    mood1: '#E8F6F3',
    mood2: '#D5F5E3',
    mood3: '#ABEBC6',
    mood4: '#82E0AA',
    mood5: '#58D68D',
  },
  dark: {
    background: '#1A252F',
    surface: '#243447',
    surfaceSecondary: '#2C3E50',
    primary: '#6BA3E8',
    primaryMuted: '#4A7BC4',
    text: '#ECF0F1',
    textSecondary: '#BDC3C7',
    border: '#34495E',
    success: '#2ECC71',
    warning: '#F1C40F',
    error: '#E74C3C',
    mood1: '#1E3A2F',
    mood2: '#2D5A45',
    mood3: '#3D7A5A',
    mood4: '#4D9A6F',
    mood5: '#5DBA84',
  },
  highContrast: {
    background: '#FFFFFF',
    surface: '#F0F0F0',
    surfaceSecondary: '#E0E0E0',
    primary: '#0000AA',
    primaryMuted: '#3333CC',
    text: '#000000',
    textSecondary: '#333333',
    border: '#000000',
    success: '#006400',
    warning: '#8B4513',
    error: '#8B0000',
    mood1: '#E0E0E0',
    mood2: '#C0C0C0',
    mood3: '#A0A0A0',
    mood4: '#808080',
    mood5: '#606060',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const fontSize = {
  small: 14,
  body: 16,
  bodyLarge: 18,
  title: 20,
  titleLarge: 24,
  headline: 28,
  // Accessibility: large text scale
  largeTextScale: 1.35,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;
