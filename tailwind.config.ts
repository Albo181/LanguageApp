import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f8ff",
          100: "#e8efff",
          500: "#5368ff",
          600: "#3d53f5",
          700: "#2c3fcb"
        }
      },
      boxShadow: {
        card: "0 10px 30px rgba(83, 104, 255, 0.15)"
      }
    }
  },
  plugins: []
};

export default config;
