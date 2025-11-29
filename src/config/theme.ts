// Vacci+ Theme Configuration
// Clean, modern design system with HeroUI colors

export const colors = {
  primary: {
    DEFAULT: '#006fee',
    50: '#dfedfd',
    100: '#b3d4fa',
    200: '#86bbf7',
    300: '#59a1f4',
    400: '#2d88f1',
    500: '#006fee',
    600: '#005cc4',
    700: '#00489b',
    800: '#003571',
    900: '#002147',
  },
  secondary: {
    DEFAULT: '#7828c8',
    50: '#eee4f8',
    100: '#d7bfef',
    200: '#bf99e5',
    300: '#a773db',
    400: '#904ed2',
    500: '#7828c8',
    600: '#6321a5',
    700: '#4e1a82',
    800: '#39135f',
    900: '#240c3c',
  },
  success: {
    DEFAULT: '#17c964',
    50: '#e2f8ec',
    100: '#b9efd1',
    200: '#91e5b5',
    300: '#68dc9a',
    400: '#40d27f',
    500: '#17c964',
    600: '#13a653',
    700: '#0f8341',
    800: '#0b5f30',
    900: '#073c1e',
  },
  warning: {
    DEFAULT: '#f5a524',
    50: '#fef4e4',
    100: '#fce4bd',
    200: '#fad497',
    300: '#f9c571',
    400: '#f7b54a',
    500: '#f5a524',
    600: '#ca881e',
    700: '#9f6b17',
    800: '#744e11',
    900: '#4a320b',
  },
  danger: {
    DEFAULT: '#f31260',
    50: '#fee1eb',
    100: '#fbb8cf',
    200: '#f98eb3',
    300: '#f76598',
    400: '#f53b7c',
    500: '#f31260',
    600: '#c80f4f',
    700: '#9e0c3e',
    800: '#73092e',
    900: '#49051d',
  },
  neutral: {
    DEFAULT: '#d4d4d8',
    50: '#fafafa',
    100: '#f2f2f3',
    200: '#ebebec',
    300: '#e3e3e6',
    400: '#dcdcdf',
    500: '#d4d4d8',
    600: '#afafb2',
    700: '#8a8a8c',
    800: '#656567',
    900: '#404041',
  },
  background: '#ffffff',
  foreground: '#000000',
};

// Spacing system
export const spacing = {
  xs: '0.5rem',   // 8px
  sm: '0.75rem',  // 12px
  md: '1rem',     // 16px
  lg: '1.5rem',   // 24px
  xl: '2rem',     // 32px
  '2xl': '3rem',  // 48px
  '3xl': '4rem',  // 64px
};

// Border radius
export const radius = {
  none: '0',
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px',
};

// Typography
export const typography = {
  fontFamily: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '900',
  },
};

// Common component styles
export const commonStyles = {
  card: 'bg-white border border-default-200 rounded-lg',
  cardHover: 'hover:border-primary-300 transition-colors duration-200',
  input: 'border-default-200 focus:border-primary-500',
  button: {
    primary: 'bg-primary text-white hover:bg-primary-600 transition-colors',
    secondary: 'bg-default-100 text-foreground hover:bg-default-200 transition-colors',
    ghost: 'bg-transparent hover:bg-default-100 transition-colors',
  },
  badge: 'border border-current',
  divider: 'border-default-200',
};

// Page-specific styles
export const pageStyles = {
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  section: 'space-y-6',
  heading: {
    h1: 'text-4xl font-bold text-foreground',
    h2: 'text-3xl font-bold text-foreground',
    h3: 'text-2xl font-semibold text-foreground',
    h4: 'text-xl font-semibold text-foreground',
  },
  text: {
    body: 'text-base text-foreground',
    muted: 'text-sm text-default-600',
    caption: 'text-xs text-default-500',
  },
};

// Animation classes
export const animations = {
  fadeIn: 'animate-in fade-in duration-300',
  slideUp: 'animate-in slide-in-from-bottom-4 duration-500',
  scaleIn: 'animate-in zoom-in-95 duration-200',
};

// Utility functions
export const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};
