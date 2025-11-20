import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f8ff",
          100: "#e6eeff",
          200: "#c4d4ff",
          300: "#9bb4ff",
          400: "#7393ff",
          500: "#4a73ff",
          600: "#2153ff",
          700: "#1039d6",
          800: "#0b2ba3",
          900: "#081f73"
        },
        accent: "#ffb457"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"]
      },
      boxShadow: {
        glow: "0 20px 60px rgba(74, 115, 255, 0.25)"
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(circle at top left, rgba(74,115,255,0.35), transparent 55%)",
        "gradient-linear": "linear-gradient(135deg, rgba(74,115,255,0.85), rgba(255,180,87,0.85))"
      }
    }
  },
  plugins: []
};

export default config;
