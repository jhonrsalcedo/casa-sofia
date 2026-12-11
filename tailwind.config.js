/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.html', './src/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        indigo: { colonial: '#234B7A', deep: '#19375C' },
        cayena: { DEFAULT: '#C94A38', dark: '#A83828' },
        mango: { DEFAULT: '#E6A82E', soft: '#F7E7C4' },
        pergamino: '#F5EFE4',
        tiza: '#FBF8F3',
        piedra: '#E7DEC8',
        sepia: '#2B2623',
        tierra: '#615850',
        manglar: { DEFAULT: '#2D6A4F', bg: '#E3F1EA' },
        alerta: { DEFAULT: '#C9312C', bg: '#FDECEB' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'slow-travel': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
