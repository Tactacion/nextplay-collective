"use client";

/**
 * NextPlay Collective — ThemeToggle component
 * Sun/moon toggle with smooth framer-motion crossfade/rotate
 */

import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle = React.forwardRef<HTMLButtonElement, ThemeToggleProps>(
  ({ className }, ref) => {
    const { theme, toggle } = useTheme();

    return (
      <motion.button
        ref={ref}
        onClick={toggle}
        className={cn(
          "inline-flex items-center justify-center p-2 rounded-brut border-[3px] border-line",
          "text-chalk bg-surface shadow-brut brut-hover focus-ring",
          className
        )}
        whileHover={{ x: -2, y: -2 }}
        whileTap={{ x: 0, y: 0 }}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        <motion.div
          key={theme}
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {theme === "dark" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </motion.div>
      </motion.button>
    );
  }
);

ThemeToggle.displayName = "ThemeToggle";
