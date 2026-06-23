"use client";

/**
 * NextPlay Collective — Tag/Chip component
 * Supports selectable and removable variants with color accents
 */

import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TagProps {
  label: string;
  variant?: "default" | "selectable" | "removable";
  isSelected?: boolean;
  accent?: "blaze" | "volt" | "azure" | "gold";
  onSelect?: () => void;
  onRemove?: () => void;
  className?: string;
}

export const Tag = React.forwardRef<HTMLDivElement | HTMLButtonElement, TagProps>(
  (
    {
      label,
      variant = "default",
      isSelected = false,
      accent = "blaze",
      onSelect,
      onRemove,
      className
    },
    ref
  ) => {
    const accentColor = {
      blaze: "text-blaze",
      volt: "text-volt",
      azure: "text-azure",
      gold: "text-gold"
    }[accent];

    const accentBg = {
      blaze: "bg-blaze/10 border-blaze/30",
      volt: "bg-volt/10 border-volt/30",
      azure: "bg-azure/10 border-azure/30",
      gold: "bg-gold/10 border-gold/30"
    }[accent];

    const baseClasses = cn(
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-sans text-sm border transition",
      className
    );

    if (variant === "selectable") {
      return (
        <motion.button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          className={cn(
            baseClasses,
            isSelected
              ? `${accentBg} ${accentColor} font-semibold`
              : "border-line bg-surface-2 text-chalk-dim hover:border-chalk-dim"
          )}
          onClick={onSelect}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {label}
          {isSelected && <span className="text-xs">✓</span>}
        </motion.button>
      );
    }

    if (variant === "removable") {
      return (
        <motion.div
          ref={ref as React.Ref<HTMLDivElement>}
          className={cn(
            baseClasses,
            accentBg,
            accentColor,
            "border"
          )}
          layout
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
        >
          {label}
          <motion.button
            type="button"
            onClick={onRemove}
            className="ml-1 rounded-full hover:bg-surface/50 p-0.5 transition"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
          >
            <X size={14} />
          </motion.button>
        </motion.div>
      );
    }

    // default variant
    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        className={cn(
          baseClasses,
          "border-line bg-surface-2 text-chalk"
        )}
      >
        {label}
      </div>
    );
  }
);

Tag.displayName = "Tag";
