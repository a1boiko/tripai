/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#eefdfc",
          100: "#d4f7f4",
          500: "#1eb6b2",
          600: "#0b918f",
          700: "#087473"
        },
        skyglass: "#e9f5ff"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
