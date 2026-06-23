"use client";

/**
 * NextPlay Collective — SearchBar component
 * Text input with debounced onChange callback
 */

import React, { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  debounceMs?: number;
  className?: string;
  initialValue?: string;
}

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      placeholder = "Search athletes or brands...",
      onSearch,
      debounceMs = 300,
      className,
      initialValue = ""
    },
    ref
  ) => {
    const [value, setValue] = useState(initialValue);
    const [isFocused, setIsFocused] = useState(false);

    // Debounced search
    useEffect(() => {
      const timer = setTimeout(() => {
        onSearch(value);
      }, debounceMs);

      return () => clearTimeout(timer);
    }, [value, onSearch, debounceMs]);

    const handleClear = useCallback(() => {
      setValue("");
    }, []);

    return (
      <div className={cn("relative", className)}>
        <motion.div
          className={cn(
            "relative flex items-center gap-3 px-4 py-3 rounded-brut border-[3px] transition",
            "bg-surface border-line",
            isFocused ? "shadow-brut" : ""
          )}
          animate={{
            boxShadow: isFocused ? "4px 4px 0 0 rgb(var(--c-line))" : "2px 2px 0 0 rgb(var(--c-line))"
          }}
        >
          <Search size={20} className="text-chalk-dim flex-shrink-0" />

          <input
            ref={ref}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-base text-chalk placeholder:text-chalk-dim outline-none"
          />

          {value && (
            <motion.button
              type="button"
              onClick={handleClear}
              className="text-chalk-dim hover:text-chalk transition p-1"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Clear search"
            >
              <X size={18} />
            </motion.button>
          )}
        </motion.div>
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";
