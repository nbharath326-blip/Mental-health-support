import { useApp } from '@/context/AppContext';
import { colors, spacing, fontSize, borderRadius } from '@/constants/Theme';
import type { ColorScheme } from '@/constants/Theme';

export function useTheme() {
  const { accessibility } = useApp();
  const scheme = accessibility.colorScheme;
  const largeText = accessibility.largeText;
  const palette = colors[scheme];

  const fontScale = largeText ? fontSize.largeTextScale : 1;

  return {
    colors: palette,
    spacing,
    fontSize: {
      small: Math.round(fontSize.small * fontScale),
      body: Math.round(fontSize.body * fontScale),
      bodyLarge: Math.round(fontSize.bodyLarge * fontScale),
      title: Math.round(fontSize.title * fontScale),
      titleLarge: Math.round(fontSize.titleLarge * fontScale),
      headline: Math.round(fontSize.headline * fontScale),
    },
    borderRadius,
    isDark: scheme === 'dark',
    isHighContrast: scheme === 'highContrast',
  };
}
