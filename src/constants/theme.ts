export const Colors = {
  // Primary – The Pulse
  primary: '#7b003a',
  primaryContainer: '#9e1b51',
  onPrimary: '#ffffff',
  onPrimaryContainer: '#ffd9e4',

  // Secondary – The Growth
  secondary: '#3b6934',
  secondaryContainer: '#b7f0a5',
  onSecondary: '#ffffff',
  onSecondaryContainer: '#002204',

  // Surface hierarchy
  surface: '#f9faf4',
  surfaceDim: '#d9dbd2',
  surfaceBright: '#f9faf4',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f3f4ec',
  surfaceContainer: '#edeee6',
  surfaceContainerHigh: '#e7e9e0',
  surfaceContainerHighest: '#e1e3da',

  // Text – never pure black
  onSurface: '#1a1c19',
  onSurfaceVariant: '#42483f',

  // Borders
  outline: '#72786e',
  outlineVariant: '#debfc5',

  // Status
  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',

  // Tint
  surfaceTint: '#7b003a',
} as const;

export type ColorToken = keyof typeof Colors;

export const Typography = {
  displayLg: { fontFamily: 'Manrope-ExtraBold', fontSize: 56, lineHeight: 64, letterSpacing: -0.25 },
  displayMd: { fontFamily: 'Manrope-Bold', fontSize: 45, lineHeight: 52, letterSpacing: 0 },
  displaySm: { fontFamily: 'Manrope-Bold', fontSize: 36, lineHeight: 44, letterSpacing: 0 },
  headlineLg: { fontFamily: 'Manrope-Bold', fontSize: 32, lineHeight: 40, letterSpacing: 0 },
  headlineMd: { fontFamily: 'Manrope-SemiBold', fontSize: 28, lineHeight: 36, letterSpacing: 0 },
  headlineSm: { fontFamily: 'Manrope-SemiBold', fontSize: 24, lineHeight: 32, letterSpacing: 0 },
  titleLg: { fontFamily: 'Lexend-SemiBold', fontSize: 22, lineHeight: 28, letterSpacing: 0 },
  titleMd: { fontFamily: 'Lexend-Medium', fontSize: 16, lineHeight: 24, letterSpacing: 0.15 },
  titleSm: { fontFamily: 'Lexend-Medium', fontSize: 14, lineHeight: 20, letterSpacing: 0.1 },
  bodyLg: { fontFamily: 'Lexend-Regular', fontSize: 16, lineHeight: 24, letterSpacing: 0.5 },
  bodyMd: { fontFamily: 'Lexend-Regular', fontSize: 14, lineHeight: 20, letterSpacing: 0.25 },
  bodySm: { fontFamily: 'Lexend-Regular', fontSize: 12, lineHeight: 16, letterSpacing: 0.4 },
  labelLg: { fontFamily: 'Lexend-Medium', fontSize: 14, lineHeight: 20, letterSpacing: 0.1 },
  labelMd: { fontFamily: 'Lexend-Medium', fontSize: 12, lineHeight: 16, letterSpacing: 0.5 },
  labelSm: { fontFamily: 'Lexend-Regular', fontSize: 11, lineHeight: 16, letterSpacing: 0.5 },
} as const;

export type TypographyToken = keyof typeof Typography;

export const Spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
} as const;

export const BorderRadius = {
  none: 0,
  sm: 4,
  md: 12,
  lg: 16,
  xl: 28,
  full: 9999,
} as const;

export const Shadows = {
  ambient: {
    shadowColor: Colors.onSurface,
    shadowOpacity: 0.06,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  ambientSm: {
    shadowColor: Colors.onSurface,
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  ambientLg: {
    shadowColor: Colors.onSurface,
    shadowOpacity: 0.06,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
} as const;

export const TouchTargets = {
  minimum: 48,
  preferred: 64,
} as const;
