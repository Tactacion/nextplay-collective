import type { Config } from "tailwindcss";

/**
 * NextPlay Collective — "Jersey" theme.
 * Colors are CSS-variable backed (see app/globals.css) so the dark-mode toggle
 * can swap the whole palette with a smooth transition. Use the semantic tokens
 * (ink, surface, chalk, blaze, volt, azure, gold) — never raw hex in components.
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
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        headline: "-0.02em",
        kicker: "0.18em"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(var(--c-blaze) / 0.4), 0 8px 30px rgb(var(--c-blaze) / 0.25)",
        "glow-volt": "0 0 0 1px rgb(var(--c-volt) / 0.4), 0 8px 30px rgb(var(--c-volt) / 0.2)",
        card: "0 1px 0 0 rgb(var(--c-line) / 0.6), 0 12px 40px -12px rgb(0 0 0 / 0.5)"
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgb(var(--c-line) / 0.35) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-line) / 0.35) 1px, transparent 1px)",
        "blaze-volt": "linear-gradient(120deg, rgb(var(--c-blaze)), rgb(var(--c-volt)))"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgb(var(--c-blaze) / 0.5)" },
          "70%": { boxShadow: "0 0 0 12px rgb(var(--c-blaze) / 0)" },
          "100%": { boxShadow: "0 0 0 0 rgb(var(--c-blaze) / 0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        marquee: "marquee 22s linear infinite",
        "pulse-ring": "pulse-ring 2s infinite"
      }
    }
  },
  plugins: []
};

export default config;
