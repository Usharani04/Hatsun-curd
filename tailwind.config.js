/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pasture: {
          950: '#152B18',
          900: '#1F3D22',
          800: '#2F5233',
          700: '#3C6B3F',
          600: '#4F8A4F',
          500: '#6B9B37',
          400: '#8FB85C',
          200: '#D9E8C4',
          100: '#EEF4E3',
        },
        milk: {
          50: '#FEFDFA',
          100: '#FDFBF3',
          200: '#F7F0DE',
        },
        clay: {
          600: '#8B5E3C',
          700: '#6E4A2E',
        },
        sun: {
          400: '#F2C94C',
          500: '#E6B333',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        body: ['Work Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grass-fade': 'linear-gradient(180deg, #EEF4E3 0%, #D9E8C4 45%, #8FB85C 100%)',
      },
      keyframes: {
        graze: {
          '0%, 100%': { transform: 'translateX(0) scaleX(1)' },
          '48%': { transform: 'translateX(28px) scaleX(1)' },
          '50%': { transform: 'translateX(28px) scaleX(-1)' },
          '98%': { transform: 'translateX(0) scaleX(-1)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        drift: {
          '0%': { transform: 'translateX(-10%)' },
          '100%': { transform: 'translateX(110%)' },
        },
        tailwag: {
          '0%, 100%': { transform: 'rotate(8deg)' },
          '50%': { transform: 'rotate(-8deg)' },
        },
        jump: {
          '0%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-10px)' },
          '50%': { transform: 'translateY(0)' },
          '65%': { transform: 'translateY(-4px)' },
          '80%': { transform: 'translateY(0)' },
        },
        toastIn: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        graze: 'graze 18s ease-in-out infinite',
        sway: 'sway 4s ease-in-out infinite',
        drift: 'drift 40s linear infinite',
        tailwag: 'tailwag 1.2s ease-in-out infinite',
        jump: 'jump 0.6s ease-in-out',
        'toast-in': 'toastIn 0.25s ease-out',
        bob: 'bob 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
