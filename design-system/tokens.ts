// Design System Tokens — La Source IA v2
// Single source of truth. Tailwind config consumes these directly.

export const colors = {
  orange: { DEFAULT: '#EE6C29', dark: '#D2551B', light: '#F59E5C' },
  jet: { DEFAULT: '#282B2B', 900: '#1A1C1C', 800: '#282B2B', 700: '#363A3A', 600: '#464B4B', 500: '#5C6363' },
  moonstone: { DEFAULT: '#7AA6B3', dark: '#5E8893', light: '#9CC0CA', pale: 'rgba(122,166,179,0.12)' },
  gold: '#E0992B',
  rose: '#E8615C',
  white: '#FFFFFF',
  gray: {
    50:  '#F5F6F6',
    100: '#EBECED',
    200: '#D4D6D7',
    300: '#B5B9BA',
    400: '#8E9394',
    500: '#696F70',
    600: '#4E5354',
    700: '#363A3A',
    800: '#282B2B',
    900: '#1A1C1C',
  },
  surface: {
    DEFAULT: '#FFFFFF',
    muted: '#F5F6F6',
    dark: '#1A1C1C',
    card: 'rgba(255,255,255,0.92)',
  },
};

export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
  28: '112px',
  32: '128px',
};

export const typography = {
  fontFamily: {
    sans:    ["'DM Sans'",  'system-ui', 'sans-serif'],
    display: ["'Outfit'",   'system-ui', 'sans-serif'],
  },
  fontSize: {
    xs:    ['11px', { lineHeight: '16px', letterSpacing: '0.02em'  }] as [string, { lineHeight: string; letterSpacing: string }],
    sm:    ['13px', { lineHeight: '20px', letterSpacing: '0.01em'  }] as [string, { lineHeight: string; letterSpacing: string }],
    base:  ['15px', { lineHeight: '24px', letterSpacing: '0'       }] as [string, { lineHeight: string; letterSpacing: string }],
    md:    ['16px', { lineHeight: '26px', letterSpacing: '0'       }] as [string, { lineHeight: string; letterSpacing: string }],
    lg:    ['18px', { lineHeight: '28px', letterSpacing: '-0.01em' }] as [string, { lineHeight: string; letterSpacing: string }],
    xl:    ['20px', { lineHeight: '30px', letterSpacing: '-0.015em'}] as [string, { lineHeight: string; letterSpacing: string }],
    '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }] as [string, { lineHeight: string; letterSpacing: string }],
    '3xl': ['30px', { lineHeight: '38px', letterSpacing: '-0.025em'}] as [string, { lineHeight: string; letterSpacing: string }],
    '4xl': ['36px', { lineHeight: '44px', letterSpacing: '-0.03em' }] as [string, { lineHeight: string; letterSpacing: string }],
    '5xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.035em'}] as [string, { lineHeight: string; letterSpacing: string }],
    '6xl': ['60px', { lineHeight: '68px', letterSpacing: '-0.04em' }] as [string, { lineHeight: string; letterSpacing: string }],
    '7xl': ['72px', { lineHeight: '80px', letterSpacing: '-0.045em'}] as [string, { lineHeight: string; letterSpacing: string }],
  },
  fontWeight: {
    normal:    '400',
    medium:    '500',
    semibold:  '600',
    bold:      '700',
    extrabold: '800',
    black:     '900',
  },
};

export const radii = {
  none:    '0px',
  sm:      '4px',
  DEFAULT: '8px',
  md:      '10px',
  lg:      '14px',
  xl:      '18px',
  '2xl':   '24px',
  '3xl':   '32px',
  full:    '9999px',
};

export const shadows = {
  sm:        '0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)',
  DEFAULT:   '0 4px 12px rgba(0,0,0,.08), 0 1px 3px rgba(0,0,0,.05)',
  md:        '0 8px 24px rgba(0,0,0,.1),  0 2px 6px rgba(0,0,0,.06)',
  lg:        '0 16px 40px rgba(0,0,0,.12), 0 4px 12px rgba(0,0,0,.07)',
  xl:        '0 24px 60px rgba(0,0,0,.14), 0 8px 20px rgba(0,0,0,.08)',
  orange:    '0 8px 24px rgba(238,108,41,.25)',
  moonstone: '0 8px 24px rgba(122,166,179,.2)',
  inner:     'inset 0 1px 2px rgba(0,0,0,.06)',
  none:      'none',
};

export const transitions = {
  fast:    '120ms cubic-bezier(0.4,0,0.2,1)',
  DEFAULT: '200ms cubic-bezier(0.4,0,0.2,1)',
  slow:    '320ms cubic-bezier(0.4,0,0.2,1)',
  spring:  '400ms cubic-bezier(0.34,1.56,0.64,1)',
};

export const zIndex = {
  base:     '0',
  raised:   '10',
  dropdown: '100',
  sticky:   '200',
  overlay:  '300',
  modal:    '400',
  toast:    '500',
  tooltip:  '600',
};
