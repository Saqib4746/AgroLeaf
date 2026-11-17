/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        leaf: {
          50: '#f4fbf7',
          100: '#e5f6ed',
          200: '#ceeedd',
          300: '#a7e0c4',
          400: '#75caa4',
          500: '#4fb086',
          600: '#3a916d',
          700: '#307459',
          800: '#2a5d48',
          900: '#254d3c',
        },
        earth: {
          50: '#fbf8f4',
          100: '#f5efe6',
          200: '#eadccb',
          300: '#dbc3a9',
          400: '#caa383',
          500: '#bc8a64',
          600: '#ab7451',
          700: '#8e5b42',
          800: '#744a39',
          900: '#5e3d30',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(22, 101, 52, 0.08)',
        'card': '0 10px 30px -5px rgba(20, 83, 45, 0.07)',
        'elevated': '0 20px 40px -15px rgba(20, 83, 45, 0.12)',
      }
    },
  },
  plugins: [],
}
