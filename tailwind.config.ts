import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAF7F2",
          50: "#FFFFFF",
          100: "#FAF7F2",
          200: "#F4EFE6",
          300: "#EFE8DC",
        },
        ink: {
          DEFAULT: "#1C1917",
          primary: "#1C1917",
          secondary: "#57534E",
          muted: "#78716C",
          faint: "#A8A29E",
        },
        rust: {
          DEFAULT: "#C2410C",
          hover: "#9A3412",
          tint: "#FFF7ED",
          border: "#FED7AA",
        },
        editorial: {
          border: "#E7E0D5",
          borderDark: "#D6CEBF",
          card: "#FFFFFF",
          tag: "#F4EFE6",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Fraunces", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "DM Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      animation: {
        fadeIn: "fadeIn 0.25s ease-out forwards",
        slideIn: "slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
