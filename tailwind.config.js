/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1800px',
    },
    extend: {
      colors: {
        ivory: '#F4F1EC',
        ivory2: '#EDE8DF',
        stone: '#DDD6C9',
        charcoal: '#141312',
        charcoal2: '#1C1A18',
        bronze: '#A9835F',
        bronze2: '#8C6A48',
        line: 'rgba(20,19,18,0.12)',
        lineLight: 'rgba(244,241,236,0.18)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Neue Montreal"', '"Inter"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.32em',
        widest3: '0.45em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
        silk: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
}
