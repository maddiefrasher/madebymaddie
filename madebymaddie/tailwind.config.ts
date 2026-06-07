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
        cream: "#FAF7F2",
        tan: "#E8DFD0",
        beige: "#D4C4A8",
        burgundy: {
          DEFAULT: "#6B2737",
          dark: "#501D29",
          light: "#8B3A4D",
        },
        terra: {
          DEFAULT: "#B85C38",
          dark: "#8F4429",
          light: "#D4744F",
        },
        ink: "#1A1A1A",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#1A1A1A",
            a: {
              color: "#6B2737",
              "&:hover": {
                color: "#501D29",
              },
            },
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
