/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: '#1e3a8a',
          900: '#1e40af'
        },
        emerald: {
          500: '#10b981',
          600: '#059669'
        }
      }
    },
  },
  plugins: [],
}