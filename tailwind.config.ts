import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#050505",
        slateNight: "#0f172a",
        porcelain: "#f8f5f2",
        blush: "#f3d9d9",
        beige: "#e9ded2"
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        handwritten: ["Caveat", "Bradley Hand", "Segoe Print", "cursive"],
        sans: ["Inter", "SF Pro Display", "SF Pro Text", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(243, 217, 217, 0.18)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
