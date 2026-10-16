import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        text: "var(--text)",
        text2: "var(--text2)",
        text3: "var(--text3)",
        line: "var(--line)",
        track: "var(--track)",
        bar: "var(--bar)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        amber: "var(--amber)",
        "amber-soft": "var(--amber-soft)",
        brand: "#5B4FD6",
        brand2: "#8E80F2",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -20px var(--shadow)",
        mark: "0 6px 16px var(--shadow)",
        pill: "0 1px 6px var(--shadow)",
      },
    },
  },
  plugins: [],
};
export default config;
