"use client";

/**
 * NextPlay Collective — Button component (NEO-BRUTALIST)
 * Variants: primary (blaze block), secondary (surface), volt, azure, outline, ghost
 * Thick borders, HARD offset shadows, uppercase bold, framer-motion translate (not scale)
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "volt" | "azure" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      disabled,
      children,
      asChild: _asChild,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center font-sans font-black uppercase rounded-brut outline-none transition focus-ring disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
      primary:
        "bg-blaze text-black border-[3px] border-line shadow-brut brut-hover",
      secondary:
        "bg-surface text-chalk border-[3px] border-line shadow-brut brut-hover",
      volt: "bg-volt text-black border-[3px] border-line shadow-brut brut-hover",
      azure: "bg-azure text-white border-[3px] border-line shadow-brut brut-hover",
      outline:
        "border-[3px] border-blaze text-chalk bg-transparent shadow-brut brut-hover hover:bg-blaze hover:text-black",
      ghost:
        "text-chalk border-[3px] border-transparent hover:border-line hover:shadow-brut brut-hover"
    };

    const sizeClasses = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-4 py-2.5 text-sm",
      lg: "px-6 py-3 text-base"
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        whileHover={disabled ? {} : { x: -2, y: -2 }}
        whileTap={disabled ? {} : { x: 0, y: 0 }}
        disabled={disabled}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
