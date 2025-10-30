/**
 * Stitchpix App Theme
 * Design System: Clean, minimalist, modern, and cozy aesthetic
 */

export const COLORS = {
  // Base colors
  background: '#FBF7F4', // Soft cream
  white: '#FFFFFF',
  charcoal: '#2D2D2D',

  // Accent colors
  dustyRose: '#D4A5A5',
  sageGreen: '#A8B5A0',
  terracotta: '#C67B5C',

  // Utility colors
  lightGray: '#E8E4E0',
  mediumGray: '#C4BEB8',
  darkGray: '#5A5A5A',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 999,
};

export const TYPOGRAPHY = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.charcoal,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  medium: {
    shadowColor: COLORS.charcoal,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 5,
  },
  large: {
    shadowColor: COLORS.charcoal,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
};
