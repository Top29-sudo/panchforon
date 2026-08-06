/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: {
          50: '#fdf3f2',
          100: '#fbe4e2',
          200: '#f7ccc9',
          300: '#f0a8a3',
          400: '#e57b74',
          500: '#d6534b',
          600: '#c23b32',
          700: '#8c2e24',
          800: '#7a2820',
          900: '#66231d',
          950: '#380f0c',
        },
        mustard: {
          50: '#fdf9ee',
          100: '#f9f0d0',
          200: '#f3de9d',
          300: '#ecc762',
          400: '#e5af3a',
          500: '#d9a441',
          600: '#c4841e',
          700: '#a3641a',
          800: '#854f1b',
          900: '#6e4219',
          950: '#3e220a',
        },
        leaf: {
          50: '#f2f7ef',
          100: '#e1ecda',
          200: '#c4d9b8',
          300: '#9cbf8d',
          400: '#74a165',
          500: '#5d7a4e',
          600: '#496240',
          700: '#3a4e33',
          800: '#313f2c',
          900: '#2a3526',
          950: '#141d12',
        },
        rice: '#F7F2E9',
        brass: '#B08D57',
        charcoal: '#2E2A27',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'steam': 'steam 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        steam: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: '0.5' },
          '50%': { transform: 'translateY(-14px) scaleX(1.15)', opacity: '0.1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
