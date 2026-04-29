import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        anshuman: {
          DEFAULT: "#dc2626",
          light: "#fee2e2",
        },
        kshitij: {
          DEFAULT: "#7c3aed",
          light: "#ede9fe",
        },
        abhimanyu: {
          DEFAULT: "#0891b2",
          light: "#cffafe",
        },
      },
      animation: {
        "bounce-dot": "bounce 1.4s infinite ease-in-out both",
      },
    },
  },
  plugins: [],
};
export default config;
