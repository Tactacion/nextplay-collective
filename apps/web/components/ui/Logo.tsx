"use client";

/**
 * NextPlay Collective — Logo component (NEO-BRUTALIST)
 * Brutalist wordmark: play-triangle solid block inside a bordered box
 * No gradients, flat solid blaze fill, thick border
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "wordmark" | "mark";
  animated?: boolean;
}

export const Logo = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ className, variant = "wordmark", animated = true }, ref) => {
    const baseClasses = cn("h-8 w-auto", className);

    if (variant === "mark") {
      return (
        <motion.svg
          ref={ref}
          viewBox="0 0 40 40"
          className={baseClasses}
          initial="rest"
          whileHover={animated ? "hover" : undefined}
        >
          {/* Brutalist bordered box */}
          <rect
            x="4"
            y="4"
            width="32"
            height="32"
            fill="none"
            stroke="rgb(17, 17, 17)"
            strokeWidth="3"
          />

          {/* Play triangle - flat blaze solid block */}
          <motion.polygon
            points="14,10 14,30 28,20"
            fill="rgb(255, 84, 54)"
            variants={
              animated
                ? {
                    rest: { scale: 1 },
                    hover: { scale: 1.08 }
                  }
                : {}
            }
            transition={{ duration: 0.3 }}
          />
        </motion.svg>
      );
    }

    return (
      <motion.svg
        ref={ref}
        viewBox="0 0 160 40"
        className={baseClasses}
        initial="rest"
        whileHover={animated ? "hover" : undefined}
      >
        {/* Brutalist bordered box around play mark */}
        <rect
          x="2"
          y="4"
          width="24"
          height="32"
          fill="none"
          stroke="rgb(17, 17, 17)"
          strokeWidth="3"
        />

        {/* Play triangle - flat blaze solid block */}
        <motion.polygon
          points="8,10 8,30 18,20"
          fill="rgb(255, 84, 54)"
          variants={
            animated
              ? {
                  rest: { scale: 1, translateX: 0 },
                  hover: { scale: 1.08, translateX: 2 }
                }
              : {}
          }
          transition={{ duration: 0.3 }}
        />

        {/* NextPlay text - uppercase bold */}
        <motion.text
          x="32"
          y="28"
          fontFamily="Archivo, system-ui, sans-serif"
          fontSize="18"
          fontWeight="900"
          letterSpacing="0.5"
          fill="rgb(17, 17, 17)"
          variants={
            animated
              ? {
                  rest: { opacity: 1, letterSpacing: "0.5px" },
                  hover: { opacity: 1, letterSpacing: "1.2px" }
                }
              : {}
          }
          transition={{ duration: 0.3 }}
        >
          NEXTPLAY
        </motion.text>
      </motion.svg>
    );
  }
);

Logo.displayName = "Logo";
