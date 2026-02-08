import { MD3DarkTheme } from 'react-native-paper';
import { colors } from './colors';

export const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: colors.primary,
    primaryContainer: colors.primaryDark,
    secondary: colors.accent,
    secondaryContainer: colors.accentDark,
    tertiary: colors.success,
    error: colors.error,
    errorContainer: colors.errorDark,
    background: colors.background,
    surface: colors.surface,
    surfaceVariant: colors.surfaceLight,
    onPrimary: colors.text,
    onSecondary: colors.text,
    onBackground: colors.text,
    onSurface: colors.text,
    onSurfaceVariant: colors.textSecondary,
    outline: colors.border,
  },
  dark: true,
};
