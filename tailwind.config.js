/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hallaj: {
          gold:      '#C59B49',
          goldLight: '#DFC17D',
          goldDark:  '#8C6824',
          charcoal:  '#232323',
          slate:     '#5A5A5A',
          paper:     '#F7F6F2',
          stone:     '#ECEAE4',
        }
      },
      fontFamily: {
        cairo:      ['Cairo', 'sans-serif'],
        amiri:      ['Amiri', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'scale(0.96) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
}
