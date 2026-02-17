/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        coffee: {
          bg: "#10100F",
          card: "#1B1A18",
          soft: "#2A2723",
          primary: "#C67C4E",
          primarySoft: "#3A281B",
          muted: "#AFA69B",
          line: "#36312D",
          success: "#36B37E",
        },
      },
      boxShadow: {
        card: "0 6px 18px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};
