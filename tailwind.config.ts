import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        sky: "var(--sky)",
        "sky-deep": "var(--sky-deep)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        sun: "var(--sun)",
      },
      fontFamily: { sans: ["var(--font-archivo)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
  future: { hoverOnlyWhenSupported: true },
};

export default config;
