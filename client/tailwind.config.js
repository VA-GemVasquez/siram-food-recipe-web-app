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
        display: ['Lora', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
