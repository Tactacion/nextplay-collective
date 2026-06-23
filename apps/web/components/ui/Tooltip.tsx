"use client";

/**
 * NextPlay Collective — Tooltip component
 * Accessible tooltip (hover + focus, aria-describedby)
 * Used for field hints and "why this matched" explanations
 */

import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TooltipProps {
  content: string;
  children?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
  triggerClassName?: string;
}

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    { content, children, side = "top", className, triggerClassName },
    ref
  ) => {
    const generatedId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const tooltipId = `tooltip-${generatedId}`;

    const sideClasses = {
      top: "bottom-full mb-2 left-1/2 -translate-x-1/2",
      right: "left-full ml-2 top-1/2 -translate-y-1/2",
      bottom: "top-full mt-2 left-1/2 -translate-x-1/2",
      left: "right-full mr-2 top-1/2 -translate-y-1/2"
    };

    return (
      <div ref={ref} className={cn("relative inline-block", className)}>
        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center p-1 rounded-full",
            "text-chalk-dim hover:text-chalk transition focus-ring",
            triggerClassName
          )}
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          aria-describedby={tooltipId}
        >
          {children || <HelpCircle size={16} />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={tooltipId}
              className={cn(
                "absolute z-50 px-3 py-2 rounded-brut bg-surface border-[3px] border-line shadow-brut",
                "text-xs text-chalk max-w-xs whitespace-normal",
                sideClasses[side]
              )}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              {content}
              {/* Pointer */}
              <div
                className={cn(
                  "absolute w-0 h-0",
                  side === "top"
                    ? "top-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-line"
                    : side === "bottom"
                      ? "bottom-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-line"
                      : side === "left"
                        ? "left-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-line"
                        : "right-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-t-transparent border-b-transparent border-r-line"
                )}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";
