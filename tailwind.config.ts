import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-google-sans)', '"Google Sans"', 'DM Sans', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f7f5f2',
          100: '#f5f1ed',
          200: '#f1ebe4',
          300: '#ece5db',
          400: '#e8ded2',
          500: '#e4d8c9',
          600: '#b0a69a',
          700: '#7f776d',
          800: '#514b43',
          900: '#27231e',
          950: '#14110d',
        },
      },
      animation: {
        'error-flash': 'errorFlash 0.35s ease-out 2',
        'slide-down': 'slideInDown 0.3s ease-out forwards',
        'modal-in': 'fadeScaleIn 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'fade-in': 'fadeIn 0.2s ease-out forwards',
        'wave': 'sectionWave 0.5s ease-in-out forwards',
      },
      keyframes: {
        errorFlash: {
          '0%':   { backgroundColor: '#fca5a5' },
          '100%': { backgroundColor: '#fee2e2' },
        },
        slideInDown: {
          from: { opacity: '0', transform: 'translateY(-14px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeScaleIn: {
          from: { opacity: '0', transform: 'scale(0.90) translateY(16px)' },
          to:   { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        sectionWave: {
          '0%, 100%': { transform: 'scale(1)', zIndex: '1' },
          '50%': { transform: 'scale(1.2)', backgroundColor: '#d1fae5', zIndex: '10', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
