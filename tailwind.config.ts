import type { Config } from 'tailwindcss';

// Palette stricte La Source IA — aucun autre ton.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  // Preflight désactivé : le rendu pixel-perfect repose sur le CSS d'origine (globals.css),
  // le reset Tailwind altérerait la mise en page de référence.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        orange: { DEFAULT: '#EE6C29', dark: '#D2551B' },
        jet: '#282B2B',
        moonstone: '#7AA6B3',
        gold: '#E0992B',
        rose: '#E8615C',
      },
      fontFamily: {
        sans: ["'DM Sans'", 'sans-serif'],
        display: ["'Outfit'", 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
