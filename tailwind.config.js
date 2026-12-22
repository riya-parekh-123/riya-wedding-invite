/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        champagne: "#F9F2EC",
        wine: "#5E2A3A",
        sage: "#6E8075",
        gold: "#BFA065",
        espresso: "#2F2A28",
      },
      fontFamily: {
        script: ['"Pinyon Script"', "cursive"],
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ['"Montserrat"', "sans-serif"],
      },
    },
  },
  plugins: [],
};