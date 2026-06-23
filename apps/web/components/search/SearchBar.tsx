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
            "relative flex items-center gap-3 px-4 py-3 rounded-lg border transition",
            "bg-surface-2 border-line",
            isFocused ? "border-blaze ring-2 ring-blaze/40" : ""
          )}
          animate={{
            boxShadow: isFocused
              ? "0 0 0 3px rgb(var(--c-blaze) / 0.1)"
              : "none"
          }}
        >
          <Search size={18} className="text-chalk-dim flex-shrink-0" />

          <input
            ref={ref}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-chalk placeholder:text-chalk-dim outline-none"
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
