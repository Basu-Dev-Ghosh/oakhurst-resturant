/**
 * Premium Design System - Level 2 Upgrade
 * Sophisticated color palettes, typography scales, and spacing system
 * Designed to rival top-tier agency websites
 */

export const themeConfig = {
  // Sophisticated Color Palette with full scales
  colors: {
    primary: {
      50: '#FDF8F3',
      100: '#FAEEE0',
      200: '#F4DCC0',
      300: '#EBC497',
      400: '#DFA665',
      500: '#CD8B47',  // Main brand color
      600: '#B8713A',
      700: '#9A5B31',
      800: '#7C4A2E',
      900: '#653D27',
    },
    neutral: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#E5E5E5',
      300: '#D4D4D4',
      400: '#A3A3A3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0A0A0A',
    },
    accent: {
      gold: '#D4AF37',
      warmGold: '#B8860B',
      cream: '#F5F5DC',
      deepBrown: '#3C2414',
      rust: '#B7410E',
    },
    semantic: {
      success: '#059669',
      warning: '#D97706',
      error: '#DC2626',
      info: '#2563EB',
    }
  },

  // Premium Typography System
  typography: {
    fonts: {
      heading: {
        family: '"Playfair Display", "Georgia", serif',
        weights: [400, 500, 600, 700, 800],
        lineHeight: 1.2,
      },
      body: {
        family: '"Inter", "system-ui", sans-serif',
        weights: [300, 400, 500, 600, 700],
        lineHeight: 1.6,
      },
      accent: {
        family: '"Crimson Text", serif',
        weights: [400, 600],
        lineHeight: 1.4,
      }
    },
    scale: {
      xs: '0.75rem',      // 12px
      sm: '0.875rem',     // 14px
      base: '1rem',       // 16px
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
      '6xl': '3.75rem',   // 60px
      '7xl': '4.5rem',    // 72px
      '8xl': '6rem',      // 96px
    },
    // Responsive fluid typography
    fluid: {
      xs: 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
      sm: 'clamp(0.875rem, 0.85rem + 0.125vw, 1rem)',
      base: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
      lg: 'clamp(1.125rem, 1.05rem + 0.375vw, 1.25rem)',
      xl: 'clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem)',
      '2xl': 'clamp(1.5rem, 1.3rem + 1vw, 2rem)',
      '3xl': 'clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem)',
      '4xl': 'clamp(2.25rem, 1.75rem + 2.5vw, 3rem)',
      '5xl': 'clamp(3rem, 2rem + 5vw, 4rem)',
      '6xl': 'clamp(3.75rem, 2.5rem + 6.25vw, 5rem)',
      '7xl': 'clamp(4.5rem, 3rem + 7.5vw, 6rem)',
    }
  },

  // 8px Grid Spacing System
  spacing: {
    0: '0',
    1: '0.25rem',    // 4px
    2: '0.5rem',     // 8px
    3: '0.75rem',    // 12px
    4: '1rem',       // 16px
    5: '1.25rem',    // 20px
    6: '1.5rem',     // 24px
    8: '2rem',       // 32px
    10: '2.5rem',    // 40px
    12: '3rem',      // 48px
    16: '4rem',      // 64px
    20: '5rem',      // 80px
    24: '6rem',      // 96px
    32: '8rem',      // 128px
    40: '10rem',     // 160px
    48: '12rem',     // 192px
    56: '14rem',     // 224px
    64: '16rem',     // 256px
  },

  // Section spacing with responsive values
  layout: {
    section: {
      xs: 'clamp(2rem, 4vw, 3rem)',
      sm: 'clamp(3rem, 6vw, 4rem)',
      md: 'clamp(4rem, 8vw, 6rem)',
      lg: 'clamp(5rem, 10vw, 8rem)',
      xl: 'clamp(6rem, 12vw, 10rem)',
    },
    container: {
      xs: '640px',
      sm: '768px',
      md: '1024px',
      lg: '1280px',
      xl: '1400px',
    },
    contentWidth: {
      narrow: '640px',
      normal: '768px',
      wide: '1024px',
      full: '100%',
    }
  },

  // Premium Shadow System
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
    md: '0 4px 20px rgba(0, 0, 0, 0.08)',
    lg: '0 10px 30px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 40px rgba(0, 0, 0, 0.12)',
    '2xl': '0 25px 50px rgba(0, 0, 0, 0.15)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    glow: '0 0 20px rgba(205, 139, 71, 0.3)',
    glowHover: '0 0 30px rgba(205, 139, 71, 0.5)',
  },

  // Border Radius System
  radius: {
    none: '0',
    sm: '0.375rem',   // 6px
    base: '0.5rem',   // 8px
    md: '0.75rem',    // 12px
    lg: '1rem',       // 16px
    xl: '1.5rem',     // 24px
    '2xl': '2rem',    // 32px
    full: '9999px',
  },

  // Advanced Animation System
  animations: {
    duration: {
      fastest: '150ms',
      fast: '200ms',
      normal: '300ms',
      slow: '500ms',
      slower: '700ms',
      slowest: '1000ms',
    },
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
      spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    },
    scale: {
      hover: 1.05,
      active: 0.98,
      subtle: 1.02,
    }
  },

  // Gradient System
  gradients: {
    primary: 'linear-gradient(135deg, #CD8B47 0%, #B8713A 100%)',
    primaryReverse: 'linear-gradient(135deg, #B8713A 0%, #CD8B47 100%)',
    warm: 'linear-gradient(135deg, #DFA665 0%, #9A5B31 100%)',
    dark: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.8) 100%)',
    light: 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)',
    gold: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
    radial: 'radial-gradient(circle at top, #CD8B47 0%, transparent 70%)',
  },

  // Effects System
  effects: {
    blur: {
      sm: '4px',
      base: '8px',
      md: '12px',
      lg: '16px',
      xl: '24px',
    },
    opacity: {
      disabled: 0.4,
      hover: 0.8,
      overlay: 0.6,
    },
    parallax: {
      slow: 0.3,
      medium: 0.5,
      fast: 0.7,
    }
  },

  // Breakpoints
  breakpoints: {
    xs: '480px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // Z-Index System
  zIndex: {
    base: 0,
    dropdown: 1000,
    sticky: 1100,
    fixed: 1200,
    modal: 1300,
    popover: 1400,
    tooltip: 1500,
  },

  // Restaurant Specific Settings
  restaurant: {
    name: 'Oakhurst Grill and Whiskey 41 Lounge',
    shortName: 'Oakhurst Grill',
    tagline: 'Where Great Food Meets Great Times',
    established: '1991',
    phone: '(559) 641-2477',
    address: '40530 Highway 41, Oakhurst, CA 93644',
    email: 'info@oakhurstgrillandwhiskey41.com',
    hours: {
      monday: 'Closed',
      tuesday: '4:00 PM - 9:00 PM',
      wednesday: '4:00 PM - 9:00 PM',
      thursday: '4:00 PM - 9:00 PM',
      friday: '4:00 PM - 10:00 PM',
      saturday: '12:00 PM - 10:00 PM',
      sunday: '12:00 PM - 9:00 PM',
    },
    socialMedia: {
      facebook: '#',
      instagram: '#',
      twitter: '#',
      yelp: '#',
    },
  },
} as const;

export type ThemeConfig = typeof themeConfig;
