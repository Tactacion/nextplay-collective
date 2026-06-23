"use client";

/**
 * NextPlay Collective — TagInput component
 * Free-text tag entry (enter/comma to add, backspace to remove)
 * Keyboard accessible
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tag } from "./Tag";

interface TagInputProps {
  label?: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  className?: string;
}

export const TagInput = React.forwardRef<HTMLDivElement, TagInputProps>(
  (
    { label, value, onChange, placeholder, error, helperText, className },
    ref
  ) => {
    const [input, setInput] = useState("");

    const addTag = (tag: string) => {
      const trimmed = tag.trim().toLowerCase();
      if (trimmed && !value.includes(trimmed)) {
        onChange([...value, trimmed]);
        setInput("");
      }
    };

    const removeTag = (tag: string) => {
      onChange(value.filter((v) => v !== tag));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addTag(input);
      } else if (e.key === "Backspace" && !input && value.length > 0) {
        removeTag(value[value.length - 1]);
      }
    };

    return (
      <div ref={ref} className={cn("w-full", className)}>
        {label && (
          <label className="block text-sm font-semibold text-chalk mb-2">
            {label}
          </label>
        )}

        <div
          className={cn(
            "flex flex-wrap gap-2 p-3 rounded-brut border-[3px] bg-surface shadow-brut transition",
            error ? "border-blaze" : "border-line focus-within:shadow-brut-lg"
          )}
        >
          {/* Selected tags */}
          <AnimatePresence mode="popLayout">
            {value.map((tag) => (
              <Tag
                key={tag}
                label={tag}
                variant="removable"
                accent="blaze"
                onRemove={() => removeTag(tag)}
              />
            ))}
          </AnimatePresence>

          {/* Input field */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || "Type and press Enter..."}
            className={cn(
              "flex-1 min-w-32 bg-transparent outline-none text-chalk placeholder:text-chalk-dim"
            )}
          />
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

TagInput.displayName = "TagInput";
