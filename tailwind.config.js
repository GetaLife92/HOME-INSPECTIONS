/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Structural
        navy: '#1E3A5F',
        'deep-blue': '#152B47',
        // Interactive
        'brand-blue': '#2563EB',
        'brand-blue-dark': '#1D4ED8',
        // CTA
        'safety-orange': '#EA580C',
        'orange-hover': '#C2410C',
        // Backgrounds
        'off-white': '#F1F5F9',
        'light-gray': '#E2E8F0',
        'mid-gray': '#CBD5E1',
        // Text
        'ink': '#0F172A',
        'body': '#334155',
        'muted': '#64748B',
        // Status
        'success-green': '#15803D',
        'success-bg': '#F0FDF4',
        'warning-yellow': '#D97706',
        // Accents
        'ice-blue': '#DBEAFE',
        'ice-blue-dark': '#BFDBFE',
        charcoal: '#1E293B',
        // Legacy aliases (keep for any missed references)
        'steel-gray': '#475569',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
