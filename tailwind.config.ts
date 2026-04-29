import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF8F5",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#1A1A1A",
          soft: "#54524D",
          mute: "#9B9892",
        },
        line: {
          DEFAULT: "#ECE8E1",
          soft: "#F3F0EA",
        },
        anshuman: {
          DEFAULT: "#C7472F",
          soft: "#FBEDE9",
          ink: "#7A2618",
        },
        kshitij: {
          DEFAULT: "#3730A3",
          soft: "#ECEBFA",
          ink: "#1E1B6B",
        },
        abhimanyu: {
          DEFAULT: "#0F766E",
          soft: "#E6F4F2",
          ink: "#064E47",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        bubble: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
