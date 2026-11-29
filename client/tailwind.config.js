/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      chili: {
        50:      '#FBEFEF',
        100:     '#F5D9D9',
        400:     '#C24040',
        DEFAULT: '#9F2929',
        700:     '#7A1D1D',
        800:     '#5E1616',
      },
      orange: {
        50:      '#FDF3E8',
        100:     '#FADDBF',
        400:     '#F3A867',
        DEFAULT: '#E88735',
        600:     '#C96E1F',
      },
      cream: {
        DEFAULT: '#FFF7E9',
        200:     '#F8EBD3',
        300:     '#F0DDB8',
      },
      brown: {
        300:     '#B5A79D',
        500:     '#7A675C',
        700:     '#5A453A',
        DEFAULT: '#392820',
      },
      leaf: {
        50:      '#EEF3EC',
        100:     '#D9E5D4',
        DEFAULT: '#55734B',
        700:     '#3F5738',
      },
      'soft-white': '#FFFFFF',
    },
    extend: {
      fontFamily: {
        display: ['Lora', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 2px 8px rgba(57, 40, 32, 0.08)',
        'warm-md': '0 4px 16px rgba(57, 40, 32, 0.12)',
      },
    },
  },
  plugins: [],
};
