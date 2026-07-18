import type { Config } from 'tailwindcss';
import { colors, typography, radii, shadows, transitions, zIndex } from './design-system/tokens';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './design-system/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: colors.white,
      black: '#000000',
      orange: colors.orange,
      jet: colors.jet,
      moonstone: colors.moonstone,
      gold: colors.gold,
      rose: colors.rose,
      gray: colors.gray,
      surface: colors.surface,
    },
    fontFamily: {
      sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
    },
    fontSize: typography.fontSize,
    fontWeight: typography.fontWeight,
    borderRadius: radii,
    boxShadow: shadows,
    extend: {
      transitionDuration: {
        fast:   '120',
        DEFAULT:'200',
        slow:   '320',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34,1.56,0.64,1)',
      },
      zIndex,
      spacing: {
        '18': '72px',
        '22': '88px',
        '26': '104px',
        '30': '120px',
      },
      maxWidth: {
        prose: '65ch',
        site:  '1280px',
      },
      backgroundImage: {
        'hero-radial':   'radial-gradient(ellipse 60% 50% at 70% 40%, rgba(238,108,41,.12) 0%, transparent 60%)',
        'hero-radial-2': 'radial-gradient(ellipse 40% 60% at 20% 60%, rgba(122,166,179,.1) 0%, transparent 55%)',
        'hero-svg':      "url('/hero.svg')",
        'formation-a':   'linear-gradient(135deg, #EE6C29 0%, #D2551B 100%)',
        'formation-b':   'linear-gradient(135deg, #7AA6B3 0%, #5E8893 100%)',
        'formation-c':   'linear-gradient(135deg, #E0992B 0%, #C87A12 100%)',
        'orange-text':   'linear-gradient(135deg, #EE6C29, #E0992B)',
      },
      animation: {
        shimmer:  'shimmer 1.8s infinite',
        'fade-up':'fadeUp 0.4s cubic-bezier(0.4,0,0.2,1) forwards',
        marquee:  'marquee 30s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
