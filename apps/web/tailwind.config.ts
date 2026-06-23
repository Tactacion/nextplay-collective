import type { Config } from "tailwindcss";

/**
 * NextPlay Collective — NEO-BRUTALIST "Jersey" theme.
 * Flat color blocks, thick borders, HARD offset shadows (no blur), NO gradients.
 * Colors are CSS-variable backed (see app/globals.css). Use semantic tokens only:
 * ink, surface, surface-2, line, chalk, chalk-dim, blaze, volt, azure, gold.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./stories/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        "surface-2": "rgb(var(--c-surface-2) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        chalk: "rgb(var(--c-chalk) / <alpha-value>)",
        "chalk-dim": "rgb(var(--c-chalk-dim) / <alpha-value>)",
        blaze: "rgb(var(--c-blaze) / <alpha-value>)",
        volt: "rgb(var(--c-volt) / <alpha-value>)",
        azure: "rgb(var(--c-azure) / <alpha-value>)",
        gold: "rgb(var(--c-gold) / <alpha-value>)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Archivo", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      letterSpacing: {
        headline: "-0.02em",
        kicker: "0.16em"
      },
      // Brutalism = square / barely-rounded corners
      borderRadius: {
        brut: "3px",
        xl2: "4px"
      },
      borderWidth: {
        3: "3px"
      },
      // HARD offset shadows (no blur), cast in the border/line color
      boxShadow: {
        "brut-sm": "2px 2px 0 0 rgb(var(--c-line))",
        brut: "4px 4px 0 0 rgb(var(--c-line))",
        "brut-lg": "7px 7px 0 0 rgb(var(--c-line))",
        "brut-xl": "10px 10px 0 0 rgb(var(--c-line))",
        "brut-blaze": "5px 5px 0 0 rgb(var(--c-blaze))",
        "brut-azure": "5px 5px 0 0 rgb(var(--c-azure))"
      },
      backgroundImage: {
        // a faint structural grid (lines, NOT a color gradient)
        "grid-faint":
          "linear-gradient(rgb(var(--c-line) / 0.10) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-line) / 0.10) 1px, transparent 1px)",
        // diagonal hazard stripes for accent bands
        stripes:
          "repeating-linear-gradient(45deg, rgb(var(--c-line)) 0 2px, transparent 2px 10px)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "shadow-pop": {
          "0%": { boxShadow: "0 0 0 0 rgb(var(--c-line))" },
          "100%": { boxShadow: "4px 4px 0 0 rgb(var(--c-line))" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        marquee: "marquee 22s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
