/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1D1D1F",
        paper: "#FAFAFA",
        rose: "#B76E79",
        violet: "#9B7BB8",
        gold: "#D4AF37",
      },
      fontFamily: {
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "ui-serif", "Georgia", "serif"],
      },
      letterSpacing: {
        ultra: "0.4em",
        mega: "0.3em",
      },
    },
  },
  plugins: [],
};
