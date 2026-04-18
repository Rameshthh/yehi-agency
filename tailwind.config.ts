import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink: {
          50: "#f7f7f5",
          100: "#ededea",
          200: "#d6d6d1",
          300: "#b0b0a8",
          400: "#82827a",
          500: "#5c5c55",
          600: "#44443f",
          700: "#2f2f2b",
          800: "#1d1d1b",
          900: "#0f0f0e",
        },
        cream: "#faf8f3",
        accent: "#d24d1f",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};
export default config;
