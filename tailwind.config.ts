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
        "brand-dark": "#1E2229",
        "brand-light": "#F4F6F9",
        "brand-accent": "#0A438A",
        "brand-alert": "#D90429",
        "brand-body": "#2B2D42",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-roboto)", "PingFang SC", "system-ui", "sans-serif"],
      },
      fontSize: {
        "h1": ["42pt", { lineHeight: "1.2", fontWeight: "700" }],
        "h2": ["24pt", { lineHeight: "1.3", fontWeight: "700" }],
        "h3": ["14pt", { lineHeight: "1.4", fontWeight: "500" }],
        "body": ["11pt", { lineHeight: "1.6", fontWeight: "400" }],
      },
    },
  },
  plugins: [],
};
export default config;
