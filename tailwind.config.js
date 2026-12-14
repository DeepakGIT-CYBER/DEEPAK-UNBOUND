/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        serif: ["'Instrument Serif'", "serif"],
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      colors: {
        ink: "#07070a",
        "ink-2": "#111117",
        bone: "#f4f1ec",
        mist: "#b8b6c2",
        smoke: "#7e7c8a",
        crimson: "#e5132b",
        "crimson-2": "#ff3d5a",
      },
    },
  },
  plugins: [],
};
