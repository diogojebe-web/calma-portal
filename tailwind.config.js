/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        calma: {
          50:  "#e6fbf7",
          100: "#c0f7ee",
          200: "#8ff0e2",
          300: "#5ee9d6",
          400: "#33e0cb",
          500: "#0bd3be",
          600: "#08a89a",
          700: "#067d75",
          800: "#045853",
          900: "#033d3b",
        },
      },
    },
  },
  plugins: [],
};
