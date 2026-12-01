/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      spacing: {
        13: '3.25rem',
      },
      colors: {
        forest: {
          50: '#eef7f2',
          100: '#d7ecdf',
          200: '#aed9c0',
          300: '#7fbf9c',
          400: '#4f9c76',
          500: '#2e7d58',
          600: '#0B4D3A',
          700: '#094030',
          800: '#073226',
          900: '#052419',
        },
        leaf: {
          light: '#DCEB8F',
          DEFAULT: '#7AB929',
          dark: '#5F9420',
        },
        lime: {
          accent: '#A3C600',
        },
        copper: {
          50: '#fdf3ec',
          100: '#fae0cd',
          200: '#f4b98f',
          300: '#e98f55',
          400: '#D9743A',
          500: '#B5561F',
          600: '#964417',
          700: '#743311',
          800: '#55250c',
          900: '#3a1908',
        },
        navy: {
          accent: '#0B3A75',
        },
        offwhite: '#F7FAF5',
        charcoal: '#1F2A24',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11, 77, 58, 0.08)',
        lift: '0 16px 45px rgba(11, 77, 58, 0.14)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 32px rgba(0,0,0,0.18)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-leaf': {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.55' },
          '90%': { opacity: '0.35' },
          '100%': { transform: 'translateY(-88vh) rotate(340deg)', opacity: '0' },
        },
        'recycle-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'draw-line': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'float-leaf': 'float-leaf linear infinite',
        'recycle-spin': 'recycle-spin 6s linear infinite',
        drift: 'drift 5s ease-in-out infinite',
        'draw-line': 'draw-line 2.2s ease-out forwards',
      },
    },
  },
  plugins: [],
};
