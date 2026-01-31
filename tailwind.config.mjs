/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#1F3D2B',
          greenLight: '#2E5C41',
          greenDark: '#14281D',
          black: '#0B0B0B',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
};
