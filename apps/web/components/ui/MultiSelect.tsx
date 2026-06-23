"use client";

/**
 * NextPlay Collective — MultiSelect component
 * Displays chips for selected items, click to deselect
 * Shows available options below that can be clicked to add
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tag } from "./Tag";

interface MultiSelectProps {
  label?: string;
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
  helperText?: string;
  maxVisible?: number;
  className?: string;
  placeholder?: string;
  maxSelections?: number;
}

export const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
  (
    {
      label,
      options,
      value,
      onChange,
      error,
      helperText,
      maxVisible = 6,
      className
    },
    ref
  ) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const unselected = options.filter((opt) => !value.includes(opt));

    const handleSelect = (item: string) => {
      if (!value.includes(item)) {
        onChange([...value, item]);
      }
    };

    const handleRemove = (item: string) => {
      onChange(value.filter((v) => v !== item));
    };

    return (
      <div ref={ref} className={cn("w-full", className)}>
        {label && (
          <label className="block text-sm font-semibold text-chalk mb-2">
            {label}
          </label>
        )}

        {/* Selected tags */}
        <div className="mb-3 flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout">
            {value.map((item) => (
              <Tag
                key={item}
                label={item}
                variant="removable"
                accent="blaze"
                onRemove={() => handleRemove(item)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Available options */}
        <div className="space-y-2">
          <AnimatePresence>
            {(isExpanded ? unselected : unselected.slice(0, maxVisible)).map(
              (option) => (
                <motion.button
                  key={option}
                  type="button"
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-brut border-[3px] border-line bg-surface",
                    "text-chalk font-medium shadow-brut-sm brut-hover transition"
                  )}
                  onClick={() => handleSelect(option)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  whileHover={{ x: -1, y: -1 }}
                  whileTap={{ x: 0, y: 0 }}
                >
                  {option}
                </motion.button>
              )
            )}
          </AnimatePresence>

          {unselected.length > maxVisible && (
            <motion.button
              type="button"
              className={cn(
                "w-full text-sm text-azure font-bold py-2 rounded-brut border-[3px] border-azure",
                "bg-surface shadow-brut-sm hover:bg-azure hover:text-white transition"
              )}
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ x: -1, y: -1 }}
              whileTap={{ x: 0, y: 0 }}
            >
              {isExpanded
                ? "Show less"
                : `+${unselected.length - maxVisible} more`}
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 text-xs text-blaze"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {helperText && !error && (
          <p className="mt-2 text-xs text-chalk-dim">{helperText}</p>
        )}
      </div>
    );
  }
);

MultiSelect.displayName = "MultiSelect";
