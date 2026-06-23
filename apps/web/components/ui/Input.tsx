"use client";

/**
 * NextPlay Collective — Input component
 * Labelled input with animated floating/lifting label on focus
 * Error text slot, helper text
 */

import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, label, error, helperText, id, onFocus, onBlur, ...props },
    ref
  ) => {
    const generatedId = useId();
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!props.value);
    const computedId = id || `input-${generatedId}`;

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value);
      props.onChange?.(e);
    };

    return (
      <div className={cn("relative w-full", className)}>
        <div className="relative">
          <input
            ref={ref}
            id={computedId}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(
              "input-base peer",
              error && "border-blaze/50 focus:ring-blaze/20"
            )}
            {...props}
          />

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

Input.displayName = "Input";
