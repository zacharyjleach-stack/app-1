/**
 * SubZero Theme Configuration
 *
 * Cold/Tech aesthetic with deep grays, neon blues, and crisp whites.
 * Designed for high contrast and readability.
 */

export const colors = {
  // Primary palette - Neon Blues
  primary: {
    main: '#00D4FF',      // Neon cyan blue
    light: '#5EEFFF',     // Lighter cyan
    dark: '#0099CC',      // Deeper blue
    contrast: '#FFFFFF',  // White text on primary
  },

  // Secondary palette - Electric accents
  secondary: {
    main: '#7B68EE',      // Medium slate blue
    light: '#9D8FFF',     // Lighter purple
    dark: '#5A4FCF',      // Deeper purple
    contrast: '#FFFFFF',
  },

  // Background colors - Deep grays
  background: {
    primary: '#0D1117',   // Near black
    secondary: '#161B22', // Dark gray
    tertiary: '#21262D',  // Medium dark gray
    elevated: '#30363D',  // Elevated surfaces
  },

  // Surface colors
  surface: {
    card: '#1C2128',      // Card background
    cardHover: '#262C36', // Card hover state
    border: '#30363D',    // Border color
    borderLight: '#484F58', // Lighter border
  },

  // Text colors
  text: {
    primary: '#FFFFFF',   // Primary text - pure white
    secondary: '#8B949E', // Secondary text - muted gray
    tertiary: '#6E7681',  // Tertiary text - dimmer
    inverse: '#0D1117',   // Text on light backgrounds
  },

  // Semantic colors
  success: {
    main: '#3FB950',      // Green
    light: '#56D364',
    dark: '#238636',
  },

  warning: {
    main: '#D29922',      // Amber
    light: '#E3B341',
    dark: '#9E6A03',
  },

  danger: {
    main: '#F85149',      // Red
    light: '#FF7B72',
    dark: '#DA3633',
  },

  // Special accent - Ice blue glow
  accent: {
    glow: 'rgba(0, 212, 255, 0.15)',    // Subtle glow effect
    glowStrong: 'rgba(0, 212, 255, 0.3)', // Stronger glow
    frost: 'rgba(255, 255, 255, 0.05)',  // Frosted glass effect
  },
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
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    mono: 'monospace',
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 48,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  glow: {
    shadowColor: colors.primary.main,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};

// Complete theme object
const Theme = {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
};

export default Theme;
