// Cyberpunk/Neuromancer Theme - Wintermute Aesthetic

export const colors = {
  // Neon Primary Colors
  primary: '#00FFFF',        // Cyan neon
  primaryGlow: '#00FFFF80',  // Cyan glow (50% opacity)
  
  secondary: '#FF00FF',      // Magenta neon
  secondaryGlow: '#FF00FF80',
  
  accent: '#00FF00',         // Green terminal
  accentGlow: '#00FF0080',
  
  // Background Layers
  background: '#000000',     // Pure black void
  surface: '#0A0E27',        // Dark blue-black panel
  surfaceLight: '#1a1f3a',   // Lighter surface
  surfaceGlow: '#0A0E2780',  // Surface with transparency
  
  // Text Colors
  text: '#00FFFF',           // Cyan text
  textSecondary: '#00FF00',  // Green secondary text
  textTertiary: '#FF00FF',   // Magenta tertiary
  textMuted: '#4D4D4D',      // Muted gray
  
  // Semantic Colors (Neon)
  success: '#00FF00',        // Green neon
  successGlow: '#00FF0080',
  
  warning: '#FFD700',        // Gold neon
  warningGlow: '#FFD70080',
  
  error: '#FF0000',          // Red neon
  errorGlow: '#FF000080',
  
  info: '#00FFFF',           // Cyan info
  infoGlow: '#00FFFF80',
  
  // Border Colors
  border: '#00FFFF',         // Cyan border
  borderSecondary: '#FF00FF',
  borderAccent: '#00FF00',
  
  // Special Effects
  glitch: '#FF00FF',         // Glitch color
  scanline: '#00FFFF20',     // Scanline overlay
  matrix: '#00FF00',         // Matrix rain color
  
  // Transparent overlays
  overlay: '#00000090',      // Dark overlay
  glassEffect: '#0A0E2760',  // Glassmorphism
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  none: 0,
  sm: 2,     // Sharp edges for cyberpunk
  md: 4,
  lg: 6,
  xl: 8,
  full: 9999,
};

export const fontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  display: 32,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// Cyberpunk font family
export const fontFamily = {
  mono: 'Courier New',  // Fallback for all platforms
  terminal: 'Consolas', // Windows
  code: 'Menlo',        // macOS/iOS
};

// Neon glow shadow presets
export const glowShadow = {
  cyan: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  magenta: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  green: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  red: {
    shadowColor: colors.error,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
};

// Text glow presets
export const textGlow = {
  cyan: {
    textShadowColor: colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  magenta: {
    textShadowColor: colors.secondary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  green: {
    textShadowColor: colors.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  gold: {
    textShadowColor: colors.warning,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
};

// Animation durations
export const animationDuration = {
  fast: 150,
  normal: 300,
  slow: 500,
  pulse: 1000,
  glitch: 100,
  borderShift: 2000,
};
