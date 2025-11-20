import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Source Sans Pro'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"]
      },
      colors: {
        primary: {
          50: "#f2fbff",
          100: "#d8f1ff",
          200: "#b0e1ff",
          300: "#7dceff",
          400: "#45b2ff",
          500: "#1996ff",
          600: "#0f75e6",
          700: "#0857b5",
          800: "#063f82",
          900: "#042c5e"
        },
        accent: {
          500: "#f97316"
        }
      },
      boxShadow: {
        card: "0 20px 45px -20px rgba(14, 19, 52, 0.3)"
      }
    }
  },
  plugins: []
};

export default config;
