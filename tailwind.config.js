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
          black: '#000000',
          dark: '#1a1a1a',
          gray: '#374151',
          light: '#6b7280',
          white: '#ffffff',
        },
        accent: {
          red: '#dc2626',
          redDark: '#991b1b',
          redLight: '#ef4444',
        },
        background: {
          main: '#ffffff',
          dark: '#f9fafb',
          card: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
