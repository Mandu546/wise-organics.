/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'wise-dark': '#1a3c24', // Dark green
        'wise-light': '#e6f0e6', // Cream background
      }
    },
  },
  plugins: [],
}