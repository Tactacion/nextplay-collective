"use client";

/**
 * NextPlay Collective — Select component
 * Labelled select with animated floating label
 */

import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options?: Option[];
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className, label, error, helperText, id, options = [], onFocus, onBlur, ...props },
    ref
  ) => {
    const generatedId = useId();
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!props.value);
    const computedId = id || `select-${generatedId}`;

    const handleFocus = (e: React.FocusEvent<HTMLSelectElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLSelectElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setHasValue(!!e.target.value);
      props.onChange?.(e);
    };

    return (
      <div className={cn("relative w-full", className)}>
        <div className="relative">
          <select
            ref={ref}
            id={computedId}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(
              "input-base peer appearance-none cursor-pointer",
              error && "border-blaze/50 focus:ring-blaze/20"
            )}
            {...props}
          >
            <option value="">{props.placeholder || "Select an option"}</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Dropdown arrow icon */}
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-chalk-dim">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="5 6 8 10 11 6" />
            </svg>
          </div>

          {label && (
            <motion.label
              htmlFor={computedId}
              className={cn(
                "absolute left-3 origin-top-left font-sans text-sm transition pointer-events-none",
                isFocused || hasValue
                  ? "text-blaze text-xs"
                  : "text-chalk-dim"
              )}
              animate={{
                scale: isFocused || hasValue ? 0.875 : 1,
                translateY: isFocused || hasValue ? -24 : 0
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {label}
            </motion.label>
          )}
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-1 text-xs text-blaze"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {helperText && !error && (
          <p className="mt-1 text-xs text-chalk-dim">{helperText}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
