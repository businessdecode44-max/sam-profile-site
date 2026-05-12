import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14213d",
        midnight: "#0b1320",
        ivory: "#f7f2e8",
        paper: "#fffaf0",
        teal: "#0f766e",
        spruce: "#184e4a",
        copper: "#b86b3c",
        plum: "#6d2948"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Segoe UI", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(11, 19, 32, 0.14)",
        line: "0 1px 0 rgba(20, 33, 61, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
