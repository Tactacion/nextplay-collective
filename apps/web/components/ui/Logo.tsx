"use client";

/**
 * NextPlay Collective — Logo component
 * Animated SVG wordmark/mark for "NextPlay"
 * Stylized play-button / forward-chevron motif in blaze->volt gradient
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
          <defs>
            <linearGradient id="npc-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(255, 77, 46)" /> {/* blaze */}
              <stop offset="100%" stopColor="rgb(200, 255, 0)" /> {/* volt */}
            </linearGradient>
          </defs>

          {/* Play button / forward chevron */}
          <motion.polygon
            points="12,10 12,30 28,20"
            fill="url(#npc-gradient)"
            variants={
              animated
                ? {
                    rest: { scale: 1 },
                    hover: { scale: 1.1 }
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
        <defs>
          <linearGradient id="npc-text-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(255, 77, 46)" /> {/* blaze */}
            <stop offset="100%" stopColor="rgb(200, 255, 0)" /> {/* volt */}
          </linearGradient>
        </defs>

        {/* Play mark */}
        <motion.polygon
          points="8,10 8,30 18,20"
          fill="url(#npc-text-gradient)"
          variants={
            animated
              ? {
                  rest: { scale: 1, translateX: 0 },
                  hover: { scale: 1.15, translateX: 2 }
                }
              : {}
          }
          transition={{ duration: 0.3 }}
        />

        {/* NextPlay text */}
        <motion.text
          x="24"
          y="27"
          fontFamily="Archivo, system-ui, sans-serif"
          fontSize="20"
          fontWeight="800"
          letterSpacing="-0.5"
          fill="rgb(244, 247, 250)" /* chalk */
          variants={
            animated
              ? {
                  rest: { opacity: 1, letterSpacing: "-0.5px" },
                  hover: { opacity: 1, letterSpacing: "0.5px" }
                }
              : {}
          }
          transition={{ duration: 0.3 }}
        >
          NextPlay
        </motion.text>
      </motion.svg>
    );
  }
);

Logo.displayName = "Logo";
