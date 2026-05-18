/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4f8',
          100: '#d9e2f3',
          200: '#b3d0e6',
          300: '#8cbeda',
          400: '#6aadce',
          500: '#4a8bc2',
          600: '#1f4e78',
          700: '#2e75b6',
          800: '#1a3d5c',
          900: '#0d1f33',
        },
      },
    },
  },
  plugins: [],
}
