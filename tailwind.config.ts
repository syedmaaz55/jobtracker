import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Yeh poore src folder ko scan karega
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // Agar app folder bahar hai toh ye bhi kaam ayega
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      background: "#0a0a0a", // Deep Black
      foreground: "#fafafa", // Off-white text
      primary: {
        DEFAULT: "#6366f1", // Indigo Base
        glow: "rgba(99, 102, 241, 0.5)",
      },
      accent: "#22d3ee",    // Cyan (Indigo ke saath best lagta hai)
      card: "#121212",      // Slightly lighter black for cards
    },
  },
},
  plugins: [],
};
export default config;