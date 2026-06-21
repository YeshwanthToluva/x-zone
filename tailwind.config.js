/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0B",
        ink: "#0D0D10",
        panel: "#121216",
        red: { DEFAULT: "#D62828", hot: "#FF3B30" },
        bone: "#F5F4F0",
        ash: "#8A8A8F",
        line: "rgba(245,244,240,0.08)",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        ultra: "0.35em",
      },
    },
  },
  plugins: [],
};
