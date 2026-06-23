"use client";

/**
 * NextPlay Collective — Button component
 * Variants: primary (blaze), volt, outline, ghost
 * Sizes: sm, md, lg
 * Framer-motion animations with reduced-motion support
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "volt" | "outline" | "ghost";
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
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center font-sans font-semibold rounded-lg outline-none transition focus-ring disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
      primary:
        "bg-blaze text-white hover:shadow-glow active:bg-blaze/90",
      volt: "bg-volt text-ink hover:shadow-glow-volt active:bg-volt/90",
      outline:
        "border-2 border-blaze text-blaze hover:bg-blaze/10 active:bg-blaze/20",
      ghost:
        "text-chalk hover:bg-surface-2 active:bg-surface active:text-blaze"
    };

    const sizeClasses = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2.5 text-base",
      lg: "px-6 py-3 text-lg"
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
        whileHover={{ scale: disabled ? 1 : 1.03 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        disabled={disabled}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
