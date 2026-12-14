import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: "#0a2e6d",
          900: "#052256",
          950: "#031940",
        },
        accent: {
          500: "#f97316",
          600: "#ea580c",
        },
        brand: {
          50: "#eef4ff",
          100: "#d9e6ff",
          500: "#f97316",
          600: "#052256",
          700: "#0a2e6d",
          900: "#031940",
        },
      },
    },
  },
  plugins: [],
};

export default config;
