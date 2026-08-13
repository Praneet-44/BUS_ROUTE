/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#292928',
          lime: '#c3f832',
          'lime-hover': '#b2eb22',
          offwhite: '#f8f8f8',
          card: '#ffffff',
          border: '#e5e7eb',
          subtle: '#6b7280',
          purple: '#f3e8ff',
          'purple-text': '#9333ea'
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
