"use client";

/**
 * NextPlay Collective — Theme provider (dark/light mode)
 * Manages dark/light class on <html>, persists to localStorage
 */

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // Initialize from localStorage on mount (client-side only)
  useEffect(() => {
    const stored = localStorage.getItem("npc-theme") as Theme | null;
    if (stored && (stored === "dark" || stored === "light")) {
      setTheme(stored);
      applyTheme(stored);
    } else {
      // Default to light
      applyTheme("light");
    }
    setMounted(true);
  }, []);

  const toggle = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("npc-theme", newTheme);
  };

  const applyTheme = (newTheme: Theme) => {
    const html = document.documentElement;
    if (newTheme === "light") {
      html.classList.remove("dark");
      html.classList.add("light");
    } else {
      html.classList.remove("light");
      html.classList.add("dark");
    }
  };

  // Always provide context, but suppress interactivity until mounted
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to access and control theme
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
