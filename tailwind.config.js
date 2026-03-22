/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#7F77DD",
        "primary-dark": "#534AB7",
        secondary: "#1D9E75",
        accent: "#378ADD",
        background: "#0F0F0F",
        surface: "#1A1A1A",
        "text-primary": "#F5F5F5",
        "text-muted": "#9A9A9A",
      },
    },
  },
  plugins: [],
};
