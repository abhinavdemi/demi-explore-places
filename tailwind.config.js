/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C3AED',
          pink:   '#EC4899',
          cyan:   '#06B6D4',
          blue:   '#3B82F6',
        },
        surface: {
          900: '#0a0f1e',
          800: '#111827',
          750: '#1a2235',
          700: '#1F2937',
          600: '#374151',
        },
      },
      backgroundImage: {
        'gradient-purple-pink': 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
        'gradient-blue-cyan':   'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
        'gradient-dark':        'linear-gradient(180deg, #0a0f1e 0%, #111827 100%)',
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease-out both',
        'fade-in':    'fadeIn 0.4s ease-out both',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
