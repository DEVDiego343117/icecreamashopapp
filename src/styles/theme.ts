export const colors = {
  primary: '#2D6A4F',
  primaryDark: '#1B4332',
  primaryLight: '#52B788',
  accent: '#95D5B2',
  accentSoft: '#D8F3DC',
  background: '#FAFFFE',
  surface: '#FFFFFF',
  text: '#1B4332',
  textSecondary: '#52796F',
  textMuted: '#84A98C',
  border: '#E8F5E9',
  error: '#E63946',
  warning: '#F4A261',
  success: '#2D6A4F',
  overlay: 'rgba(27, 67, 50, 0.45)',
  shadow: '#1B4332',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const typography = {
  hero: {
    fontSize: 32,
    fontFamily: fonts.extraBold,
    lineHeight: 40,
  },
  h1: {
    fontSize: 26,
    fontFamily: fonts.bold,
    lineHeight: 32,
  },
  h2: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 26,
  },
  h3: {
    fontSize: 17,
    fontFamily: fonts.semiBold,
    lineHeight: 22,
  },
  body: {
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
  },
  bodyBold: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    fontFamily: fonts.regular,
    lineHeight: 18,
  },
  small: {
    fontSize: 11,
    fontFamily: fonts.medium,
    lineHeight: 14,
  },
} as const;

export const shadows = {
  sm: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  lg: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 10,
  },
} as const;

export const theme = { colors, spacing, radius, typography, shadows };
