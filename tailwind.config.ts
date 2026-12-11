import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0A0A0B",
        surface: "#111113",
        elevated: "#161619",
        line: "rgba(255,255,255,0.08)",
        fg: "#EDEDEF",
        muted: "#9B9BA4",
        accent: {
          DEFAULT: "#2DD4BF",
          bright: "#5EEAD4",
          dim: "#0D9488",
        },
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(45,212,191,0.35)",
        "glow-sm": "0 0 24px -6px rgba(45,212,191,0.3)",
        lift: "0 24px 48px -16px rgba(0,0,0,0.6)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
