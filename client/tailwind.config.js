/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:    '#E76F51',
        secondary:  '#F4A261',
        background: '#FFF9F2',
        siram: {
          text:    '#292524',
          accent:  '#588157',
          light:   '#FDEEE6',
          muted:   '#78716C',
          border:  '#E7DDD8',
        },
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(231,111,81,0.10)',
        'card-hover': '0 8px 30px rgba(231,111,81,0.18)',
      },
    },
  },
  plugins: [],
};
