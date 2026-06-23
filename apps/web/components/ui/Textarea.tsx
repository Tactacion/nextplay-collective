"use client";

/**
 * NextPlay Collective — Textarea component
 * Labelled textarea with animated floating label
 */

import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, label, error, helperText, id, onFocus, onBlur, ...props },
    ref
  ) => {
    const generatedId = useId();
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!props.value);
    const computedId = id || `textarea-${generatedId}`;

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(!!e.target.value);
      props.onChange?.(e);
    };

    return (
      <div className={cn("relative w-full", className)}>
        <div className="relative">
          <textarea
            ref={ref}
            id={computedId}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(
              "input-base peer resize-none",
              error && "border-blaze/50 focus:ring-blaze/20"
            )}
            {...props}
          />

          {label && (
            <motion.label
              htmlFor={computedId}
              className={cn(
                "absolute left-3 top-2.5 origin-top-left font-sans text-sm transition pointer-events-none",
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

Textarea.displayName = "Textarea";
