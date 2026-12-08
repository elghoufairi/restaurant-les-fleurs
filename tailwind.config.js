/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#090909',
          900: '#111111',
          800: '#181818',
          700: '#222222',
          600: '#2E2E2E',
        },
        cream: {
          50: '#FCFBF8',
          100: '#F5F1E8',
          200: '#EAE3D3',
          300: '#DDD3BE',
        },
        gold: {
          200: '#F2DE9B',
          300: '#E5C76B',
          400: '#D4AF37',
          500: '#B89425',
          600: '#947418',
        },
        flame: {
          300: '#F2945B',
          400: '#E87532',
          500: '#CC5E1E',
        },
        warmgray: '#B8B8B8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 25px 60px -15px rgba(0, 0, 0, 0.72)',
        goldGlow: '0 0 36px -6px rgba(212, 175, 55, 0.42)',
        orangeGlow: '0 0 28px -8px rgba(232, 117, 50, 0.35)',
      },
    },
  },
  plugins: [],
};
