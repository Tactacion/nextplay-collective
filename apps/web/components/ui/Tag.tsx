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
      blaze: "text-black",
      volt: "text-black",
      azure: "text-white",
      gold: "text-black"
    }[accent];

    const accentBg = {
      blaze: "bg-blaze border-[3px] border-line",
      volt: "bg-volt border-[3px] border-line",
      azure: "bg-azure border-[3px] border-line",
      gold: "bg-gold border-[3px] border-line"
    }[accent];

    const accentBgUnselected = {
      blaze: "border-[3px] border-line",
      volt: "border-[3px] border-line",
      azure: "border-[3px] border-line",
      gold: "border-[3px] border-line"
    }[accent];

    const baseClasses = cn(
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-brut font-sans font-bold text-sm border transition shadow-brut-sm",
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
              ? `${accentBg} ${accentColor} font-extrabold`
              : `${accentBgUnselected} bg-surface text-chalk hover:shadow-brut brut-hover`
          )}
          onClick={onSelect}
          whileHover={isSelected ? {} : { x: -1, y: -1 }}
          whileTap={isSelected ? {} : { x: 0, y: 0 }}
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
            "inline-flex"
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
            className="ml-1 rounded-brut hover:opacity-70 p-0.5 transition"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={14} strokeWidth={3} />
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
          "border-[3px] border-line bg-surface text-chalk"
        )}
      >
        {label}
      </div>
    );
  }
);

Tag.displayName = "Tag";
