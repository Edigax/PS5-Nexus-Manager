/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ps-blue': '#7c86ff',
        'ps-blue-glow': 'rgba(124, 134, 255, 0.2)',
        'ps-black': '#041016',
        'ps-surface': '#071622',
        'ps-card': '#0a1d2c',
        'ps-border': '#3f488f',
      },
      borderRadius: {
        'ps-xl': '0.625rem',
        'ps-2xl': '0.75rem',
        'ps-3xl': '1rem',
      },
      fontFamily: {
        'ps5': ["Inter", "system-ui", "sans-serif"],
      }
    },
  },
  plugins: [],
}
