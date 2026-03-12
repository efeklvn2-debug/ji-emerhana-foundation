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
        primary: {
          DEFAULT: "#00A8B5",
          light: "#00B8C5",
          dark: "#0098A5",
        },
        secondary: {
          DEFAULT: "#F78E05",
          light: "#F9A525",
          dark: "#E67D00",
        },
        neutral: {
          white: "#FFFFFF",
          gray: "#333333",
          background: "#F4F4F4",
        },
      },
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;